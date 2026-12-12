// 10 Dec (second outside report): plan-building hang, parser drops, Compare gate text, theme switch, contact link, fares labels.
// Synthetic data in headless contexts only. PORT=8790 node tests/r6_tests.js (or BASE=...)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const KEY = 'four-card-ledger.v1';
(async () => {
  const b = await chromium.launch(); const errs = [];
  const fresh = async (vp, seed) => { const c = await b.newContext({ viewport: vp || { width: 1280, height: 900 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (seed) await p.addInitScript(`try{if(!sessionStorage.getItem('s')){localStorage.setItem('${KEY}',JSON.stringify(${JSON.stringify(seed)}));sessionStorage.setItem('s','1')}}catch(e){}`); return { c, p }; };
  const wzText = p => p.evaluate(() => (document.querySelector('#wizIn') || {}).innerText || '');
  const toStep = async (p, sel) => { for (let i = 0; i < 5 && !(await p.$('#wizIn ' + sel)); i++) { if (await p.$('#wizIn [data-wz-preset]') && !(await p.$('#wizIn [data-wz-use]'))) { await p.click('#wizIn [data-wz-preset]'); await p.waitForTimeout(250); } await p.click('#wizIn [data-wz-next]'); await p.waitForTimeout(450); } };

  // 1. Show my plan right after picking a points option (used to hang on "Building your plan…")
  for (const gap of [10, 40]) {
    const { c, p } = await fresh();
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.click('[data-wizard]'); await p.waitForTimeout(400); await toStep(p, '[data-wz-use]');
    const use = await p.$$('#wizIn [data-wz-use]'); await use[1].click(); await p.waitForTimeout(gap);
    const nx = await p.$$('#wizIn [data-wz-next]'); await nx[nx.length - 1].click();
    let t = '';
    for (let w = 0; w < 30; w++) { await p.waitForTimeout(500); t = await wzText(p); if (/a year, after fees/.test(t)) break; } // live search can take several seconds
    ok(`Plan shows after a ${gap} ms tap (no stuck "Building your plan")`, !/Building your plan/.test(t) && /a year, after fees/.test(t), t.slice(0, 120));
    await c.close();
  }

  // 2. One-line spends: travel is split, unknown amounts are named
  {
    const { c, p } = await fresh();
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.click('[data-wizard]'); await p.waitForTimeout(400); await toStep(p, '#wzOne');
    await p.fill('#wzOne', '15k dining, 30k travel, 25k online shopping, 10k utilities, 20k groceries'); await p.click('[data-wz-one]'); await p.waitForTimeout(400);
    let t = await wzText(p);
    ok('One-line: 30k travel becomes flights ₹18,000 + hotels ₹12,000', /Flights ₹18,000/.test(t) && /Hotels ₹12,000/.test(t) && /split 60:40/.test(t), (t.match(/Filled from[^\n]*/) || [''])[0]);
    const sp = await p.evaluate(k => (JSON.parse(localStorage.getItem(k) || '{}').spend || {}), KEY);
    ok('One-line: travel amounts saved to the spends', sp.flights === 18000 && sp.hotels === 12000, JSON.stringify(sp));
    await p.fill('#wzOne', '10k blahblah, 5k swiggy'); await p.click('[data-wz-one]'); await p.waitForTimeout(400);
    t = await wzText(p);
    ok('One-line: an amount it cannot place is named, not dropped silently', /couldn't place "10k blahblah"/.test(t), (t.match(/Filled from[^\n]*/) || [''])[0]);
    await c.close();
  }

  // 3. Rupi: travel split and unread note
  {
    const { c, p } = await fresh();
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => [...document.querySelectorAll('[data-ask]')].find(x => x.offsetParent).click()); await p.waitForTimeout(500);
    await p.fill('#askTxt', '15k dining, 30k travel, 10k blahblah'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
    const t = await p.evaluate(() => document.querySelector('#askLog').innerText);
    ok('Rupi: travel split into flights and hotels, unplaced amount named', /Flights/.test(t) && /Hotels/.test(t) && /couldn.t place/.test(t), t.slice(-400));
    await c.close();
  }

  // 4. Compare: invite-only cards say what they need, not their own name
  {
    const { c, p } = await fresh(null, { v: 8, held: ['infinia', 'sbicashback'], spend: { online: 30000, dining: 10000, grocery: 15000 }, cmp: ['infinia', 'sbicashback'] });
    await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(4000);
    const html = await p.evaluate(() => document.body.innerHTML);
    ok('Compare/card sheet: no "Needs HDFC Infinia or Diners Black"', !/Needs HDFC Infinia or Diners Black/.test(html));
    await c.close();
  }

  // 5. Theme switch: pills never show light-on-light mid-switch
  {
    const { c, p } = await fresh(null, { v: 8 });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => { document.querySelector('[data-settings]').click(); document.querySelectorAll('#setIn details').forEach(d => d.open = true); }); await p.waitForTimeout(600);
    const read = () => p.evaluate(() => { const x = document.querySelector('[data-accent-set="emerald"]'); const c = getComputedStyle(x); return [c.backgroundColor, c.color]; });
    await p.click('[data-theme-set="dark"] >> visible=true'); await p.waitForTimeout(40); const d = await read();
    await p.click('[data-theme-set="light"] >> visible=true'); await p.waitForTimeout(40); const l = await read();
    ok('Theme: Dark pills are dark at once', d[0] !== 'rgb(255, 255, 255)', d.join(' / '));
    ok('Theme: Light pills are light at once', l[0] === 'rgb(255, 255, 255)', l.join(' / '));
    await c.close();
  }

  // 6. Contact links the email; Pay tile breaks BookMyShow at a word part; flight labels on one line
  {
    const { c, p } = await fresh();
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => { const b = document.querySelector('[data-info="contact"]'); b && b.click(); }); await p.waitForTimeout(400);
    const href = await p.evaluate(() => { const a = document.querySelector('#infoIn a[href^="mailto:"]'); return a ? a.getAttribute('href') : ''; });
    ok('Contact: email is a link', href === 'mailto:contact@vybemoney.co.in', href);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    await p.goto(BASE + '/creditcardplanner/#pay'); await p.waitForTimeout(2500);
    const bms = await p.evaluate(() => { const e = [...document.querySelectorAll('.mt-n')].find(x => /BookMy/.test(x.textContent.replace(/\u00ad/g, ''))); return e ? e.textContent : ''; });
    ok('Pay: BookMyShow can only break between word parts', /Book­My­Show/.test(bms), JSON.stringify(bms));
    await p.goto(BASE + '/creditcardplanner/#travel'); await p.waitForTimeout(2500);
    await p.evaluate(() => { const b = [...document.querySelectorAll('button,a')].find(x => /^Flights$/.test(x.textContent.trim()) && x.offsetParent); b && b.click(); }); await p.waitForTimeout(800);
    const lab = await p.evaluate(() => ['lv-from', 'lv-to', 'lv-date'].map(id => { const l = document.querySelector(`label[for="${id}"]`); return l ? Math.round(l.getBoundingClientRect().height) : 0; }));
    ok('Flights: From, To and Departure labels are one line each', lab[0] > 0 && lab[0] === lab[2] && lab[1] === lab[2], lab.join(','));
    await c.close();
  }

  ok('No page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
