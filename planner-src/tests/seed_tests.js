// Release G: the searches every new visitor sends (first load, and the setup flow's sample) must be answered from the
// build-time seed, not worked out live. Run against the dev server after a build:
//   bash /tmp/restart.sh; PORT=8790 node tests/seed_tests.js
const { chromium } = require('playwright');
const fs = require('fs');
const U = 'http://127.0.0.1:' + (process.env.PORT || 8790) + '/creditcardplanner/';
const norm = v => Array.isArray(v) ? v.map(norm) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, norm(v[k])])) : v;
const seeds = JSON.parse(fs.readFileSync(__dirname + '/../split/seed_cfgs.json', 'utf8')).map(c => JSON.stringify(norm(c)));
(async () => {
  const b = await chromium.launch(); let pass = 0, fail = 0;
  const t = (n, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  ' + JSON.stringify(got))); };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true }); const p = await ctx.newPage();
  const seen = [];
  p.on('response', async r => { if (/card-planner\/search/.test(r.url())) { try { const j = await r.json(); seen.push({ cfg: JSON.parse(r.request().postData()).cfg, ms: j.ms }); } catch (e) {} } });
  await p.goto(U + '#home', { waitUntil: 'load' });
  await p.waitForFunction(() => [...document.querySelectorAll('[data-wizard]')].some(x => x.offsetParent), null, { timeout: 45000 }); await p.waitForTimeout(1500);
  await p.evaluate(() => [...document.querySelectorAll('[data-wizard]')].find(x => x.offsetParent).click()); await p.waitForTimeout(700);
  const N = () => p.evaluate(() => document.querySelector('#wizIn [data-wz-next]').click());
  await N(); await p.waitForTimeout(600); await N(); await p.waitForTimeout(600);
  await p.evaluate(() => document.querySelector('#wizIn [data-wz-preset]').click()); await p.waitForTimeout(700);
  await N(); await p.waitForTimeout(700); await N(); await p.waitForTimeout(500);
  const step = await p.evaluate(() => { const x = document.querySelector('#wizIn [data-wz-next]'); return x ? x.textContent : ''; });
  if (/Show my plan/.test(step)) await N();
  await p.waitForTimeout(5000);
  const first = seen.find(s => !Object.values(s.cfg.spend).some(Boolean)), sample = seen.find(s => Object.values(s.cfg.spend).reduce((a, b) => a + b, 0) === 85000);
  for (const [name, s] of [['first-load search', first], ['setup-flow sample search', sample]]) {
    t(name + ' was sent', !!s, seen.length);
    if (!s) continue;
    t(name + ' matches a seeded set-up (split/seed_cfgs.json)', seeds.includes(JSON.stringify(norm(s.cfg))), null);
    t(name + ' answered from the seed (under 150 ms; a live search takes 300 ms or more)', s.ms < 150, s.ms);
  }
  console.log(`${pass} / ${pass + fail} passed`); await b.close(); process.exit(fail ? 1 : 0);
})();
