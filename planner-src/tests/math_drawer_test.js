// Release H: a held card's sheet has a "Show the math" drawer that lists its spends, fee and total.
// Needs the dev server (bash devsrv/sync.sh, then node devsrv/dev.mjs 8790). PORT=8790 node tests/math_drawer_test.js
const { chromium } = require('playwright'); const fs = require('fs');
const base = JSON.parse(fs.readFileSync(__dirname + '/../audit/runtime.json')).state;
const st = Object.assign(JSON.parse(JSON.stringify(base)), { v: 8, ux: 'everyday', onb: true, seen: 1, wzAuto: 1, eligSeen: 1, coach: 1, held: ['ace', 'amazonpay'] });
let pass = 0, fail = 0; const t = (n, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + n + (ok ? '' : '  got ' + JSON.stringify(got))); };
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 900 } });
 await ctx.addInitScript(s => { if (!localStorage.getItem('test-seeded')) { localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); localStorage.setItem('test-seeded', '1'); } }, st);
 const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
 await p.goto('http://127.0.0.1:' + (process.env.PORT || 8790) + '/creditcardplanner/#home'); await p.waitForTimeout(5000);
 await p.click('[data-tab="cards"]'); await p.waitForTimeout(2500);
 const open = async id => { await p.evaluate(id => document.querySelector(`#v-cards button.info[data-card="${id}"]`).click(), id); await p.waitForTimeout(1500); };
 await open('amazonpay');
 t('held card sheet has a Show the math drawer', (await p.$$eval('#cardIn summary', s => s.map(x => x.innerText))).includes('Show the math'), null);
 await p.evaluate(() => { const d = [...document.querySelectorAll('#cardIn details[data-why]')].pop(); d.open = true; }); await p.waitForTimeout(1500);
 const txt = await p.evaluate(() => [...document.querySelectorAll('#cardIn details[data-why]')].pop().innerText);
 t('drawer names the card, a spend line, the fee and the total', /What Amazon Pay ICICI earns for you/.test(txt) && /Amazon\b/.test(txt) && /No annual fee/.test(txt) && /Total on Amazon Pay ICICI: ₹[\d,]+ a year/.test(txt), txt.slice(0, 300));
 t('drawer compares with the other held card', /without it, ACE would pay/.test(txt), txt.slice(0, 300));
 await p.keyboard.press('Escape'); await p.waitForTimeout(400);
 await p.evaluate(() => { const b = document.querySelector('#v-cards button[data-card="infinia"]'); b && b.click(); }); await p.waitForTimeout(1200);
 t('a card you do not hold has no Show the math drawer', !(await p.$$eval('#cardIn summary', s => s.map(x => x.innerText))).includes('Show the math'), null);
 t('no page errors', !errs.length, errs);
 console.log(`\n${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0); })();
