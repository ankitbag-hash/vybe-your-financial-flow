// 9 Dec: invite and relationship cards switched on from the eligibility answers. Synthetic profiles only.
// PORT=8790 node tests/elig_auto_tests.js   (or BASE=https://vybemoney.co.in)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const spend = { flights: 15000, hotels: 20000, intl: 20000, amazon: 10000, swiggy: 8000, dining: 10000, grocery: 6000, utilities: 3000, rent: 50000, offline: 20000, upi: 10000 };
const prof = (elig, extra) => Object.assign({ v: 8, spend, held: [], mode: 'scratch', max: 6, maxSet: 1, onb: true, eligSeen: 1, coach: 1, elig: Object.assign({ v: 2 }, elig),
  gates: { hdfc: false, icici: false, hsbcPremier: false, axisBurgundy: false, axisBurgPvt: false, axisInvite: false, indusPioneer: false, business: false } }, extra || {});
async function run(b, state, fn) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 900 } });
  await ctx.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('four-card-ledger.v1', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(state));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(3500);
  await p.waitForFunction(() => !document.body.classList.contains('busy') && !document.body.classList.contains('refining'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('four-card-ledger.v1')); return { gates: s.gates, auto: s.gateAuto || {}, sugg: [...document.querySelectorAll('#v-plan .sugg-i')].map(x => x.innerText.replace(/\s+/g, ' ')) }; });
  r.errs = errs; if (fn) r.extra = await fn(p); await ctx.close(); return r;
}
(async () => {
  const b = await chromium.launch();
  // high earner, salaried, over ₹50 lakh with one bank
  let r = await run(b, prof({ work: 'sal', inc: '60', rel: '50', city: 'Mumbai', score: '750' }));
  ok('high earner: Infinia/Diners gate on from income', r.gates.hdfc === true && r.auto.hdfc === 'inc', JSON.stringify(r.auto));
  const relOn = ['hsbcPremier', 'icici', 'axisBurgundy', 'indusPioneer'].filter(g => r.gates[g]);
  ok('high earner: at most two relationship gates (one by money, one by salary)', relOn.length >= 1 && relOn.length <= 2, relOn.join(','));
  ok('high earner: the two routes are different', new Set(relOn.map(g => r.auto[g])).size === relOn.length, JSON.stringify(r.auto));
  ok('high earner: Burgundy Private stays off', r.gates.axisBurgPvt === false);
  ok('high earner: suggestions say what each gated card needs', r.sugg.filter(t => /Premier|Emeralde|Infinia|Burgundy|Pioneer|Diners/.test(t)).every(t => /Needs|Invite|Take-home|lakh/.test(t)), r.sugg.join(' | '));
  ok('high earner: no page errors', r.errs.length === 0, r.errs.join(' | '));
  // middle income, little money with any bank
  r = await run(b, prof({ work: 'sal', inc: '18', rel: '0', city: 'Mumbai', score: '750' }));
  ok('₹18–24 lakh, under ₹10 lakh with a bank: no gate switched on', Object.values(r.gates).every(v => v === false), JSON.stringify(r.gates));
  // no answers: nothing changes
  r = await run(b, prof({}, { elig: { work: '', inc: '', rel: '', city: '', score: '' } }));
  ok('no answers: gates untouched', Object.values(r.gates).every(v => v === false), JSON.stringify(r.gates));
  // a switch the person set by hand wins
  r = await run(b, prof({ work: 'sal', inc: '60', rel: '50', city: 'Mumbai', score: '750' }, { gateUser: { hsbcPremier: false } }));
  ok('hand-set switch wins: HSBC Premier stays off', r.gates.hsbcPremier === false, JSON.stringify(r.gates));
  // an older profile that switched a gate on by hand keeps it
  r = await run(b, prof({ work: 'sal', inc: '18', rel: '0', city: 'Mumbai', score: '750' }, { gates: { hdfc: false, icici: false, hsbcPremier: true, axisBurgundy: false, axisBurgPvt: false, axisInvite: false, indusPioneer: false, business: false } }));
  ok('older hand-set gate kept', r.gates.hsbcPremier === true, JSON.stringify(r.gates));
  // own business answer switches the business gate on
  r = await run(b, prof({ work: 'biz', inc: '36', rel: '10', city: 'Mumbai', score: '750' }));
  ok('own business with GST: business gate on', r.gates.business === true, JSON.stringify(r.gates));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed');
  process.exit(fail ? 1 : 0);
})();
