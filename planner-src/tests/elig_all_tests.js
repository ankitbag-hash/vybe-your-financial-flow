// 9 Dec (V17): every card checked against the income answer, Emeralde Private by income, "How to get" on invite cards,
// smaller type on phones. Synthetic profiles only.  PORT=8790 node tests/elig_all_tests.js  (or BASE=https://vybemoney.co.in)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const spend = { flights: 15000, hotels: 20000, intl: 20000, amazon: 10000, swiggy: 8000, dining: 10000, grocery: 6000, utilities: 3000, rent: 50000, offline: 20000, upi: 10000 };
const G0 = { hdfc: false, icici: false, hsbcPremier: false, axisBurgundy: false, axisBurgPvt: false, axisInvite: false, indusPioneer: false, business: false };
const prof = (elig, extra) => Object.assign({ v: 8, spend, held: [], mode: 'scratch', max: 6, maxSet: 1, onb: true, eligSeen: 1, coach: 1, elig: Object.assign({ v: 2 }, elig), gates: Object.assign({}, G0) }, extra || {});
async function open(b, state, vw) {
  const ctx = await b.newContext({ viewport: vw || { width: 412, height: 900 } });
  if (state) await ctx.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('four-card-ledger.v1', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(state));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(3500);
  await p.waitForFunction(() => !document.body.classList.contains('busy') && !document.body.classList.contains('refining'), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(800);
  return { ctx, p, errs };
}
const st = p => p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')));
(async () => {
  const b = await chromium.launch();
  // Emeralde Private: take-home around ₹5 lakh a month is enough, salary account anywhere
  let { ctx, p, errs } = await open(b, prof({ work: 'sal', inc: '60', rel: '0', city: 'Mumbai', score: '750' }));
  let s = await st(p);
  ok('EPM: ₹60 lakh+ salaried, nothing with ICICI: ICICI gate on from income', s.gates.icici === true && s.gateAuto.icici === 'inc', JSON.stringify(s.gateAuto));
  // fee guide for cards without a published figure, checked through the engine the page uses
  const fit = await p.evaluate(() => {
    if (typeof ENG === 'undefined' || !ENG.fit) return null;
    const C = typeof CARDS !== 'undefined' ? CARDS : {};
    const open = Object.values(C).filter(c => c && c.status !== 'gated' && !c.secured && !c.directoryOnly && !ENG.ELIG[c.id]);
    const hi = open.find(c => (c.fee || 0) > 15000), lo = open.find(c => (c.fee || 0) <= 1000);
    const pr = { work: 'sal', inc: '3', rel: '0', city: 'Mumbai', score: '750' };
    return { n: open.length, hi: hi && ENG.fit(pr, hi), lo: lo && ENG.fit(pr, lo), hiId: hi && hi.id, rich: hi && ENG.fit({ work: 'sal', inc: '24', city: 'Mumbai', score: '750' }, hi) };
  });
  ok('fee guide: engine reachable in the page', !!fit, 'ENG.fit not reachable');
  if (fit) {
    ok('fee guide: ₹3–6 lakh earner is not shown a ₹15,000+ fee card without a published figure', fit.hi && fit.hi.st === 'no', JSON.stringify(fit.hi) + ' ' + fit.hiId);
    ok('fee guide: the reason says it is a guide, not the bank\'s rule', fit.hi && fit.hi.why.some(w => /usually need about .* the bank's own figure may differ/.test(w.w)), JSON.stringify(fit.hi));
    ok('fee guide: low-fee card still fine for the same person', fit.lo && fit.lo.st === 'ok', JSON.stringify(fit.lo));
    ok('fee guide: ₹24 lakh+ earner keeps the premium card', fit.rich && fit.rich.st === 'ok', JSON.stringify(fit.rich));
  }
  ok('EPM profile: no page errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
  // ₹3 lakh a month (36–60 band) no longer reaches Emeralde Private through salary alone
  ({ ctx, p, errs } = await open(b, prof({ work: 'sal', inc: '36', rel: '0', city: 'Mumbai', score: '750' })));
  s = await st(p);
  ok('EPM: ₹36–60 lakh with nothing at ICICI: ICICI gate stays off', s.gates.icici === false, JSON.stringify(s.gateAuto));
  await ctx.close();
  // How to get: invite card sheet shows the steps where Apply would be
  ({ ctx, p, errs } = await open(b, prof({ work: 'sal', inc: '18', rel: '0', city: 'Mumbai', score: '750' })));
  await p.evaluate(() => { const r = document.getElementById('routeOut'); const x = document.createElement('button'); x.type = 'button'; x.dataset.card = 'infinia'; r.appendChild(x); x.click(); x.remove(); });
  await p.waitForTimeout(1500);
  const hg = await p.evaluate(() => { const x = document.querySelector('#cardIn .howGet'); return x ? x.innerText : ''; });
  ok('How to get: Infinia sheet has the box', /How to get this card/.test(hg), hg.slice(0, 120));
  ok('How to get: says to ask the bank and to check figures', /relationship manager|branch/.test(hg) && /check with HDFC/i.test(hg), hg);
  ok('How to get: no Apply button on an invite card', await p.evaluate(() => !document.querySelector('#cardIn .applyBtn')));
  ok('How to get: no page errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
  // Phone type scale: smaller on a 412 px phone, inputs stay 16 px, desktop unchanged
  const size = async (vw) => { const o = await open(b, null, vw); const r = await o.p.evaluate(() => ({ body: getComputedStyle(document.body).fontSize, title: (() => { const t = [...document.querySelectorAll('.title')].find(x => x.offsetParent); return t ? parseFloat(getComputedStyle(t).fontSize) : 0; })(), inp: (() => { const i = [...document.querySelectorAll('input.inp,.search input,.money input,input[type=text],input[type=search]')].find(x => x.offsetParent) || document.querySelector('input'); return i ? parseFloat(getComputedStyle(i).fontSize) : 16; })() })); await o.ctx.close(); return r; };
  const ph = await size({ width: 412, height: 900 }), dk = await size({ width: 1280, height: 900 });
  ok('phone: body text 14 px', ph.body === '14px', JSON.stringify(ph));
  ok('phone: headings smaller than on desktop', ph.title > 0 && ph.title < dk.title, JSON.stringify({ ph, dk }));
  ok('phone: form fields stay at least 16 px (no zoom on iPhone)', ph.inp >= 16, JSON.stringify(ph));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed');
  process.exit(fail ? 1 : 0);
})();
