// Checks every card's source link and every dated change's source link, and reports the ones that no longer open.
// Run from planner-src: node tests/link_check.mjs   (needs open internet; exits 1 if any link is broken)
// 13 Dec issue audit (11): pages that refuse automated readers (401/403/429, or a bot challenge) are listed apart from
// broken ones. They are not counted as failures, but each needs a person to open it once a month.
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../core.b.js', import.meta.url), 'utf8');
const { CARDS, CHANGES } = new Function(src + ';return {CARDS, CHANGES};')();
const owner = {};
CARDS.forEach(c => c.source && (owner[c.source] = (owner[c.source] ? owner[c.source] + ', ' : '') + c.id));
(CHANGES || []).forEach(x => x.src && (owner[x.src] = (owner[x.src] ? owner[x.src] + ', ' : '') + 'change ' + x.d + ' ' + x.bank));
const links = Object.keys(owner);
const bad = [], blocked = [];
const BLOCK = s => s === 401 || s === 403 || s === 429 || s === 999;
const one = async u => {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      if (r.ok) return null;
      if (method === 'GET') return { s: r.status, t: r.status + (r.redirected ? ' after redirect to ' + r.url : '') };
    } catch (e) { if (method === 'GET') return { s: 0, t: e.name === 'TimeoutError' ? 'timeout' : e.message }; }
  }
};
for (let i = 0; i < links.length; i += 8) {
  const res = await Promise.all(links.slice(i, i + 8).map(async u => [u, await one(u)]));
  res.forEach(([u, err]) => err && (BLOCK(err.s) ? blocked : bad).push([u, err.t, owner[u]]));
}
console.log(`${links.length} links checked: ${bad.length} broken, ${blocked.length} refuse automated checks (open these by hand)`);
bad.forEach(([u, err, ids]) => console.log(`- BROKEN ${ids}: ${err}\n  ${u}`));
blocked.forEach(([u, err, ids]) => console.log(`- BY HAND ${ids}: ${err}\n  ${u}`));
process.exit(bad.length ? 1 : 0);
