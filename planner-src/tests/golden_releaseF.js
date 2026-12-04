// Release F golden cases (5 Dec 2026): card data sweep. node tests/golden_releaseF.js [core.b.js]
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const { ENG, CARDS, CATS } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS};')();
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const C = id => CARDS.find(c => c.id === id);
const st = (id, sp) => ENG.stack(cfg(sp, { held: [id] }), [id]);
// Emeralde Private Metal: government payments earn nothing; utilities keep their own 1,000-point cap
{ const r = st('epm', { govt: 20000 }); t('Emeralde Private: government payments earn nothing', r.per[0].earn === 0, r.per[0].earn); }
{ const a = st('epm', { utilities: 50000 }), b = st('epm', { utilities: 50000, govt: 50000 }); t('Emeralde Private: government spend no longer eats the utilities cap', b.per[0].earn === a.per[0].earn && a.per[0].earn > 0, [a.per[0].earn, b.per[0].earn]); }
// Jupiter Edge+: markup now from the key fact statement, not a guess
t('Jupiter Edge+: 3.5% + GST markup, not flagged as a guess', C('jupiteredge').fx === 4.13 && !C('jupiteredge').fxGuess, C('jupiteredge').fxGuess);
// IndianOil Axis Premium waiver ₹30,000 from Axis's product page
t('IndianOil Axis Premium: fee waived at ₹30,000', C('axisioilprem').waiver === 30000, C('axisioilprem').waiver);
// Abroad rules confirmed in writing
for (const id of ['tataneu', 'simplyclick', 'simplysave']) t(id + ': abroad earn now from written terms', C(id).intlSrc === 'terms' && !C(id).notes.some(n => /^Spends abroad: assumed/.test(n)), C(id).intlSrc);
// every card checked today has a source and a valid date
const today = CARDS.filter(c => c.checked === '2026-12-05');
t('Cards checked 5 Dec 2026 all have a source link', today.length >= 9 && today.every(c => /^https:\/\//.test(c.source || '')), today.length);
t('Every checked date is a real date', CARDS.filter(c => c.checked).every(c => !isNaN(new Date(c.checked + 'T00:00:00'))), null);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
