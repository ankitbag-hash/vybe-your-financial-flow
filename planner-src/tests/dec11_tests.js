// 11 Dec decisions: N2 (higher figure everywhere), F1 (new to credit: 2–3 cards in order), ON3 (tour skip works),
// D1 (MakeMyTrip ICICI 0% forex), E3 (RuPay offer continues). Synthetic state, headless only. PORT=8790 node tests/dec11_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const ST = JSON.parse(fs.readFileSync(__dirname + '/../suite/state_reportH.json', 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const rs = t => +((/[−-]?₹([\d,]+)/.exec(t) || [, '0'])[1].replace(/,/g, '')) * (/[−-]₹/.test(t) ? -1 : 1);
// engine data checks
{ const src = fs.readFileSync(__dirname + '/../core.b.js', 'utf8');
  const { CARDS } = new Function('const VM_TODAY="2027-03-01";' + src + ';return {CARDS};')();
  const m = CARDS.find(c => c.id === 'icicimmt'), r = CARDS.find(c => c.id === 'rupaycb');
  ok('MakeMyTrip ICICI: 0% forex, UPI 1%, myCash expiry stated', m.fx === 0 && m.upi === 1 && m.r.upi[0].r === 1 && /expires 2 years/.test(m.perks), JSON.stringify({ fx: m.fx, upi: m.upi, perks: m.perks }));
  ok('RuPay Cashback: 0% forex ends 31 Jan 2027 (E3, 12 Dec)', r.dated && r.dated[0].from === '2027-02-01' && r.dated[0].set.fx === 4.13, JSON.stringify(r.dated)); }
(async () => {
  const b = await chromium.launch(); const errs = [];
  const fresh = async (st, vp) => { const c = await b.newContext({ viewport: vp || { width: 390, height: 844 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (st) await p.addInitScript(`if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('four-card-ledger.v1',${JSON.stringify(JSON.stringify(st))})}`); return { c, p }; };
  // N2: Get a card leads with the same (higher) figure as Home
  { const { c, p } = await fresh(ST);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6000); await p.waitForFunction(() => /Earn\s+₹[\d,]+\s+more/.test(document.body.innerText), null, { timeout: 8000 }).catch(() => 0);
    const home = await p.evaluate(() => { const m = /Earn\s+(₹[\d,]+)\s+more/.exec(document.body.innerText); return m ? m[1] : ''; });
    await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(3000);
    const gc = await p.evaluate(() => [...document.querySelectorAll('.pill.up')].map(x => x.innerText));
    const first = gc[0] || '';
    ok('Get a card: first figure is "Up to … more than your cards make today"', /^Up to .* a year more than your cards make today/.test(first), JSON.stringify(gc));
    ok('…and it matches Home\'s "Earn ₹X more"', home && rs(first) === rs(home), home + ' vs ' + first);
    ok('…with the keep-your-cards figure underneath', /Keeping all your cards: \+?₹/.test(await p.evaluate(() => (document.querySelector('.hi-n') || {}).innerText || '')));
    await c.close(); }
  // F1: "I don't have a credit card yet" → at most 3 cards, in order
  { const { c, p } = await fresh(null);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3500);
    await p.click('[data-wizard]'); await p.waitForTimeout(500);
    for (let i = 0; i < 4 && !(await p.$('#wizIn [data-wz-none]')); i++) { await p.click('#wizIn [data-wz-next]'); await p.waitForTimeout(400); }
    await p.click('#wizIn [data-wz-none]'); await p.waitForTimeout(500);
    const toStep = async sel => { for (let i = 0; i < 6 && !(await p.$('#wizIn ' + sel)); i++) { if (await p.$('#wizIn [data-wz-preset]') && !(await p.$('#wizIn [data-wz-use]'))) { await p.click('#wizIn [data-wz-preset]'); await p.waitForTimeout(250); } await p.click('#wizIn [data-wz-next]'); await p.waitForTimeout(450); } };
    await toStep('[data-wz-use]'); const use = await p.$$('#wizIn [data-wz-use]'); await use[0].click(); await p.waitForTimeout(300);
    const nx = await p.$$('#wizIn [data-wz-next]'); await nx[nx.length - 1].click(); await p.waitForTimeout(6000);
    await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(3500);
    const r = await p.evaluate(() => { const s = document.querySelector('.ord-s'); return { items: s ? [...s.querySelectorAll('li')].map(li => li.innerText.replace(/\s+/g, ' ')) : [], slots: document.querySelectorAll('.cc-slot').length }; });
    ok('New to credit: plan has at most 3 cards', r.slots > 0 && r.slots <= 3, JSON.stringify(r));
    ok('…and "Apply in this order" lists them, first "Apply now", then "After 6–12 months"', r.items.length >= 2 && r.items.length <= 3 && /Apply now/.test(r.items[0]) && /After 6–12 months/.test(r.items[1]), JSON.stringify(r.items));
    const vals = r.items.map(rs); ok('…each step adds value', vals.every((v, i) => !i || v >= vals[i - 1]), JSON.stringify(vals));
    await c.close(); }
  // ON3: the Home tour can be skipped without errors
  { const st = Object.assign({}, ST, { coach: 0 }); const { c, p } = await fresh(st);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(5000);
    const btn = await p.$('[data-coach]'); if (btn) { await btn.click().catch(() => {}); await p.waitForTimeout(1500); }
    const tip = await p.$('.coach-tip [data-coach-skip]'); if (tip) { await tip.click(); await p.waitForTimeout(400); }
    ok('Tour: Skip closes it', !(await p.$('.coach-tip')));
    await c.close(); }
  // Rupi: "send me apply link for X" answers with the planner's own Apply button
  for (const [q, want, re] of [['Send me apply link for HSBC live + card', 'Live+', /bitli\.in/], ['how to apply for axis atlas', 'not taking new applications', null], ['apply link for regalia gold', 'Regalia Gold', /./]]) {
    const { c, p } = await fresh(null);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => [...document.querySelectorAll('[data-ask]')].find(x => x.offsetParent).click()); await p.waitForTimeout(500);
    await p.fill('#askTxt', q); await p.keyboard.press('Enter'); await p.waitForTimeout(2000);
    const r = await p.evaluate(() => { const log = document.querySelector('#askLog'); const a = [...log.querySelectorAll('a')].map(x => [x.innerText, x.href]); return { t: log.innerText.slice(-400), a }; });
    const ap = r.a.find(([t]) => /Apply|bank|page/i.test(t));
    ok('Rupi "' + q + '": names ' + want + ' and gives an Apply or bank link, no refusal', r.t.includes(want) && (re ? ap && re.test(ap[1]) : true) && !/cannot share/i.test(r.t), JSON.stringify(r).slice(0, 400));
    await c.close(); }
  // Rupi follow-up: "send me the link here" after asking about a card
  { const { c, p } = await fresh(null);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3000);
    await p.evaluate(() => [...document.querySelectorAll('[data-ask]')].find(x => x.offsetParent).click()); await p.waitForTimeout(500);
    for (const q of ['Hsbc live + apply link', 'Send me the link here']) { await p.fill('#askTxt', q); await p.keyboard.press('Enter'); await p.waitForTimeout(2200); }
    const a = await p.evaluate(() => [...document.querySelectorAll('#askLog a')].map(x => x.href));
    ok('Rupi: "Send me the link here" after Live+ gives the Live+ Apply link again', a.length === 2 && a.every(h => /bitli\.in/.test(h)), JSON.stringify(a));
    await c.close(); }
  ok('No page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close(); console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
