// Release F1 golden cases (8 Dec 2026): new cards from issuer pages. node tests/golden_releaseF1.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS, DIRECTORY, LOUNGES, REDEEM } = new Function('const VM_TODAY="2026-12-08";' + src + ';return {ENG,CARDS,CATS,DIRECTORY,LOUNGES,REDEEM};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 3);
const st = (id, sp) => ENG.stack(cfg(sp, { held: [id] }), [id]);
// IndusInd Tiger: yearly slabs spread over months; lifetime free
{ const r = st('tiger', { offline: 20000 }); t('Tiger ₹20k a month: (33 + 93) × 12 = ₹1,520', near(r.net, 1520), r.net); }
{ const r = st('tiger', { offline: 50000 }); t('Tiger ₹6L a year: ₹8,000 (IndusInd\'s own example)', near(r.net, 8000), r.net); }
{ const r = st('tiger', { fuel: 10000, rent: 10000 }); t('Tiger: fuel and rent earn nothing', r.per[0].earn === 0, r.per[0].earn); }
// IDFC FIRST Ashva: 5X to ₹20,000 a cycle, 10X above
{ const a = st('ashva', { offline: 20000 }).per[0].earn, b = st('ashva', { offline: 30000 }).per[0].earn; t('Ashva: ₹30k earns twice ₹20k (10X on the extra ₹10k)', near(b / a, 2, .01), [a, b]); }
{ const r = st('ashva', { fuel: 20000 }); t('Ashva: fuel earns nothing', r.per[0].earn === 0, r.per[0].earn); }
// IDFC FIRST Hello Cashback
{ const r = st('hellocb', { online: 20000 }); t('Hello Cashback ₹20k online: (300 + 500) × 12 = ₹9,600, fee waived', near(r.net, 9600) && r.per[0].waived, r.net); }
{ const r = st('hellocb', { online: 40000 }); t('Hello Cashback: online capped at ₹1,000 a cycle → ₹12,000', near(r.net, 12000), r.net); }
{ const r = st('hellocb', { offline: 60000 }); t('Hello Cashback: 1% spends capped at ₹500 a cycle → ₹6,000', near(r.net, 6000), r.net); }
// Google Pay Flex SBI Card
{ const r = st('gpayflex', { offline: 40000 }); t('GPay Flex ₹40k: (60 + 120 + 160) × 12 = ₹4,080, fee waived', near(r.net, 4080) && r.per[0].waived, r.net); }
{ const r = st('gpayflex', { offline: 200000 }); t('GPay Flex: 1,500 Stars a cycle cap → ₹18,000', near(r.net, 18000), r.net); }
// Kotak Cashback+ Prime
{ const r = st('kotakcbprime', { swiggy: 10000, offline: 10000 }); t('Cashback+ Prime: 500 × 12 + 0.5% of ₹1.2L = ₹6,600, fee waived', near(r.net, 6600) && r.per[0].waived, r.net); }
{ const r = st('kotakcbprime', { rent: 20000, utilities: 5000 }); t('Cashback+ Prime: rent and utilities earn nothing', r.per[0].earn === 0, r.per[0].earn); }
// RBL LUMIÈRE: 2% at ₹1 a point, ₹50,000 + GST
{ const r = st('lumiere', { offline: 100000 }); t('LUMIÈRE ₹1L a month: 24,000 − 59,000 = −₹35,000', near(r.net, -35000), r.net); }
// Every new scored card has a source, a checked date and an abroad rule; catalogue cards are not scored
for (const id of ['tiger', 'ashva', 'wowblack', 'hellocb', 'gpayflex', 'kotakcbprime', 'lumiere']) { const c = CARDS.find(x => x.id === id); t(id + ' has source, checked date and abroad rule', !!(c && c.source && c.checked === '2026-12-08' && c.r.intl), c && c.id); }
for (const id of ['paytmau', 'nexteria']) { const c = DIRECTORY.find(x => x.id === id); t(id + ' is in the catalogue, not scored', !!(c && c.directoryOnly && !CARDS.some(x => x.id === id)), id); }
t('New point currencies have redemption rows', REDEEM.idfcAs && REDEEM.rblLum, Object.keys(REDEEM).length);
t('Lounge rows for Tiger, Ashva, WOW! Black and LUMIÈRE', ['tiger', 'ashva', 'wowblack', 'lumiere'].every(id => LOUNGES.some(l => l.card === id)));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
