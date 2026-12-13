// Release T3 (Phase 3b rest): S11 setup progress, nudges, trip bundle; S14 Settings groups, All tools icons and back link; S5 link previews; S12 tags and merchant squares; S13 one icon line width; cheat sheet ref.
// Synthetic data only. PORT=8790 node tests/t3_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia', 'marriott', 'millennia'], onb: true, bal: {}, elig: {}, spend: Object.assign({}, st.spend, { amazon: 8000, dining: 6000, grocery: 10000, utilities: 4000, offline: 15000, flights: 6000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 240) : '')); };
(async () => {
 const b = await chromium.launch();
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 const go = async (h, t = 1500) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(t); };
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6500);
 // ON2 (12 Dec): the setup line became a ticking checklist ("n of 5")
 const pg = await p.evaluate(() => [...document.querySelectorAll('.hm-cl-l li')].map(e => (e.classList.contains('done') ? '✓' : '○') + e.textContent));
 ok('S11 setup progress shows done and not-done steps', pg.length === 5 && /^✓.*cards/.test(pg[0]) && /^✓.*spending/.test(pg[1]) && /^○/.test(pg[3]) && /of 5/.test(await p.evaluate(() => (document.querySelector('.hm-cl summary') || {}).textContent || '')), pg.join(' | '));
 const nd = await p.evaluate(() => [...document.querySelectorAll('.hm-ndg li')].map(e => e.textContent));
 ok('S11 nudges: at most two, each from a real waiver gap', nd.length >= 1 && nd.length <= 2 && nd.every(t => /short of the ₹[\d.,L]+ waiver a year on your plan\. Reaching it saves the ₹[\d,]+ fee/.test(t)), nd.join(' | ') || '(none)');
 ok('S11 trip card links trip costs, offers, free eSIMs and lounges', await p.locator('.hm-trip-x [data-gosub]').count() === 4);
 await p.evaluate(() => { document.querySelector('.hm-cl details').open = true; }); await p.locator('.hm-cl-l button', { hasText: 'points' }).click(); await p.waitForTimeout(500);
 ok('S11 checklist "Choose how you use your points" opens the points choice', await p.evaluate(() => [...document.querySelectorAll('dialog')].some(d => d.open)));
 await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 await p.evaluate(() => document.querySelector('[data-settings]').click()); await p.waitForTimeout(500);
 // L4 (12 Dec): sections fold into a short list (accordions); check they exist and their order
 const gs = await p.evaluate(() => [...document.querySelectorAll('#setIn details.mn-s > summary')].map(e => e.firstChild.textContent.trim()));
 ok('S14 Settings has six folded sections', gs.join('|') === 'Your account|Your data|How you use your points|Plan rules|Look and feel|Sources and limits', gs.join('|'));
 await p.evaluate(() => document.querySelectorAll('#setIn details').forEach(d => d.open = true));
 const order = await p.evaluate(() => { const t = document.querySelector('#setIn').innerText; return ['Your account', 'Your data', 'How you use your points', 'Plan rules', 'Appearance', 'Text size', 'Sources and limits'].map(x => t.indexOf(x)); });
 ok('S14 Settings sections sit under the right group', order.every((x, i) => x > 0 && (i === 0 || x > order[i - 1])), order.join(','));
 await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 await go('#pro');
 ok('S14 All tools: every tile has an icon; L5 one way back (the Home tab, no extra back link)', await p.evaluate(() => { const t = [...document.querySelectorAll('.pro-t')]; return t.length > 10 && t.every(e => e.querySelector('svg.pro-ic')); }) && await p.locator('#v-pro .pro-back').count() === 0);
 await go('#pay');
 const sh = await p.evaluate(() => ({ tag: getComputedStyle(document.querySelector('.tag') || document.body).borderRadius, mt: getComputedStyle(document.querySelector('.mt-c')).borderRadius, chip: getComputedStyle(document.querySelector('.chip')).borderRadius, sw: getComputedStyle(document.querySelector('svg.i')).strokeWidth }));
 ok('S12 merchants are squares, chips stay pills', ['12px', '16px'].includes(sh.mt) && /999/.test(sh.chip), JSON.stringify(sh));
 ok('S13 one icon line width', sh.sw === '1.75px' || sh.sw === '1.75', sh.sw);
 await go('#home');
 await p.locator('#v-home [data-cheat]').click(); await p.waitForTimeout(400);
 ok('Cheat sheet link is tagged', /creditcardplanner\/\?(cards=[a-z0-9,]+&)?utm_source=cheatsheet&utm_medium=share/.test(await p.locator('#csTxt').innerText()));
 ok('No page errors', !errs.length, errs.join(' | '));
 const html = await (await p.request.get(BASE + '/creditcardplanner/')).text();
 ok('S5 planner preview has no "private" claim and has image alt', !/content="Free, private/.test(html) && /og:image:alt/.test(html));
 const cp = await (await p.request.get(BASE + '/creditcardplanner/card/regalia.html')).text();
 ok('S5 card pages carry full link-preview tags', ['og:type', 'og:site_name', 'og:image:width', 'twitter:card'].every(t => cp.includes(t)));
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
