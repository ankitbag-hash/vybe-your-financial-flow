// Release E golden cases (5 Dec 2026): new cards. node tests/golden_releaseE.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 2);
const st = (id, sp) => ENG.stack(cfg(sp, { held: [id] }), [id]);
// Kotak Cashback+: 5%/3% share 750 points a cycle; 0.5% elsewhere; ₹750 + GST waived at ₹2L
{ const r = st('kotakcbplus', { swiggy: 10000, zomato: 5000, fuel: 5000, offline: 20000 }); t('Kotak Cashback+: 750 × 12 + 0.5% of ₹2.4L = ₹10,200, fee waived', near(r.net, 10200) && r.per[0].waived, r.net); }
{ const r = st('kotakcbplus', { swiggy: 5000, offline: 5000 }); t('Kotak Cashback+ under ₹2L: 3,000 + 300 − 885 = ₹2,415', near(r.net, 2415), r.net); }
{ const r = st('kotakcbplus', { rent: 20000, utilities: 5000, insurance: 3000 }); t('Kotak Cashback+: rent, utilities and insurance earn nothing', r.per[0].earn === 0, r.per[0].earn); }
// BOBCARD Cashback: 5% online up to ₹1,500 a month, 1% else, ₹499 + GST with no waiver
{ const r = st('bobcashback', { online: 20000, offline: 10000 }); t('BOBCARD Cashback: 12,000 + 1,200 − 589 = ₹12,611', near(r.net, 12611), r.net); }
{ const r = st('bobcashback', { online: 40000 }); t('BOBCARD Cashback: online capped at ₹1,500 a month → ₹17,411', near(r.net, 17411), r.net); }
{ const r = st('bobcashback', { fuel: 10000 }); t('BOBCARD Cashback: fuel earns nothing', r.per[0].earn === 0, r.per[0].earn); }
{ const p = ENG.spendPlan(cfg({ offline: 99 }, { oneOff: true }), { offline: 'bobcashback' }).by.offline; t('BOBCARD Cashback: a ₹99 purchase earns nothing', !(p.val > 0), p.val); }
// IDFC FIRST Wealth: same earn as Select at ₹0.25 a point, 0% forex, lifetime free
{ const r = st('idfcwealth', { dining: 10000, offline: 20000 }); t('FIRST Wealth: 10X dining + 3X other = ₹2,400 a year', near(r.net, 2400), r.net); }
{ const r = st('idfcwealth', { intl: 20000 }); t('FIRST Wealth: ₹20k/mo abroad at 10X (12,000 points × ₹0.25) and 0% = ₹3,000', near(r.net, 3000), r.net); }
// FIRST Wealth needs ₹36L income
{ const w = CARDS.find(c => c.id === 'idfcwealth'), a = cfg({}, { elig: { inc: 20, work: 's' } }), b = cfg({}, { elig: { inc: 40, work: 's' } });
  t('FIRST Wealth is not suggested at ₹20L income, is at ₹40L', !ENG.eligible(a, w) && ENG.eligible(b, w), [ENG.eligible(a, w), ENG.eligible(b, w)]); }
// Each new card has a source, a checked date and an abroad rule
for (const id of ['kotakcbplus', 'bobcashback', 'idfcwealth']) { const c = CARDS.find(x => x.id === id); t(id + ' has source, checked date and abroad rule', !!(c && c.source && c.checked && c.r.intl), c && { s: c.source, ch: c.checked }); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
