// Full-page phone screenshots with a synthetic 13-card wallet, for checking how screens look. Server must be running (tools/restart.sh).
// node tools/shots.js <dark|light> <outPrefix> [width] [steps...]   e.g. node tools/shots.js dark /tmp/v 390 home cards spends plan
// Steps: a hash like home, or "mer:MakeMyTrip:5000" (Pay shop search), or "big:120000" (Big spend amount).
const { chromium } = require('playwright'); const fs = require('fs');
const P = (process.env.BASE || 'http://127.0.0.1:8790') + '/creditcardplanner/';
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const HELD = ['infinia', 'regalia', 'amazonpay', 'flipkartaxis', 'travelone', 'swiggy', 'marriott', 'epm', 'liveplus', 'atlas', 'icicimmt', 'premier', 'rupaycb'];
Object.assign(st, { held: process.env.HELD ? process.env.HELD.split(',') : HELD, onb: true, cy: { travelone: { m: 4, spent: 120000 } } });
if (!process.env.LOW) Object.assign(st.spend, { amazon: 6000, flipkart: 3000, online: 4000, swiggy: 4000, zomato: 2000, dining: 6000, grocery: 8000, utilities: 4000, telecom: 1500, fuel: 5000, upi: 3000, offline: 10000, flights: 10000, hotels: 5000, intl: 4000, insurance: 3000 });
if (process.env.DETAIL) st.spMode = 'detail';
const [scheme = 'dark', pre = '/tmp/v', w = '390', ...steps] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: +w, height: 844 }, deviceScaleFactor: 1, colorScheme: scheme });
  await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.goto(P + '#home'); await p.waitForTimeout(7000);
  for (const s of (steps.length ? steps : ['home'])) {
    const [k, a, v] = s.split(':');
    if (k === 'mer') {
      await p.evaluate(() => { location.hash = '#pay'; }); await p.waitForTimeout(900);
      await p.fill('#mer-q', a); await p.locator('#mer-q').press('Enter'); await p.waitForTimeout(500);
      if (v) await p.evaluate(v => { const x = document.querySelector('[data-mer="amt"]'); if (x) { x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); } }, v);
      await p.waitForTimeout(1200);
    } else if (k === 'click') {
      await p.evaluate(sel => { const e = document.querySelector(sel); e && e.click(); }, a); await p.waitForTimeout(1000);
    } else {
      await p.evaluate(h => { location.hash = '#' + h; }, k); await p.waitForTimeout(1600);
      await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
    }
    if (k === 'click') continue;
    const name = pre + '_' + s.replace(/[^a-z0-9]+/gi, '-') + '.png';
    await p.screenshot({ path: name, fullPage: true });
    console.log(name, await p.evaluate(() => document.documentElement.scrollHeight));
  }
  console.log(errs.join(' | ') || 'no errors'); await b.close();
})();
