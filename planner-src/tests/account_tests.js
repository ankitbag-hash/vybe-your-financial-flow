// Sign-in tests with a mocked Supabase backend (synthetic user and data only). PORT=8790 node tests/account_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790), SBK = 'sb-example-test-auth-token';
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push({ id, pass: !!c, detail: String(d).slice(0, 200) }); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 160) : '')); };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const exp = Math.floor(Date.now() / 1000) + 86400 * 30;
const jwt = b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: '00000000-0000-4000-8000-000000000001', email: 'test.user@example.com', exp, role: 'authenticated', aud: 'authenticated' }) + '.sig';
const session = { access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'r', user: { id: '00000000-0000-4000-8000-000000000001', email: 'test.user@example.com', aud: 'authenticated', role: 'authenticated' } };
(async () => {
 const b = await chromium.launch();
 async function page(local, cloudRow) {
  const ctx = await b.newContext(); const p = await ctx.newPage(); p.errs = []; p.ups = []; p.cloud = cloudRow;
  p.on('pageerror', e => p.errs.push(String(e))); p.on('console', m => { if (/Content Security Policy|Refused to/.test(m.text()) && !/doubleclick\.net/.test(m.text()) /* 15 Dec: the main site's GA property asks for Google signals; the planner's CSP refuses that on purpose */) p.errs.push('CSP ' + m.text().slice(0, 150)); });
  await ctx.addInitScript(([k, s, l]) => { if (!sessionStorage.x) { sessionStorage.x = 1; if (s) localStorage.setItem(k, JSON.stringify(s)); if (l) localStorage.setItem('four-card-ledger.v1', JSON.stringify(l)); } }, [SBK, local.session ? session : null, local.state]);
  await p.route('https://example-test.supabase.co/**', async r => {
   const req = r.request(), u = req.url(), acc = req.headers()['accept'] || '';
   if (u.includes('/auth/v1/')) return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(session.user) });
   if (u.includes('/rest/v1/card_planner_state')) {
    if (req.method() === 'GET') {
     if (!p.cloud) return acc.includes('object') ? r.fulfill({ status: 406, contentType: 'application/json', body: JSON.stringify({ code: 'PGRST116', message: 'no rows' }) }) : r.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
     return r.fulfill({ status: 200, contentType: 'application/json', body: acc.includes('object') ? JSON.stringify(p.cloud) : JSON.stringify([p.cloud]) });
    }
    if (req.method() === 'POST') { const body = JSON.parse(req.postData()); p.ups.push(body); p.cloud = { data: body.data, updated_at: new Date().toISOString() }; return r.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ updated_at: p.cloud.updated_at }) }); }
    if (req.method() === 'DELETE') { p.cloud = null; p.deleted = true; return r.fulfill({ status: 204, body: '' }); }
   }
   return r.fulfill({ status: 404, body: '' });
  });
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(4500); return p;
 };
 const mine = JSON.parse(JSON.stringify(base)); mine.held = ['millennia']; mine.onb = true; mine.coach = 1; Object.assign(mine.spend, { amazon: 9000 });
 // 1 guest
 let p = await page({ session: false, state: mine });
 ok('ACC-1 guest: header shows Sign in', await p.evaluate(() => [...document.querySelectorAll('[data-vm-acct]')].some(x => /Sign in/.test(x.textContent))));
 ok('ACC-1b guest: no Supabase script loaded until asked', await p.evaluate(() => !window.supabase));
 await p.evaluate(() => document.querySelector('[data-vm-acct]').click()); await p.waitForTimeout(2500);
 const g = await p.evaluate(() => (document.getElementById('vmAcct') || {}).innerText || '');
 ok('ACC-2 guest dialog offers sign in, create account and guest', /Sign in/.test(g) && /Create an account/.test(g) && /Continue as guest/.test(g), g.slice(0, 120));
 ok('ACC-2b sign-in link returns to the planner', await p.evaluate(() => { const a = document.querySelector('#vmAcct a[href^="/auth"]'); return a && a.getAttribute('href') === '/auth?redirect=%2Fcreditcardplanner%2F'; }));
 ok('ACC-2c no errors', !p.errs.length, p.errs.join(' | ')); await p.context().close();
 // 2 signed in, no cloud row: this browser's plan is uploaded
 p = await page({ session: true, state: mine }, null);
 ok('ACC-3 signed in: header shows the account initial', await p.evaluate(() => [...document.querySelectorAll('.acct-chip.in')].some(x => x.textContent === 'T')));
 await p.waitForTimeout(2500);
 ok('ACC-4 first sign-in saves this browser\'s plan to the account', p.ups.length >= 1 && p.ups[0].data.held.includes('millennia') && p.ups[0].user_id === session.user.id, JSON.stringify({ n: p.ups.length }));
 await p.evaluate(() => { const k = JSON.parse(localStorage.getItem('four-card-ledger.v1')); k.spend.dining = 7000; localStorage.setItem('four-card-ledger.v1', JSON.stringify(k)); }); await p.waitForTimeout(5000);
 ok('ACC-5 later changes are saved too', p.ups.some(u => u.data.spend.dining === 7000), 'uploads ' + p.ups.length);
 ok('ACC-5b no errors', !p.errs.length, p.errs.join(' | ')); await p.context().close();
 // 3 signed in on a new device (empty browser): account copy is loaded
 const cloudState = JSON.parse(JSON.stringify(mine)); cloudState.held = ['regalia', 'amazonpay'];
 p = await page({ session: true, state: null }, { data: cloudState, updated_at: '2026-11-28T10:00:00Z' });
 ok('ACC-6 new device: saved plan is loaded', await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).held.join() === 'regalia,amazonpay'));
 await p.context().close();
 // 4 both differ: the user is asked
 p = await page({ session: true, state: mine }, { data: cloudState, updated_at: '2026-11-28T10:00:00Z' });
 const asked = await p.evaluate(() => !!document.querySelector('[data-pick="cloud"]'));
 ok('ACC-7 conflicting copies: asks which to keep', asked);
 if (asked) { await p.click('[data-pick="cloud"]'); await p.waitForTimeout(4000); }
 ok('ACC-7b choosing the saved plan loads it', await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).held.join() === 'regalia,amazonpay'));
 // delete saved copy
 await p.evaluate(() => document.querySelector('[data-vm-acct]').click()); await p.waitForTimeout(1500);
 await p.click('#vmAcct [data-acct-del]'); await p.waitForTimeout(300);
 const confirmShown = await p.evaluate(() => /cannot be undone/.test(document.getElementById('vmAcct').innerText));
 await p.click('#vmAcct [data-acct-del-yes]'); await p.waitForTimeout(800);
 ok('ACC-8 delete saved copy asks first, then deletes', confirmShown && p.deleted === true);
 ok('ACC-8b no errors', !p.errs.length, p.errs.join(' | ')); await p.context().close();
 // 5 two devices: signed in with the same copy, another device saves, then this browser changes something
 p = await page({ session: true, state: mine }, { data: mine, updated_at: '2026-11-28T10:00:00Z' });
 await p.waitForTimeout(2000);
 const nUp = p.ups.length;
 const other = JSON.parse(JSON.stringify(mine)); other.held = ['infinia']; p.cloud = { data: other, updated_at: '2026-12-06T09:00:00Z' };
 await p.evaluate(() => { const k = JSON.parse(localStorage.getItem('four-card-ledger.v1')); k.spend.dining = 4321; localStorage.setItem('four-card-ledger.v1', JSON.stringify(k)); }); await p.waitForTimeout(5500);
 const asked2 = await p.evaluate(() => !!document.querySelector('[data-pick="cloud"]') && /another device/.test(document.querySelector('dialog[open],[role=dialog]').innerText));
 ok('ACC-9 another device saved meanwhile: asks before replacing it', asked2 && p.ups.length === nUp, 'uploads ' + (p.ups.length - nUp));
 if (asked2) { await p.click('[data-pick="local"]'); await p.waitForTimeout(5500); }
 ok('ACC-9b keeping this browser saves it once the user picks', p.ups.length > nUp && p.ups[p.ups.length - 1].data.spend.dining === 4321, 'uploads ' + (p.ups.length - nUp));
 ok('ACC-9c no errors', !p.errs.length, p.errs.join(' | ')); await p.context().close();
 await b.close(); fs.writeFileSync(process.argv[2] || '/tmp/account_tests.json', JSON.stringify(R, null, 1));
 console.log('\n' + R.filter(r => r.pass).length + ' / ' + R.length + ' passed');
})();
