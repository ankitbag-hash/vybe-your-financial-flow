// Fixed-answer engine checks tied to issuer terms (30 Nov 2026). node tests/engine_fixed.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function(src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const C = id => CARDS.find(c => c.id === id);
function hold(ids, spend, extra) {
  const st = JSON.parse(JSON.stringify(base));
  st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend);
  st.held = ids; st.mode = 'around'; st.max = ids.length; Object.assign(st, extra || {});
  const f = JSON.parse(JSON.stringify(ENG.search(JSON.parse(JSON.stringify(st)))));
  return ENG.assemble(st, f).best;
}
function scratch(spend, extra) {
  const st = JSON.parse(JSON.stringify(base));
  st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend);
  st.held = []; st.mode = 'scratch'; st.max = 3; Object.assign(st, extra || {});
  const f = JSON.parse(JSON.stringify(ENG.search(JSON.parse(JSON.stringify(st)))));
  return ENG.assemble(st, f).best;
}
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const per = (b, id) => b.per.find(p => p.c.id === id);

// 1. Tata Neu Infinity: all UPI NeuCoins share 500 a month (HDFC UPI terms)
for (const [upi, want] of [[10000, 1800], [40000, 6000], [50000, 6000], [100000, 6000]]) {
  const p = per(hold(['tataneu'], { upi }, { ltf: { tataneu: 1 } }), 'tataneu');
  t(`Tata Neu UPI ₹${upi}/month earns ₹${want}/year at most`, Math.abs(p.net - want) < 1, p.net);
}
// 2. Spend that earns nothing does not clear a fee waiver (BOB Eterna, rent excluded)
{ const p = per(hold(['eterna'], { rent: 25000, offline: 5000 }), 'eterna');
  t('BOB Eterna: rent does not count toward the ₹2.5L waiver', !p.waived && p.fee > 2900, { waived: p.waived, fee: p.fee, yr: p.yrSpend }); }
// 3. HSBC Live+ waiver is "more than ₹2 lakh"
{ const c = C('liveplus');
  const at = ENG.feeCalc({ ltf: {} }, c, 200000), above = ENG.feeCalc({ ltf: {} }, c, 200001), below = ENG.feeCalc({ ltf: {} }, c, 199999.6);
  t('Live+ fee charged at exactly ₹2,00,000', !at.waived, at);
  t('Live+ fee waived at ₹2,00,001', above.waived, above);
  t('Live+ fee charged at ₹1,99,999.6', !below.waived, below); }
// 4. Yearly amount equal to a waiver clears it despite monthly rounding
{ const c = C('eterna'); const r = ENG.feeCalc({ ltf: {} }, c, c.waiver - 0.4);
  t('Waiver equal to the threshold (rounding) clears it', r.waived, r); }
// 5. Tap-or-swipe-only drops voucher and portal routes
t('Direct-only rejects portal/voucher rules', ENG.ruleEligible({ opts: { direct: 1 } }, { r: 10, pt: 1 }, 'amazon') === false, null);
t('Default keeps portal/voucher rules', ENG.ruleEligible({ opts: {} }, { r: 10, pt: 1 }, 'amazon') === true, null);
{ const sp = { online: 15000, amazon: 8000, flipkart: 5000, dining: 6000, swiggy: 4000, grocery: 8000, flights: 6000, hotels: 4000, utilities: 5000, offline: 10000 };
  const a = scratch(sp), b = scratch(sp, { opts: { direct: 1 } });
  t('Tap-only plan is lower than the voucher plan for a heavy online spender', b.net < a.net, [a.net, b.net]); }
// 6. Eternal SBI: 10% and 5% instant discounts share one ₹2,000 monthly cap
{ const p = per(hold(['eternalsbi'], { zomato: 100000 }, { ltf: { eternalsbi: 1 } }), 'eternalsbi');
  t('Eternal SBI: Zomato and Blinkit discounts stay within ₹2,000 a month (plus 1% elsewhere ₹500)', p.net <= 2000 * 12 + 500 * 12 + 1, p.net); }
// 7. HDFC statement-cycle point ceilings from the MITC
t('Infinia ceiling 2,00,000 points a cycle', C('infinia').cycleCap === 200000, C('infinia').cycleCap);
t('Diners Black ceiling 75,000 points a cycle', C('dcb').cycleCap === 75000, C('dcb').cycleCap);
t('Regalia Gold ceiling 50,000 points a cycle', C('regalia').cycleCap === 50000, C('regalia').cycleCap);
// 8. BizPower 5X needs ₹25,000 of non-tax spend (inclusive)
t('BizPower unlock threshold is ₹25,000', C('bizpower').poolMin && C('bizpower').poolMin.BP === 25000, C('bizpower').poolMin);
// 9. SBI Cashback: jewellery earns nothing; Airtel 25% only at Airtel
t('SBI Cashback jewellery earns nothing', !(C('sbicb').r.jewel || []).some(r => r.r > 0), C('sbicb').r.jewel);
t('Airtel Axis 25% is merchant-only', C('airtelaxis').r.telecom.every(r => !(r.r >= 25) || (r.m && r.m.includes('airtel'))), C('airtelaxis').r.telecom);
console.log(pass + ' / ' + (pass + fail) + ' passed');
process.exit(fail ? 1 : 0);
