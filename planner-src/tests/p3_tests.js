// Release P3 (Phase 2 leftovers): D1, D3, D7, D8, D9, P1–P4. Synthetic data only. PORT=8790 node tests/p3_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 160) : '')); };
(async () => {
 const b = await chromium.launch(); const errs = [];
 const fresh = async (state) => { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); if (state) await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, state); const p = await ctx.newPage(); p.on('pageerror', e => errs.push(String(e))); return p; };
 // cold visitor: Home button skips the splash; one-line spends; step 3 question
 let p = await fresh(null);
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(5000);
 ok('D3 Rupi uses the vybe mark, not the robot', await p.evaluate(() => { const s = document.getElementById('rbot'); return !!s && !s.querySelector('.rb-eyes,ellipse'); }));
 await p.click('.hm-cta'); await p.waitForTimeout(800);
 ok('D1 Home button opens question 1, no splash', await p.evaluate(() => !document.querySelector('.wz-promise') && !!document.getElementById('wzFind')));
 await p.click('#wzFind'); await p.keyboard.type('regalia'); await p.waitForTimeout(500); await p.click('#wzHits button'); await p.waitForTimeout(400);
 await p.click('[data-wz-next]'); await p.waitForTimeout(800);
 ok('P4 step 2 has "Tell Rupi in one line"', await p.evaluate(() => !!document.getElementById('wzOne') && /tell Rupi in one line/i.test(document.querySelector('.wz-one').textContent)));
 await p.fill('#wzOne', 'nothing useful here'); await p.click('[data-wz-one]'); await p.waitForTimeout(300);
 ok('P4 unreadable line explains how to write it', await p.evaluate(() => /could not read/.test(document.getElementById('wzOneMsg').textContent)));
 await p.fill('#wzOne', '25k swiggy, 20k groceries, 15k petrol'); await p.press('#wzOne', 'Enter'); await p.waitForTimeout(800);
 const sp = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}').spend || {});
 const tot = Object.values(sp).reduce((a, v) => a + (+v || 0), 0);
 ok('P4 the line fills the spending', Math.round(tot) === 60000, 'total ' + tot);
 ok('P4 the boxes show the new amounts', await p.evaluate(() => /60,000/.test(document.getElementById('wzTot').textContent)));
 await p.click('[data-wz-next]'); await p.waitForTimeout(4000);
 ok('D8 step 3 is one plain question', await p.evaluate(() => /What do you want your rewards for\?/.test(document.querySelector('.wz-q').textContent) && /Cash back and vouchers/.test(document.querySelector('.wz-opts').innerText)));
 const pv = await p.evaluate(() => [...document.querySelectorAll('.wz-pv')].map(e => e.textContent));
 // N4 (9 Dec): the points step shows no rupee estimate any more; only the final plan has a number
  ok('N4 the points step shows no rupee estimate', pv.length === 0 && !/₹/.test(await p.evaluate(() => document.querySelector('.wz-opts').textContent)), pv.join(' | '));
 await p.context().close();
 // a set of cards
 p = await fresh(st);
 await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(6000);
 ok('D7 sub-tab reads "Best set"', await p.evaluate(() => [...document.querySelectorAll('button[data-sub="build"]')].some(e => e.textContent.trim() === 'Best set')));
 ok('P1 no "More" link on sub-tab rows', await p.evaluate(() => !document.querySelector('.sn-more,[data-snmore]')));
 const strip = await p.evaluate(() => { const c = document.querySelector('#fan .cc-i'); if (!c) return null; const s = c.querySelector('.cc-strip').getBoundingClientRect(), a = c.querySelector('.cc-art').getBoundingClientRect(); return { above: s.bottom <= a.top + 1, text: c.querySelector('.cc-strip').innerText, inArt: c.querySelector('.cc-art').children.length }; });
 ok('P3 card labels sit in a strip above the bank image, not on it', strip && strip.above && strip.inArt === 0 && /Main card/.test(strip.text), JSON.stringify(strip));
 ok('D9 card images load the name-free version', await p.evaluate(() => [...document.querySelectorAll('#fan .cc-i')].every(e => /\.webp\?v=2/.test(e.getAttribute('style')))));
 await p.context().close();
 // example on every tab
 p = await fresh(null);
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(5000);
 await p.click('[data-wz-demo]'); await p.waitForTimeout(4000);
 const ex = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')));
 ok('P2 the example holds sample cards and points', ex.sample && ex.held.length === 3 && +ex.bal.hdfcRG > 0, JSON.stringify({ h: ex.held, b: ex.bal }));
 await p.goto(BASE + '/creditcardplanner/#points'); await p.waitForTimeout(4000);
 ok('P2 My points is filled in the example', await p.evaluate(() => !/Start with your cards/.test(document.querySelector('[data-view="travel"]').innerText)));
 ok('P2 an example bar shows on other tabs', await p.evaluate(() => !!document.querySelector('#exBar [data-sample-exit]')));
 await p.click('#exBar [data-sample-exit]'); await p.waitForTimeout(2500);
 const af = await p.evaluate(() => ({ s: JSON.parse(localStorage.getItem('four-card-ledger.v1')), bar: !!document.getElementById('exBar') }));
 ok('P2 clearing the example removes its cards, points and bar', !af.s.sample && !af.s.held.length && !Object.keys(af.s.bal || {}).length && !af.bar, JSON.stringify({ h: af.s.held, b: af.s.bal }));
 await p.context().close();
 ok('P3 no page errors', !errs.length, errs.join(' | '));
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
