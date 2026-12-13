// 13 Dec issue audit: Pay voucher routes, button names, footer reach on phones, trip links, freshness line, error reasons.
// Synthetic data only. PORT=8790 node tests/aud13_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia', 'flipkartaxis'], onb: true });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
 const b = await chromium.launch();
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 const go = async (h, w = 1500) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(w); };
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6500);
 // 10: one freshness line, before and after the planner starts
 const shell = (await (await ctx.request.get(BASE + '/creditcardplanner/')).text()).match(/data-chkr>([^<]*)</);
 const live = await p.evaluate(() => (document.querySelector('[data-chkr]') || {}).textContent || '');
 ok('10 the static shell and the loaded planner give the same checked period', shell && shell[1] === live, (shell && shell[1]) + ' vs ' + live);
 // 2: MakeMyTrip with Regalia Gold
 await go('#pay');
 await p.fill('#mer-q', 'MakeMyTrip'); await p.locator('#mer-q').press('Enter'); await p.waitForTimeout(400);
 await p.evaluate(() => { const a = document.querySelector('[data-mer="amt"]'); if (a) { a.value = '5000'; a.dispatchEvent(new Event('input', { bubbles: true })); a.dispatchEvent(new Event('change', { bubbles: true })); } });
 await p.waitForTimeout(900);
 const pay = await p.evaluate(() => (document.querySelector('#merOut') || document.body).innerText);
 ok('2 no MakeMyTrip voucher is valued at the SmartBuy hotel rate (10X)', !/MakeMyTrip voucher on SmartBuy, 10X/i.test(pay), (pay.match(/[^\n]*voucher on SmartBuy[^\n]*/i) || [''])[0]);
 ok('2 the SmartBuy route for MakeMyTrip matches the 5X voucher note', !/voucher on SmartBuy/i.test(pay) || /SmartBuy, 5X|Brand vouchers on SmartBuy, 5X/i.test(pay), (pay.match(/[^\n]*SmartBuy[^\n]*/i) || [''])[0]);
 // 7: every visible button has a name, and no two "More" buttons share the same accessible name
 const nm = await p.evaluate(() => { const v = [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.getAttribute('aria-hidden') !== 'true' && !b.closest('details:not([open])')); const name = b => (b.getAttribute('aria-label') || b.innerText || b.title || '').trim(); const un = v.filter(b => !name(b)).map(b => b.className); const c = {}; v.forEach(b => { const n = name(b); /^(More|Less|Show more)$/i.test(n) && (c[n] = (c[n] || 0) + 1); }); return { un, dup: Object.entries(c).filter(x => x[1] > 1) }; });
 ok('7 every visible button on Pay has a name', !nm.un.length, nm.un.join(', '));
 ok('7 no two buttons are both just "More"', !nm.dup.length, JSON.stringify(nm.dup));
 await go('#home', 900);
 const nh = await p.evaluate(() => { const c = {}; [...document.querySelectorAll('button')].filter(b => b.offsetParent).forEach(b => { const n = (b.getAttribute('aria-label') || b.innerText || '').trim(); /^(More|Less)$/i.test(n) && (c[n] = (c[n] || 0) + 1); }); return Object.entries(c).filter(x => x[1] > 1); });
 ok('7 no two Home buttons are both just "More"', !nh.length, JSON.stringify(nh));
 // 8: at the bottom of the page on a phone, no footer link sits under a floating bar
 for (const v of ['#pay', '#home']) {
  await go(v, 900); await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(700);
  const cov = await p.evaluate(() => { const fl = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); return (s.position === 'fixed' || s.position === 'sticky') && e.offsetParent !== null && s.visibility !== 'hidden' && +s.opacity > 0 && e.getBoundingClientRect().top > innerHeight / 2; }).map(e => e.getBoundingClientRect()).filter(r => r.height > 0 && r.width > 0); const links = [...document.querySelectorAll('.foot a, .foot button, footer a, footer button')].filter(a => a.offsetParent); return links.filter(a => { const r = a.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return false; const x = r.left + r.width / 2, y = r.top + r.height / 2; const t = document.elementFromPoint(x, y); return !(t && (t === a || a.contains(t))); }).map(a => a.textContent.trim().slice(0, 30)); });
  ok('8 ' + v + ': footer links are not covered by floating bars at 390 px', !cov.length, cov.join(' | '));
 }
 // 6: a shared trip link with slow Travel data shows a loading line, never an empty country list
 const p2 = await ctx.newPage();
 await p2.route('**/api/public/card-planner/travel', async r => { await new Promise(z => setTimeout(z, 3000)); await r.continue(); });
 await p2.goto(BASE + '/creditcardplanner/#country.th'); await p2.waitForTimeout(2500);
 const early = await p2.evaluate(() => { const o = document.querySelector('#ctyOut'); const s = o && o.querySelector('select[data-cty="c"]'); return { txt: o ? o.innerText.slice(0, 80) : '', empty: !!(s && s.options.length <= 1) }; });
 ok('6 while the guides load, the trip page says so and shows no empty country list', !early.empty && /Loading the (trip|country) guide/.test(early.txt), JSON.stringify(early));
 await p2.waitForTimeout(4500);
 const later = await p2.evaluate(() => (document.querySelector('#ctyOut') || {}).innerText || '');
 ok('6 the Thailand guide then appears', /Thailand/.test(later), later.slice(0, 80));
 await p2.close();
 // 14: a busy server says so, not "could not reach"
 const p3 = await ctx.newPage();
 await p3.addInitScript(() => { localStorage.setItem('four-card-ledger.v1', JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}'), { spend: { grocery: 12345, dining: 6789 } }))); });
 await p3.route('**/api/public/card-planner/search', r => r.fulfill({ status: 429, contentType: 'application/json', body: '{"error":"Too many requests"}' }));
 await p3.goto(BASE + '/creditcardplanner/#home'); await p3.waitForTimeout(6000);
 const msg = await p3.evaluate(() => { const n = document.getElementById('vmNet'); return n ? (n.dataset.msg || '') + ' hidden=' + n.hidden : 'none'; });
 ok('14 a busy server is described as busy', !/Could not reach/.test(msg) || /hidden=true/.test(msg), msg);
 await p3.close();
 ok('no page errors', !errs.length, errs.join(' | '));
 await b.close();
 console.log(`aud13_tests: ${R.filter(Boolean).length} / ${R.length} passed`);
 process.exit(R.every(Boolean) ? 0 : 1);
})();
