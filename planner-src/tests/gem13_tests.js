// 13 Dec (Gemini check, Ankit approved): in-page example notice, no floating Sections pill, Pay tabs fit 360 px,
// bars in every points pill, Get a card defaults to held + 1, card-set link, no Beta, hero cards above the fold,
// sliding tab highlight. Synthetic data only. PORT=8790 node tests/gem13_tests.js
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 240) : '')); };
const st0 = JSON.parse(fs.readFileSync('audit/runtime.json')).state;
const ctxWith = async (b, extra, vp = { width: 360, height: 800 }) => { const c = await b.newContext({ viewport: vp }); if (extra) { const st = Object.assign(JSON.parse(JSON.stringify(st0)), extra); await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st); } return c; };
(async () => {
 const b = await chromium.launch(), errs = [];
 // first visit: hero
 let c = await ctxWith(b, null), p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
 await p.goto(P); await p.waitForSelector('[data-wz-demo]', { timeout: 15000 }); await p.waitForTimeout(1500);
 const h = await p.evaluate(() => { const a = document.querySelector('.hero2-m'), r = a && a.getBoundingClientRect(), m = [...document.querySelectorAll('.hm-intro button')].filter(e => e.offsetParent && /^More$/.test(e.innerText.trim())); return { art: r ? Math.round(r.bottom) : -1, arts: a ? a.querySelectorAll('.art').length : 0, more: m.length, ind: !!document.querySelector('#tabbar .tb-ind'), beta: /\bBeta\b/.test(document.body.innerText) }; });
 ok('hero card art is above the fold on a 360x800 phone', h.arts >= 2 && h.art > 0 && h.art < 800, JSON.stringify(h));
 ok('hero has no clamped More links', h.more === 0, h.more);
 ok('sliding tab highlight is present', h.ind);
 ok('no Beta label', !h.beta);
 // example mode: notice in the page, no floating pills
 await p.locator('[data-wz-demo]').first().click(); await p.waitForTimeout(2500);
 for (const v of ['pay', 'points', 'plan']) {
  await p.goto(P + '#' + v); await p.waitForTimeout(2500); await p.evaluate(() => scrollTo(0, 600)); await p.waitForTimeout(500);
  const f = await p.evaluate(() => { const x = document.getElementById('exBar'), t = document.getElementById('toTop'); return { ex: x ? getComputedStyle(x).position : 'none', inView: !!(x && x.closest('.view:not([hidden])')), sec: t ? !t.hidden && t.offsetParent !== null || (t && getComputedStyle(t).display !== 'none' && !t.hidden) : false }; });
  ok(`#${v}: example notice sits in the page, not floating`, f.ex === 'static' && f.inView, JSON.stringify(f));
  ok(`#${v}: no floating Sections pill`, !f.sec, JSON.stringify(f));
 }
 // Pay tabs fit
 await p.goto(P + '#pay'); await p.waitForTimeout(2500);
 const pt = await p.evaluate(() => { const bs = [...document.querySelectorAll('#v-pay .subnav button[data-sub]')].filter(e => e.getBoundingClientRect().width > 0), o = bs.find(e => e.dataset.sub === 'deals'), r = o.getBoundingClientRect(), ar = document.querySelector('#v-pay .sn-arr'), a = ar && ar.offsetParent !== null && getComputedStyle(ar).display !== 'none' ? ar.getBoundingClientRect() : null; return { labels: bs.map(e => e.innerText.trim()).join('|'), right: Math.round(r.right), arrow: a ? Math.round(a.left) : null }; });
 // 15 Dec (audit H1): Trip costs moved to the trip guide's link; Pay keeps three tabs
 ok('Pay tabs read Shops, Big spend, Offers', /^Shops\|Big spend\|Offers$/.test(pt.labels), pt.labels);
 ok('Offers tab is fully visible at 360 px', pt.right <= 360 && (pt.arrow === null || pt.right <= pt.arrow), JSON.stringify(pt));
 await c.close();
 // held 3 cards, no hand-picked size: Get a card looks at 4
 c = await ctxWith(b, { held: ['amazonpay', 'regalia', 'flipkartaxis'], onb: true, maxSet: 0, max: 3, mode: 'around', bal: { hdfcRG: 8500 } }); p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
 await p.goto(P + '#plan'); await p.waitForTimeout(9000);
 const pl = await p.evaluate(() => ({ max: (document.querySelector('#v-plan [data-max][aria-pressed="true"]') || {}).textContent, verdict: (document.querySelector('#v-plan .verdict-l') || {}).innerText || '', big: (document.getElementById('bigNum') || {}).innerText || '', pills: Math.max(0, ...[...document.querySelectorAll('#v-plan .gc-o')].map(o => o.querySelectorAll('.gc-g').length)), add: ((document.querySelector('#v-plan .gc-o[data-mode=around] .gc-g') || {}).textContent || '').replace(/[^\d]/g, ''), band: ((document.getElementById('planBandN') || {}).textContent || '').replace(/a year.*$/, '').replace(/[^\d]/g, '') }));
 ok('Get a card defaults to held + 1 (4)', pl.max === '4', JSON.stringify(pl));
 ok('verdict no longer repeats the gain figure', !/earns ₹[\d,]+ more/.test(pl.verdict), pl.verdict);
 // 14 Dec (Ankit): each mode button carries its own gain; Add to my cards shows the band's best-move figure
 ok('at most one gain figure on each mode button', pl.pills <= 1, pl.pills);
 // 15 Dec (Ankit): the band shows the highest gain on offer, so it is never below the Add to my cards figure
 ok('band shows the highest gain (at least Add to my cards)', !pl.add || +pl.band >= +pl.add, pl.add + ' vs ' + pl.band);
 // points pills carry bars
 await p.goto(P + '#points'); await p.waitForTimeout(3500);
 const pb = await p.evaluate(() => { const k = [...document.querySelectorAll('#ptsOut .pk-k')]; return { kinds: k.length, bars: k.filter(e => e.querySelector('.pv-bar')).length, w: k.map(e => (e.querySelector('.pv-bar') || { style: { getPropertyValue: () => '' } }).style.getPropertyValue('--w')).join(',') }; });
 ok('every points pill has its own value bar', pb.kinds >= 2 && pb.bars === pb.kinds && /100%/.test(pb.w), JSON.stringify(pb));
 // shared link, person with other cards: a choice, nothing changes until they tap
 await p.goto(P + '?cards=infinia,amazonpay,bogus#home'); await p.waitForTimeout(5000);
 const s1 = await p.evaluate(() => ({ bar: (document.getElementById('shBar') || {}).innerText || '', held: JSON.parse(localStorage.getItem('four-card-ledger.v1')).held, url: location.href }));
 ok('shared link offers a choice to someone with cards', /shared a card set/i.test(s1.bar) && /Infinia/i.test(s1.bar) && s1.held.includes('regalia'), JSON.stringify(s1));
 ok('shared link is removed from the address bar', !/cards=/.test(s1.url), s1.url);
 await p.locator('[data-shuse]').click(); await p.waitForTimeout(1500);
 const s2 = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).held);
 ok('tapping Use it switches to the shared set (unknown IDs dropped)', s2.join() === 'infinia,amazonpay', s2.join());
 await p.locator('[data-shundo]').click(); await p.waitForTimeout(800);
 const s3 = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).held);
 ok('Undo restores the person\'s own cards', s3.includes('regalia') && s3.length === 3, s3.join());
 await c.close();
 // shared link, new visitor
 c = await ctxWith(b, null); p = await c.newPage(); p.on('pageerror', e => errs.push(String(e)));
 await p.goto(P + '?cards=millennia,sbicb'); await p.waitForTimeout(5000);
 const s4 = await p.evaluate(() => ({ held: (JSON.parse(localStorage.getItem('four-card-ledger.v1') || '{}').held || []), bar: (document.getElementById('shBar') || {}).innerText || '' }));
 ok('a new visitor gets the shared cards, and no spending', s4.held.join() === 'millennia,sbicb' && /shared link/i.test(s4.bar), JSON.stringify(s4));
 ok('no page errors', !errs.length, errs.join(' | '));
 await b.close();
 const n = R.filter(Boolean).length; console.log(`\n${n}/${R.length} passed`); process.exit(n === R.length ? 0 : 1);
})();
