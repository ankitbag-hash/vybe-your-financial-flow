// 12 Dec (evening) card-data batch: D4 NeuPass switch, D5 Mayura app travel, D6 Live+ electronics, D7 old Swiggy retired,
// D8 Axis Cashback online share, D9 IndusInd Avios ₹4L milestone. node tests/dec12c_tests.js
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-12";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../audit/runtime.json')).state;
let pass = 0, fail = 0; const t = (n, c, d) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  ' + JSON.stringify(d).slice(0, 300))); };
const zero = Object.fromEntries(CATS.map(c => [c.id, 0]));
const st = (held, sp, opts) => Object.assign(JSON.parse(JSON.stringify(base)), { held, spend: Object.assign({}, zero, sp), gates: {}, opts: Object.assign({}, base.opts || {}, opts || {}) });
const val = (id, sp, opts) => { const s = st([id], sp, opts); const r0 = ENG.scorer(s); return (r0.full || r0)([id]); };
const C = id => CARDS.find(c => c.id === id);
// D4
{ const off = val('tataneu', { grocery: 10000 }), on = val('tataneu', { grocery: 10000 }, { neupass: true });
  t('D4 NeuPass switch raises Tata Neu on BigBasket share', on > off + 100, { off, on });
  const j0 = val('tataneu', { jewel: 20000 }), j1 = val('tataneu', { jewel: 20000 }, { neupass: true });
  t('D4 NeuPass adds nothing on Tanishq', Math.abs(j1 - j0) < 1, { j0, j1 });
  const f0 = val('tataneu', { flights: 20000 }), f1 = val('tataneu', { flights: 20000 }, { neupass: true });
  t('D4 NeuPass adds nothing on flights (Air India excluded)', Math.abs(f1 - f0) < 1, { f0, f1 });
  t('D4 switch is named as Ankit asked', C('tataneu').optSwitch && C('tataneu').optSwitch.t === 'NeuPass / Tata Neu Rewards membership active'); }
// D5
{ const r = C('mayura').r.hotels[0], f = C('mayura').r.flights[0];
  t('D5 Mayura hotels 55 points per ₹150 in the app, not 60', Math.abs(r.r - 55 / 1.5) < .01 && r.pt === 1, r);
  t('D5 Mayura flights 35 points per ₹150 in the app', Math.abs(f.r - 35 / 1.5) < .01 && f.pt === 1, f);
  t('D5 bonus pool capped at 15,000 a month', C('mayura').pools.MB.cap === 15000); }
// D6
{ const e = val('liveplus', { electronics: 10000 }), a = val('liveplus', { amazon: 10000 });
  t('D6 Live+ electronics earns 10% within the ₹1,200 cap; Amazon stays 1.5%', e > a * 3, { e, a });
  t('D6 Live+ earns nothing abroad', C('liveplus').r.intl[0].r === 0); }
// D7
t('D7 old Swiggy HDFC is retired from lists', C('swiggy').retired === 1 && C('swiggy').status === 'paused');
// D8
{ const g = val('axiscash', { grocery: 20000 }), g0 = 20000 * 12 * .0075;
  t('D8 Axis Cashback grocery earns more than 0.75% (online share in tiers)', g > g0 * 1.5, { g, g0 }); }
// D9
{ const ms = C('aviosind').ms; t('D9 IndusInd Avios ₹4L milestone of 6,000', ms[0].at === 400000 && ms[0].pts === 6000 && ms.length === 3, ms);
  t('D9 meet-and-greet end date shown', /31 Dec 2026/.test(C('aviosind').perks)); }
// D15 / D23
t('D15 Sapphiro transport cap note', C('icicisapphiro').notes.some(n => /₹20,000 a month/.test(n)));
t('D23 ICICI 15 Dec notes', ['emeralde', 'icicirubyx', 'icicicoral', 'epm'].every(id => C(id).notes.some(n => /15 Dec 2026/.test(n))));
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
