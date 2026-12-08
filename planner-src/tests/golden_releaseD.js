// Release D golden cases (5 Dec 2026): engine detail. node tests/golden_releaseD.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 2);
const net = (ids, sp, ex) => ENG.stack(cfg(sp, Object.assign({ held: ids }, ex || {})), ids).net;
const fee = id => 1.18 * (CARDS.find(c => c.id === id).fee || 0);
// Kiwi Neon top-ups: tier % × eligible spend − cashback already earned (gokiwi.in/neon); ₹999 + GST membership = ₹1,179
t('Kiwi Neon ₹10k/mo Scan & Pay: 2,400 + (4,000 − 2,000) − 1,179 = ₹3,221', near(net(['kiwineon'], { upi: 10000 }), 3221), net(['kiwineon'], { upi: 10000 }));
t('Kiwi Neon ₹5k UPI + ₹5k online: 1,500 + (4,000 − 1,250) − 1,179 = ₹3,071', near(net(['kiwineon'], { upi: 5000, online: 5000 }), 3071), net(['kiwineon'], { upi: 5000, online: 5000 }));
t('Kiwi Neon ₹12.5k/mo online: 750 + (7,500 − 750) − 1,179 = ₹6,321', near(net(['kiwineon'], { online: 12500 }), 6321), net(['kiwineon'], { online: 12500 }));
// Adding a card never does worse than the better card alone minus the other card's fee
const pairs = [
  [['axiscash', 'sbicb'], { samsung: 13000, zomato: 17000, subscriptions: 14000 }],
  [['axiscash', 'sbicb'], { electronics: 13000, swiggy: 19000, utilities: 18000, telecom: 12000, insurance: 11000, ppInsurance: 6000, subscriptions: 34000 }],
  [['flipkartsbi', 'axiscash'], { flipkart: 8000, zomato: 12000, telecom: 19000, education: 24000, phonepe: 18000, offline: 6000, car: 15000 }],
  [['dcb', 'bizblack'], { intl: 19000, online: 22000, telecom: 16000 }]];
for (const [[a, b], sp] of pairs) { const ab = net([a, b], sp), lo = Math.max(net([a], sp) - fee(b), net([b], sp) - fee(a));
  t(`${a} + ${b} is at least the better card alone less the other's fee (${Math.round(lo)})`, ab >= lo - 2, { ab: Math.round(ab), lo: Math.round(lo) }); }
// One-off purchases: whole blocks and minimum orders
const one = (id, cat, amt, ex) => { const st = cfg({ [cat]: amt }, Object.assign({ oneOff: true }, ex || {})); return ENG.spendPlan(st, { [cat]: id }).by[cat]; };
t('Regalia Gold ₹199 one-off earns 0 points (5 per full ₹200)', one('regalia', 'offline', 199).lines.every(l => l.pts < 1e-9), one('regalia', 'offline', 199).lines.map(l => l.pts));
t('Regalia Gold ₹200 one-off earns 5 points', one('regalia', 'offline', 200).lines.reduce((a, l) => a + l.pts, 0) === 5, one('regalia', 'offline', 200).lines.map(l => l.pts));
t('Swiggy BLCK ₹200 Swiggy order gets 1% (₹2), a ₹300 order 10% (₹30)', near(one('swiggyblck', 'swiggy', 200, { merchant: 'swiggy' }).val, 2, .01) && near(one('swiggyblck', 'swiggy', 300, { merchant: 'swiggy' }).val, 30, .01), [one('swiggyblck', 'swiggy', 200, { merchant: 'swiggy' }).val, one('swiggyblck', 'swiggy', 300, { merchant: 'swiggy' }).val]);
t('PIXEL Play earns nothing under ₹100, ₹1.50 on ₹150', one('pixelplay', 'offline', 99).val === 0 && near(one('pixelplay', 'offline', 150).val, 1.5, .01), [one('pixelplay', 'offline', 99).val, one('pixelplay', 'offline', 150).val]);
// HDFC Global Value Programme: assumed on since Release C3 (7 Dec 2026, owner decision); the card notes say to activate it
{ const a = net(['infinia'], { intl: 50000 }), b = net(['infinia'], { intl: 50000 }, { opts: { gvp: true } });
  t('Infinia ₹50k/mo abroad: Global Value Programme counted without a tick (C3)', near(b - a, 0), { a, b }); }
// Someone holding 8 cards can keep all 8 and see what to add (max 9)
{ const held = ['infinia', 'millennia', 'amazonpay', 'ace', 'sbicb', 'swiggyblck', 'liveplus', 'kiwineon'];
  const st = cfg({ amazon: 12000, swiggy: 6000, dining: 8000, grocery: 10000, online: 15000, offline: 20000, upi: 10000, utilities: 5000 }, { held, mode: 'around', max: 9 });
  const w = { keep: 60, beam: 120, push: 12, refine: 2, iters: 2, evals: 60, hard: 30000, top: 60 };
  const f = ENG.search(Object.assign(JSON.parse(JSON.stringify(st)), { __w: w })), top = f.aList[0].ids.map(i => CARDS[i].id);
  t('8 held cards, up to 9: the best set keeps all 8', held.every(id => top.includes(id)), top); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
