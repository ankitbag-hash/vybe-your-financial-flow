// 13 Dec UX audit: example ends with setup, one headline on Get a card, one coral button, same labels, band number,
// Pay source line and share, no About you in setup. Synthetic data only. PORT=8790 node tests/ux13_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
const CORAL = /rgb\(240, 138, 107\)/;
(async () => {
 const b = await chromium.launch();
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 await p.goto(BASE + '/creditcardplanner/'); await p.waitForTimeout(6500);
 const coralHome = await p.evaluate(c => [...document.querySelectorAll('.view:not([hidden]) button, .view:not([hidden]) a')].filter(e => e.offsetParent && new RegExp(c).test(getComputedStyle(e).backgroundColor)).map(e => e.innerText.trim()), CORAL.source);
 ok('U3 a new visitor\'s Home has one coral button', coralHome.length === 1, coralHome.join(' | '));
 // U1: example, then set up without touching the cards
 await p.locator('[data-wz-demo]').first().click(); await p.waitForTimeout(4500);
 await p.locator('.view:not([hidden]) [data-wizard]').first().click(); await p.waitForTimeout(800);
 const ticked = await p.evaluate(() => [...document.querySelectorAll('#wizIn [aria-pressed="true"][data-held], #wizIn .tg[aria-pressed="true"]')].map(e => e.dataset.held || e.textContent.trim()));
 ok('U1 setup from the example starts with no cards ticked', ticked.length === 0, JSON.stringify(ticked));
 const about = await p.evaluate(() => !!document.querySelector('#wizIn .wz-about'));
 ok('U10 setup step 1 has no About you block', !about);
 const seg = await p.evaluate(() => document.querySelectorAll('#wizIn .wz-seg li').length);
 ok('U5 the setup bar has three parts for three questions', seg === 3, seg);
 for (let i = 0; i < 6; i++) {
  const nx = p.locator('#wizIn [data-wz-next]:not([disabled]):visible').last();
  if (!(await nx.count())) break;
  await nx.click(); await p.waitForTimeout(i >= 2 ? 6000 : 700);
 }
 const fin = p.locator('#wizIn button:has-text("Done"):visible').first();
 console.log('  wizard open:', await p.evaluate(() => !!(document.getElementById('wizDlg') || {}).open), 'step text:', (await p.evaluate(() => (document.getElementById('wizIn') || {}).innerText || '')).slice(0, 120).replace(/\s+/g, ' '));
 (await fin.count()) && (await fin.click(), await p.waitForTimeout(1500));
 const st = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}'); return { sample: s.sample, onb: s.onb, txt: (document.querySelector('#v-home') || {}).innerText || '' }; });
 ok('U1 after setup the example has ended', !st.sample && !/sample numbers, not yours/i.test(st.txt), JSON.stringify({ sample: st.sample, onb: st.onb }));
 await p.close();
 // with synthetic cards held
 const st2 = JSON.parse(fs.readFileSync('audit/runtime.json')).state; Object.assign(st2, { held: ['amazonpay', 'regalia', 'flipkartaxis'], onb: true });
 const c2 = await b.newContext({ viewport: { width: 390, height: 844 } });
 await c2.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st2);
 const q = await c2.newPage(); q.on('pageerror', e => errs.push(String(e)));
 await q.goto(BASE + '/creditcardplanner/#plan'); await q.waitForTimeout(7000);
 const gc = await q.evaluate(() => { const v = document.querySelector('#v-plan'); const t = v.innerText; return { pills: [...v.querySelectorAll('.pill.up, .pill.flat')].filter(e => e.offsetParent).map(e => e.innerText.trim()), best: /already about the best set/i.test(t), better: /Better still/.test(t), band: (document.getElementById('planBandN') || {}).innerText || '', hidden: (document.getElementById('planBandN') || {}).hidden, adds0: /adds ₹0 a year/.test(t) }; });
 ok('U2 Get a card shows one headline', gc.pills.length === 1 && !gc.best && !gc.better, JSON.stringify(gc.pills));
 ok('U2 no card "adds ₹0" beside a negative figure', !gc.adds0);
 ok('U7 the Get a card band carries its number when there is a move', gc.hidden || /₹/.test(gc.band), gc.band);
 const coralPlan = await q.evaluate(c => [...document.querySelectorAll('#v-plan button, #v-plan a')].filter(e => e.offsetParent && new RegExp(c).test(getComputedStyle(e).backgroundColor)).length, CORAL.source);
 ok('U3 Get a card has at most one coral button', coralPlan <= 1, coralPlan);
 const lbl = await q.evaluate(() => [...document.querySelectorAll('.view:not([hidden]) [data-ask], .view:not([hidden]) [data-settings]')].filter(e => e.offsetParent).map(e => e.getAttribute('aria-label') + '|' + e.innerText.trim()));
 ok('U5 header buttons say Ask Rupi and Settings', lbl.every(x => /^(Ask Rupi|Settings)/.test(x)), lbl.join(', '));
 // U9 + U8: Pay answer
 await q.evaluate(() => { location.hash = '#pay'; }); await q.waitForTimeout(1500);
 await q.fill('#mer-q', 'Swiggy'); await q.locator('#mer-q').press('Enter'); await q.waitForTimeout(1200);
 const pay = await q.evaluate(() => ({ src: (document.querySelector('#merOut .pay-src') || {}).textContent || '', share: !!document.querySelector('#merOut [data-paytip]'), msg: (document.querySelector('#merOut [data-paytip]') || { dataset: {} }).dataset.paytip || '' }));
 ok('U9 the Pay answer says where its rule comes from', /Checked on .+'s page|Rules from/.test(pay.src), pay.src);
 ok('U8 the Pay answer can be sent on, with no personal data beyond the shop, amount and card', pay.share && /vybemoney\.co\.in\/creditcardplanner/.test(pay.msg) && !/@|\d{10}/.test(pay.msg), pay.msg);
 ok('no page errors', !errs.length, errs.join(' | '));
 await b.close();
 console.log(`ux13_tests: ${R.filter(Boolean).length} / ${R.length} passed`);
 process.exit(R.every(Boolean) ? 0 : 1);
})();
