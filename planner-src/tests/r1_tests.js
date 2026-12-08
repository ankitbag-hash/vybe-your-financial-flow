// Release R1 (Phase 3a results): verdict, suggested-card buttons, watch-out, compare summary, guide links, live totals.
// Synthetic data only. PORT=8790 node tests/r1_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia'], onb: true, spend: Object.assign({}, st.spend, { amazon: 8000, dining: 6000, grocery: 10000, rent: 20000, utilities: 4000, offline: 15000, flights: 6000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 200) : '')); };
(async () => {
 const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(7000);
 const v = await p.evaluate(() => { const e = document.querySelector('.verdict-l'); return e ? e.textContent : ''; });
 ok('R1 verdict: your cards today, then what the set adds', /^Your 2 cards today earn ₹[\d,]+ a year after fees\. This set earns ₹[\d,]+ more:$/.test(v.trim()), v);
 const sg = await p.evaluate(() => [...document.querySelectorAll('.sugg-i')].map(e => ({ t: e.querySelector('.sugg-t').innerText, apply: !!e.querySelector('a.btn'), more: !!e.querySelector('[data-card]'), guide: (e.querySelector('a.glink') || {}).getAttribute && e.querySelector('a.glink').getAttribute('href') })));
 ok('R1 each suggested card has More details', sg.length > 0 && sg.every(e => e.more), JSON.stringify(sg));
 ok('R1 suggested cards offer Apply or the bank\'s page where open', sg.some(e => e.apply), JSON.stringify(sg.map(e => e.apply)));
 ok('R4 suggested card names open their guide', sg.every(e => /^#cguide\.|^\/creditcardplanner\/card\/[a-z0-9]+\.html$/.test(e.guide || '')), JSON.stringify(sg.map(e => e.guide)));
 const w = await p.evaluate(() => (document.querySelector('.watch') || {}).innerText || '');
 ok('F-53 watch-out names the spend nothing earns on', /Watch out/.test(w) && /Rent earns nothing/.test(w), w);
 await p.click('.sugg-i [data-card]'); await p.waitForTimeout(800); console.log('open dialogs', await p.evaluate(() => [...document.querySelectorAll('dialog')].filter(d => d.open).map(d => d.id)));
 ok('R1 More details opens the card sheet', await p.evaluate(() => document.getElementById('cardDlg').open));
 await p.keyboard.press('Escape'); await p.waitForTimeout(400);
 ok('R5 focus returns to the button after closing', await p.evaluate(() => !!document.activeElement && document.activeElement.matches('[data-card]')), await p.evaluate(() => document.activeElement && document.activeElement.outerHTML.slice(0, 80)));
 await p.goto(BASE + '/creditcardplanner/#compare'); await p.waitForTimeout(4000);
 const rows = await p.evaluate(() => [...document.querySelectorAll('.cmp-sum tbody th')].map(e => e.textContent));
 ok('R3 compare opens with an at-a-glance table', rows.join('|') === 'Net a year on your spend|Fee with GST|Fee waived|Extra charge abroad|Airport lounges|The catch', rows.join('|'));
 ok('R3 the table fits a phone without sideways scrolling', await p.evaluate(() => { const w = document.querySelector('.cmp-sum .tbl-wrap'); return w.scrollWidth <= w.clientWidth + 1; }));
 ok('R4 compare card names link to their guide', await p.evaluate(() => [...document.querySelectorAll('.cmp-sum thead a.glink')].length >= 2));
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
 ok('R5 Home total is announced when it changes', await p.evaluate(() => { const e = document.querySelector('.hx-big'); return !!e && e.getAttribute('aria-live') === 'polite'; }));
 ok('R5 Pay answer is announced', await p.evaluate(() => { location.hash = 'merchant'; return true; }) && await (async () => { await p.waitForTimeout(2000); return p.evaluate(() => { const e = document.getElementById('merRes'); return !!e && e.getAttribute('aria-live') === 'polite'; }); })());
 ok('R1 no page errors', !errs.length, errs.join(' | '));
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
