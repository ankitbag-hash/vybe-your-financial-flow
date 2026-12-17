// 14 Dec (.16 premium Home, Ankit): first-visit Home on the reel's rules (room to breathe, a short headline, one idea
// per scroll), and colour emoji back in the trip guide. No saved data at all: a fresh visitor.
// PORT=8790 node tests/prem14_tests.js   or   BASE=https://vybemoney.co.in node tests/prem14_tests.js
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [w, h] of [[390, 844], [360, 800], [1440, 900]]) {
    const c = await b.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.goto(P); await p.waitForSelector('.hp-hero', { timeout: 20000 }); await p.waitForTimeout(1500);
    const m = await p.evaluate(vh => {
      const hero = document.querySelector('.hp-hero'), h1 = hero.querySelector('h1'), r = hero.getBoundingClientRect();
      const btns = [...hero.querySelectorAll('button')].filter(x => x.offsetParent);
      const fill = [...hero.querySelectorAll('.btn')].filter(x => x.offsetParent && getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)');
      let words = 0; const tw = document.createTreeWalker(hero, NodeFilter.SHOW_TEXT); let t; while ((t = tw.nextNode())) { if (t.parentElement.offsetParent) words += t.textContent.trim().split(/\s+/).filter(Boolean).length; }
      const fs = parseFloat(getComputedStyle(h1).fontSize), cta = hero.querySelector('.hm-cta').getBoundingClientRect(), bar = document.querySelector('.tabbar');
      const secs = [...document.querySelectorAll('#v-home .hp-flow > .hp-s')].map(s => ({ h: [...s.querySelectorAll('h2')].filter(x => x.offsetParent).length, w: s.querySelector('h2').textContent.trim().split(/\s+/).length }));
      return { h1: h1.textContent.trim(), fs, words, btns: btns.length, fill: fill.length, ctaBot: Math.round(cta.bottom), barTop: bar && bar.offsetParent && bar.getBoundingClientRect().top > vh / 2 ? Math.round(bar.getBoundingClientRect().top) : vh, heroTop: Math.round(r.top), secs, tiny: [...hero.querySelectorAll('*')].filter(x => x.offsetParent && x.childNodes.length && [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 13).length };
    }, h);
    ok(`${w}: headline is five words or fewer`, m.h1.split(/\s+/).length <= 5, m.h1);
    ok(`${w}: headline is big (40px or more)`, m.fs >= 40, m.fs);
    ok(`${w}: the hero says little (under 40 words)`, m.words < 40, m.words);
    ok(`${w}: one filled button, one quiet link`, m.fill === 1 && m.btns === 2, JSON.stringify(m));
    ok(`${w}: the main button is on the first screen, above the tab bar`, m.ctaBot <= m.barTop, JSON.stringify([m.ctaBot, m.barTop]));
    ok(`${w}: no text under 13px in the hero`, m.tiny === 0, m.tiny);
    // 18 Dec: a fourth section, the card score before setup, comes first
    ok(`${w}: one idea per section, each with a short heading`, m.secs.length === 4 && m.secs.every(s => s.h === 1 && s.w <= 5), JSON.stringify(m.secs));
    await c.close();
  }
  // trip guide: colour emoji in the section headings
  const c = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.goto(P + '#travel'); await p.waitForTimeout(2500);
  await p.evaluate(() => { const x = document.querySelector('[data-go="travel"][data-gosub="country"]'); x && x.click(); }); await p.waitForTimeout(1200);
  await p.evaluate(() => { const x = [...document.querySelectorAll('#v-travel button')].find(e => /Thailand$/.test(e.textContent.trim())); x && x.click(); }); await p.waitForTimeout(2500);
  const em = await p.evaluate(() => [...document.querySelectorAll('#ctyOut .cty-em')].map(e => e.textContent.trim()));
  ok('trip guide: section headings carry colour emoji', em.length >= 8 && em.every(t => /\p{Extended_Pictographic}/u.test(t)), JSON.stringify(em.slice(0, 12)));
  ok('trip guide: no grey line icons left', await p.evaluate(() => !document.querySelector('#ctyOut .cty-i')));
  await c.close();
  ok('no page errors', !errs.length, errs.join(' | '));
  const n = R.filter(Boolean).length; console.log(`${n} passed, ${R.length - n} failed`); await b.close(); process.exit(R.length - n ? 1 : 0);
})();
