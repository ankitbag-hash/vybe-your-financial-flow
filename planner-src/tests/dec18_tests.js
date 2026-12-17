// 18 Dec 2026: the card score before setup (first-visit Home) and the quick answer at start-up for a returning visit.
// PORT=8790 node tests/dec18_tests.js   or   BASE=https://vybemoney.co.in node tests/dec18_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const page = async (w = 390) => { const c = await b.newContext({ viewport: { width: w, height: 844 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); return [c, p]; };
  // 1. first visit: the card score block
  {
    const [c, p] = await page();
    await p.goto(P); await p.waitForSelector('#hpQs', { timeout: 20000 });
    const g = await p.evaluate(() => ({ h: (document.querySelector('#hpQsT') || {}).textContent, n: document.querySelectorAll('#hpQs [data-qs] img').length, t: document.querySelectorAll('#hpQs [data-qst]').length, on: (document.querySelector('#hpQs [data-qst][aria-pressed=true]') || {}).textContent }));
    ok('first visit shows "What\'s your card score?" with card pictures and spend levels', /card score/.test(g.h) && g.n >= 9 && g.t === 5 && /50,000/.test(g.on), JSON.stringify(g));
    await p.click('[data-qsgo]'); await p.waitForTimeout(300);
    ok('no card tapped: asks for one', /Tap at least one card/.test(await p.$eval('#qsOut', e => e.textContent)));
    await p.click('[data-qs="amazonpay"]'); await p.click('[data-qs="regalia"]');
    ok('tapping a card marks it chosen and clears the hint', await p.evaluate(() => document.querySelector('[data-qs="regalia"]').getAttribute('aria-pressed') === 'true' && !document.querySelector('#qsOut .qs-msg')));
    await p.click('[data-qst="100000"]');
    const t0 = Date.now(); await p.click('[data-qsgo]'); await p.waitForSelector('.qs-r', { timeout: 25000 }); const ms = Date.now() - t0;
    await p.waitForFunction(() => !document.querySelector('.qs-chk'), null, { timeout: 30000 });
    const r = await p.evaluate(() => ({ s: document.querySelector('.qs-pct').textContent, est: document.querySelector('.qs-r-h small').textContent, brag: document.querySelector('.qs-r [data-brag]').dataset.brag, ring: document.querySelector('.qs-r .hx-ring b').textContent, kv: document.querySelector('.qs-kv').textContent }));
    const n = +(/(\d+)\/100/.exec(r.s) || [])[1];
    ok('a score out of 100, labelled an estimate for the spend picked', n >= 0 && n <= 100 && /estimate for ₹1 lakh a month/.test(r.est), r.s + ' · ' + r.est + ' · ' + ms + ' ms');
    ok('ring, share button and score agree; yearly amounts shown', r.ring === String(n) && r.brag === String(n) && /₹[\d,]+ a year.*₹[\d,]+ a year/.test(r.kv), JSON.stringify(r));
    ok('nothing saved before "Make it exact"', await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}'); return !(s.held || []).length; }));
    await p.click('[data-qsfix]'); await p.waitForTimeout(800);
    const w = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}'); const tot = Object.values(s.spend || {}).reduce((a, x) => a + (+x || 0), 0); return { open: document.getElementById('wizDlg').open, q: document.querySelector('#wizIn').textContent, held: s.held, tot }; });
    ok('"Make it exact" keeps the cards, fills typical amounts and opens the spending question', w.open && /Question 2 of 3/.test(w.q) && w.held.join() === 'amazonpay,regalia' && w.tot > 90000 && w.tot < 110000, JSON.stringify({ open: w.open, held: w.held, tot: w.tot }));
    await p.keyboard.press('Escape'); await p.waitForTimeout(6000);
    ok('closing setup early still shows a plan for those cards', await p.evaluate(() => !!document.querySelector('#v-home .hx-big') && !document.querySelector('#hpQs')));
    await c.close();
  }
  // 2. a friend's link points at the score
  {
    const [c, p] = await page();
    await p.goto(P + '?utm_source=share&utm_medium=score'); await p.waitForSelector('#hpQs', { timeout: 20000 });
    ok('friend landing links to the card score', await p.evaluate(() => !!document.querySelector('.hp-ref [data-qsjump]')));
    await c.close();
  }
  // 3. returning visit, nothing kept from this build: the quick answer shows the score before the full search ends
  {
    const st = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
    Object.assign(st, { held: ['infinia', 'amazonpay', 'swiggyblck'], onb: true, max: 4 });
    Object.assign(st.spend, { amazon: 7000, swiggy: 5000, dining: 6500, grocery: 9000, online: 4000, utilities: 3500, offline: 12000, flights: 9000, hotels: 4000 });
    const [c, p] = await page();
    await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
    await p.route('**/card-planner/search', async r => { const fast = /"fast":1/.test(r.request().postData() || ''); if (!fast) await new Promise(z => setTimeout(z, 7000)); try { await r.fulfill({ response: await r.fetch() }); } catch (e) {} });
    const t0 = Date.now(); await p.goto(P + '#home');
    await p.waitForSelector('.hx-gs', { timeout: 20000 }); const at = Date.now() - t0;
    const pill = await p.evaluate(() => ({ refining: document.body.classList.contains('refining'), t: (document.querySelector('.busy-pill .bp-t') || {}).textContent }));
    ok('returning visit: the score shows from the quick answer while the full search is still running', at < 6500 && pill.refining && /Finishing your plan/.test(pill.t), at + ' ms · ' + JSON.stringify(pill));
    await p.waitForFunction(() => !document.body.classList.contains('refining'), null, { timeout: 30000 });
    ok('the full answer then settles the page', await p.evaluate(() => !!document.querySelector('.hx-gs') && !document.body.classList.contains('busy')));
    await p.unrouteAll({ behavior: 'ignoreErrors' }); await c.close();
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`\n${n} passed, ${R.length - n} failed`); process.exit(R.length - n ? 1 : 0);
})();
