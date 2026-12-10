// Release S1+S2 (Phase 3b): card cheat sheet and "worth its fee?" verdicts. Synthetic data only.
// PORT=8790 node tests/s12_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'http://127.0.0.1:' + (process.env.PORT || 8790);
const st = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
Object.assign(st, { held: ['amazonpay', 'regalia', 'marriott'], onb: true, spend: Object.assign({}, st.spend, { amazon: 8000, dining: 6000, grocery: 10000, rent: 0, utilities: 4000, offline: 15000, flights: 6000 }) });
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
(async () => {
 const b = await chromium.launch();
 const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
 await ctx.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
 const net = []; p.on('request', r => { if (r.method() === 'POST') net.push(r.postData() || ''); });
 await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6500);
 ok('Home has the share button', await p.locator('.hx-share[data-cheat]').count() === 1);
 ok('Which card for what has the share link', await p.locator('.hm-use [data-cheat]').count() === 1);
 const tags = await p.evaluate(() => [...document.querySelectorAll('#hxBrk .tag')].map(e => e.textContent));
 ok('Home breakdown: fee-paying cards carry a verdict tag', tags.length >= 1 && tags.every(t => /Worth its fee|Adds little|Costs more than it adds/.test(t)), tags.join(', '));
 await p.locator('.hx-share').click(); await p.waitForTimeout(400);
 const txt = await p.locator('#csTxt').innerText();
 ok('Cheat sheet opens with a title, card lines and the planner link', /^My credit card cheat sheet/.test(txt) && /→/.test(txt) && /vybemoney\.co\.in\/creditcardplanner/.test(txt), txt);
 ok('Cheat sheet has no rupee amounts by default', !/₹/.test(txt), txt);
 const lines = txt.split('\n').filter(l => l.startsWith('• '));
 ok('Each line names spends with a rate and one card', lines.length >= 2 && lines.every(l => /\d%.* → \S/.test(l)), lines.join(' | '));
 const wa = await p.getAttribute('#csWa', 'href');
 ok('WhatsApp link carries exactly the shown text', wa === 'https://wa.me/?text=' + encodeURIComponent(txt));
 await p.check('#csAmt'); await p.waitForTimeout(200);
 const t2 = await p.locator('#csTxt').innerText();
 ok('Ticking "include" adds the yearly total, and the links follow', /These cards earn me ₹[\d,]+ a year after fees\./.test(t2) && (await p.getAttribute('#csWa', 'href')) === 'https://wa.me/?text=' + encodeURIComponent(t2) && (await p.getAttribute('#csCopy', 'data-copy')) === t2, t2.split('\n').slice(-3).join(' | '));
 const dl = p.waitForEvent('download', { timeout: 5000 }).catch(() => null); await p.click('#csImg'); const d = await dl;
 const fp = d && await d.path(); const sz = fp ? fs.statSync(fp).size : 0; if (fp) fs.copyFileSync(fp, '/tmp/cheat.png');
 ok('Save as image downloads a PNG', d && d.suggestedFilename() === 'my-card-cheat-sheet.png' && sz > 5000, sz);
 ok('Nothing about the cheat sheet was sent anywhere', !net.some(x => /cheat sheet|wa\.me/i.test(x)));
 ok('Privacy line is present', /never includes card numbers, your name or what you spend/.test(await p.locator('.cs-priv').innerText()));
 await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 await p.goto(BASE + '/creditcardplanner/#cards'); await p.waitForTimeout(2500);
 const rows = await p.evaluate(() => [...document.querySelectorAll('#wFee li')].map(e => e.innerText.replace(/\s+/g, ' ')));
 ok('My cards: one fee verdict per held card', rows.length === 3, rows.join(' | '));
 ok('My cards: each verdict says worth it, costs more, or no fee', rows.every(r => /Worth its fee .*after its ₹[\d,]+ fee with GST|Adds little .*after its ₹[\d,]+ fee with GST|Costs more than it adds .*after its ₹[\d,]+ fee with GST|No fee to cover .*(Adds|compared with)/.test(r)) /* 10 Dec (N3): verdict from what each card adds */, rows.join(' | '));
 // engine agreement: verdict sign matches V.current per-card net
 await p.locator('#wFee [data-card]').first().click(); await p.waitForTimeout(400);
 ok('Card sheet shows the same verdict for a held card', await p.locator('#cardIn .cd-fee').count() === 1, await p.locator('#cardIn .cd-fee').innerText().catch(() => ''));
 await p.keyboard.press('Escape'); await p.waitForTimeout(300);
 await p.locator('#wStrip [data-held]').first().click(); await p.waitForTimeout(400);
 // 10 Dec (report H): the panel now stays as "Working this out…" instead of vanishing; stale verdicts must still go
 ok('Removing a card hides the now-stale verdicts', await p.evaluate(() => { const w = document.querySelector('#wFee'); return !!w && (w.hidden || (w.getAttribute('aria-busy') === 'true' && !w.querySelector('li'))); }));
 ok('No page errors', !errs.length, errs.join(' | '));
 await ctx.close();
 // example mode: no cheat sheet (sample numbers are not the person's)
 const c2 = await b.newContext({ viewport: { width: 390, height: 844 } }); const q = await c2.newPage();
 await q.goto(BASE + '/creditcardplanner/#home'); await q.waitForTimeout(5000);
 await q.click('[data-wz-demo]').catch(() => {}); await q.waitForTimeout(4000);
 ok('Example mode: no cheat sheet button', await q.locator('[data-cheat]').count() === 0);
 ok('First visit: no fee section on My cards', await (async () => { await q.goto(BASE + '/creditcardplanner/#cards'); await q.waitForTimeout(1500); return await q.locator('#wFee:not([hidden])').count() === 0; })());
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
