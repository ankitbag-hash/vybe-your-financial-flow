// Tests for the server split and the 28 Nov audit fixes. PORT=8790 node tests/split_tests.js out.json
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push({ id, pass: !!c, detail: String(d).slice(0, 200) }); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 160) : '')); };
(async () => {
 const html = fs.readFileSync('out/index.html', 'utf8');
 ok('SPLIT-1 page has no card data or engine', !/const CARDS|CARDS\s*=\s*\[|const ENG|ENG\s*=\s*\(|"infinia"|progressiveCashback/.test(html), html.length + ' bytes');
ok('SPLIT-1b page under 375 KB', html.length < 375000, html.length); // 18 Dec (.4): +4 KB for the card score before setup (card picker, score card); 18 Dec: +1 KB card score and share; 17 Dec (.4): +4 KB for the phone-visible shine; 17 Dec (.3): +3 KB for the premium polish (rose-gold buttons, hero depth, card tilt, quiet desktop header); 16 Dec (.3): +1 KB for the open trip inputs, route and lounge styles; 15 Dec (.1 of 15 Dec): +3 KB audit fixes; 14 Dec (.16): +4 KB raw for the premium first-visit Home and trip guide emoji tiles; 14 Dec (.15): +14 KB raw (about 2 KB gzipped) for launch screen B and the calmer screens' styles; 13 Dec: +6 KB raw for nav polish, side panel and buttons; 9 Dec: +19 KB raw (about 1 KB gzipped) for the phone type scale
 // route checks
 const f = (u, o) => fetch(BASE + u, o);
 ok('SPLIT-2 runtime without pass is refused', (await f('/api/public/card-planner/runtime', { headers: { origin: BASE } })).status === 401);
 ok('SPLIT-2b session from another site is refused', (await f('/api/public/card-planner/session', { method: 'POST', headers: { origin: 'https://copycat.example' } })).status === 403);
 const s = await (await f('/api/public/card-planner/session', { method: 'POST', headers: { origin: BASE, 'user-agent': 'ua-1' } })).json();
 ok('SPLIT-2c pass is tied to the browser', (await f('/api/public/card-planner/runtime', { headers: { origin: BASE, 'user-agent': 'ua-2', 'x-vm-pass': s.pass } })).status === 401);
 const rt = await (await f('/api/public/card-planner/runtime', { headers: { origin: BASE, 'user-agent': 'ua-1', 'x-vm-pass': s.pass } })).text();
 ok('SPLIT-2d runtime carries a licence line and reference', /licensed for use on vybemoney\.co\.in only/.test(rt) && /ref [0-9a-f]{10}/.test(rt));
 ok('SPLIT-2e search without pass is refused', (await f('/api/public/card-planner/search', { method: 'POST', headers: { origin: BASE, 'content-type': 'application/json' }, body: '{}' })).status === 401);
 const sr = await f('/api/public/card-planner/search', { method: 'POST', headers: { origin: BASE, 'user-agent': 'ua-1', 'x-vm-pass': s.pass, 'content-type': 'application/json' }, body: JSON.stringify({ cfg: { held: [], spend: { amazon: 10000, dining: 8000 }, max: 3, pv: base.pv, gates: {}, ltf: {}, opts: {}, stays: {} } }) });
 const sj = await sr.json();
 ok('SPLIT-2f search returns ranked sets', sr.status === 200 && sj.f && sj.f.sList.length > 0, sj.ms + ' ms');
 const b = await chromium.launch();
 const page = async (state, opts = {}) => { const ctx = await b.newContext({ viewport: { width: opts.w || 1280, height: 900 } }); await ctx.addInitScript(s => { if (!localStorage.getItem('test-seeded')) { localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); localStorage.setItem('test-seeded', '1'); } }, state);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(String(e))); p.on('console', m => { if (/Content Security Policy|Refused to/.test(m.text()) && !/doubleclick\.net/.test(m.text()) /* 15 Dec: the main site's GA property asks for Google signals; the planner's CSP refuses that on purpose */) p.errs.push('CSP: ' + m.text().slice(0, 160)); }); p.searches = 0; p.on('request', r => { if (r.url().includes('/card-planner/search')) p.searches++; });
  if (opts.block) await p.route('**/card-planner/search', r => r.abort());
  await p.goto(BASE + '/creditcardplanner/' + (opts.hash ? '#' + opts.hash : '')); await p.waitForTimeout(opts.wait || 3500); return p; };
 const st = JSON.parse(JSON.stringify(base)); st.held = ['millennia', 'amazonpay']; st.mode = 'around'; Object.assign(st.spend, { amazon: 12000, dining: 6000, intl: 20000 });
 let p = await page(st, { hash: 'plan' });
 ok('SPLIT-3 planner boots from the server runtime', await p.evaluate(() => typeof ENG === 'object' && typeof CARDS === 'object' && CARDS.length > 90), p.errs.join(' | '));
 ok('SPLIT-3b the browser has no optimiser search', await p.evaluate(() => ENG.search === null && ENG.optimise === null));
 ok('SPLIT-3c best cards came from the server search', p.searches >= 1 && await p.evaluate(() => !!document.querySelector('#v-plan .wallet, #fan')), 'searches ' + p.searches);
 ok('SPLIT-3d no page errors', !p.errs.length, p.errs.join(' | '));
 // N-10: Amazon Pay loses money abroad; with only these cards the spend row should say what it costs
 await p.context().close();
 { const s2 = JSON.parse(JSON.stringify(st)); s2.max = 2; s2.maxSet = 1; s2.sub = Object.assign({}, s2.sub, { plan: 'route' }); p = await page(s2, { hash: 'plan' }); }
 const route = await p.evaluate(() => { const r = [...document.querySelectorAll('.ctl')].find(x => /abroad/i.test(x.innerText)); return r ? r.innerText : ''; });
 ok('N-10 a losing spend shows its cost', /[Cc]osts [\d.]+%, about ₹[\d,]+ a year/.test(route), (route.match(/.{60}costs [\d.]+%.{40}/) || [''])[0]);
 // F-25 footer separator
 ok('F-25 no double separator in footer', await p.evaluate(() => { const f = document.querySelector('.foot'); return f && !/·\s*·/.test(f.innerText); }));
 await p.context().close();
 // offline: search blocked, page must not crash
 p = await page(st, { block: true, hash: 'home' });
 ok('SPLIT-4 server unreachable: page stays up and says so', !p.errs.length && await p.evaluate(() => { const n = document.getElementById('vmNet'); const m = document.getElementById('bootMsg'); return (n && !n.hidden) || (m && /server/.test(m.textContent)); }), p.errs.join(' | '));
 await p.context().close();
 // runtime unreachable
 { const ctx = await b.newContext(); const q = await ctx.newPage(); const errs = []; q.on('pageerror', e => errs.push(String(e))); await q.route('**/card-planner/runtime', r => r.fulfill({ status: 500, body: 'x' })); await q.goto(BASE + '/creditcardplanner/'); await q.waitForTimeout(2500);
  ok('SPLIT-5 runtime unreachable: clear message with retry', await q.evaluate(() => /Could not reach VybeMoney/.test(document.getElementById('bootMsg').textContent) && !!document.querySelector('#bootMsg button')), errs.join(' | ')); await ctx.close(); }
 // ACE reopened
 p = await page(base, { hash: 'cards' });
 ok('ACE open to apply', await p.evaluate(() => { const c = CARDS.find(c => c.id === 'ace'); return c.status === 'open' && c.checked >= '2026-11-28'; }));
 ok('F-21 every card has a source', await p.evaluate(() => CARDS.every(c => !!c.source)));
 ok('F-09/F-22 method states the after-first-year basis and full blocks', await p.evaluate(() => document.documentElement.innerHTML.length > 0) && /typical year after the first/.test(fs.readFileSync('ui.b.js', 'utf8')) && /full blocks in each payment/.test(fs.readFileSync('ui.b.js', 'utf8')));
 // F-24: a bad spend in storage is clamped when the planner saves
 await p.evaluate(() => { const k = JSON.parse(localStorage.getItem('four-card-ledger.v1')); k.spend.dining = 1e12; k.spend.grocery = -50; localStorage.setItem('four-card-ledger.v1', JSON.stringify(k)); });
 await p.reload(); await p.waitForTimeout(3000); await p.evaluate(() => dispatchEvent(new Event('pagehide')));
 const sv = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).spend);
 ok('F-24 saved spends clamped to ₹0–₹50 lakh', sv.dining <= 5e6 && sv.grocery >= 0, JSON.stringify({ d: sv.dining, g: sv.grocery }));
 ok('N-17 manifest is a real file', (await f('/creditcardplanner/manifest.webmanifest')).status === 200);
 await b.close();
 fs.writeFileSync(process.argv[2] || '/tmp/split_tests.json', JSON.stringify(R, null, 1));
 console.log('\n' + R.filter(r => r.pass).length + ' / ' + R.length + ' passed');
})();
