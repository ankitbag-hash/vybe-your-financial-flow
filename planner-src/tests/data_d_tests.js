// Release D1 data checks (E3, E6, E8). Synthetic data only. PORT=8790 node tests/data_d_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).slice(0, 200) : '')); };
const ST = (x) => Object.assign(JSON.parse(JSON.stringify(base)), { v: 8, ux: 'everyday', onb: true, seen: 1, wzAuto: 1, eligSeen: 1, coach: 1 }, x || {});
async function open(b, state, hash) {
 const ctx = await b.newContext({ viewport: { width: 390, height: 900 } });
 await ctx.addInitScript(s => { if (!localStorage.getItem('test-seeded')) { localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); localStorage.setItem('test-seeded', '1'); } }, state);
 const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
 await p.goto('http://127.0.0.1:' + (process.env.PORT || 8790) + '/creditcardplanner/#' + hash); await p.waitForTimeout(3500); return p;
}
const pay = (key, amt) => ({ pay: Object.assign({}, base.pay, { q: key, key, amt, view: 'best' }) });
(async () => {
 const b = await chromium.launch();
 const txt = async (held, key, amt) => { const p = await open(b, ST(Object.assign({ held }, pay(key, amt))), 'merchant'); const t = await p.evaluate(() => (document.querySelector('#merOut') || {}).innerText || ''); const e = p.errs.slice(); await p.context().close(); return [t, e]; };
 let [t, e] = await txt(['bizblack'], 'incometax', 50000);
 ok('E6-1 Biz Black income tax keeps the 5X rate', /Income tax and GST at 5X/.test(t), t.slice(0, 160).replace(/\n/g, ' | '));
 [t, e] = await txt(['bizblack'], 'challan', 5000);
 ok('E6-2 Biz Black challan earns the base rate, not 5X', !/at 5X/.test(t.split('\n').slice(0, 6).join(' ')) && /base 4 points per ₹200|4 points per ₹200/.test(t), t.slice(0, 200).replace(/\n/g, ' | '));
 [t, e] = await txt(['bizblack'], 'passport', 1500);
 ok('E6-3 Biz Black passport fees earn the base rate', /4 points per ₹200/.test(t) && !/Income tax and GST at 5X/.test(t.split('\n').slice(0, 6).join(' ')), t.slice(0, 160).replace(/\n/g, ' | '));
 [t, e] = await txt(['epm'], 'bookmyshow', 1000);
 ok('E3 EPM BookMyShow offer names the ₹25,000 quarterly spend', /₹25,000 spent on the card in the previous quarter/.test(t), t.slice(0, 200).replace(/\n/g, ' | '));
 [t, e] = await txt(['premier'], 'bookmyshow', 1000);
 ok('E3 HSBC Premier BookMyShow has no such condition', /buy one, get one/.test(t) && !/previous quarter/.test(t), t.slice(0, 120).replace(/\n/g, ' | '));
 // E8 cash abroad
 const p = await open(b, ST({ held: ['infinia'], pay: Object.assign({}, base.pay, { fxCash: 50000, fxN: 2, fxSpend: 0 }) }), 'abroad');
 const rows = await p.evaluate(() => { const s = [...document.querySelectorAll('#abrOut .sheet')].find(x => /Cash in foreign currency/.test(x.innerText)); return s ? [...s.querySelectorAll('tbody tr')].map(r => [...r.cells].map(c => c.innerText.trim())) : []; });
 const bank = rows.find(r => /regular debit card/.test(r[0])), niyo = rows.find(r => /Niyo/.test(r[0]));
 const num = v => +String(v).replace(/[^\d.]/g, '');
 // ₹50,000 in two withdrawals: (125 + 3.5% of 25,000) × 1.18 × 2 = ₹2,360
 ok('E8-1 regular debit card row includes the 3.5% markup', bank && Math.abs(num(bank[1]) - 2360) <= 2, JSON.stringify(bank));
 ok('E8-2 zero-markup Niyo is cheaper than a regular debit card', bank && niyo && num(niyo[1]) < num(bank[1]), JSON.stringify([niyo, bank]));
 ok('E8-3 no page errors', !p.errs.length && !e.length, p.errs.concat(e).join(';')); await p.context().close();
 console.log(R.filter(Boolean).length + ' / ' + R.length + ' passed'); await b.close();
})();
