// Release H2 golden cases (5 Dec 2026): first-year view = earn + milestones − joining fee with GST + welcome benefit if its condition is met.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const C = id => CARDS.find(c => c.id === id);
const fy = (id, sp, extra) => { const s = cfg(sp, Object.assign({ held: [id] }, extra || {})); const r = ENG.stack(s, [id]); return { p: r.per[0], f: ENG.firstYear(s, C(id), r.per[0]), s }; };
// SimplyCLICK: ₹500 voucher on a ₹499 + GST (₹588.82) joining fee
{ const { p, f } = fy('simplyclick', { online: 5000 }); t('SimplyCLICK: joining fee ₹588.82 with GST', Math.abs(f.join - 588.82) < .01, f.join); t('SimplyCLICK: ₹500 voucher counts (no condition)', f.ok && f.wv === 500, f); t('SimplyCLICK: first year = earn + milestones − fee + ₹500', Math.abs(f.fy - (p.earn + p.ms.value - 588.82 + 500)) < .01, f.fy); }
// Amex MRCC: first-year fee ₹1,000, 4,000 points need ₹15,000 in 90 days (₹5,000 a month is enough, ₹4,000 is not)
{ const { f } = fy('amexmrcc', { online: 5000 }); t('Amex MRCC: first-year fee is ₹1,000 + GST', Math.abs(f.join - 1180) < .01, f.join); t('Amex MRCC: ₹5,000 a month meets ₹15,000 in 90 days', f.ok, f); }
{ const { f } = fy('amexmrcc', { online: 4000 }); t('Amex MRCC: ₹4,000 a month misses the welcome condition', !f.ok && /15,000/.test(f.why), f); }
// Marriott: free night counts only if you stay at Marriott
{ const { f } = fy('marriott', { dining: 20000 }, { stays: {} }); t('Marriott: welcome night not counted without the chain tick', !f.ok && /chain/.test(f.why), f); }
// Amex Platinum: shown but never counted (condition not published)
{ const { f } = fy('amexplat', { travel: 300000 }); t('Amex Platinum: welcome gift not counted', !f.ok, f); }
// Lifetime-free mark removes the joining fee
{ const { f } = fy('simplyclick', { online: 5000 }, { ltf: { simplyclick: 1 } }); t('Marked lifetime free: no joining fee', f.join === 0, f.join); }
// Membership-only welcome (Regalia Gold) has no rupee value
{ const { f } = fy('regalia', { dining: 50000 }); t('Regalia Gold: memberships are not given a rupee value', f.wv === 0 && !f.ok, f); }
t('At least 30 cards carry a welcome benefit', CARDS.filter(c => c.wel).length >= 30, CARDS.filter(c => c.wel).length);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
