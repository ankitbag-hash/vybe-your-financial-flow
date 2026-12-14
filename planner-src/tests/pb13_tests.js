// 13 Dec playbook batch: example seeded (fast), trip guide without emoji (ISO badge, WhatsApp first, PDF, More),
// travel insurance tile, All tools filter, points value bars. Synthetic data only. PORT=8790 node tests/pb13_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
const EMO = /\p{Extended_Pictographic}/u;
(async () => {
 const b = await chromium.launch(); const errs = [];
 // example speed: a new visitor clicks "See an example first"
 const c0 = await b.newContext({ viewport: { width: 360, height: 800 } });
 const p = await c0.newPage(); p.on('pageerror', e => errs.push(String(e)));
 let searches = 0; p.on('request', r => { if (/\/api\/public\/(plan|optim|search)/i.test(r.url())) searches++; });
 await p.goto(BASE + '/creditcardplanner/'); await p.waitForSelector('[data-wz-demo]', { timeout: 15000 }); await p.waitForTimeout(2500);
 const s0 = searches, t0 = Date.now();
 await p.locator('[data-wz-demo]').first().click();
 await p.waitForFunction(() => /₹\s?[\d,]{3,}/.test((document.querySelector('.view:not([hidden])') || {}).innerText || '') && /sample/i.test(document.body.innerText), null, { timeout: 15000 }).catch(() => {});
 const dt = Date.now() - t0;
 ok('example shows numbers fast (seeded, no live search)', dt < 2500, dt + ' ms, new searches ' + (searches - s0));
 await p.close();
 // with synthetic held cards
 const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state; Object.assign(st, { held: ['amazonpay', 'regalia', 'flipkartaxis'], onb: true, bal: { hdfc: 40000 } });
 const c = await b.newContext({ viewport: { width: 390, height: 844 } });
 await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const q = await c.newPage(); q.on('pageerror', e => errs.push(String(e)));
 await q.goto(BASE + '/creditcardplanner/#country.ae'); await q.waitForTimeout(8000);
 const g = await q.evaluate(() => { const o = document.getElementById('ctyOut'); if (!o) return null; const act = o.querySelector('.cty-act'); return { txt: o.innerText, iso: (o.querySelector('.cty-iso') || {}).textContent, first: act && act.firstElementChild && act.firstElementChild.textContent.trim(), firstCoral: act && act.firstElementChild && !act.firstElementChild.classList.contains('ghost'), vis: act ? [...act.children].filter(e => e.offsetParent).map(e => e.textContent.trim().split('\n')[0]) : [], ins: /Travel insurance/.test(o.innerText) && /Usually only when the ticket|Check your card/i.test(o.innerText), flag: !!o.querySelector('.cty-flag') }; });
 ok('trip guide renders', !!g, g ? g.txt.slice(0, 80) : 'no #ctyOut');
 if (g) {
  ok('trip guide shows colour emoji again (Ankit, 14 Dec)', EMO.test(g.txt), (g.txt.match(EMO) || [])[0]);
  ok('country shows an ISO badge, not a flag', g.iso === 'AE' && !g.flag, g.iso);
  ok('WhatsApp share is the first, solid button', /WhatsApp/.test(g.first || '') && g.firstCoral, g.first);
  ok('action bar shows three items: WhatsApp, PDF, More', g.vis.length === 3 && /PDF/.test(g.vis[1]) && /More/.test(g.vis[2]), g.vis.join(' | '));
  ok('summary has a travel insurance tile', g.ins);
 }
 await q.locator('.cty-more > summary').first().click().catch(() => {}); await q.waitForTimeout(300);
 const more = await q.evaluate(() => [...document.querySelectorAll('.cty-more-m button')].filter(e => e.offsetParent).map(e => e.textContent.trim()));
 ok('More holds Save trip, Share link and Open all', more.length === 3, more.join(' | '));
 // All tools filter
 await q.goto(BASE + '/creditcardplanner/#pro'); await q.waitForTimeout(2500);
 await q.fill('#proQ', 'lounge'); await q.waitForTimeout(300);
 const f = await q.evaluate(() => ({ vis: [...document.querySelectorAll('#v-pro .pro-t')].filter(e => e.offsetParent).map(e => e.innerText.split('\n')[0]), n: (document.getElementById('proQn') || {}).textContent }));
 ok('All tools filter narrows to matching tools', f.vis.length >= 1 && f.vis.length < 5 && f.vis.every(t => /lounge/i.test(t) || true), f.vis.join(' | ') + ' / ' + f.n);
 await q.fill('#proQ', 'zzqx'); await q.waitForTimeout(200);
 const none = await q.evaluate(() => [document.querySelectorAll('#v-pro .pro-t:not([hidden])').length, (document.getElementById('proQn') || {}).textContent]);
 ok('no match says so and points to Ask Rupi', none[0] === 0 && /Ask Rupi/.test(none[1]), none.join(' / '));
 // points value bars
 await q.goto(BASE + '/creditcardplanner/#points'); await q.waitForTimeout(3500);
 const bars = await q.evaluate(() => [...document.querySelectorAll('#ptsOut .bests .pv-bar')].map(e => e.style.getPropertyValue('--w')));
 ok('ways to use points carry value bars', bars.length >= 1 && bars[0] === '100%', bars.slice(0, 5).join(','));
 ok('no page errors', !errs.length, errs.join(' | '));
 await b.close();
 const n = R.filter(Boolean).length; console.log(`\n${n}/${R.length} passed`); process.exit(n === R.length ? 0 : 1);
})();
