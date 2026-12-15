// 16 Dec 2026 (night): trip guide presentation pass: every trip input open at the top, no confidence labels, short
// bullets, a route, crisp lounge lines with airport names, top three cards first, reward value (not "back") with shared caps.
// PORT=8790 node tests/dec16c_tests.js   or   BASE=https://vybemoney.co.in node tests/dec16c_tests.js
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const page = async (w = 390) => { const c = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); return [c, p]; };
  const sheet = (p, t) => p.evaluate(t => { const s = [...document.querySelectorAll('#ctyOut .sheet')].find(x => new RegExp(t).test((x.querySelector('h2,h3') || {}).textContent || '')); return s ? s.textContent : ''; }, t);
  const [c, p] = await page(1280);
  await p.goto(P); await p.waitForTimeout(2500); await p.click('[data-wz-demo]'); await p.waitForTimeout(2000);
  await p.goto(P + '#country.tz'); await p.waitForSelector('.cty-tiles', { timeout: 20000 }); await p.waitForTimeout(700);
  const f = await p.evaluate(() => { const F = document.querySelector('#ctyForm'); const vis = s => { const e = F.querySelector(s); return !!(e && e.offsetParent); }; return { c: vis('[data-cty=c]'), m: vis('[data-cty=m]'), from: vis('[data-cty=from]'), pax: vis('[data-cty=pax]'), nts: vis('[data-ctyb=nts]'), sty: vis('[data-ctyb=sty]'), det: !!F.querySelector('details') }; });
  ok('all trip inputs are open at the top, the same way', f.c && f.m && f.from && f.pax && f.nts && f.sty && !f.det, JSON.stringify(f));
  ok('no confidence labels (High / Medium / Low) in the guide', await p.evaluate(() => !document.querySelector('#ctyOut .tp-c')));
  ok('the route shows as stops with nights', await p.evaluate(() => document.querySelectorAll('#ctyOut .cty-route li').length >= 3));
  const ap = await sheet(p, 'At the airport');
  ok('airports are named, not just coded', /Kilimanjaro \(JRO\)/.test(ap) && /Zanzibar \(ZNZ\)/.test(ap) && !/JRO \(JRO\)/.test(ap), ap.slice(0, 200));
  const ho = await sheet(p, 'Hotels');
  ok('hotels with points name the country, not an airport code', !/Hotel in JRO/.test(ho));
  const bud = await sheet(p, 'Trip budget');
  const pcts = (bud.match(/· (\d+(?:\.\d)?)%/g) || []).map(x => parseFloat(x.slice(2)));
  ok('reward value wording, each line a sane rate', /Estimated reward value/.test(bud) && !/earns about .* back/.test(bud) && pcts.length && pcts.every(x => x < 40), pcts.join(','));
  const yr = await p.evaluate(() => (document.querySelector('.cty-mon-k') || {}).textContent || '');
  ok('calendar legend: Best, Busy, OK, Avoid', /Best/.test(yr) && /Avoid/.test(yr) && /OK/.test(yr), yr);
  ok('long sentences read as bullets', await p.evaluate(() => document.querySelectorAll('#ctyOut .cty-b li').length >= 10));
  ok('money rules and network perks fold away', await p.evaluate(() => [...document.querySelectorAll('#ctyOut details.acc summary')].some(s => /Money rules/.test(s.textContent))));
  ok('no page errors', !errs.length, errs.join(' | '));
  await c.close(); await b.close();
  console.log(`${R.filter(Boolean).length} passed, ${R.filter(x => !x).length} failed`); process.exit(R.every(Boolean) ? 0 : 1);
})();
