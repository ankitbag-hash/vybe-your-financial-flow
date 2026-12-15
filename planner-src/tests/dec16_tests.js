// 16 Dec 2026: plain-words card pages for every card, trip guide corrections (ChatGPT review, checked against official
// sources), the Don't-miss list and month strip, one Africa group, and TravelOne's milestone counting insurance and bills.
// PORT=8790 node tests/dec16_tests.js   or   BASE=https://vybemoney.co.in node tests/dec16_tests.js
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  // engine: TravelOne insurance counts toward the 12L milestone, though it earns nothing
  if (!/vybemoney\.co\.in/.test(BASE)) {
    const src = fs.readFileSync(__dirname + '/../core.b.js', 'utf8');
    const { ENG, CATS } = new Function('const VM_TODAY="2026-12-16";' + src + ';return {ENG,CATS};')();
    const st = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state, zero = Object.fromEntries(CATS.map(k => [k.id, 0]));
    const net = ins => ENG.stack(Object.assign({}, st, { spend: Object.assign({}, zero, { offline: 91667, insurance: ins }), held: ['travelone'], portalOk: false }), ['travelone']).net;
    const a = net(0), b = net(15000);
    ok('TravelOne: ₹1.8L of insurance a year adds the 10,000-point milestone (insurance earns nothing itself)', b - a > 9000 && b - a < 11000, `${Math.round(a)} → ${Math.round(b)}`);
  }
  const b = await chromium.launch(); const errs = [];
  const page = async (w = 390, h = 844) => { const c = await b.newContext({ viewport: { width: w, height: h } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e))); return [c, p]; };
  // card pages: plain-words blocks on every card, old content kept
  {
    const [c, p] = await page();
    for (const id of ['travelone', 'infinia', 'sbicb', 'amazonpay', 'magnus']) {
      await p.goto(BASE + '/creditcardplanner/card/' + id); await p.waitForTimeout(300);
      const t = await p.evaluate(() => ({ h: [...document.querySelectorAll('h2')].map(x => x.textContent), body: document.body.innerText }));
      const has = ['In 30 seconds', 'On every ₹100 you spend', 'An example', 'Where it pays most', 'Questions people ask'].every(x => t.h.includes(x));
      ok(`${id}: summary, ₹100 table, example and the old sections all present`, has, t.h.join(' | '));
    }
    await p.goto(BASE + '/creditcardplanner/card/travelone'); await p.waitForTimeout(300);
    const t1 = await p.evaluate(() => document.body.innerText);
    ok('TravelOne: shows both values (₹24 at HSBC, ₹48 moved to partners for hotels)', /24 points[\s\S]{0,20}₹24[\s\S]{0,20}₹48/.test(t1));
    ok('TravelOne: airline-site and abroad rates shown (4 points)', /Airline site or travel site[\s\S]{0,40}4 points/.test(t1) && /Spends abroad/.test(t1));
    ok('TravelOne: lists Accor, Marriott and Air India partners with ratios', /ALL Accor 1:1/.test(t1) && /Marriott Bonvoy 1:1/.test(t1) && /Air India Maharaja Club 1:1/.test(t1));
    ok('TravelOne: milestone in rupees', /10,000 points at ₹12L a year \(about ₹10,000/.test(t1));
    ok('TravelOne: suits travellers who move points, not "one simple card"', /move points to airline or hotel partners/.test(t1) && !/one simple card/.test(t1));
    ok('TravelOne: insurance and bills count toward the milestone (note)', /Insurance premiums and bill payments earn no points but count/.test(t1));
    await c.close();
  }
  // trip guide: Tanzania corrections, Don't miss, month strip, groups
  {
    const [c, p] = await page(); await p.goto(P + '#country.tz'); await p.waitForSelector('.cty-tiles', { timeout: 20000 }); await p.waitForTimeout(800);
    const g = await p.evaluate(() => ({
      tile: document.querySelector('.cty-tiles li').innerText, al: (document.querySelector('.cty-al') || {}).innerText || '', mon: document.querySelectorAll('.cty-mon li').length,
      cur: !!document.querySelector('.cty-mon li.cur'), body: document.getElementById('ctyOut').innerText,
      groups: [...document.querySelectorAll('select[data-cty="c"] optgroup')].map(x => x.label)
    }));
    ok('Tanzania: the visa tile adds the entry insurance (₹8,400 in all)', /₹3,900 entry insurance/.test(g.tile) && /₹8,400 in all/.test(g.tile), g.tile);
    ok("Tanzania: Don't miss names the one-policy insurance and yellow fever", /one policy covers the mainland and Zanzibar/.test(g.al) && /12 hours or more/.test(g.al), g.al);
    ok('Tanzania: visa notes say 12 hours or more, not more than 12', /12 hours or more/.test(g.body) && !/more than 12 hours/.test(g.body));
    ok('month strip: 12 months with this month marked', g.mon === 12 && g.cur);
    ok('one Africa group and a South Asia group in the country list', g.groups.filter(x => /Africa/.test(x)).length === 1 && g.groups.includes('South Asia'), g.groups.join(' / '));
    ok('IDFC cash note is product-specific (Mayura and Power+)', !/IDFC FIRST credit cards are the exception/.test(g.body));
    ok('Tax-free tip is conditional on a VAT refund scheme', !/^Keep tax-free shopping forms/m.test(g.body));
    await c.close();
    for (const [id, want] of [['th', 1], ['fr', 0]]) {
      const [c2, p2] = await page(); await p2.goto(P + '#country.' + id); await p2.waitForSelector('.cty-tiles', { timeout: 20000 }); await p2.waitForTimeout(500);
      const t = await p2.evaluate(() => (document.querySelector('.cty-al') || {}).innerText || '');
      ok(id === 'th' ? "Thailand: Don't miss names the TDAC" : "France: no Don't miss box where nothing is easy to miss", want ? /TDAC/.test(t) : !t, t);
      await c2.close();
    }
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`\n${n} passed, ${R.length - n} failed`); process.exit(n === R.length ? 0 : 1);
})();
