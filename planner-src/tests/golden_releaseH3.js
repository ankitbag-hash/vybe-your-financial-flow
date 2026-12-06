// Release H3 golden cases (5 Dec 2026): typical payment size (opts.ticket) for everyday spends.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const earn = (id, sp, ticket) => { const s = cfg(sp, { held: [id], opts: ticket ? { ticket } : {} }); return ENG.stack(s, [id]).per[0].earn; };
// Infinia dining earns per ₹150: ₹200 payments earn on ₹150 of each, i.e. 75%
{ const a = earn('infinia', { dining: 6000 }), b = earn('infinia', { dining: 6000 }, 200); t('Infinia dining at ₹200 payments earns 75% of the unrounded figure', Math.abs(b - .75 * a) < 1, [a, b]); }
// ₹300 payments are two whole ₹150 blocks: no loss
{ const a = earn('infinia', { dining: 6000 }), b = earn('infinia', { dining: 6000 }, 300); t('Infinia dining at ₹300 payments loses nothing', Math.abs(b - a) < 1, [a, b]); }
// Rent is not an everyday spend: unaffected
{ const a = earn('infinia', { insurance: 20000 }), b = earn('infinia', { insurance: 20000 }, 200); t('Insurance (not an everyday spend) is unaffected', Math.abs(b - a) < 1, [a, b]); }
// Swiggy HDFC: 10% needs a ₹249 order; at ₹200 orders only the 1% rule applies
{ const a = earn('swiggy', { swiggy: 3000 }), b = earn('swiggy', { swiggy: 3000 }, 200); t('Swiggy HDFC: ₹200 orders drop from 10% to 1%', a > 3000 && Math.abs(b - 360) < 1, [a, b]); }
// Cashback card without "per ₹N" blocks is unaffected
{ const a = earn('sbicb', { online: 10000 }), b = earn('sbicb', { online: 10000 }, 200); t('SBI Cashback (no blocks) is unaffected', Math.abs(b - a) < 1, [a, b]); }
// No ticket set: identical to before
{ const s = cfg({ dining: 6000 }, { held: ['infinia'] }); t('No ticket set: same as no option', ENG.stack(s, ['infinia']).per[0].earn === earn('infinia', { dining: 6000 }), 0); }
// Quarterly milestones: SBI PRIME pays ₹1,000 for each quarter with ₹50,000 spend. ₹10,000 a month (₹30,000 a quarter)
// misses every quarter; adding a ₹40,000 once-a-year purchase lifts one quarter to ₹70,000, so one voucher (₹1,000)
{ const s = cfg({ online: 10000 }, { held: ['sbiprime'] }), r0 = ENG.stack(s, ['sbiprime']).per[0];
  const s2 = cfg({ online: 10000, electronics: 40000 / 12 }, { held: ['sbiprime'] }), r1 = ENG.stack(s2, ['sbiprime']).per[0];
  const q = x => x.ms.hit.filter(m => /Pizza/.test(m.label)).reduce((a, m) => a + m.v, 0);
  t('SBI PRIME ₹10k a month: no quarterly voucher', q(r0) === 0, r0.ms.hit);
  t('SBI PRIME + ₹40k once a year: one quarter, ₹1,000', q(r1) === 1000, r1.ms.hit); }
// Even spend above the bar still earns all four quarters
{ const r = ENG.stack(cfg({ online: 20000 }, { held: ['sbiprime'] }), ['sbiprime']).per[0]; t('SBI PRIME ₹20k a month: all four quarters (₹4,000)', r.ms.hit.filter(m => /Pizza/.test(m.label)).reduce((a, m) => a + m.v, 0) === 4000, r.ms.hit); }
// A lump too small to lift a quarter changes nothing
{ const r = ENG.stack(cfg({ online: 10000, electronics: 10000 / 12 }, { held: ['sbiprime'] }), ['sbiprime']).per[0]; t('SBI PRIME + ₹10k once a year: still no voucher', !r.ms.hit.some(m => /Pizza/.test(m.label)), r.ms.hit); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
