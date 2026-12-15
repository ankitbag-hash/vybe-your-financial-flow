// 15 Dec 2026: Ankit's answers to the planner audit plus the checked ChatGPT and Google AI findings.
// PORT=8790 node tests/aud15_tests.js   or   BASE=https://vybemoney.co.in node tests/aud15_tests.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const AXEP = (() => { try { return require.resolve('axe-core/axe.min.js'); } catch (e) { return ''; } })();
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const page = async (w = 390, h = 844) => { const c = await b.newContext({ viewport: { width: w, height: h } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e))); return [c, p]; };
  // laptops: the main button is on the first screen
  for (const [w, h] of [[1366, 768], [1280, 720], [1536, 864], [1440, 900]]) {
    const [c, p] = await page(w, h); await p.goto(P); await p.waitForSelector('.hp-hero'); await p.waitForTimeout(1200);
    const bot = await p.evaluate(() => Math.round(document.querySelector('.hp-hero .hm-cta').getBoundingClientRect().bottom));
    ok(`${w}x${h}: Set up my cards is on the first screen`, bot <= h - 8, bot); await c.close();
  }
  // Google AI #1: Travel, then Home, on a first visit
  {
    const [c, p] = await page(); await p.goto(P); await p.waitForTimeout(3000);
    await p.locator('.tabbar >> text=Travel').first().click(); await p.waitForTimeout(1200);
    await p.locator('.tabbar >> text=Home').first().click(); await p.waitForTimeout(1200);
    ok('Travel then Home goes back to Home on a first visit', await p.evaluate(() => document.querySelector('.view:not([hidden])').id === 'v-home'));
    // analytics: always on, both properties, no opt-out button
    const an = await p.evaluate(() => { const s = document.querySelector('script[data-measurement-id]'); return { also: s && s.getAttribute('data-also'), btn: !!document.querySelector('[data-noga]') }; });
    ok('analytics: no opt-out button; the main site property gets the same page views', !an.btn && an.also === 'G-PP0NP10JL2', JSON.stringify(an));
    // setup wizard
    await p.click('.hp-hero [data-wizard]'); await p.waitForTimeout(1000);
    const w1 = await p.evaluate(() => { const d = document.querySelector('dialog[open]'); const a = d.querySelector('[data-wz-none]').getBoundingClientRect(), n = [...d.querySelectorAll('button')].find(x => /^Next/.test(x.textContent.trim())).getBoundingClientRect(); return { segs: d.querySelectorAll('.wz-seg li').length, step: (d.querySelector('.wz-step') || {}).textContent, none: a.bottom < n.top, dup: [...d.querySelectorAll('[data-wz-card]')].some(x => /(\b\w+\b) \1\s*$/.test(x.textContent.trim())) }; });
    ok('setup: three progress segments and the step named', w1.segs === 3 && /Question 1 of 3/.test(w1.step || ''), JSON.stringify(w1));
    ok('setup: "I don\'t have a credit card yet" is above the sticky buttons', w1.none);
    ok('setup: card names do not repeat the bank', !w1.dup);
    await p.evaluate(() => [...document.querySelectorAll('dialog[open] [data-wz-card]')][0].click()); await p.waitForTimeout(300);
    await p.evaluate(() => [...document.querySelectorAll('dialog[open] button')].find(x => /^Next/.test(x.textContent.trim())).click()); await p.waitForTimeout(900);
    ok('setup step 2: Next is not marked disabled while it works', await p.evaluate(() => !document.querySelector('dialog[open] [data-wz-next][aria-disabled]')));
    await c.close();
  }
  // example: gain, tabs, copy, benefits, Rupi note, wallet
  {
    const [c, p] = await page(); await p.goto(P); await p.waitForTimeout(3000); await p.click('[data-wz-demo]'); await p.waitForTimeout(5000);
    const go = async (h, ms = 2300) => { await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(ms); };
    await go('#build', 3500);
    const g = await p.evaluate(() => { const d = s => +((s || '').replace(/[^\d]/g, '')) || 0; return { band: d((document.getElementById('planBandN') || {}).textContent), add: d(((document.querySelector('#v-plan .gc-o[data-mode=around] .gc-g') || {}).textContent)), scr: d(((document.querySelector('#v-plan .gc-o[data-mode=scratch] .gc-g') || {}).textContent)) }; });
    ok('Get a card band shows the highest gain on offer', g.band && g.band >= g.add && g.band >= g.scr, JSON.stringify(g));
    await go('#home');
    const tile = await p.evaluate(() => { const t = [...document.querySelectorAll('#v-home button,#v-home a')].find(x => /Get a card/.test(x.textContent) && /₹/.test(x.textContent)); return t ? +(t.textContent.match(/₹([\d,]+)/) || [0, '0'])[1].replace(/,/g, '') : 0; });
    ok('Home Get a card tile matches the band', !tile || tile === g.band, tile + ' vs ' + g.band);
    await go('#merchant');
    const tabs = async v => p.evaluate(v => [...document.querySelectorAll(`#v-${v} .subnav button[data-sub]`)].filter(x => !x.hidden).map(x => x.textContent.trim()).join('|'), v);
    ok('Pay has three tabs', (await tabs('pay')) === 'Shops|Big spend|Offers', await tabs('pay'));
    ok('no sideways arrow when the tabs fit', await p.evaluate(() => ![...document.querySelectorAll('#v-pay .sn-arr')].some(x => x.offsetParent)));
    await go('#build'); ok('Get a card has three tabs', (await tabs('plan')).split('|').length === 3, await tabs('plan'));
    await go('#points'); ok('Travel has four tabs', (await tabs('travel')).split('|').length === 4, await tabs('travel'));
    ok('no internal "easy:" key in the copy', await p.evaluate(() => !/\beasy:/.test(document.body.innerText)));
    await go('#benefits', 2800);
    const bn = await p.evaluate(() => [...document.querySelectorAll('#v-travel details.ben-card')].map(d => ({ open: d.open, n: +(d.querySelector('summary').textContent.match(/(\d+) benefits/) || [0, 0])[1] })));
    ok('My benefits opens the card with the most benefits first', bn.length && bn[0].open && bn.every(x => x.n <= bn[0].n), JSON.stringify(bn));
    await go('#cards');
    const ws = await p.evaluate(() => [...document.querySelectorAll('#v-cards .ws-card')].map(c => ({ n: (c.querySelector('.ws-n') || {}).textContent, rm: Math.round(c.querySelector('.rm').getBoundingClientRect().width) })));
    ok('My cards shows each card\'s name and a 36 px remove button', ws.length && ws.every(x => x.n && x.rm >= 36), JSON.stringify(ws));
    ok('My cards links to what the cards include', await p.evaluate(() => !!document.querySelector('#v-cards [data-gosub=benefits]')));
    await p.evaluate(() => { const a = document.querySelector('[data-ask]'); a && a.click(); }); await p.waitForTimeout(1500);
    ok('Ask Rupi says what goes to the AI service', await p.evaluate(() => /never card numbers/.test((document.querySelector('.aw-note') || {}).textContent || '')));
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    if (AXEP) {
      const src = fs.readFileSync(AXEP, 'utf8'), bad = [];
      for (const h of ['#home', '#merchant', '#build', '#compare', '#fly', '#benefits', '#tricks', '#trip', '#cats', '#pro']) {
        await go(h); await p.evaluate(src);
        const v = await p.evaluate(async () => { const r = await axe.run(document.querySelector('.view:not([hidden])'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag22aa'] }); return r.violations.filter(x => /serious|critical/.test(x.impact)).map(x => x.id + ':' + x.nodes.length); });
        v.length && bad.push(h + ' ' + v.join(','));
      }
      ok('axe: no serious or critical issues on ten screens (WCAG 2.2 AA)', !bad.length, bad.join(' | '));
    }
    await c.close();
  }
  if (/vybemoney\.co\.in/.test(BASE)) {
    const r = await fetch(BASE + '/api/public/card-planner/search');
    ok('GET on the search API answers 405', r.status === 405, r.status);
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  const n = R.filter(Boolean).length; console.log(`${n} passed, ${R.length - n} failed`); await b.close(); process.exit(R.length - n ? 1 : 0);
})();
