// 10 Dec: no visitor ever runs an earlier build. A runtime kept from an older release is never started; the new one is
// fetched first. A tab left open across a release learns of it from /creditcardplanner/version.json.
// Synthetic plan only. PORT=8790 node tests/stale_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || ('http://127.0.0.1:' + (process.env.PORT || 8790));
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state; st.held = ['millennia']; st.onb = true;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + d : '')); };
const ready = p => p.waitForFunction(() => !document.body.classList.contains('booting') && document.querySelector('.hx-big, .hero, [data-tab]'), null, { timeout: 20000 }).catch(() => {});
(async () => {
 const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage(); const errs = [];
 p.on('pageerror', e => errs.push(String(e)));
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 await p.goto(BASE + '/creditcardplanner/#home'); await ready(p); await p.waitForTimeout(1500);
 const build = await p.evaluate(() => document.querySelector('meta[name="vm-build"]').content);
 // an older release's runtime, made recognisable: if it ever ran it would leave a mark
 const put = await p.evaluate(async () => { const c = await caches.open('vm-rt'); const ks = await c.keys(); for (const k of ks) await c.delete(k);
   await c.put('/creditcardplanner/__rt/old-2026-01-01.1', new Response('window.__OLD_RAN=1', { headers: { 'content-type': 'text/javascript', 'x-vm-shell': document.querySelector('meta[name="vm-shell"]').content } })); return (await c.keys()).length; });
 ok('STALE-0 only an older build is kept', put === 1);
 let rt = 0; p.on('request', r => { if (/card-planner\/runtime/.test(r.url())) rt++; });
 await p.reload(); await ready(p);
 ok('STALE-1 the older build never runs', await p.evaluate(() => !window.__OLD_RAN));
 ok('STALE-2 the new build is fetched before the planner starts', rt >= 1 && await p.evaluate(() => !document.body.classList.contains('booting')), rt + ' runtime requests');
 // the runtime is written to the device after it starts; give a slow connection time to finish
 for (let i = 0; i < 30; i++) { const ks = await p.evaluate(async () => (await (await caches.open('vm-rt')).keys()).map(k => k.url)); if (ks.length === 1 && !ks[0].includes('old-')) break; await p.waitForTimeout(500); }
 const keys = await p.evaluate(async () => (await (await caches.open('vm-rt')).keys()).map(k => new URL(k.url).pathname));
 ok('STALE-3 the device now keeps only the current build', keys.length === 1 && keys[0].endsWith(build), keys.join());
 // exact match: starts from this device, with no second download
 rt = 0; await p.reload(); await ready(p); await p.waitForTimeout(6000);
 ok('STALE-4 same build: starts from this device with no runtime download', rt === 0, rt + ' runtime requests');
 const vj = await (await p.request.get(BASE + '/creditcardplanner/version.json')).json().catch(() => null);
 ok('STALE-5 version.json names the live build', vj && vj.build === build, JSON.stringify(vj));
 // open tab across a release: the server now names a different build
 await p.route('**/creditcardplanner/version.json', r => r.fulfill({ status: 200, contentType: 'application/json', body: '{"build":"newer-2099-01-01.1"}' }));
 // typing in a field: no automatic reload, a note instead
 await p.evaluate(() => { const i = document.createElement('input'); i.id = 'tmpI'; i.value = 'typing'; document.body.appendChild(i); i.focus(); window.__keep = 1; window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
 await p.waitForTimeout(1500);
 const note = await p.evaluate(() => ({ keep: window.__keep, n: (document.getElementById('vmNew') || {}).innerText || '' }));
 ok('STALE-6 busy tab: stays put and offers the newer version', note.keep === 1 && /newer version of the planner is ready/.test(note.n) && /Reload/.test(note.n), note.n.replace(/\s+/g, ' '));
 // nothing in progress, back after a long time away: reloads itself once
 await p.reload(); await ready(p);
 const nav = p.waitForNavigation({ timeout: 8000 }).then(() => true, () => false);
 await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
 ok('STALE-7 idle tab back after a long time: reloads to the new build', await nav);
 await ready(p);
 const nav2 = p.waitForNavigation({ timeout: 5000 }).then(() => true, () => false);
 await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
 const looped = await nav2;
 ok('STALE-8 never more than one automatic reload per build (no loop)', !looped && await p.evaluate(() => !!document.getElementById('vmNew')));
 ok('STALE-9 no errors', !errs.length, errs.join(' | ').slice(0, 200));
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
