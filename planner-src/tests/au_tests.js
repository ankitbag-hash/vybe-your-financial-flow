// 10 Dec (audit batch): install-as-app card, rules-checked line, SEO links. Synthetic data in headless contexts only.
// PORT=8790 node tests/au_tests.js (or BASE=...)
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
let pass = 0, fail = 0;
const ok = (n, c, i) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (c || !i ? '' : ' :: ' + i)); };
const KEY = 'four-card-ledger.v1';
const seed = held => `try{if(!sessionStorage.getItem('seeded')){localStorage.setItem('${KEY}',JSON.stringify({v:8,held:${JSON.stringify(held)},spend:{online:20000,dining:8000,grocery:10000,offline:15000}}));sessionStorage.setItem('seeded','1')}}catch(e){}`;
const fakePrompt = () => { const ev = new Event('beforeinstallprompt', { cancelable: true }); ev.prompt = () => { window.__prompted = (window.__prompted || 0) + 1; }; ev.userChoice = Promise.resolve({ outcome: 'dismissed' }); window.dispatchEvent(ev); };
const card = p => p.evaluate(() => { const x = document.querySelector('[data-inst-card]'); return x ? (x.hidden || !x.offsetParent ? 'hidden' : x.innerText) : 'none'; });
(async () => {
  const html = await (await fetch(BASE + '/creditcardplanner/')).text();
  ok('SEO planner footer links to the all-cards page', /href="\/creditcardplanner\/card\/"/.test(html));
  const cp = await (await fetch(BASE + '/creditcardplanner/card/infinia.html')).text();
  ok('SEO card page has a Who it suits section', /<h2>Who it suits<\/h2><p>Suits you if/.test(cp));
  ok('SEO card page has a breadcrumb', /"@type":"BreadcrumbList"/.test(cp));
  const more = (cp.match(/<h2>More HDFC cards<\/h2><ul class=["']?list["']?>(.*?)<\/ul>/) || [])[1] || ''; // Netlify rewrites links (single quotes, no .html)
  const firstLink = (more.match(/href=["']([^"']+)["']/) || [])[1];
  ok('SEO card page links to more cards from the bank, and the link works', !!firstLink && (await fetch(BASE + firstLink)).status === 200, firstLink);
  ok('SEO card page links to cards that lead the same spend', /<h2>Other cards that lead on /.test(cp));

  const b = await chromium.launch();
  const errs = [];
  // first visit: rules-checked line in the intro
  let ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); let p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(3500);
  const proof = await p.evaluate(() => (document.querySelector('.hm-proof') || {}).textContent || '');
  ok('Freshness: first-visit intro says when the rules were checked', /^Rules checked [A-Z][a-z]{2}/.test(proof), proof);
  await ctx.close();

  // two cards held, Android-style browser
  ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(seed(['amazonpay', 'regalia']));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6000);
  ok('Install card stays hidden until the browser offers install', await card(p) !== 'visible' && (await card(p)) === 'hidden', await card(p));
  await p.evaluate(fakePrompt); await p.waitForTimeout(300);
  const t = await card(p);
  ok('Install card shows once the browser offers install', /Keep the planner on your home screen/.test(t) && /Add to home screen/.test(t), t);
  await p.evaluate(() => document.querySelector('[data-inst]').click()); await p.waitForTimeout(500);
  ok('Add to home screen opens the browser install prompt', await p.evaluate(() => window.__prompted === 1));
  await p.reload(); await p.waitForTimeout(5000); await p.evaluate(fakePrompt); await p.waitForTimeout(300);
  ok('Dismissed install prompt: card can come back on a later visit', /Keep the planner/.test(await card(p)));
  await p.evaluate(() => document.querySelector('[data-inst-no]').click()); await p.waitForTimeout(800);
  ok('Not now removes the card', (await card(p)) === 'none');
  ok('Not now is remembered', await p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}').instNo === 1, KEY));
  await p.reload(); await p.waitForTimeout(5000); await p.evaluate(fakePrompt); await p.waitForTimeout(300);
  ok('After Not now the card stays away', (await card(p)) === 'none');
  await ctx.close();

  // cards in, no spending yet: trust line says when the rules were checked
  ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(`try{if(!sessionStorage.getItem('seeded')){localStorage.setItem('${KEY}',JSON.stringify({v:8,held:['amazonpay']}));sessionStorage.setItem('seeded','1')}}catch(e){}`);
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(5000);
  const trust = await p.evaluate(() => [...document.querySelectorAll('.hm-trust')].map(x => x.textContent).join(' | '));
  ok('Freshness: cards-in trust line says when the rules were checked', /^Rules checked [A-Z][a-z]{2}/.test(trust), trust);
  await ctx.close();
  // one card held: no card
  ctx = await b.newContext({ viewport: { width: 412, height: 900 } }); p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(seed(['amazonpay']));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(5000); await p.evaluate(fakePrompt); await p.waitForTimeout(300);
  ok('Install card needs at least two cards', (await card(p)) === 'none', await card(p));
  await ctx.close();

  // iPhone: Share instructions, no install button
  ctx = await b.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' });
  p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(seed(['amazonpay', 'regalia']));
  await p.goto(BASE + '/creditcardplanner/#home'); await p.waitForTimeout(6000);
  const it = await card(p);
  ok('iPhone: card explains Share, then Add to Home Screen', /Tap Share, then Add to Home Screen/.test(it) && !/Add to home screen\n?$/.test(it) && await p.evaluate(() => !document.querySelector('[data-inst]')), it);
  ok('iPhone: card buttons have 44 px hit areas', await p.evaluate(() => [...document.querySelectorAll('[data-inst-card] button')].every(e => { const r = e.getBoundingClientRect(); const a = getComputedStyle(e, '::after'); const ext = a.content !== 'none' && a.position === 'absolute' ? Math.max(0, -(parseFloat(a.top) || 0)) * 2 : 0; return r.height + ext >= 43.5; })));
  await ctx.close();

  ok('No page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  console.log(pass + ' / ' + (pass + fail) + ' passed'); process.exit(fail ? 1 : 0);
})();
