// Before/after diff on fixed synthetic profiles. node tests/diff_profiles.js old_core.js new_core.js [n]
const fs = require('fs');
const load = f => new Function(fs.readFileSync(f, 'utf8') + ';return {ENG,CARDS,CATS};')();
const A = load(process.argv[2]), B = load(process.argv[3]), N = +process.argv[4] || 400;
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
let seed = 20261204; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const ids = A.CARDS.filter(c => !c.directoryOnly && c.status !== 'paused').map(c => c.id).filter(id => B.CARDS.some(c => c.id === id));
const cats = A.CATS.map(c => c.id);
function run(L, st) { const f = JSON.parse(JSON.stringify(L.ENG.search(JSON.parse(JSON.stringify(st))))); return L.ENG.assemble(st, f).best; }
const moves = [], why = {};
for (let i = 0; i < N; i++) {
  const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(cats.map(c => [c, 0]));
  const k = 3 + Math.floor(rnd() * 8); for (let j = 0; j < k; j++) st.spend[cats[Math.floor(rnd() * cats.length)]] += Math.round(rnd() * 25) * 1000;
  const h = new Set(); const m = 1 + Math.floor(rnd() * 3); while (h.size < m) h.add(ids[Math.floor(rnd() * ids.length)]);
  st.held = [...h]; st.mode = 'around'; st.max = st.held.length; st.prime = rnd() < .5;
  const a = run(A, st), b = run(B, st);
  for (const p of b.per) { const q = a.per.find(x => x.c.id === p.c.id); const d = p.net - (q ? q.net : 0);
    if (Math.abs(d) > 100) { moves.push({ i, card: p.c.id, from: Math.round(q ? q.net : 0), to: Math.round(p.net), spend: Object.fromEntries(Object.entries(st.spend).filter(e => e[1])) }); why[p.c.id] = (why[p.c.id] || 0) + 1; } }
}
console.log('profiles', N, 'card-level moves > ₹100:', moves.length); console.log('by card', JSON.stringify(why));
console.log(moves.slice(0, +process.env.SHOW || 12).map(m => JSON.stringify(m)).join('\n'));
