// Regression tests for the remediation (functional, privacy, layout). usage: node remed/tests/run_ui_tests.js <page> <out.json>
// Independent of the planner's own code paths where possible: behaviour is checked through the page, and the
// redaction and endpoint rules are checked by running the shipped regexes against fixed inputs.
const { chromium } = require('playwright'); const fs = require('fs');
const page = process.argv[2] || 'dev.html', outp = process.argv[3];
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const SRC = fs.readFileSync(process.env.SRCFILE || page, 'utf8');
const R = []; const ok = (id, pass, detail) => { R.push({ id, pass: !!pass, detail: detail || '' }); console.log((pass ? 'PASS ' : 'FAIL ') + id + (detail ? '  ' + detail : '')); };
const ST = (extra) => Object.assign(JSON.parse(JSON.stringify(base)), { v: 8, ux: 'everyday', onb: true, seen: 1, wzAuto: 1, eligSeen: 1, coach: 1 }, extra || {});
async function open(b, state, hash, vp) {
 const ctx = await b.newContext({ viewport: vp || { width: 390, height: 900 } });
 // seed the synthetic profile once per browser context (a marker key outside the planner's own keys)
 await ctx.addInitScript(s => { if (!localStorage.getItem('test-seeded')) { localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); localStorage.setItem('test-seeded', '1'); } }, state);
 const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
 await p.goto('http://127.0.0.1:' + (process.env.PORT || 8766) + '/' + page + (hash ? '#' + hash : '')); await p.waitForTimeout(2200); return p;
}
(async () => {
 // ---- static text checks (claims)
 ok('TXT-1 no "every mix of up to four"', !/every mix of up to four/.test(SRC));
 ok('TXT-2 no stale "checked October 2026"', !/checked October 2026/.test(SRC));
 ok('TXT-3 settings names Rupi and the server search before "Nothing else leaves"', /Ask Rupi sends your question[^<]*<\/li><li>Working out your best cards sends your spends[^<]*<\/li><li>We count which features get used[^<]*<\/li><li>Google Analytics counts visits to this page[^<]*<\/li><li>Nothing else from your plan is sent anywhere/.test(SRC));
 ok('TXT-4 no "the last 4 digits never are"', !/last 4 digits never are/.test(SRC));
 ok('TXT-5 hero no longer says data stays in browser', !/your data stays in your browser/.test(SRC));
 // ---- redaction regex (S7-1), run in Node on the shipped function text
 const m = SRC.match(/Si = (e => String\(e\)\.replace\(.*?), Ai = /);
 ok('S7-1a redactor found', !!m);
 if (m) { const Si = eval(m[1]);
  const cases = [['my card ending 1234 due on 5th', '1234'], ['HDFC card ending in 9876', '9876'], ['last 4 digits 4321', '4321'], ['card number 4111 1111 1111 1111', '4111 1111 1111 1111'], ['otp is 123456', '123456'], ['xx5555 statement', '5555']];
  cases.forEach(([inp, secret], k) => ok('S7-1 redact ' + (k + 1), !Si(inp).includes(secret), JSON.stringify(Si(inp))));
  ok('S7-1 keeps amounts', Si('I spend 4000 a month on dining').includes('4000'));
 }
 // ---- AI endpoint allowlist (S7-3)
 const a = SRC.match(/t && (\/\^https:.*?\/)\.test\(t\.url \|\| ""\) && \(di\.ai = \{/);
 ok('S7-3a allowlist found', !!a);
 if (a) { const re = eval(a[1]);
  ok('S7-3 allows our endpoint', re.test('https://vybe-your-financial-flow.lovable.app/api/public/assistant'));
  ok('S7-3 allows own domain', re.test('https://vybemoney.co.in/api/x'));
  ok('S7-3 rejects other https host', !re.test('https://evil.example.com/collect'));
  ok('S7-3 rejects look-alike', !re.test('https://vybemoney.co.in.evil.com/x'));
 }
 const b = await chromium.launch();
 // ---- Pay: best value headline (PAY-1..3)
 const W = { held: ['premier', 'epm', 'infinia', 'swiggyornge'], use: 'accor', gates: { hsbcPremier: 1 } };
 for (const [id, key, amt, expect] of [['PAY-1 Pantaloons ₹10,000 leads with the voucher', 'pantaloons', 10000, /^\s*iShop voucher/m], ['PAY-2 Amazon ₹2,000 leads with the voucher', 'amazon', 2000, /(SmartBuy|iShop) voucher/]]) {
  const p = await open(b, ST(Object.assign({}, W, { pay: Object.assign({}, base.pay, { q: key, key, amt, view: 'best' }) })), 'merchant');
  const t = await p.evaluate(() => { const v = document.querySelector('#merOut .verdict'); return v ? v.innerText : ''; });
  ok(id, expect.test(t), t.slice(0, 60).replace(/\n/g, ' | ')); ok(id + ' no errors', !p.errs.length, p.errs.join(';')); await p.context().close();
 }
 { const p = await open(b, ST(Object.assign({}, W, { pay: Object.assign({}, base.pay, { q: 'pantaloons', key: 'pantaloons', amt: 10000, view: 'best' }) })), 'merchant');
  const t = await p.evaluate(() => document.querySelector('#merOut').innerText);
  ok('PAY-3 direct card still shown as the simple option', /Or pay Pantaloons directly[\s\S]*HSBC Premier/.test(t)); await p.context().close(); }
 // ---- Clear everything removes every planner key (S7-2)
 { const p = await open(b, ST({ held: ['infinia'], spend: { dining: 9137 } }), 'home');
  await p.evaluate(() => { localStorage.setItem('four-card-ledger.fc', '[["k",1]]'); localStorage.setItem('four-card-ledger.other', '1'); });
  await p.click('[data-settings]'); await p.waitForTimeout(500); await p.click('#mnData summary'); await p.click('[data-clear]'); await p.waitForTimeout(200);
  await Promise.all([p.waitForNavigation({ timeout: 8000 }).catch(() => 0), p.click('[data-clear-go]')]); await p.waitForTimeout(1500);
  // the page rebuilds a fresh default state and cache after the reload; what must be gone is the old profile
  const keys = await p.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('four-card-ledger')).map(k => [k, localStorage.getItem(k) || '']));
  const leftCache = keys.some(([k, v]) => k === 'four-card-ledger.other' || (k === 'four-card-ledger.fc' && /\[\["k",1\]\]|9137/.test(v)));
  const leftSpend = keys.some(([k, v]) => k === 'four-card-ledger.v1' && (/9137/.test(v) || /"held":\["infinia"\]/.test(v)));
  ok('S7-2 clear removes optimiser cache and other keys', !leftCache, JSON.stringify(keys.map(x => x[0])));
  ok('S7-2 clear removes saved spends', !leftSpend); await p.context().close(); }
 // ---- Import is cleaned (S7-4)
 { const p = await open(b, ST(), 'home');
  await p.click('[data-settings]'); await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('#setIn details').forEach(d => d.open = true)); await p.click('[data-import]'); await p.waitForTimeout(200);
  await p.fill('#impTxt', '{"held":["infinia"],"spend":{"dining":1e12,"grocery":-50,"online":"abc"},"__proto__":{"polluted":1},"pv":{"__proto__":{"x":1}}}');
  await Promise.all([p.waitForNavigation({ timeout: 8000 }).catch(() => 0), p.click('[data-import-go]')]); await p.waitForTimeout(1500);
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}'));
  ok('S7-4 spend clamped to ₹50 lakh', s.spend && s.spend.dining <= 5e6, String(s.spend && s.spend.dining));
  ok('S7-4 negative and text spends become 0', s.spend && s.spend.grocery === 0 && s.spend.online === 0);
  ok('S7-4 no prototype keys stored', !JSON.stringify(s).includes('polluted') && !(s.pv && Object.getPrototypeOf(s.pv) && Object.getPrototypeOf(s.pv).x));
  ok('S7-4 page still works', !p.errs.length, p.errs.join(';')); await p.context().close(); }
 // ---- Apply list shows the best add even without a partner link (F-04)
 { const p = await open(b, ST({ held: ['sbicb'], spend: Object.assign({}, base.spend, { dining: 20000, flights: 30000, hotels: 30000, online: 20000 }) }), 'apply');
  await p.waitForTimeout(2500);
  const r = await p.evaluate(() => { const li = [...document.querySelectorAll('#applyOut .aplist li')]; return { n: li.length, links: li.filter(x => x.querySelector('.applyBtn2')).length, bank: li.filter(x => /Bank site/.test(x.innerText)).length }; });
  ok('F-04 apply list includes cards without a partner link', r.n > 0 && r.bank > 0, JSON.stringify(r)); await p.context().close(); }
 // ---- Layout: no sideways scroll on main views at 320/390/1280, light and dark (F-11 and regressions)
 const views = ['home', 'cards', 'spends', 'merchant', 'oneoff', 'build', 'apply', 'compare', 'points', 'fly', 'track', 'pro'];
 for (const w of [320, 390, 1280]) for (const theme of ['light', 'dark']) {
  const p = await open(b, ST({ held: ['infinia', 'sbicb', 'amazonpay'], theme, spend: Object.assign({}, base.spend, { dining: 15000, online: 20000 }) }), 'home', { width: w, height: 900 });
  const bad = [];
  for (const v of views) { await p.evaluate(h => { location.hash = h; }, v); await p.waitForTimeout(900); const sw = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (sw > 1) bad.push(v + ':' + sw); }
  ok(`LAY ${w}px ${theme} no horizontal scroll`, !bad.length, bad.join(',')); ok(`LAY ${w}px ${theme} no page errors`, !p.errs.length, p.errs.slice(0, 2).join(';')); await p.context().close();
 }
 await b.close();
 if (outp) fs.writeFileSync(outp, JSON.stringify(R, null, 1));
 console.log(`\n${R.filter(r => r.pass).length} / ${R.length} passed`);
})();
