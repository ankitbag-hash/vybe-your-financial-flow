// 16 Dec 2026 (second batch): nights and style at the top of the trip guide, Priority Pass lounges, restaurants and sleep
// pods at each country's main airports with card-by-card advice, trip rewards on your own cards, the Cambodia airport,
// lounges on card pages, and the card-page fixes from the full audit (no negative rupees, no "1 points", Tata Neu suits).
// PORT=8790 node tests/dec16b_tests.js   or   BASE=https://vybemoney.co.in node tests/dec16b_tests.js
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const page = async () => { const c = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(String(e))); return [c, p]; };
  const guide = async (p, id) => { await p.goto(P + '#country.' + id); await p.waitForSelector('.cty-tiles', { timeout: 20000 }); await p.waitForTimeout(600); };
  const sheet = (p, t) => p.evaluate(t => { const s = [...document.querySelectorAll('#ctyOut .sheet')].find(x => new RegExp(t).test((x.querySelector('h2,h3') || {}).textContent || '')); return s ? s.textContent.replace(/\s+/g, ' ') : ''; }, t);
  {
    const [c, p] = await page(); await guide(p, 'my');
    const top = await p.evaluate(() => { const f = document.querySelector('#ctyForm'); const n = f.querySelector('[data-ctyb=nts]'), s = f.querySelector('[data-ctyb=sty]'); return { n: n && n.value, nVis: !!(n && n.offsetParent), sVis: !!(s && s.offsetParent), sug: n && [...n.options].some(o => /suggested/.test(o.textContent)), budSel: !!document.querySelector('#ctyBud [data-ctyb]') }; });
    ok('nights and style are visible at the top, with the suggested nights', top.nVis && top.sVis && top.sug && top.n === '5', JSON.stringify(top));
    ok('the budget has no second set of nights and style controls', !top.budSel);
    await p.selectOption('#ctyForm [data-ctyb=nts]', '9'); await p.waitForTimeout(500);
    const bud = await sheet(p, 'Trip budget');
    ok('changing nights at the top resizes the budget', /9 nights/.test(bud) && /Hotel, 9 nights/.test(bud));
    const ap = await sheet(p, 'At the airport');
    ok('Kuala Lumpur lists Priority Pass lounges, a restaurant and sleep pods', /Plaza Premium Lounge/.test(ap) && /Travellers Bar/.test(ap) && /Capsule Transit/.test(ap), ap.slice(0, 200));
    ok('no generic "open the app" sentence where the airport is listed', !/open the Priority Pass, LoungeKey or DragonPass app \(whichever/i.test(ap));
    await c.close();
  }
  {
    // example cards (headless profile only): card-by-card lounge advice and trip rewards
    const [c, p] = await page(); await p.goto(P); await p.waitForTimeout(2500); await p.click('[data-wz-demo]'); await p.waitForTimeout(2000);
    await guide(p, 'my');
    const ap = await sheet(p, 'At the airport');
    ok('your cards: one short line per card (visits, programme) and a one-line key', /Regalia Gold6 a yearPriority Pass/.test(ap) && /Priority Pass: the lounges below/.test(ap), ap.slice(0, 300));
    ok('a sleep-pod pick for a long wait', /Good picksLong wait: /.test(ap));
    const bud = await sheet(p, 'Trip budget');
    ok('trip rewards on your cards, within monthly caps', /Estimated reward value on your cards: about ₹[\d,]+/.test(bud) && /one month's bonus caps/.test(bud), (bud.match(/Estimated reward[^\n]*/) || [''])[0]);
    await c.close();
  }
  {
    const [c, p] = await page(); await guide(p, 'kh');
    const ap = await sheet(p, 'At the airport');
    ok('Cambodia: Techo International (KTI) replaced the old Phnom Penh airport', /Techo International Airport \(KTI\)/.test(ap) && /Plaza Premium Lounge/.test(ap));
    await c.close(); const [c2, p2] = await page(); await guide(p2, 'ae');
    const ae = await sheet(p2, 'At the airport');
    ok('Dubai keeps its own note and folds the full Priority Pass list', /Sleep 'n Fly|marhaba/i.test(ae) && await p2.evaluate(() => [...document.querySelectorAll('#ctyOut details.acc summary')].some(s => /Priority Pass lounges here/.test(s.textContent))));
    await c2.close(); const [c3, p3] = await page(); await guide(p3, 'qa');
    const qa = await sheet(p3, 'At the airport');
    ok('Doha: no Priority Pass list (Priority Pass stopped at Hamad)', /stopped working at Hamad/.test(qa) && !/Priority Pass at the airport/.test(qa));
    await c3.close();
  }
  {
    const [c, p] = await page();
    const txt = async id => { await p.goto(BASE + '/creditcardplanner/card/' + id); await p.waitForTimeout(200); return p.evaluate(() => document.body.innerText); };
    const t1 = await txt('travelone');
    ok('TravelOne page: Airport lounges section and a lounge line in the summary', /Airport lounges\n/.test(t1) && /Airport lounges: 6 a year in India; 4 a year abroad/.test(t1));
    const dcb = await txt('dcb');
    const dl = (dcb.split('Airport lounges\n')[1] || '').split('\n').find(x => /^Abroad:/.test(x)) || '';
    ok('Diners Black: lounge programme abroad is Diners Club', /Diners Club/.test(dl), dl);
    const ap = await txt('amexplat');
    ok('no negative rupee amounts (shown as a loss)', !/₹-/.test(ap) && /a loss of about ₹/.test(ap));
    const tn = await txt('tataneu');
    ok('Tata Neu suits names its app rate, not "one simple card"', !/one simple card/.test(tn) && /Tata Neu/.test((tn.match(/Suits you[^\n]*/) || [''])[0]));
    const rb = await txt('rblsafarilite');
    ok('no "1 points"', !/\b1 points\b/.test(rb));
    await c.close();
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`\n${n} passed, ${R.length - n} failed`); process.exit(n === R.length ? 0 : 1);
})();
