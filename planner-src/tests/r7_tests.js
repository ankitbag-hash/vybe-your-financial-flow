// 10 Dec (third outside report): Clear everything, My cards count, sheet links, calendar button, dark danger button,
// card-image placeholder, second gate text. Synthetic data in headless contexts only. PORT=8790 node tests/r7_tests.js
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const KEY = 'four-card-ledger.v1';
const seed = st => `try{if(!localStorage.getItem('seeded')){localStorage.setItem('${KEY}',JSON.stringify(${JSON.stringify(st)}));localStorage.setItem('seeded','1')}}catch(e){}`;
(async () => {
  const b = await chromium.launch(); const errs = [];
  const fresh = async (st) => { const c = await b.newContext({ viewport: { width: 1280, height: 900 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (st) await p.addInitScript(seed(st)); return { c, p }; };

  // 1. Clear everything reloads into an empty planner
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia', 'sbicb'], spend: { online: 30000, dining: 15000 } });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4000);
    await p.evaluate(() => document.querySelector('[data-settings]').click()); await p.waitForTimeout(600);
    await p.click('#mnData summary'); await p.click('[data-clear] >> visible=true'); await p.waitForTimeout(400);
    await p.click('[data-clear-go] >> visible=true'); await p.waitForTimeout(4500);
    const r = await p.evaluate(() => [performance.getEntriesByType('navigation')[0].type, (JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}').held || []).length, document.querySelector('#v-home').innerText.slice(0, 80)]);
    ok('Clear everything: page reloads empty', r[0] === 'reload' && r[1] === 0 && /Know which credit card/.test(r[2]), JSON.stringify(r));
    await c.close();
  }

  // 2. My cards: count and fee panel follow a removal
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia', 'sbicb', 'atlas'], spend: { online: 30000, dining: 15000, grocery: 20000 } });
    await p.goto(BASE + '/creditcardplanner/#cards'); await p.waitForTimeout(5000);
    await p.click('#v-cards .rm[data-held="infinia"]'); await p.waitForTimeout(300);
    const lede = await p.evaluate(() => document.querySelector('#v-cards .vhd .lede').textContent);
    ok('My cards: count updates at once', /^2 cards in your wallet/.test(lede), lede);
    let fee = '';
    for (let i = 0; i < 30; i++) { await p.waitForTimeout(400); fee = await p.evaluate(() => { const w = document.querySelector('#wFee'); return w && !w.classList.contains('wfee-wait') ? w.innerText : ''; }); if (fee) break; }
    ok('My cards: fee panel comes back for the cards left, without Infinia', !!fee && !/Infinia/.test(fee) && /SBI/.test(fee), fee.slice(0, 160));
    await c.close();
  }

  // 3. Alerts: Open the tracker lands on the reminders section; no calendar button with nothing due
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia', 'sbicb'], spend: { online: 30000 } });
    await p.goto(BASE + '/creditcardplanner/#pay'); await p.waitForTimeout(3500);
    await p.evaluate(() => { location.hash = 'home'; }); await p.waitForTimeout(1000);
    await p.evaluate(() => document.querySelector('[data-alerts]').click()); await p.waitForTimeout(600);
    ok('Alerts: no calendar download when nothing is due', await p.evaluate(() => !document.querySelector('#alertIn [data-ics-all]')));
    await p.click('#alertIn [data-gosub="track"]'); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { const m = document.querySelector('#v-travel [data-mod="track"]'); const t = m ? m.getBoundingClientRect().top : -1; return [location.hash, !document.querySelector('#v-travel').hidden, Math.round(t), m && m.classList.contains('open')]; });
    ok('Alerts: Open the tracker shows Travel at the reminders section', r[0] === '#travel' && r[1] && r[2] >= 0 && r[2] < 260 && r[3], JSON.stringify(r));
    await p.goBack(); await p.waitForTimeout(1200);
    ok('Alerts: Back from the tracker returns to Home', await p.evaluate(() => !document.querySelector('#v-home').hidden), await p.evaluate(() => location.hash));
    await c.close();
  }

  // 4. Dark mode: danger button text readable; card image placeholder not black; gate text
  {
    const { c, p } = await fresh({ v: 8, theme: 'dark' });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => document.querySelector('[data-settings]').click()); await p.waitForTimeout(600);
    const col = await p.evaluate(() => getComputedStyle(document.querySelector('#setIn [data-clear]')).color);
    ok('Dark mode: Clear everything has dark text on its light red button', col !== 'rgb(255, 255, 255)', col);
    await c.close();
    const r2 = await fresh();
    await r2.p.goto(BASE + '/creditcardplanner/#cards'); await r2.p.waitForTimeout(3500);
    const bg = await r2.p.evaluate(() => { const a = document.querySelector('.art.img'); return a ? getComputedStyle(a).backgroundColor : 'none'; });
    ok('Card images: placeholder is not solid black', bg !== 'rgb(26, 26, 26)', bg);
    const html = await r2.p.evaluate(() => document.body.innerHTML);
    ok('No "Needs HDFC Infinia or Diners Black" anywhere on My cards', !/Needs HDFC Infinia or Diners Black/.test(html));
    await r2.c.close();
  }

  // 5. Returning visitors: an old kept runtime from shell 1 is not used
  {
    const html = await (await fetch(BASE + '/creditcardplanner/')).text();
    ok('Shell number raised to 2 (returning visitors load this build at once)', /<meta name="vm-shell" content="2">/.test(html));
  }

  ok('No page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
