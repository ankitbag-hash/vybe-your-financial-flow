// Release F2 golden cases (5 Dec 2026): guessed markups and assumed earn abroad, checked against issuer documents.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const C = id => CARDS.find(c => c.id === id);
const st = (id, sp) => ENG.stack(cfg(sp, { held: [id] }), [id]);
t('No card has a guessed markup any more', !CARDS.some(c => c.fxGuess), CARDS.filter(c => c.fxGuess).map(c => c.id));
t('Only 3 cards keep an unconfirmed abroad rule', CARDS.filter(c => /assumed|unclear/.test(c.intlSrc || '')).length === 3, CARDS.filter(c => /assumed|unclear/.test(c.intlSrc || '')).map(c => c.id));
t('BizPower markup is 2% + GST', C('bizpower').fx === 2.36, C('bizpower').fx);
t('Kiwi markup is 2.75% + GST', C('kiwi').fx === 3.25, C('kiwi').fx);
// Swiggy HDFC: ₹10,000 a month abroad earns 1% (₹100) inside the ₹500 cap, minus 4.13% markup
{ const r = st('swiggy', { intl: 10000 }); t('Swiggy HDFC abroad: 1% earn (₹1,200) less 4.13% markup (₹4,956)', Math.round(r.per[0].earn) === -3756, r.per[0].earn); }
// Swiggy abroad shares the 1% cap with offline: ₹40k offline + ₹20k abroad = ₹600 a month of 1% → capped at ₹500 a month = ₹6,000
{ const r = st('swiggy', { offline: 40000, intl: 20000 }); t('Swiggy HDFC: abroad shares the ₹500 1% cap (₹6,000 less ₹9,912 markup)', Math.round(r.per[0].earn) === -3912, r.per[0].earn); }
// EazyDiner: 4 points per ₹100 at ₹0.10 on groceries and abroad
{ const r = st('eazydiner', { grocery: 10000 }); t('EazyDiner groceries: 0.4% (₹480 a year on ₹10k a month)', r.per[0].earn === 480, r.per[0].earn); }
{ const r = st('eazydiner', { dining: 10000, fuel: 5000 }); t('EazyDiner: fuel still earns nothing', r.per[0].earn === st('eazydiner', { dining: 10000 }).per[0].earn, r.per[0].earn); }
t('Every card checked on 5 Dec has a source', CARDS.filter(c => c.checked === '2026-12-05').every(c => c.source), CARDS.filter(c => c.checked === '2026-12-05' && !c.source).map(c => c.id));
// F3: two fee errors fixed
t('Swiggy ORNGE renewal fee waived at ₹1.5 lakh', C('swiggyornge').waiver === 150000, C('swiggyornge').waiver);
{ const r = st('swiggyornge', { offline: 15000 }); t('Swiggy ORNGE: ₹1.8L a year clears the waiver, so no fee', !r.per[0].fee, r.per[0].fee); }
t('IDFC FIRST WOW! is lifetime free', C('idfcwow').fee === 0, C('idfcwow').fee);
t('95 or more of 104 cards carry a checked date', CARDS.filter(c => c.checked).length >= 95, CARDS.filter(c => c.checked).length);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
