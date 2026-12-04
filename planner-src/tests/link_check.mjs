// Checks every card's source link and reports the ones that no longer open.
// Run from planner-src: node tests/link_check.mjs   (needs open internet; exits 1 if any link fails)
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../core.b.js', import.meta.url), 'utf8');
const { CARDS } = new Function(src + ';return {CARDS};')();
const links = [...new Set(CARDS.map(c => c.source).filter(Boolean))];
const bad = [];
const one = async u => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      if (r.ok) return null;
      if (method === 'GET') return r.status + (r.redirected ? ' after redirect to ' + r.url : '');
    } catch (e) { if (method === 'GET') return e.name === 'TimeoutError' ? 'timeout' : e.message; }
  }
};
for (let i = 0; i < links.length; i += 8) {
  const res = await Promise.all(links.slice(i, i + 8).map(async u => [u, await one(u)]));
  res.forEach(([u, err]) => err && bad.push([u, err, CARDS.filter(c => c.source === u).map(c => c.id).join(', ')]));
}
console.log(`${links.length} links checked, ${bad.length} failing`);
bad.forEach(([u, err, ids]) => console.log(`- ${ids}: ${err}\n  ${u}`));
process.exit(bad.length ? 1 : 0);
