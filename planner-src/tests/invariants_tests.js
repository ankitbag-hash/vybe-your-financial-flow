// E9 (Ankit, 12 Dec): engine invariants in the release gate. node tests/invariants_tests.js
// 1. Adding a free card never lowers a plan. 2. Adding a paid card never lowers it by more than its own fee plus the
// waivers the held cards could miss once spend moves (their fees). Wallets start with at least one card: with none, nothing is paid.
// 3. Dated rules switch on their day (RuPay Cashback 0% markup ends 31 Jan 2027).
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../core.b.js', 'utf8');
const load = d => new Function('const VM_TODAY="' + d + '";' + src + ';return {ENG,CARDS,CATS};')();
const { ENG, CARDS, CATS } = load('2026-12-12');
const base = JSON.parse(fs.readFileSync(__dirname + '/../audit/runtime.json')).state;
let pass = 0, fail = 0; const t = (n, c, d) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c ? '' : '  ' + JSON.stringify(d).slice(0, 300))); };
const zero = Object.fromEntries(CATS.map(c => [c.id, 0]));
const SP = {
  everyday: { amazon: 8000, swiggy: 6000, grocery: 12000, utilities: 4000, offline: 15000, upi: 8000, fuel: 4000 },
  traveller: { flights: 25000, hotels: 15000, intl: 30000, dining: 10000, online: 15000 },
  online: { amazon: 20000, flipkart: 15000, online: 20000, electronics: 10000, swiggy: 8000 },
  bills: { rent: 40000, education: 15000, insurance: 5000, utilities: 6000, telecom: 2000, offline: 10000 },
};
const W = [['sbicb'], ['infinia', 'amazonpay'], ['liveplus', 'travelone', 'millennia']];
const pool = CARDS.filter(c => !c.directoryOnly && c.status === 'open');
const T0 = Date.now(); let worstFree = 0, worstPaid = 0, n = 0; const bad = [];
for (const [pn, sp] of Object.entries(SP)) for (const w0 of W) {
  const w = w0.filter(id => CARDS.some(c => c.id === id));
  const st = Object.assign(JSON.parse(JSON.stringify(base)), { held: w, spend: Object.assign({}, zero, sp), gates: {} });
  const r0 = ENG.scorer(st), r = r0.full || r0, b0 = r(w), heldFees = w.reduce((a, id) => { const x = CARDS.find(c => c.id === id); return a + (x && !x.relWaived ? 1.18 * (+x.fee || 0) : 0); }, 0);
  for (const c of pool) {
    if (w.includes(c.id)) continue;
    const d = r(w.concat(c.id)) - b0, fee = c.relWaived ? 0 : 1.18 * (+c.fee || 0); n++;
    if (!c.fee) { worstFree = Math.min(worstFree, d); if (d < -1) bad.push(['free', pn, w.join('+'), c.id, Math.round(d)]); }
    else { worstPaid = Math.min(worstPaid, d + fee); if (d < -fee - heldFees - 1) bad.push(['paid', pn, w.join('+'), c.id, Math.round(d), Math.round(fee)]); }
  }
}
t(`adding a free card never lowers the plan (${n} checks, ${Math.round((Date.now() - T0) / 1000)} s)`, !bad.some(b => b[0] === 'free'), bad.filter(b => b[0] === 'free').slice(0, 5));
t('adding a paid card never costs more than its fee', !bad.some(b => b[0] === 'paid'), bad.filter(b => b[0] === 'paid').slice(0, 5));
// dated rules
{ const a = load('2027-01-31'), b = load('2027-02-01'); a.ENG.datedKey(); b.ENG.datedKey();
  t('dated rule: RuPay Cashback 0% markup on 31 Jan 2027', a.CARDS.find(c => c.id === 'rupaycb').fx === 0);
  t('dated rule: 3.5% + GST from 1 Feb 2027, in the cache key', b.CARDS.find(c => c.id === 'rupaycb').fx === 4.13 && /rupaycb@2027-02-01/.test(b.ENG.datedKey()), b.ENG.datedKey()); }
// E8: every live card has a rule for spending abroad (markup counted)
t('every card counts its markup abroad', CARDS.filter(c => !c.directoryOnly && c.fx != null).every(c => c.r.intl && c.r.intl.length));
// E5: dual-network cards earn on UPI only when marked RuPay
{ const st = Object.assign(JSON.parse(JSON.stringify(base)), { held: ['millennia'], spend: Object.assign({}, zero, { upi: 10000 }), opts: {} });
  const v0 = ENG.spendPlan(st, { upi: 'millennia' }).by.upi.val, v1 = ENG.spendPlan(Object.assign({}, st, { opts: { rupay_millennia: true } }), { upi: 'millennia' }).by.upi.val;
  t('E5 Millennia earns on UPI only as RuPay', v0 <= 0 && v1 > 0, { v0, v1 }); }
// D18 (Ankit, 12 Dec): every scored card carries the date its terms were last checked. The nine below are waiting
// for a re-check; the list may only shrink, and a new card without a date fails the build.
{ const PENDING = ['bizblack', 'scapia', 'samsungaxissig', 'amexpt', 'amexmrcc', 'amexgold', 'burgprivate', 'auixigo', 'powermiles'];
  const miss = CARDS.filter(c => !c.directoryOnly && !c.checked).map(c => c.id), extra = miss.filter(id => !PENDING.includes(id));
  const ok = CARDS.filter(c => c.checked).every(c => /^20\d\d-\d\d-\d\d$/.test(String(c.checked)));
  t('D18 every scored card has a checked date (only the 9 known pending)', !extra.length && ok, { extra }); }
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
