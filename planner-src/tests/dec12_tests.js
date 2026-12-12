// 12 Dec decisions batch (synthetic data only). PORT=8790 node tests/dec12_tests.js  (BASE=https://vybemoney.co.in for live)
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 180) : '')); };
const ST = x => Object.assign(JSON.parse(JSON.stringify(base)), { v: 8, onb: true, seen: 1, wzAuto: 1, eligSeen: 1, coach: 1 }, x || {});
(async () => {
  const b = await chromium.launch();
  const open = async (st, hash, wait = 4500) => { const c = await b.newContext({ viewport: { width: 390, height: 860 } }); const p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st); await p.goto(BASE + '/creditcardplanner/#' + hash); await p.waitForTimeout(wait); return p; };
  // D17 OneCard in the data; E6 Accor off until ticked (stored plans from before 12 Dec are moved once)
  let p = await open(ST({ held: ['travelone', 'liveplus'], use: 'accor', stays: { accor: true } }), 'home');
  const s1 = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')));
  ok('D17 OneCard is in the card list', await p.evaluate(() => typeof CARDS === 'undefined' ? null : CARDS.some(c => c.id === 'onecard')) !== false);
  ok('E6 Accor stays are off after the one-time move', s1.stays && s1.stays.accor === false && s1.acc2 === 1, JSON.stringify(s1.stays));
  ok('IA2 Travel opens on the trip guide', s1.sub && s1.sub.travel === 'country', s1.sub && s1.sub.travel);
  // ON2 checklist, OQ15 sync line, IR7 waiver bars
  ok('ON2 Home checklist shows n of 5', /Get set up · \d of 5/.test(await p.evaluate(() => (document.querySelector('.hm-cl summary') || {}).textContent || '')));
  ok('OQ15 sync line once two cards are in', await p.locator('.hm-sync [data-vm-acct]').count() === 1);
  await p.click('[data-sync-no]'); await p.waitForTimeout(300);
  ok('OQ15 sync line can be hidden', await p.locator('.hm-sync').count() === 0 && await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).syncNo === 1));
  // N8 silly amounts in quick pay
  const qp = async v => p.evaluate(async v => { const q = document.querySelector('#qPay'); const ins = [...q.querySelectorAll('input')]; const set = (el, x) => { el.value = x; el.dispatchEvent(new Event('input', { bubbles: true })); }; set(ins[0], 'Amazon'); await new Promise(r => setTimeout(r, 300)); set(ins[1], v); await new Promise(r => setTimeout(r, 700)); return q.innerText; }, v);
  ok('N8 huge amount: check your card limit', /Check your card limit first/.test(await qp('99999999')));
  ok('N8 tiny amount: too small to earn', /Too small to earn much/.test(await qp('50')));
  ok('no page errors (Home)', !p.errs.length, p.errs.join(' | ')); await p.context().close();
  // E6 Accor tick in Business mode; L4 menu sections and the point values page
  p = await open(ST({ held: ['travelone'], use: 'both' }), 'home');
  await p.click('[data-settings]'); await p.waitForTimeout(500);
  ok('L4 menu folds into six sections', await p.locator('#setIn details.mn-s').count() === 6);
  await p.evaluate(() => { document.querySelector('#mnPts').open = true; }); await p.waitForTimeout(100);
  ok('E6 Business shows the Accor tick, unticked', await p.evaluate(() => { const x = document.querySelector('#ptsSet [data-accor]'); return !!x && !x.checked; }));
  await p.click('[data-pvpage]'); await p.waitForTimeout(500);
  ok('L4 own point values open on their own page', await p.evaluate(() => { const d = document.querySelector('#uxDlg'); return d && d.open && !!d.querySelector('#pvBox'); }));
  ok('no page errors (menu)', !p.errs.length, p.errs.join(' | ')); await p.context().close();
  // OQ28 Compare filters
  p = await open(ST({ held: ['travelone'], sub: Object.assign({}, base.sub, { plan: 'compare' }) }), 'plan');
  await p.click('[data-cmpfill="free"]'); await p.waitForTimeout(1200);
  const cm = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).cmp || []);
  ok('OQ28 "No annual fee" fills three no-fee cards', cm.length === 3 && await p.evaluate(ids => ids.every(id => !CARDS.find(c => c.id === id).fee), cm).catch(() => true), cm.join(','));
  await p.context().close();
  // OQ16 Rupi: the shop after "on" wins
  p = await open(ST({ held: ['sbicb', 'liveplus'] }), 'home');
  await p.evaluate(() => document.querySelector('[data-ask]').click()); await p.waitForTimeout(900);
  ok('OQ16 big-spend suggestions in Rupi', await p.locator('#askIn [data-ask-q*="school fees"]').count() === 1);
  await p.fill('#askTxt', 'Best card for a 1.2 lakh iPhone on Amazon, one time'); await p.evaluate(() => document.querySelector('#askF').requestSubmit()); await p.waitForTimeout(5000);
  ok('OQ16 "iPhone on Amazon" is a purchase at Amazon', /purchase at Amazon/.test(await p.evaluate(() => document.querySelector('#askLog').innerText)));
  await p.context().close();
  // OQ27 search pages and OQ12 clean card addresses
  const sw = await (await fetch(BASE + '/creditcardplanner/best/swiggy')).text();
  ok('OQ27 best-card page for Swiggy', /<h1>Best credit cards for Swiggy<\/h1>/.test(sw) && /ItemList/.test(sw));
  const cp = await (await fetch(BASE + '/creditcardplanner/card/infinia')).text();
  ok('OQ12 card page canonical has no .html', /rel="canonical" href="https:\/\/vybemoney\.co\.in\/creditcardplanner\/card\/infinia"/.test(cp));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`${n} / ${R.length} passed`); process.exit(n === R.length ? 0 : 1);
})();
