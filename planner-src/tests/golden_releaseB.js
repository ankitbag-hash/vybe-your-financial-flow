// Release B golden cases (4 Dec 2026). node tests/golden_releaseB.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const load = day => new Function((day ? 'const VM_TODAY=' + JSON.stringify(day) + ';' : '') + src + ';return {ENG,CARDS,CATS};')();
const { ENG, CARDS, CATS } = load();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const C = id => CARDS.find(c => c.id === id);
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
// B1 dated terms: HSBC RuPay Cashback 0% forex to 31 Jan 2027, 3.5% + GST from 1 Feb 2027
{ const a = load('2027-01-31'), b = load('2027-02-01');
  t('RuPay Cashback forex 0 on 31 Jan 2027', a.CARDS.find(c => c.id === 'rupaycb').fx === 0 && a.ENG.datedKey() === '', a.ENG.datedKey());
  // 11 Dec (E3, Ankit): offers are assumed to continue, so the 0% stays after 31 Jan
  // 12 Dec (E3, Ankit): RuPay Cashback's 0% ends on its stated date again
  t('RuPay Cashback forex 4.13 from 1 Feb 2027, with a cache key', b.CARDS.find(c => c.id === 'rupaycb').fx === 4.13 && /rupaycb@2027-02-01/.test(b.ENG.datedKey()), b.ENG.datedKey()); }
// B9 ACE: fee waived only on spend greater than ₹2L (Axis page)
{ const c = C('ace'), k = { ltf: {} };
  t('ACE fee charged at exactly ₹2,00,000', !ENG.feeCalc(k, c, 200000).waived, ENG.feeCalc(k, c, 200000));
  t('ACE fee waived at ₹2,00,001', ENG.feeCalc(k, c, 200001).waived, ENG.feeCalc(k, c, 200001)); }
// B3 Airtel Axis: breakdown and yearly total use the same base-linked caps (Axis terms from 12 Apr 2026)
for (const [sp, want] of [[{ telecom: 1000, utilities: 1000 }, 0], [{ telecom: 1000, utilities: 1000, offline: 5000 }, 2400], [{ telecom: 2000, utilities: 2000, offline: 20000 }, 9600]]) {
  const st = cfg(sp, { held: ['airtelaxis'], max: 1, mode: 'around' });
  const r = ENG.stack(st, ['airtelaxis']).per[0].earn;
  const pl = Object.values(ENG.spendPlan(st, Object.fromEntries(Object.keys(sp).map(k => [k, 'airtelaxis']))).by).reduce((a, b) => a + (b.val || 0), 0) * 12;
  t(`Airtel Axis ${JSON.stringify(sp)}: total ₹${want}, breakdown matches`, Math.abs(r - want) < 1 && Math.abs(pl - want) < 1, { stack: r, plan: pl });
}
// B2 crossing a fee waiver counts the renewal points given up (Infinia ₹10L waiver)
{ const c = C('infinia'), st = cfg({}, { held: ['infinia'] }), x = ENG.crossing(st, c, 950000, 60000), fee = ENG.feeCalc(st, c, 0);
  t('Infinia waiver crossing = fee with GST − renewal points', Math.abs(x.v - (fee.fee - fee.renew)) < 1 && fee.renew > 0 && x.t.some(s => /fee waiver/.test(s)), { x, fee });
  const y = ENG.crossing(st, c, 100000, 10000); t('No crossing, no value', Math.abs(y.v) < 1 && !y.t.length, y); }
// B4 milestone reached with under 3% headroom is flagged
{ const m = ENG.msCalc(cfg(), C('millennia'), 400000); t('Millennia ₹4L exactly: milestone flagged as just reached', m.hit.length && m.hit[0].edge === true, m.hit);
  const n = ENG.msCalc(cfg(), C('millennia'), 450000); t('Millennia ₹4.5L: not flagged', n.hit.length && n.hit[0].edge === false, n.hit); }
// B6 search is bounded by evaluations, so the same inputs give the same answer
{ const st = cfg({ amazon: 30000, swiggy: 6000, dining: 8000, grocery: 10000, utilities: 5000, fuel: 4000, offline: 20000, flights: 10000, hotels: 8000, intl: 15000 }, { held: [], mode: 'scratch', max: 4 });
  const run = () => { const w = { keep: 60, beam: 120, push: 12, refine: 2, iters: 2, evals: 60, hard: 4000, top: 60 }; const f = ENG.search(Object.assign(JSON.parse(JSON.stringify(st)), { __w: w })); return f.sList.slice(0, 3).map(e => e.ids.join('+') + '=' + Math.round(e.net)).join(' | '); };
  const a = run(), b = run(); t('same search twice gives the same top three', a === b, [a, b]); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
