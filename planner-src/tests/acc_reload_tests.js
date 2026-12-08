// Signed-in return visits must not reload the page (Postgres jsonb stores keys in its own order). Mocked Supabase, synthetic data only.
// PORT=8790 node tests/acc_reload_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790), SBK = 'sb-example-test-auth-token';
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 200) : '')); };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const exp = Math.floor(Date.now() / 1000) + 86400 * 30, uid = '00000000-0000-4000-8000-000000000001';
const jwt = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: uid, email: 'test.user@example.com', exp, role: 'authenticated', aud: 'authenticated' }) + '.sig';
const session = { access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'r', user: { id: uid, email: 'test.user@example.com', aud: 'authenticated', role: 'authenticated', app_metadata: {}, user_metadata: {} } };
// Postgres jsonb key order: shorter keys first, then byte order
const jsonb = v => Array.isArray(v) ? v.map(jsonb) : v && typeof v === 'object' ? Object.keys(v).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0)).reduce((o, k) => (o[k] = jsonb(v[k]), o), {}) : v;
(async () => {
 const b = await chromium.launch();
 for (const vw of [390]) {
  const ctx = await b.newContext({ viewport: { width: vw, height: 844 } }); const p = await ctx.newPage();
  let cloud = null, ups = 0, navs = 0; const errs = [];
  p.on('pageerror', e => errs.push(String(e)));
  p.on('framenavigated', f => { if (f === p.mainFrame()) navs++; });
  const mine = JSON.parse(JSON.stringify(base)); mine.held = ['millennia', 'regalia']; mine.onb = true; mine.coach = 1; Object.assign(mine.spend, { amazon: 9000, dining: 6000 });
  await ctx.addInitScript(([k, s, l]) => { if (!localStorage.getItem('vm-test-seeded')) { localStorage.setItem('vm-test-seeded', '1'); localStorage.setItem(k, JSON.stringify(s)); localStorage.setItem('four-card-ledger.v1', JSON.stringify(l)); } }, [SBK, session, mine]);
  await p.route('https://example-test.supabase.co/**', async r => {
   const req = r.request(), u = req.url(), acc = req.headers()['accept'] || '';
   if (u.includes('/auth/v1/')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(session.user) });
   if (u.includes('/rest/v1/card_planner_state')) {
    if (req.method() === 'GET') {
     if (!cloud) return acc.includes('object') ? r.fulfill({ status: 406, contentType: 'application/json', body: JSON.stringify({ code: 'PGRST116', message: 'no rows' }) }) : r.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
     return r.fulfill({ status: 200, contentType: 'application/json', body: acc.includes('object') ? JSON.stringify(cloud) : JSON.stringify([cloud]) });
    }
    if (req.method() === 'POST') { const body = JSON.parse(req.postData()); ups++; cloud = { data: jsonb(body.data), updated_at: new Date(Date.now() + ups).toISOString() }; return r.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ updated_at: cloud.updated_at }) }); }
   }
   return r.fulfill({ status: 404, body: '' });
  });
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(9000);
  ok('first signed-in visit saves the plan to the account', ups >= 1 && cloud && cloud.data.held.includes('millennia'), 'uploads ' + ups);
  for (let v = 2; v <= 4; v++) {
   navs = 0; const u0 = ups;
   await p.reload(); await p.waitForTimeout(12000);
   ok(`visit ${v}: page loads once (no reload)`, navs === 1, 'navigations ' + navs);
   ok(`visit ${v}: nothing re-uploaded when nothing changed`, ups === u0, 'uploads ' + (ups - u0));
   ok(`visit ${v}: plan intact`, await p.evaluate(() => { const k = JSON.parse(localStorage.getItem('four-card-ledger.v1')); return k.held.join() === 'millennia,regalia' && k.spend.amazon === 9000; }));
  }
  // another device changes the plan: the account copy is newer, this browser unchanged since its last save
  { const d = JSON.parse(JSON.stringify(cloud.data)); d.spend.dining = 7777; cloud = { data: jsonb(d), updated_at: new Date(Date.now() + 99999).toISOString() }; }
  navs = 0; let u0 = ups;
  await p.reload();
  await p.waitForTimeout(15000);
  ok('other device changed the plan: at most one reload to show it', navs <= 2, 'navigations ' + navs);
  ok('other device changed the plan: this browser now has it', await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).spend.dining === 7777));
  navs = 0; u0 = ups;
  await p.reload(); await p.waitForTimeout(12000);
  ok('next visit after that: no reload', navs === 1, 'navigations ' + navs);
  ok('no conflict question for the same plan', await p.evaluate(() => !document.querySelector('[data-pick="cloud"]')));
  ok('no page errors', !errs.length, errs.join(' | '));
  await ctx.close();
 }
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
