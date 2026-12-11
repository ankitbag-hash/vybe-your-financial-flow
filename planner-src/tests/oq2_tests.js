// Engine pass UI (10 Dec, OQ2 + OQ25): swap headline, one per-card figure on two screens, setup count from zero, rate notes.
// Synthetic planner state in headless contexts only. PORT=8790 node tests/oq2_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const ST = JSON.parse(fs.readFileSync(__dirname + '/../suite/state_reportH.json', 'utf8'));
let pass = 0, fail = 0; const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const rs = t => +((/[−-]?₹([\d,]+)/.exec(t) || [, '0'])[1].replace(/,/g, '')) * (/[−-]₹/.test(t) ? -1 : 1);
(async () => {
  const b = await chromium.launch(); const errs = [];
  const fresh = async (st, vp) => { const c = await b.newContext({ viewport: vp || { width: 390, height: 844 } }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (st) await p.addInitScript(`if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('four-card-ledger.v1',${JSON.stringify(JSON.stringify(st))})}`); return { c, p }; };
  { const { c, p } = await fresh(ST);
    await p.goto(BASE + '/creditcardplanner/#plan'); await p.waitForTimeout(7000);
    const r = await p.evaluate(() => ({ better: (document.querySelector('.pill.better') || {}).innerText || '', set: ((document.querySelector('.hi-n') || {}).innerText || '').replace(/^.*Keeping all your cards: /, '') || [...document.querySelectorAll('.pill.up')].map(x => x.innerText).find(x => /^(?!Up to).*more than your cards make today/.test(x)) || '', note: (document.querySelector('.better-n') || {}).innerText || '' }));
    ok('Get a card: "Better still: swap TravelOne for Regalia Gold" leads', /Better still: swap TravelOne for Regalia Gold/.test(r.better), JSON.stringify(r));
    ok('…and its gain is larger than the set\'s', rs(r.better) > rs(r.set) && rs(r.set) > 0, rs(r.better) + ' vs ' + rs(r.set));
    ok('…with the reason (TravelOne\'s fee once Regalia Gold takes its spend)', /TravelOne (costs more in fees|takes one of your)/.test(r.note), r.note);
    const adds = await p.evaluate(() => { const h = [...document.querySelectorAll('h2.h3')].find(x => /What each of your cards adds/.test(x.textContent)); return h ? [...h.closest('.sheet').querySelectorAll('li')].map(li => [li.querySelector('b').innerText, li.querySelector('.num').innerText]) : []; });
    await p.goto(BASE + '/creditcardplanner/#cards'); await p.waitForTimeout(3000);
    const fee = await p.evaluate(() => [...document.querySelectorAll('#wFee li')].map(li => [li.querySelector('button').innerText, li.querySelector('small').innerText]));
    const pairs = adds.map(([name, v]) => { const f = fee.find(([n]) => name.includes(n) || n.includes(name.split(' ')[1] || name)); return [name, rs(v), f ? rs(f[1]) : null]; });
    ok('My cards and Get a card show the same figure for each card', adds.length === 3 && fee.length === 3 && pairs.every(([, a, b2]) => b2 !== null && Math.abs(a - b2) <= 1), JSON.stringify({ adds, fee }));
    await c.close(); }
  // Card for each spend: a blended rate explains itself
  { const { c, p } = await fresh(ST);
    await p.goto(BASE + '/creditcardplanner/#route'); await p.waitForTimeout(5000);
    await p.evaluate(() => { const b2 = [...document.querySelectorAll('.ctl-b')].find(x => /then/.test(x.innerText)); b2 && b2.click(); }); await p.waitForTimeout(600);
    const w = await p.evaluate(() => (document.querySelector('.ctl.open .cat-why') || {}).innerText || '');
    ok('Route: a rate shared across cards says it is an average', /This rate is an average/.test(w), w);
    await c.close(); }
  // Setup result counts up from ₹0, never from an older or negative figure
  { const { c, p } = await fresh(null);
    await p.addInitScript(`window.__seq=[];new MutationObserver(()=>{const el=document.querySelector('#wizIn [data-count]');if(!el||!document.querySelector('#wizIn .wz-gauge'))return;const v=el.textContent.trim();const l=window.__seq[window.__seq.length-1];if(l!==v)window.__seq.push(v)}).observe(document,{subtree:true,childList:true,characterData:true,attributes:true});`);
    await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3500);
    const toStep = async sel => { for (let i = 0; i < 6 && !(await p.$('#wizIn ' + sel)); i++) { if (await p.$('#wizIn [data-wz-preset]') && !(await p.$('#wizIn [data-wz-use]'))) { await p.click('#wizIn [data-wz-preset]'); await p.waitForTimeout(250); } await p.click('#wizIn [data-wz-next]'); await p.waitForTimeout(450); } };
    await p.click('[data-wizard]'); await p.waitForTimeout(400); await toStep('[data-wz-use]');
    const use = await p.$$('#wizIn [data-wz-use]'); await use[1].click(); await p.waitForTimeout(300);
    const nx = await p.$$('#wizIn [data-wz-next]'); await nx[nx.length - 1].click();
    for (let i = 0; i < 30; i++) { await p.waitForTimeout(500); if (await p.evaluate(() => window.__seq.length > 5 && !document.querySelector('#wizIn [data-count][data-cing]'))) break; }
    const seq = await p.evaluate(() => window.__seq.map(v => +((/([\d,]+)/.exec(v) || [, '0'])[1].replace(/,/g, '')) * (/[−-]/.test(v) ? -1 : 1)));
    const mono = seq.slice(1).every((v, i) => v >= seq[i]); if (!mono) console.log('raw', JSON.stringify(await p.evaluate(() => window.__seq.slice(0, 5))));
    ok('Setup result: counts up from ₹0 without a dip', seq.length > 2 && seq[0] === 0 && mono, seq.slice(0, 6).join(',') + ' … ' + seq.slice(-2).join(','));
    await c.close(); }
  ok('No page errors', !errs.length, errs.slice(0, 3).join(' | '));
  console.log(pass + ' / ' + (pass + fail) + ' passed'); await b.close();
})();
