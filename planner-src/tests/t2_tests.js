// Release T2 (Phase 3b Travel): S8 lounges (only my cards, spend gate on the plan, stacked on phones, wrapping filters); S9 Your cards group, route chips with city names, Accor helper line.
// Synthetic data only. PORT=8790 node tests/t2_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia', 'millennia', 'amexpt'], onb: true, spend: Object.assign({}, st.spend, { amazon: 8000, dining: 6000, grocery: 10000, utilities: 4000, offline: 25000, flights: 6000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 240) : '')); };
(async () => {
 const b = await chromium.launch();
 for (const w of [360, 1280]) {
 const ctx = await b.newContext({ viewport: { width: w, height: 800 } });
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 const go = async (h, t = 1800) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(t); };
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6500);
 await go('#lounge');
 const vis = await p.evaluate(() => [...document.querySelectorAll('#lngOut tr[data-lb]')].filter(e => !e.hidden).map(e => e.dataset.lh));
 ok(w + ' S8 "Only my cards" is on by default and shows just my cards', vis.length >= 2 && vis.every(x => x === '1') && await p.locator('[data-lf="mine"]:checked').count() === 1, vis.join(''));
 const gates = await p.evaluate(() => [...document.querySelectorAll('.lng-g')].map(e => e.textContent));
 ok(w + ' S8 spend gate checked against the plan', gates.length >= 1 && gates.every(g => /(On your plan: (about ₹[\d,]+ a quarter, so you qualify|₹[\d,]+ short each quarter)|Your plan puts no spend on this card; visits need ₹[\d,]+ a quarter)/.test(g)), gates.join(' | '));
 await p.locator('[data-lf="mine"]').uncheck(); await p.waitForTimeout(300);
 ok(w + ' S8 unticking shows every card', await p.evaluate(() => [...document.querySelectorAll('#lngOut tr[data-lb]')].filter(e => !e.hidden).length) > 20);
 const ov = await p.evaluate(() => { const r = document.querySelector('#lngOut .tbl').getBoundingClientRect(); const c = [...document.querySelectorAll('#lfBox .chip')].filter(e => { const b = e.getBoundingClientRect(); return b.right > innerWidth + 1; }).length; return { tw: Math.round(r.width), vw: innerWidth, clipped: c }; });
 ok(w + ' S8 lounge list and filters fit the screen', ov.clipped === 0 && (w > 640 || ov.tw <= ov.vw), JSON.stringify(ov));
 await go('#guide');
 const grp = await p.evaluate(() => [...document.querySelectorAll('#guide-cur optgroup')].map(e => e.label + ':' + e.children.length));
 ok(w + ' S9 "Your cards" group first in Ways to use points', grp.length === 2 && /^Your cards:[1-9]/.test(grp[0]), grp.join(', '));
 await go('#fly', 2500);
 const rc = await p.locator('[data-lvr]').count();
 ok(w + ' S9 route chips named by city', rc >= 5 && /Mumbai → Dubai/.test(await p.locator('[data-lvr]').first().innerText()), rc);
 await p.locator('[data-lvr="DEL-LHR"]').click(); await p.waitForTimeout(300);
 ok(w + ' S9 a route chip fills From and To', (await p.inputValue('#lv-from')) === 'DEL' && (await p.inputValue('#lv-to')) === 'LHR');
 ok(w + ' S9 airport boxes accept a city', /city or airport code/.test(await p.locator('label[for="lv-from"]').innerText()));
 await go('#stay');
 ok(w + ' S9 Accor helper line', /Accor's own value/.test(await p.locator('.st-help').innerText().catch(() => '')));
 ok(w + ' No page errors', !errs.length, errs.join(' | '));
 await ctx.close(); }
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
