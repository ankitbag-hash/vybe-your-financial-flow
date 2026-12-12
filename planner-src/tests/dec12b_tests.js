// 12 Dec, second batch (synthetic data only): E5 RuPay question on My cards. PORT=8790 node tests/dec12b_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 180) : '')); };
const ST = x => Object.assign(JSON.parse(JSON.stringify(base)), { v: 8, onb: true, seen: 1, wzAuto: 1, eligSeen: 1, coach: 1 }, x || {});
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 860 } }); const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, ST({ held: ['millennia', 'sbicb'], cnet: {}, opts: {} }));
  await p.goto(BASE + '/creditcardplanner/#cards'); await p.waitForTimeout(4500);
  ok('E5 My cards asks whether Millennia is RuPay', await p.locator('.rp-ask [data-rpset="millennia"]').count() >= 2, await p.evaluate(() => (document.querySelector('.rp-ask') || {}).textContent || 'none'));
  await p.evaluate(() => document.querySelector('.rp-ask [data-rpset="millennia"][data-v="rupay"]').click()); await p.waitForTimeout(1200);
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')));
  ok('E5 answering RuPay saves the network and turns UPI on', s.cnet && s.cnet.millennia === 'rupay' && s.opts && s.opts.rupay_millennia === true, JSON.stringify([s.cnet, s.opts]));
  ok('E5 the question goes away once answered', await p.locator('.rp-ask').count() === 0);
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close(); const n = R.filter(Boolean).length; console.log(`\n${n} / ${R.length} passed`); process.exit(n === R.length ? 0 : 1);
})();
