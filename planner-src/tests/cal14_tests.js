// 14 Dec (.15 calmer screens, Ankit + Gemini check): launch screen B, no per-tab colours, Pay folds with the step kept
// in view, Big spend "Up to", grouped fee check, Get a card gains, one selector on Travel lists, copy and icon fixes.
// Synthetic data only. PORT=8790 node tests/cal14_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const base = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
const HELD = ['infinia', 'regalia', 'amazonpay', 'flipkartaxis', 'travelone', 'swiggy', 'marriott', 'epm', 'liveplus', 'atlas', 'icicimmt', 'premier', 'rupaycb'];
const ctxWith = async (b, o, vp = { width: 390, height: 844 }) => { const st = Object.assign(JSON.parse(JSON.stringify(base)), o); const c = await b.newContext({ viewport: vp }); await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st); return c; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  // 1. Launch screen: invisible on a fast start, gone once the planner draws
  let c = await b.newContext({ viewport: { width: 390, height: 844 } }); let p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { window.__op = 0; const f = () => { const s = document.getElementById('vmSplash'); s && (window.__op = Math.max(window.__op, +getComputedStyle(s).opacity)); window.__stop || requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await p.goto(P); await p.waitForTimeout(4000);
  const sp = await p.evaluate(() => ({ op: window.__op, there: !!document.getElementById('vmSplash') }));
  // a cold start over the network can pass 250 ms (then it shows while loading); a local start never does
  ok('launch screen: removed once the planner draws; a fast local start never shows it', !sp.there && (!/127\.0\.0\.1/.test(BASE) || sp.op < .05), JSON.stringify(sp));
  const shell = await (await c.request.get(P)).text();
  ok('launch screen: card fan with a flight arc, the mark above the fan, no minimum time', /class="vs-mk"[\s\S]*class="vs-sky"[\s\S]*class="vs-fan"/.test(shell) && (shell.match(/class="vs-c"/g) || []).length === 3 && /vsIn \.2s ease \.25s/.test(shell));
  const lh = await p.evaluate(() => { const t = [...document.querySelectorAll('.hm-cta-s')].find(e => e.offsetParent); const bar = document.querySelector('.tabbar'); return t && bar ? [Math.round(t.getBoundingClientRect().bottom), Math.round(bar.getBoundingClientRect().top)] : null; });
  ok('first visit at 390: the proof line sits above the tab bar', !lh || lh[0] <= lh[1], JSON.stringify(lh));
  await c.close();
  c = await b.newContext({ viewport: { width: 360, height: 800 } }); p = await c.newPage(); await p.goto(P); await p.waitForTimeout(6000);
  const l3 = await p.evaluate(() => { const t = [...document.querySelectorAll('.hm-cta-s')].find(e => e.offsetParent); const bar = document.querySelector('.tabbar'); return t && bar ? [Math.round(t.getBoundingClientRect().bottom), Math.round(bar.getBoundingClientRect().top)] : null; });
  ok('first visit at 360 x 800: "Chartered Accountant" clears the tab bar', l3 && l3[0] <= l3[1], JSON.stringify(l3));
  await c.close();
  // 2. 13-card wallet with real spending
  const spend = Object.assign({}, base.spend, { amazon: 6000, flipkart: 3000, online: 4000, swiggy: 4000, zomato: 2000, dining: 6000, grocery: 8000, utilities: 4000, telecom: 1500, fuel: 5000, upi: 3000, offline: 10000, flights: 10000, hotels: 5000, intl: 4000, insurance: 3000 });
  c = await ctxWith(b, { held: HELD, onb: true, spend, spMode: 'detail' }); p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
  const go = async (h, t = 1600) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(t); };
  await p.goto(P + '#home'); await p.waitForTimeout(8000);
  const tb = await p.evaluate(() => { const a = [...document.querySelectorAll('.tabbar a[data-tab]')]; return a.map(x => getComputedStyle(x).getPropertyValue('--tbc').trim()).filter(Boolean).length; });
  ok('no per-tab colours in the tab bar', tb === 0, tb);
  const home = await p.evaluate(() => ({ tiles: getComputedStyle(document.querySelector('.hm-tiles')).gridTemplateColumns.split(' ').length, dots: [...document.querySelectorAll('.hmf-d')].filter(e => e.offsetParent).length, upi: [...document.querySelectorAll('#qkRes .upi-b, .hm-use .upi-b')].length }));
  ok('Home: two shortcut tiles a row on a phone, no dots before the folded rows', home.tiles === 2 && home.dots === 0, JSON.stringify(home));
  await p.fill('#qk-q', 'Zomato'); await p.fill('#qk-amt', '5000'); await p.locator('#qk-amt').press('Tab'); await p.waitForTimeout(800);
  const q3 = await p.evaluate(() => [...document.querySelectorAll('#qkRes .q3 li')].map(l => l.innerText.replace(/\s+/g, ' ')));
  ok('Home quick pay: no UPI badge beside a voucher or card answer', q3.length && q3.every(t => !/UPI \d/.test(t)), q3.join(' | '));
  // Pay
  await go('#pay'); await p.fill('#mer-q', 'Swiggy'); await p.locator('#mer-q').press('Enter'); await p.waitForTimeout(1300);
  const pay = await p.evaluate(() => { const o = document.querySelector('#merOut'); const step = o.querySelector('.verdict .vd-step'); return { step: step ? step.innerText : '', stepInFold: !!(step && step.closest('details')), folds: [...o.querySelectorAll('.verdict .vd-f>summary')].map(s => [...s.children].map(x => x.textContent.trim()).join(' ')), sens: !!o.querySelector('.sens'), opts: o.querySelectorAll('.opts')[0] ? o.querySelectorAll('.opts')[0].children.length : 0, tops: [...o.querySelectorAll('.verdict, .sheet')].map(e => getComputedStyle(e).borderTopWidth) }; });
  ok('Pay: the voucher step stays in view, outside every fold', /voucher on SmartBuy/.test(pay.step) && !pay.stepInFold, pay.step);
  ok('Pay: "The catch" shows a monthly limit preview when one applies', pay.folds.some(f => /^The catch ₹[\d.]+k\/mo limit$/.test(f)), pay.folds.join(' | '));
  ok('Pay: how it works and why this card are folded', pay.folds.some(f => /^How to do it/.test(f)) && pay.folds.some(f => /^Why /.test(f)), pay.folds.join(' | '));
  ok('Pay: no yearly points-value range on a single shop answer', !pay.sens);
  ok('Pay: at most three other ways before "more ways"', pay.opts <= 3, pay.opts);
  ok('Pay: no coloured top edges on answer panels', pay.tops.every(w => parseFloat(w) <= 1.5), pay.tops.join(','));
  // Big spend
  await go('#oneoff', 2000);
  const oo = await p.evaluate(() => { const o = document.querySelector('#oneOut'); return { nums: [...o.querySelectorAll('.mkt.bp .num')].map(e => e.innerText), feeFolded: !!(o.querySelector('#oneoffFee') && o.querySelector('#oneoffFee').closest('details:not([open])')), asm: !!o.querySelector('.oo-asm'), paras: [...o.querySelectorAll('p.small')].filter(e => e.offsetParent && !e.closest('details')).length }; });
  ok('Big spend: "Up to ₹X", never "₹0 to ₹X"', oo.nums.length && oo.nums.every(t => /^Up to ₹/.test(t) || /^₹/.test(t)) && !oo.nums.some(t => /₹0 to/.test(t)), oo.nums.join(' | '));
  ok('Big spend: fee, GST and EMI fold away; assumptions sit in one fold', oo.feeFolded && oo.asm && oo.paras <= 2, JSON.stringify(oo));
  // My cards: fee check
  await go('#cards', 3000);
  const fee = await p.evaluate(() => { const w = document.querySelector('#wFee'); return w ? { cnt: [...w.querySelectorAll('.wfee-c')].map(e => e.innerText.replace(/\s+/g, ' ')), groups: [...w.querySelectorAll('.wfee-g')].map(e => e.innerText), warnBorder: (w.querySelector('.wfee-l li.warn') ? getComputedStyle(w.querySelector('.wfee-l li.warn')).borderLeftColor : ''), visRows: [...w.querySelectorAll('.wfee-l li')].filter(e => e.offsetParent && !e.closest('details:not([open])')).length, free: !!w.querySelector('.wfee-free:not([open])') } : null; });
  ok('My cards: counts first, then grouped rows', fee && fee.cnt.length >= 3 && /cost more/.test(fee.cnt[0]) && fee.groups.length >= 1, JSON.stringify(fee));
  ok('My cards: at most five rows per group in view, no-fee cards folded', fee && fee.visRows <= 10 && fee.free, JSON.stringify(fee));
  // Spending: compact rows, quiet upsell
  await go('#spends', 2500);
  const spd = await p.evaluate(() => { const r = [...document.querySelectorAll('#v-spends .sp')].filter(e => e.offsetParent && !e.querySelector('.sp-ctl, .sp-pts:not(.vh)')).map(e => e.getBoundingClientRect().height); const up = document.querySelector('#v-spends .sp-tip.up'); return { maxH: Math.max(...r), n: r.length, upBg: up ? getComputedStyle(up).backgroundColor : 'none' }; });
  ok('Spending: one compact row per spend (a plain row is at most 150 px)', spd.n > 5 && spd.maxH <= 150, JSON.stringify(spd));
  ok('Spending: a better card shows as a quiet line, not a green banner', spd.upBg === 'none' || /rgba\(0, 0, 0, 0\)|transparent/.test(spd.upBg), spd.upBg);
  // Get a card
  await go('#plan', 5000);
  const gc = await p.evaluate(() => { const a = document.querySelector('.gc-o[data-mode=around]'); return a ? { g: (a.querySelector('.gc-g') || {}).textContent || '', on: a.getAttribute('aria-checked'), bc: getComputedStyle(a).borderTopColor, other: getComputedStyle(document.querySelector('.gc-o[data-mode=scratch]')).borderTopColor, dots: [...document.querySelectorAll('.cc-role .sd, .cc-strip .sd')].filter(e => e.offsetParent).length } : null; });
  ok('Get a card: Add to my cards carries its own yearly gain', gc && /^\+₹[\d,]+ a year$/.test(gc.g), JSON.stringify(gc));
  ok('Get a card: the chosen starting point is marked', gc && gc.on === 'true' && gc.bc !== gc.other, JSON.stringify(gc));
  ok('Get a card: no decorative dots before card roles', gc && gc.dots === 0, gc && gc.dots);
  await go('#cguide.travelone', 2500);
  const cg = await p.evaluate(() => ({ chips: document.querySelectorAll('#v-plan [data-cgid]').length, mine: !!document.querySelector('[data-cgpick] optgroup[label="Your cards"]') }));
  ok('Card guides: one selector, your cards first, no pill wall', cg.chips === 0 && cg.mine, JSON.stringify(cg));
  // Travel
  await go('#guide', 2500);
  const gd = await p.evaluate(() => document.querySelectorAll('#guideOut [data-guide]').length);
  ok('Ways to use points: one selector, no pill wall', gd === 0, gd);
  await go('#points', 2500);
  const pk = await p.evaluate(() => { const n = [...document.querySelectorAll('.pk-c b')].map(e => e.textContent); return { n, dup: n.length - new Set(n).size, biz: [...document.querySelectorAll('#v-travel *')].filter(e => !e.children.length && /Marriott|Accor/.test(e.textContent) && /business class/.test(e.textContent)).length }; });
  ok('My points: two balances never share one name', pk.dup === 0, pk.n.join(', '));
  ok('My points: hotel programmes never say "business class"', pk.biz === 0, pk.biz);
  await go('#stay', 2000);
  ok('Hotels: no illustration banner', await p.evaluate(() => { const b = document.getElementById('bn-stay'); return !b || !b.offsetParent; }));
  await go('#fly', 2000);
  ok('Flights: no "beta" wording', await p.evaluate(() => !/\bbeta\b/i.test(document.querySelector('#v-travel').innerText)));
  await go('#country.sg', 3500);
  const cty = await p.evaluate(() => { const li = [...document.querySelectorAll('.cty-tiles li')]; const lg = li.find(e => /Lounges abroad/.test(e.textContent)); return { empty: li.filter(e => !e.querySelector('.cty-ti-v') || !e.querySelector('.cty-ti-v').textContent.trim()).length, icon: lg ? (lg.querySelector('svg path') || {}).getAttribute?.('d') || '' : '', stripe: getComputedStyle(document.querySelector('.cty-sum'), '::before').display }; });
  ok('Trip guide: no empty tile', cty.empty === 0, cty.empty);
  ok('Trip guide: lounges use the seat icon, not the car', /^M7 4\.5 8\.5 12H17/.test(cty.icon), cty.icon.slice(0, 40));
  ok('Trip guide: no coloured top stripe', cty.stripe === 'none', cty.stripe);
  // Menu
  await p.evaluate(() => [...document.querySelectorAll('[data-settings]')].find(e => e.offsetParent).click()); await p.waitForTimeout(800);
  const mn = await p.evaluate(() => { const b = [...document.querySelectorAll('.mn-go button')]; const last = b[b.length - 1], first = b[0]; return { wide: last.getBoundingClientRect().width > first.getBoundingClientRect().width * 1.6, lines: Math.round(last.getBoundingClientRect().height) }; });
  ok('Menu: "Use on another device" spans the row on one line', mn.wide && mn.lines <= 56, JSON.stringify(mn));
  await p.keyboard.press('Escape');
  ok('No page errors', !errs.length, errs.join(' | '));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`${n} / ${R.length} passed`); process.exit(n === R.length ? 0 : 1);
})();
