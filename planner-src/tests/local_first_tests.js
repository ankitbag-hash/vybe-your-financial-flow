// Local-first start (8 Dec): with cards and spends, Home shows your own cards at once while the best-card search runs in
// the background; if the search fails, everything except "Best set" still works. Synthetic data only.
// PORT=8790 node tests/local_first_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['infinia', 'bizblack', 'epm', 'atlas', 'marriott', 'tataneu', 'amazonpay', 'regalia', 'swiggy', 'sbicb', 'travelone', 'millennia'], onb: true, spend: Object.assign({}, st.spend, { amazon: 20000, dining: 15000, grocery: 25000, utilities: 8000, offline: 60000, flights: 40000, hotels: 30000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 220) : '')); };
(async () => {
 const b = await chromium.launch();
 for (const mode of ['slow', 'fail']) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  let release; const gate = new Promise(r => release = r);
  await p.route('**/api/public/card-planner/search', async r => { if (mode === 'fail') return r.fulfill({ status: 503, contentType: 'application/json', body: '{"error":"Unavailable"}' }); await gate; return r.continue(); });
  const t0 = Date.now(); await p.goto(BASE + '/creditcardplanner/#home');
  await p.waitForFunction(() => /₹[\d,]+/.test((document.querySelector('#v-home .hx-big') || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const ms = Date.now() - t0, total = await p.evaluate(() => (document.querySelector('#v-home .hx-big') || {}).textContent || '');
  ok(mode + ': Home shows your cards\' total without waiting for the search', /₹[\d,]+/.test(total) && ms < 8000, ms + ' ms ' + total);
  ok(mode + ': "Which card for what" is there', await p.locator('#v-home .hm-use li').count() >= 3);
  if (mode === 'slow') {
   ok('slow: "Working out your best cards…" shows', await p.evaluate(() => document.body.classList.contains('refining') && /Working out your best cards/.test(document.querySelector('.busy-pill').textContent)));
   await p.evaluate(() => { location.hash = 'build'; }); await p.waitForTimeout(800);
   ok('slow: Best set says it is still working', /Working out the best cards for you/.test(await p.locator('#buildOut').innerText()));
   release(); await p.waitForTimeout(9000);
   ok('slow: when the search arrives, Best set fills in', !/Working out the best cards/.test(await p.locator('#buildOut').innerText()) && /₹[\d,]+/.test(await p.locator('#buildOut').innerText()));
   ok('slow: the busy note goes away', await p.evaluate(() => !document.body.classList.contains('refining')));
   await p.evaluate(() => { location.hash = 'home'; }); await p.waitForTimeout(600);
   ok('slow: Home total unchanged by the search (same cards)', (await p.evaluate(() => document.querySelector('#v-home .hx-big').textContent)) === total, total);
  } else {
   await p.waitForTimeout(6000);
   const net = await p.evaluate(() => { const n = document.getElementById('vmNet'); return n && !n.hidden ? n.dataset.msg : ''; });
   ok('fail: a calm note says suggestions could not be worked out', /Your own cards are shown/.test(net), net);
   await p.evaluate(() => { location.hash = 'pay'; }); await p.waitForTimeout(900);
   ok('fail: Pay still answers', await p.evaluate(() => document.querySelectorAll('#v-pay .mtg > *').length) === 12);
   await p.evaluate(() => { location.hash = 'build'; }); await p.waitForTimeout(800);
   ok('fail: Best set explains and offers Try again', /could not be worked out just now/.test(await p.locator('#buildOut').innerText()) && await p.locator('#buildOut [data-vm-retry]').count() === 1);
  }
  ok(mode + ': no page errors', !errs.length, errs.join(' | '));
  await ctx.close();
 }
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
