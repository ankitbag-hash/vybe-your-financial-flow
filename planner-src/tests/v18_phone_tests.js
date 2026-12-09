// 10 Dec (V18): phone density and the home card fan. Example profile only.  PORT=8790 node tests/v18_phone_tests.js (or BASE=...)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
async function home(b, vw, opts) {
  const p = await b.newPage(Object.assign({ viewport: vw }, opts || {})); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
  await p.evaluate(() => { const x = [...document.querySelectorAll('button,a')].find(e => /See an example/i.test(e.textContent)); x && x.click(); });
  await p.waitForTimeout(6500); return { p, errs };
}
(async () => {
  const b = await chromium.launch();
  let { p, errs } = await home(b, { width: 412, height: 905 });
  const r = await p.evaluate(() => {
    const q = s => document.querySelector(s), R = e => e.getBoundingClientRect();
    const hx = q('#v-home .hx'), big = q('#v-home .hx-big .hm-num') || q('#v-home .hx-big'), arts = [...document.querySelectorAll('#v-home .hx-strip .art')].filter(a => getComputedStyle(a).display !== 'none');
    const pv = q('#v-home .hx-pv'), bg = getComputedStyle(hx, '::before');
    return { n: arts.length, artL: Math.min(...arts.map(a => R(a).left)), artT: Math.min(...arts.map(a => R(a).top)), artB: Math.max(...arts.map(a => R(a).bottom)), bigR: R(big).right, bigT: R(big).top, pvT: R(pv).top, hxB: R(hx).bottom, bgBottom: bg.bottom, pvB: R(pv).bottom,
      sheetPad: getComputedStyle(q('#v-home .sheet')).paddingTop, tabH: R(q('.tabbar-in')).height, bodyW: document.documentElement.scrollWidth };
  });
  ok('fan: three cards on phone', r.n === 3, JSON.stringify(r));
  ok('fan: cards sit to the right of the figure', r.artL > r.bigR - 4, JSON.stringify(r));
  ok('fan: cards end above the first line under the figure', r.artB <= r.pvT + 60 && r.artT < r.bigT + 30, JSON.stringify(r));
  ok('hero: dark background covers all hero text', r.bgBottom === '0px' && r.pvB <= r.hxB, JSON.stringify(r));
  ok('phone: boxes use 14 px padding', r.sheetPad === '14px', r.sheetPad);
  ok('phone: tab bar shorter (≤ 68 px, was 76)', r.tabH <= 68, r.tabH);
  ok('phone: no sideways scroll', r.bodyW <= 412, r.bodyW);
  ok('phone: no page errors', errs.length === 0, errs.join(' | '));
  await p.close();
  ({ p } = await home(b, { width: 412, height: 905 }, { reducedMotion: 'reduce' }));
  ok('reduced motion: no card deal animation', await p.evaluate(() => [...document.querySelectorAll('#v-home .hx-strip .art')].every(a => getComputedStyle(a).animationName === 'none')));
  ok('shake: amount fields shake once when unreadable', await p.evaluate(() => [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => /vmShake/.test(r.cssText)); } catch (e) { return false; } })));
  await p.close();
  ({ p } = await home(b, { width: 1280, height: 900 }));
  const d = await p.evaluate(() => ({ pad: getComputedStyle(document.querySelector('#v-home .sheet')).paddingTop, big: getComputedStyle(document.querySelector('#v-home .hx-big')).fontSize }));
  ok('desktop: unchanged (18 px boxes, 68 px figure)', d.pad === '18px' && d.big === '68px', JSON.stringify(d));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
