// 10 Dec (report H): hotels wallet wording, duplicate fares, route overlap, points types, Rupi notes, settings row,
// confidence badges, abroad cash flag, footer disclosure, shortcuts, load-limit message, Vybe Score link.
// Synthetic data in headless contexts only. PORT=8790 node tests/rh_tests.js
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const KEY = 'four-card-ledger.v1';
const seed = st => `try{if(!localStorage.getItem('seeded')){localStorage.setItem('${KEY}',JSON.stringify(${JSON.stringify(st)}));localStorage.setItem('seeded','1')}}catch(e){}`;
const SP = { online: 30000, dining: 15000, flights: 20000, hotels: 15000, groceries: 12000 };
const OVL = () => { const out = []; document.querySelectorAll('.ctl-b').forEach(r => { const v = r.querySelector('.ctl-v'), k = r.querySelector('.ctl-k'); if (!v || !k || !r.offsetParent) return; const vr = v.getBoundingClientRect(); k.querySelectorAll('b,small').forEach(x => { const g = document.createRange(); g.selectNodeContents(x); const tr = g.getBoundingClientRect(); if (tr.width && tr.right > vr.left + 1 && tr.bottom > vr.top && tr.top < vr.bottom) out.push(x.innerText); }); }); return out; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const fresh = async (st, vp) => { const c = await b.newContext({ viewport: vp || { width: 390, height: 844 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (st) await p.addInitScript(seed(st)); return { c, p }; };

  // 1. Hotels: no "your HSBC value" without an HSBC card; a suggested card is labelled as not held
  {
    const { c, p } = await fresh({ v: 8, held: ['atlas', 'sbicb', 'infinia'], spend: SP, onb: true });
    await p.goto(BASE + '/creditcardplanner/#stay'); await p.waitForTimeout(4500);
    const t = await p.evaluate(() => (document.querySelector('#stayOut') || {}).innerText || '');
    ok('Hotels: Marriott note does not cite an HSBC value you do not have', /Marriott point/.test(t) && !/your HSBC value/.test(t), t.slice(t.indexOf('Marriott point') - 20, t.indexOf('Marriott point') + 160));
    const m = /on ([^,(]+?)(\s\(in your suggested set; you don't hold it yet\))?, /.exec(t.slice(t.indexOf('Pay cash instead and earn')));
    const held = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).held);
    ok('Hotels: the pay-cash card is yours, or marked as not held yet', !m || !!m[2] || /Infinia|Atlas|SBI Cashback/.test(m[1]), m ? m[0] : 'no card line');
    await c.close();
  }
  // 2. Route rows never overlap at tablet and desktop widths
  for (const w of [860, 1024, 1280]) {
    const { c, p } = await fresh({ v: 8, held: ['travelone', 'sbicb', 'flipkartaxis'], spend: SP, onb: true }, { width: w, height: 900 });
    await p.goto(BASE + '/creditcardplanner/#route'); await p.waitForTimeout(4500);
    const o = await p.evaluate(OVL);
    ok('Route: card names clear of the amounts at ' + w + ' px', !o.length, o.join(', '));
    await c.close();
  }
  // 3. My points: airline programmes are flight transfers, and the "up to" value matches the best option
  {
    const { c, p } = await fresh({ v: 8, held: ['atlas', 'infinia'], spend: SP, onb: true });
    await p.goto(BASE + '/creditcardplanner/#points'); await p.waitForTimeout(4500);
    const r = await p.evaluate(() => [...document.querySelectorAll('#ptsOut .sheet')].filter(s => s.querySelector('.pk-kinds')).map(s => {
      const up = /up to ₹([\d.]+)/.exec((s.querySelector('.rng') || {}).textContent || ''); const pills = [...s.querySelectorAll('.pk-k small')].map(x => +((/₹([\d.]+)/.exec(x.textContent) || [])[1] || 0));
      const prodBest = [...s.querySelectorAll('.pk-k')].some(x => /Products and vouchers \(best\)/.test(x.textContent));
      return { up: up ? +up[1] : 0, max: Math.max(0, ...pills), prodBest };
    }));
    ok('My points: "up to" is never below the best option shown', r.length && r.every(x => !x.up || x.up + .001 >= x.max), JSON.stringify(r));
    ok('My points: airline transfers are not filed as products and vouchers (Atlas)', r.length && !r.some(x => x.prodBest), JSON.stringify(r));
    const wrap = await p.evaluate(() => { const k = document.querySelector('.pk-kinds'); return k ? getComputedStyle(k).flexWrap : ''; });
    ok('My points: the ways-to-use pills wrap instead of clipping', wrap === 'wrap', wrap);
    await c.close();
  }
  // 4. Rupi: the yearly note only when a yearly amount was typed
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia'], spend: SP, onb: true });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4000);
    const say = async (q) => { await p.evaluate(() => document.querySelector('[data-ask]').click()); await p.waitForTimeout(500); await p.fill('#askTxt', q); await p.press('#askTxt', 'Enter'); await p.waitForTimeout(1500); return p.evaluate(() => { const a = [...document.querySelectorAll('#askLog .ak-bot, #askLog .ak')]; return a.length ? a[a.length - 1].innerText : ''; }); };
    const a1 = await say('dining 20k, groceries 15k');
    ok('Rupi: no "yearly" note for monthly amounts', /monthly spends/.test(a1) && !/Yearly amounts/.test(a1), a1.slice(0, 200));
    const a2 = await say('insurance 2.4 lakh a year, dining 10k');
    ok('Rupi: the yearly note shows for a yearly amount', /Yearly amounts were divided by 12/.test(a2), a2.slice(0, 220));
    await c.close();
  }
  // 5. Settings at the largest text: the max-cards control sits on one line
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia'], spend: SP, onb: true, ts: 2 });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4000);
    await p.evaluate(() => { document.querySelector('[data-settings]').click(); document.querySelectorAll('#setIn details').forEach(d => d.open = true); }); await p.waitForTimeout(700);
    const r = await p.evaluate(() => { const row = document.querySelector('#setIn .max-row'); if (!row) return null; const ys = [...row.children].map(x => Math.round(x.getBoundingClientRect().top + x.getBoundingClientRect().height / 2)); return Math.max(...ys) - Math.min(...ys); });
    ok('Settings: "Up to … cards" on one line at the largest text', r !== null && r < 8, String(r));
    await c.close();
  }
  // 6. Confidence badges explain themselves; abroad cash flags a card you do not hold
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia', 'atlas'], spend: SP, onb: true });
    await p.goto(BASE + '/creditcardplanner/#lounge'); await p.waitForTimeout(4500);
    const b1 = await p.evaluate(() => { const x = document.querySelector('.tp-cb[data-pop]'); return x ? x.dataset.pop : ''; });
    ok('Confidence label: tap explains High / Medium / Low', /: /.test(b1), b1);
    const cash = await p.evaluate(() => { const t = [...document.querySelectorAll('.cty-sum *')].find(x => /Cash/.test(x.textContent) && /fees on/.test(x.textContent)); return t ? t.closest('div').innerText : ''; });
    ok('Abroad: a cash card you do not hold is flagged', !cash || !/IDFC FIRST|Scapia|Niyo/.test(cash) || /Not one of your cards/.test(cash), cash.slice(0, 200));
    await c.close();
  }
  // 7. Footer disclosure, Vybe Score link only with a real plan
  {
    const { c, p } = await fresh({ v: 8, held: ['infinia', 'sbicb'], spend: SP, onb: true });
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4500);
    const f = await p.evaluate(() => (document.querySelector('.foot') || {}).innerText || '');
    ok('Footer: partner-link disclosure on every page', /Some links are partner links/.test(f), f.slice(0, 200)); // 18 Dec: one short disclosure (Ankit: fewer referral lines)
    const v = await p.evaluate(() => { const a = document.querySelector('[data-vbx]'); return a ? a.getAttribute('href') : ''; });
    ok('Home: one link to the Vybe Score once a plan is in', /^\/vybe-score\?utm_source=planner/.test(v), v);
    await c.close();
  }
  // 8. Manifest shortcuts
  {
    const { c, p } = await fresh(null);
    const m = await (await p.request.get(BASE + '/creditcardplanner/manifest.webmanifest')).json().catch(() => null);
    ok('App shortcuts: Pay, Flights and Points', m && Array.isArray(m.shortcuts) && m.shortcuts.map(s => s.url).join() === '/creditcardplanner/#pay,/creditcardplanner/#fly,/creditcardplanner/#points', JSON.stringify(m && m.shortcuts));
    await c.close();
  }
  // 9. Live fares: identical rows from two airport searches show once (synthetic fare response)
  if (!process.env.BASE) {
    const { c, p } = await fresh({ v: 8, held: ['infinia'], spend: SP, onb: true });
    const seg = { operating_carrier_name: 'Air India Express', departure_time_local: '2027-01-20T12:50:00', arrival_time_local: '2027-01-20T14:35:00', flight_number: '1001', departure_airport: 'BOM', arrival_airport: 'DXB' };
    const it = (id, amt, s2) => ({ ignav_id: id, price: { amount: amt, currency: 'INR' }, outbound: { segments: [Object.assign({}, seg, s2 || {})], duration_minutes: 195 } });
    await p.route('**/api/public/flight-fares', async r => { const d = JSON.parse(r.request().postData() || '{}'); if (d.action === 'search') return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ itineraries: d.origin === 'BOM' ? [it('a', 22984), it('c', 25100, { flight_number: '1003', departure_time_local: '2027-01-20T18:10:00' })] : [it('b', 22984)] }) }); return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }); });
    await p.goto(BASE + '/creditcardplanner/#fly'); await p.waitForTimeout(4000);
    await p.fill('#lv-from', 'BOM'); await p.fill('#lv-to', 'DXB'); await p.fill('#lv-date', '2027-01-20');
    await p.evaluate(() => { const f = document.querySelector('#liveSheet form'); f && f.requestSubmit(); }); await p.waitForTimeout(2500);
    const n = await p.evaluate(() => { const t = (document.querySelector('#liveRes') || {}).innerText || ''; return (t.match(/BOM 12:50 →/g) || []).length + '/' + (t.match(/BOM 18:10 →/g) || []).length; });
    ok('Live fares: the same flight at the same price appears once', /^1\/1$/.test(n), n);
    await c.close();
  }
  // 10. Planner load refused by the hourly limit says so (not "check your connection")
  {
    const { c, p } = await fresh(null);
    await p.route('**/api/public/card-planner/runtime', r => r.fulfill({ status: 429, contentType: 'application/json', body: '{"error":"Too many requests"}' }));
    await p.goto(BASE + '/creditcardplanner/'); await p.waitForTimeout(3000);
    const t = await p.evaluate(() => (document.getElementById('bootMsg') || {}).textContent || '');
    ok('Load limit: says the network is busy, offers Try again', /Lots of visits from your network/.test(t) && /Try again/.test(t), t);
    await c.close();
  }
  ok('No page errors', !errs.length, errs.slice(0, 3).join(' | '));
  console.log(pass + ' / ' + (pass + fail) + ' passed'); await b.close();
})();
