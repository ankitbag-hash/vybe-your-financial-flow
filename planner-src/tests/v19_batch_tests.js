// 10 Dec (V19): approval-free batch. Synthetic data / the example only.  PORT=8790 node tests/v19_batch_tests.js (or BASE=...)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
(async () => {
  const html = await (await fetch(BASE + '/creditcardplanner/')).text();
  ok('A3 one h1 in the page as sent', (html.match(/<h1[\s>]/g) || []).length === 1, (html.match(/<h1[\s>]/g) || []).length);
  ok('D20 footer no longer says Oct–Nov 2026', !/Oct–Nov 2026/.test(html));
  const b = await chromium.launch();
  // example: prebuilt result, quick and identical each time
  const tops = [];
  for (let i = 0; i < 2; i++) {
    const ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); const p = await ctx.newPage(); const ms = [];
    p.on('request', r => { if (/card-planner\/search/.test(r.url())) r._t = Date.now(); });
    p.on('response', r => { if (/card-planner\/search/.test(r.url())) ms.push(Date.now() - r.request()._t); });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => { const x = [...document.querySelectorAll('button,a')].find(e => /See an example/i.test(e.textContent)); x && x.click(); });
    await p.waitForTimeout(6000);
    tops.push(await p.evaluate(() => { location.hash = '#plan'; return 1; }) && (await p.waitForTimeout(1500), await p.evaluate(() => (document.querySelector('.hero .big.num') || {}).textContent)));
    if (i === 0) {
      ok('N10 example search answered from the prebuilt result (under 1.5 s)', ms.length && Math.max(...ms) < 1500, JSON.stringify(ms));
      // L16 Ask label; X13 data link; A1 hit areas
      await p.evaluate(() => { location.hash = '#home'; }); await p.waitForTimeout(1200);
      ok('L16 header Ask button shows the word Ask', await p.evaluate(() => { const x = [...document.querySelectorAll('.bell.ask-b .ask-l')].find(e => e.offsetParent); return !!x && x.textContent === 'Ask'; }));
      const small = await p.evaluate(() => { let n = 0; document.querySelectorAll('#v-home button,#v-home a[href]').forEach(e => { if (!e.offsetParent) return; const b = e.getBoundingClientRect(); const a = getComputedStyle(e, '::after'); const ext = a.content !== 'none' && a.position === 'absolute' ? Math.max(0, -(parseFloat(a.top) || 0)) * 2 : 0; if (b.height + ext < 43.5) n++; }); return n; });
      ok('A1 home: every button and link has a 44 px hit area', small === 0, small + ' under 44');
    }
    await ctx.close();
  }
  ok('N10 example best set the same on two fresh loads', tops[0] && tops[0] === tops[1], JSON.stringify(tops));
  // F11 + F5: no-card path
  let ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); let p = await ctx.newPage();
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3500);
  await p.evaluate(() => { const x = document.querySelector('[data-wizard]'); x && x.click(); }); await p.waitForTimeout(1200);
  await p.evaluate(() => { const x = document.querySelector('[data-wz-none]'); x && x.click(); }); await p.waitForTimeout(1200);
  ok('F11 Next looks unavailable before any amount', await p.evaluate(() => { const x = [...document.querySelectorAll('[data-wz-next]')].pop(); return !!x && x.getAttribute('aria-disabled') === 'true'; }));
  await p.evaluate(() => { const i = document.querySelector('[data-wz-bk]'); if (i) { i.value = '20000'; i.dispatchEvent(new Event('input', { bubbles: true })); } }); await p.waitForTimeout(500);
  ok('F11 Next becomes available after an amount', await p.evaluate(() => { const x = [...document.querySelectorAll('[data-wz-next]')].pop(); return !!x && x.getAttribute('aria-disabled') === 'false'; }));
  ok('F5 no-card choice is remembered', await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}').noCard === 1));
  await ctx.close();
  // F9: cold visit to a shared trip guide
  ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/creditcardplanner/#country.ae'); await p.waitForTimeout(6000);
  const ori = await p.evaluate(() => { const x = document.querySelector('.cty-orient'); return x && x.offsetParent ? x.innerText : ''; });
  ok('F9 shared trip guide says what this is and offers Use my cards', /trip guide/i.test(ori) && /Use my cards/.test(ori), ori || '(none)');
  ok('F9 no page errors', errs.length === 0, errs.join(' | '));
  await ctx.close();
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
