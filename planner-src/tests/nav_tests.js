// Navigation fixes (9 Dec): tap the current tab to go to the top, then to its first section; tabs remember where
// you were; tabs replace each other in history so Back returns to Home; Back closes an open sheet first.
// Sample example only (synthetic data). PORT=8790 node tests/nav_tests.js
const { chromium, devices } = require('playwright');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790);
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d !== '' ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 200) : '')); };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (opt, hash = '#home', example = true) => {
    const ctx = await b.newContext(opt); const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e)));
    await p.goto(BASE + '/creditcardplanner/' + hash);
    if (!example) { await p.waitForSelector('#tabbar a[data-tab=travel]', { timeout: 20000 }); await p.waitForTimeout(3000); return { ctx, p }; }
    await p.waitForSelector('[data-wz-demo]', { timeout: 20000 }); await p.click('[data-wz-demo]');
    await p.waitForFunction(() => /₹[\d,]+/.test((document.querySelector('#v-home .hx-big') || {}).textContent || ''), null, { timeout: 20000 }).catch(() => {});
    await p.waitForTimeout(2500);
    return { ctx, p };
  };
  const S = p => p.evaluate(() => ({ h: location.hash, y: Math.round(scrollY), hl: history.length, cur: (document.querySelector('#tabbar [aria-current=page]') || {}).textContent, sub: (document.querySelector('.view:not([hidden]) .subnav [aria-pressed=true]') || {}).textContent, dlg: [...document.querySelectorAll('dialog[open]')].map(d => d.id) }));
  const settle = p => p.waitForTimeout(1400);

  // Phone
  {
    const { ctx, p } = await open({ ...devices['Pixel 7'] });
    const tap = async t => { await p.locator(`#tabbar a[data-tab=${t}]`).tap(); await settle(p); };
    const s0 = await S(p);
    await tap('plan'); const s1 = await S(p);
    ok('phone: Home to Get a card adds one history entry', s1.cur === 'Get a card' && s1.hl === s0.hl + 1, JSON.stringify([s0.hl, s1.hl, s1.cur]));
    await tap('pay'); await tap('travel'); const s2 = await S(p);
    ok('phone: moving between other tabs adds no history entries', s2.cur === 'Travel' && s2.hl === s1.hl, JSON.stringify([s1.hl, s2.hl]));
    await tap('plan'); await p.evaluate(() => scrollTo(0, 1800)); await p.waitForTimeout(400);
    const yLeft = (await S(p)).y;
    await tap('pay'); await tap('plan'); const s3 = await S(p);
    ok('phone: Get a card returns to where you left it', Math.abs(s3.y - yLeft) < 40, yLeft + ' -> ' + s3.y);
    await p.locator('#tabbar a[data-tab=plan]').tap(); await p.waitForTimeout(1200); const s4 = await S(p);
    ok('phone: tapping the current tab scrolls to the top', s4.y === 0 && s4.cur === 'Get a card', JSON.stringify(s4));
    await p.locator('#v-plan .subnav button[data-sub=compare]').tap(); await settle(p);
    await p.evaluate(() => scrollTo(0, 1200)); await p.waitForTimeout(600);
    const yCmp = (await S(p)).y;
    await tap('travel'); await tap('plan'); const s5 = await S(p);
    ok('phone: each sub-tab keeps its own spot (Compare)', s5.sub === 'Compare' && Math.abs(s5.y - yCmp) < 40, yCmp + ' -> ' + JSON.stringify(s5));
    await p.locator('#tabbar a[data-tab=plan]').tap(); await p.waitForTimeout(1000);
    await p.locator('#tabbar a[data-tab=plan]').tap(); await settle(p); const s6 = await S(p);
    ok('phone: a second tap at the top opens the first section (Best set)', s6.sub === 'Best set' && s6.y === 0, JSON.stringify(s6));
    await p.goBack(); await settle(p); const s7 = await S(p);
    ok('phone: Back from a tab returns to Home', s7.cur === 'Home' && (s7.h === '#home' || s7.h === ''), JSON.stringify(s7));
    await tap('travel'); await p.evaluate(() => scrollTo(0, 300)); const hlA = (await S(p)).hl;
    await tap('home'); const s8 = await S(p);
    ok('phone: the Home tab goes back to Home rather than adding an entry', s8.cur === 'Home' && s8.hl === hlA, JSON.stringify([hlA, s8.hl]));
    // sheets
    await tap('pay'); await p.evaluate(() => scrollTo(0, 400)); await p.waitForTimeout(300);
    const before = await S(p);
    await p.evaluate(() => { const b = [...document.querySelectorAll('[data-alerts]')].find(e => e.offsetParent); b.click(); }); await p.waitForTimeout(700);
    const sOpen = await S(p);
    ok('phone: opening a sheet adds one history entry', sOpen.dlg.length === 1 && sOpen.hl === before.hl + 1, JSON.stringify(sOpen));
    await p.goBack(); await p.waitForTimeout(900); const sBack = await S(p);
    ok('phone: Back closes the sheet and leaves the page where it was', sBack.dlg.length === 0 && sBack.h === before.h && sBack.cur === before.cur && Math.abs(sBack.y - before.y) < 5, JSON.stringify(sBack));
    await p.evaluate(() => { const b = [...document.querySelectorAll('[data-alerts]')].find(e => e.offsetParent); b.click(); }); await p.waitForTimeout(700);
    await p.keyboard.press('Escape'); await p.waitForTimeout(900); const sEsc = await S(p);
    ok('phone: Escape closes the sheet and takes its history entry away', sEsc.dlg.length === 0 && sEsc.cur === before.cur && Math.abs(sEsc.y - before.y) < 5 && !(await p.evaluate(() => history.state && history.state.vmSheet)), JSON.stringify(sEsc));
    await p.evaluate(() => { const b = [...document.querySelectorAll('[data-alerts]')].find(e => e.offsetParent); b.click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => { const d = document.querySelector('dialog[open]'); (d.querySelector('.x') || d.querySelector('button')).click(); }); await p.waitForTimeout(900);
    const sX = await S(p);
    ok('phone: the sheet\'s own Close button takes its entry away too', sX.dlg.length === 0 && sX.hl === sOpen.hl && !(await p.evaluate(() => history.state && history.state.vmSheet)) && sX.cur === before.cur, JSON.stringify(sX));
    await p.goBack(); await settle(p); const sAfter = await S(p);
    ok('phone: after a sheet, Back still goes to Home', sAfter.cur === 'Home', JSON.stringify(sAfter));
    await ctx.close();
  }

  // Shared link straight to a tab, and in-page links
  {
    const { ctx, p } = await open({ ...devices['Pixel 7'] }, '#pay', false);
    const s0 = await S(p);
    ok('shared link: opens on Pay', s0.cur === 'Pay', JSON.stringify(s0));
    await p.locator('#tabbar a[data-tab=travel]').tap(); await settle(p);
    await p.locator('#tabbar a[data-tab=home]').tap(); await settle(p); const s1 = await S(p);
    ok('shared link: tabs and Home add no entries', s1.cur === 'Home' && s1.hl === s0.hl, JSON.stringify([s0, s1]));
    await ctx.close();
  }
  {
    const { ctx, p } = await open({ ...devices['Pixel 7'] });
    const go = await p.evaluate(() => { const b = [...document.querySelectorAll('#v-home [data-go]')].find(e => e.offsetParent && e.dataset.go !== 'home'); if (!b) return null; b.click(); return b.dataset.go; });
    await settle(p); const s2 = await S(p);
    if (go) {
      await p.goBack(); await settle(p); const s3 = await S(p);
      ok('in-page link from Home, then Back, returns to Home', s2.cur !== 'Home' && s3.cur === 'Home', JSON.stringify([go, s2.cur, s3.cur]));
    } else ok('in-page link from Home found', false);
    await ctx.close();
  }

  // Desktop and keyboard
  {
    const { ctx, p } = await open({ viewport: { width: 1440, height: 900 } });
    await p.click('#tabbar a[data-tab=plan]'); await settle(p);
    await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(300);
    await p.click('#tabbar a[data-tab=plan]'); await p.waitForTimeout(1200);
    ok('desktop: clicking the current tab scrolls to the top', (await S(p)).y === 0);
    await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(300);
    await p.click('#tabbar a[data-tab=pay]'); await settle(p); await p.click('#tabbar a[data-tab=plan]'); await settle(p);
    ok('desktop: Get a card returns to where you left it', Math.abs((await S(p)).y - 1500) < 40, (await S(p)).y);
    await p.focus('#tabbar a[data-tab=travel]'); await p.keyboard.press('Enter'); await settle(p);
    ok('keyboard: Enter on a tab opens it', (await S(p)).cur === 'Travel');
    await p.evaluate(() => scrollTo(0, 600)); await p.waitForTimeout(200);
    await p.focus('#tabbar a[data-tab=travel]'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
    ok('keyboard: Enter on the current tab goes to the top', (await S(p)).y === 0);
    await ctx.close();
  }

  // Reduced motion: tap to top jumps instead of gliding
  {
    const { ctx, p } = await open({ ...devices['Pixel 7'], reducedMotion: 'reduce' });
    await p.locator('#tabbar a[data-tab=plan]').tap(); await settle(p);
    await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(200);
    await p.locator('#tabbar a[data-tab=plan]').tap(); await p.waitForTimeout(120);
    ok('reduced motion: tap to top is instant', (await S(p)).y === 0);
    await ctx.close();
  }
  ok('no page errors', errs.length === 0, errs.join(' | '));
  await b.close();
  console.log(R.filter(Boolean).length + '/' + R.length + ' passed');
  process.exit(R.every(Boolean) ? 0 : 1);
})();
