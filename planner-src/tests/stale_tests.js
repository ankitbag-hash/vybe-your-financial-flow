// Release S2: after a release, a returning browser starts on the previous build at once and fetches the new one for next time.
// Synthetic plan only. PORT=8790 node tests/stale_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state; st.held = ['millennia']; st.onb = true;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + d : '')); };
(async () => {
 const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage(); const errs = [];
 p.on('pageerror', e => errs.push(String(e)));
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4000);
 // pretend the cached runtime came from an earlier release
 const moved = await p.evaluate(async () => { const c = await caches.open('vm-rt'); const ks = await c.keys(); if (ks.length !== 1) return 'keys ' + ks.length; const r = await c.match(ks[0]); await c.put('/creditcardplanner/__rt/2026-01-01.1', new Response(await r.text(), { headers: { 'content-type': 'text/javascript', 'x-vm-shell': r.headers.get('x-vm-shell') || '' } })); await c.delete(ks[0]); return 'ok'; });
 ok('STALE-0 cache entry moved to an older build', moved === 'ok', moved);
 let rt = 0; p.on('request', r => { if (/card-planner\/runtime/.test(r.url())) rt++; });
 const t0 = Date.now(); await p.reload(); await p.waitForFunction(() => !document.body.classList.contains('booting') && document.querySelector('.hx-big, .hero, [data-tab]'), null, { timeout: 15000 }).catch(() => {});
 const ms = Date.now() - t0;
 ok('STALE-1 planner starts from the older build', await p.evaluate(() => !document.body.classList.contains('booting')), ms + ' ms');
 await p.waitForTimeout(4000);
 ok('STALE-2 the new build is fetched in the background', rt >= 1, rt + ' runtime requests');
 const note = await p.evaluate(() => { const n = document.getElementById('vmNew'); return n ? n.innerText.replace(/\s+/g, ' ') : ''; });
 ok('STALE-2b a quiet note offers the newer version (OQ20)', /newer version of the planner is ready/.test(note) && /Reload/.test(note), note);
 const keys = await p.evaluate(async () => (await (await caches.open('vm-rt')).keys()).map(k => new URL(k.url).pathname));
 const build = await p.evaluate(() => document.querySelector('meta[name="vm-build"]').content);
 ok('STALE-3 cache now holds only the new build', keys.length === 1 && keys[0].endsWith(build), keys.join());
 // a runtime from a page with a different shell number is not used
 await p.evaluate(async () => { const c = await caches.open('vm-rt'); const ks = await c.keys(); const r = await c.match(ks[0]); await c.put('/creditcardplanner/__rt/2026-01-01.1', new Response(await r.text(), { headers: { 'content-type': 'text/javascript', 'x-vm-shell': '0' } })); await c.delete(ks[0]); });
 rt = 0; await p.reload(); await p.waitForTimeout(5000);
 ok('STALE-4 an older build for a different page layout is skipped and the new one loads', rt >= 1 && await p.evaluate(() => !document.body.classList.contains('booting')), rt + ' runtime requests');
 ok('STALE-5 no errors', !errs.length, errs.join(' | ').slice(0, 200));
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
