// Release R2 (Phase 3a Home layout): block order on returning and first-visit Home; cold quick lookup works without cards.
// Synthetic data only. PORT=8790 node tests/r2_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia'], onb: true, spend: Object.assign({}, st.spend, { amazon: 8000, dining: 6000, grocery: 10000, rent: 20000, utilities: 4000, offline: 15000, flights: 6000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 200) : '')); };
const order = () => [...document.querySelectorAll('#v-home .hm-m > *, #v-home > *')].filter(e => !e.hidden && e.offsetParent !== null).map(e => e.classList.contains('hx-share') ? 'hx-share' : (e.className.match(/(?:^| )(hx-share|hx-next|hx-nx|hx-all|hx|hm-pay|hm-use|hm-trip|hm-intro|hm-cold2|hm-howx|hm-trust|hm-tiles|hm-folds)(?= |$)/) || [])[1]).filter(Boolean);
(async () => {
 const b = await chromium.launch();
 for (const w of [390, 1280]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 } });
  await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6000);
  const o = (await p.evaluate(order)).join(' > ');
  // 14 Dec (calmer Home): lookup, then four shortcut tiles, then one folded panel (Which card for what open first)
  ok(w + ' returning Home: lookup right under the total, then the tiles, then the folded rows', /^hx > hm-pay > hm-tiles > hm-folds$/.test(o), o);
  ok(w + ' returning Home: the folds start with Which card for what, open', await p.evaluate(() => { const f = [...document.querySelectorAll('#v-home .hmf')]; return f.length >= 3 && f[0].dataset.hmf === 'use' && f[0].open && f.slice(1).every(x => !x.open); }));
  ok(w + ' returning Home: lookup heading', await p.evaluate(() => /Which card should I use\?/.test(document.querySelector('.hm-pay').innerText)));
  ok(w + ' returning: no page errors', !errs.length, errs.join(' | ')); await ctx.close();
  const c2 = await b.newContext({ viewport: { width: w, height: 844 } }); const q = await c2.newPage(); const e2 = []; q.on('pageerror', e => e2.push(String(e)));
  await q.goto(BASE + '/creditcardplanner/#home'); await q.waitForTimeout(6000);
  const o2 = (await q.evaluate(order)).join(' > ');
  ok(w + ' first visit: lookup and trip chips before How it works', o2 === 'hm-intro > hm-cold2 > hm-howx > hm-trust', o2);
  ok(w + ' first visit: trip chips present', await q.evaluate(() => document.querySelectorAll('.hm-cold2 [data-hmcty]').length >= 4));
  await q.fill('#qk-q', 'Swiggy'); await q.waitForTimeout(1500);
  const ans = await q.evaluate(() => (document.querySelector('.hm-cold2 .hm-pay') || {}).innerText || '');
  ok(w + ' first visit: lookup answers without any cards', /%|₹/.test(ans.replace(/₹\s*\n?\s*5,000/, '')) && ans.length > 150, ans.replace(/\s+/g, ' '));
  ok(w + ' first visit: no saved data written by browsing', await q.evaluate(() => !localStorage.getItem('four-card-ledger.v1') || !JSON.parse(localStorage.getItem('four-card-ledger.v1')).held.length));
  ok(w + ' first visit: no page errors', !e2.length, e2.join(' | ')); await c2.close();
 }
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
