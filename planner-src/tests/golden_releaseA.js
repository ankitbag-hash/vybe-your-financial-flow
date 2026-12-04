// Release A golden cases (4 Dec 2026), hand-calculated from issuer terms. node tests/golden_releaseA.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function(src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
function hold(ids, spend, extra) {
  const st = JSON.parse(JSON.stringify(base));
  st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend);
  st.held = ids; st.mode = 'around'; st.max = ids.length; Object.assign(st, extra || {});
  const f = JSON.parse(JSON.stringify(ENG.search(JSON.parse(JSON.stringify(st)))));
  return ENG.assemble(st, f).best;
}
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const net = (ids, spend, extra, id) => { const b = hold(ids, spend, extra); const p = b.per.find(p => p.c.id === (id || ids[0])); return p ? p.net : null; };
const near = (a, b) => a !== null && Math.abs(a - b) < 0.5;
// HSBC Live+: 10% to the ₹1,200 monthly cap, nothing more in 10% categories; ₹2.4L/yr clears the "more than ₹2L" waiver
let v = net(['liveplus'], { grocery: 20000 }); t('Live+ ₹20k/mo groceries = ₹14,400/yr', near(v, 14400), v);
v = net(['liveplus'], { grocery: 20000, hotels: 15000 }); t('Live+ groceries ₹20k + hotels ₹15k = ₹14,400 + ₹2,700', near(v, 17100), v);
// SC Ultimate: 5 pts/₹150 at ₹1 = ₹12,000; + 5,000 renewal points − ₹5,900 fee
v = net(['scultimate'], { online: 30000 }); t('SC Ultimate ₹30k/mo online = ₹11,100/yr', near(v, 11100), v);
// Scapia: no coins abroad, no markup
v = net(['scapia'], { intl: 50000 }); t('Scapia ₹50k/mo abroad = ₹0', near(v, 0), v);
v = net(['scapia'], { offline: 10000 }); t('Scapia ₹10k/mo offline = 2% = ₹2,400/yr', near(v, 2400), v);
// HDFC Millennia: 5% up to 1,000 CashPoints, nothing beyond on the named brands; ₹3.6L clears the ₹1L waiver
v = net(['millennia'], { amazon: 30000 }); t('Millennia ₹30k/mo Amazon = ₹12,000/yr', near(v, 12000), v);
v = net(['millennia'], { amazon: 20000, offline: 10000 }); t('Millennia Amazon ₹20k + offline ₹10k = ₹12,000 + ₹1,200', near(v, 13200), v);
// Held card under ₹6,000 a year keeps its real value
v = net(['amazonpay'], { amazon: 450 }, { prime: true }); t('Amazon Pay ₹450/mo Prime = ₹270/yr (held)', near(v, 270), v);
v = net(['amazonpay'], { amazon: 500 }, { prime: true }); t('Amazon Pay ₹500/mo Prime = ₹300/yr', near(v, 300), v);
// Fee cap includes GST
const cfg = c => Object.assign(JSON.parse(JSON.stringify(base)), { held: [], feeCap: c });
const C = id => CARDS.find(c => c.id === id);
t('₹999 Live+ excluded by a ₹1,000 cap (₹1,179 with GST)', !ENG.eligible(cfg(1000), C('liveplus')), true);
t('₹999 Live+ allowed by a ₹1,180 cap', ENG.eligible(cfg(1180), C('liveplus')), false);
t('held card ignores the fee cap', ENG.eligible(Object.assign(cfg(100), { held: ['liveplus'] }), C('liveplus')), false);
// Waiver shortfall note
const fee = ENG.feeCalc({ ltf: {} }, C('ace'), 4800);
t('ACE note says ₹1.95L short', /₹1\.95L short of the ₹2L waiver/.test(fee.note || ''), fee.note);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
