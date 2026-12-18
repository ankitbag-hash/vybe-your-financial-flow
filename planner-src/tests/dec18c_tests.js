// 18 Dec 2026 (.9): card data from Gmail and statement PDFs across the planner. Gmail box on My cards, cards found in Gmail
// offered for the list, statement PDFs opened with their password in the browser (wrong password, remember on this device,
// a PDF from the device), limit / points / network / fee status, spending from statements, points balances, reminders with
// the amount, daily quiet update, 3-month retention.
// Synthetic data only: Google's sign-in and the Gmail API are answered by the test; the statements are made-up PDFs
// (tools/make_test_statements.py). PORT=8790 node tests/dec18c_tests.js (needs the local dev server).
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 300) : '')); };
const b64 = s => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64b = buf => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const PDF_H = fs.readFileSync(__dirname + '/fixtures/hdfc_stmt.pdf'), PDF_I = fs.readFileSync(__dirname + '/fixtures/icici_stmt.pdf');
const day = n => new Date(Date.now() + n * 864e5), dmy = d => [d.getDate(), d.getMonth() + 1, d.getFullYear()].map(x => String(x).padStart(2, '0')).join('/'), ymd = d => d.toISOString().slice(0, 10);
const msg = (id, from, subj, html, date, att) => {
  const headers = [{ name: 'From', value: from }, { name: 'Subject', value: subj }];
  return { id, internalDate: String(Date.parse(date + 'T10:00:00+05:30')), payload: att ? { mimeType: 'multipart/mixed', headers, parts: [{ mimeType: 'text/html', body: { data: b64(html) } }, { mimeType: 'application/pdf', filename: att, body: { attachmentId: 'att-' + id, size: 3670 } }] } : { mimeType: 'text/html', headers, body: { data: b64(html) } } };
};
const HDFC = 'HDFC Bank <emailstatements.cards@hdfcbank.net>';
const MSGS = {
  h1: msg('h1', HDFC, 'Your HDFC Bank Credit Card Statement', '<p>Your HDFC Bank Credit Card ending 1234 statement is attached.</p><p>Total Amount Due: Rs. 12,345.67 Minimum Amount Due: Rs. 620.00 Payment Due Date: 05/01/2027</p><p>To open the attached statement PDF, the password is the first four letters of your name in capitals followed by your date of birth in DDMM format.</p>', '2026-12-10', 'HDFC_Statement.pdf'),
  h0: msg('h0', HDFC, 'Your HDFC Bank Credit Card Statement', '<p>Credit Card ending 1234</p><p>Total Amount Due: Rs. 9,500.00 Minimum Amount Due: Rs. 475.00 Payment Due Date: 05/12/2026</p>', '2026-11-10'),
  old: msg('old', HDFC, 'Your HDFC Bank Credit Card Statement', '<p>Credit Card ending 1234</p><p>Total Amount Due: Rs. 5,000.00 Payment Due Date: 25/08/2026</p>', ymd(day(-130))),
  m9: msg('m9', HDFC, 'Your HDFC Bank Marriott Bonvoy Credit Card Statement', '<p>Credit Card ending 7777</p><p>Total Amount Due: Rs 4,000.00 Minimum Amount Due: Rs 200.00 Payment Due Date: ' + dmy(day(5)) + '</p>', ymd(day(-3)))
};
const TOKURL = s => BASE + '/creditcardplanner/gauth.html#access_token=TT-synthetic&token_type=Bearer&expires_in=3599&state=' + s;
async function gmailMock(c, seen, list) {
  await c.route('https://gmail.googleapis.com/**', r => {
    const u = new URL(r.request().url()); seen.calls = (seen.calls || 0) + 1;
    const a = /\/messages\/([^/]+)\/attachments\/([^/?]+)/.exec(u.pathname), m = /\/messages\/([^/?]+)$/.exec(u.pathname);
    let body;
    if (a) { seen.att = (seen.att || 0) + 1; body = { size: PDF_H.length, data: b64b(PDF_H) }; }
    else if (/\/profile$/.test(u.pathname)) body = { emailAddress: 'test.user@example.com' };
    else if (m) body = MSGS[decodeURIComponent(m[1])];
    else { seen.q = u.searchParams.get('q'); body = { messages: (list || Object.keys(MSGS)).map(id => ({ id })) }; }
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
  });
  await c.route('https://oauth2.googleapis.com/**', r => { seen.revoke = r.request().postData() || ''; return r.fulfill({ status: 200, body: '' }); });
}
(async () => {
  const b = await chromium.launch(); const errs = [];
  const st0 = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
  const state = (held, bills) => Object.assign(JSON.parse(JSON.stringify(st0)), { held, onb: true, bills: bills || {}, bal: {}, cnet: {}, ltf: {} });
  const page = async (st, pre) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c.addInitScript(([s, pre]) => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); for (const k in pre || {}) localStorage.setItem(k, JSON.stringify(pre[k])); } }, [st, pre || null]);
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    return [c, p];
  };
  const ls = p => p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
  const rowsOf = p => p.$$eval('.gm-l .gm-i', a => a.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
  // A. Gmail read with a statement PDF, on My cards
  {
    const [c, p] = await page(state(['infinia', 'amazonpay', 'tataneu'], { infinia: { l4: '1234' } }));
    const seen = {}, leaks = [];
    await c.route('https://accounts.google.com/**', r => r.fulfill({ status: 302, headers: { location: TOKURL(new URL(r.request().url()).searchParams.get('state')) } }));
    await gmailMock(c, seen);
    p.on('request', q => { if (q.url().startsWith(BASE) && /SYNT0101|SWIGGY BANG|NETFLIX\.COM|12,?345\.67/.test(q.url() + ' ' + (q.postData() || ''))) { const d = q.postData() || ''; const m = /SYNT0101|SWIGGY BANG|NETFLIX\.COM|12,?345\.67/.exec(d); leaks.push(q.url() + ' … ' + (m ? d.slice(Math.max(0, m.index - 120), m.index + 60) : '')); } });
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
    ok('the Gmail box is on My cards', await p.evaluate(() => !!document.querySelector('#v-cards #gmBox')));
    await p.click('#gmBox [data-gm-go]');
    await p.waitForSelector('#gmBox [data-gm-n4]', { timeout: 30000 }); await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true));
    const rows = await rowsOf(p), box = await p.$eval('#gmBox', e => e.textContent.replace(/\s+/g, ' '));
    const inf = rows.find(t => /Infinia/.test(t)) || '';
    ok('3 months kept: the bill shown plus the earlier one; an email older than 3 months is dropped', /Amount due ₹12,346/.test(inf) && /Earlier bills: 5 Dec: ₹9,500/.test(inf) && !/5,000/.test(inf), inf);
    ok('a card named in the email that is not in the list is offered: "Add it to my cards"', /HDFC Marriott Bonvoy is not in your list/.test(box) && !!(await p.$('[data-gm-add^="marriott:7777"]')), box);
    ok('statement PDF found: asks for the HDFC password, with the bank\'s own hint, and keeps Google access open meanwhile', /1 statement PDF found/.test(box) && /Infinia[^·]*••1234 statement password/.test(box) && /HDFC's email says: “To open the attached statement PDF, the password is the first four letters/.test(box) && !seen.revoke, box);
    await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw="HDFC|1234"]', 'WRONG123'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /Did not open, try again/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 20000 });
    ok('a wrong password says so and asks again', true);
    await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw="HDFC|1234"]', 'SYNT0101'); await p.check('[data-gm-rem]'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /1 statement opened/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    await p.waitForTimeout(600);
    const L = await ls(p), st = JSON.parse(L.vm_gstmt || '{}'), card = st.cards && st.cards['HDFC|1234'];
    ok('the statement is read in the browser: 12 transactions, adds up to the bank\'s totals', card && card.stmts[0].txns.length === 12 && card.stmts[0].rec.ok === true, card && JSON.stringify(card.stmts[0].rec));
    ok('the password is never stored as text, and Google access is handed back after the PDFs', !Object.values(L).some(v => /SYNT0101/.test(v)) && !!L.vm_gpw && /token=TT-synthetic/.test(seen.revoke || ''), Object.keys(L).join(','));
    ok('nothing read (password, transactions, amounts) is sent to VybeMoney', !leaks.length, leaks.join(' '));
    const inf2 = (await rowsOf(p)).find(t => /Infinia/.test(t)) || '';
    ok('the card shows limit and use, points, network and the annual fee charged', /Limit ₹5L · 2% used/.test(inf2) && /1,21,456 points/.test(inf2) && /Visa Infinite/.test(inf2) && /Annual fee ₹2,500 charged 28 Nov/.test(inf2), inf2);
    await p.click('[data-gm-add^="marriott:7777"]'); await p.waitForTimeout(700);
    const k1 = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')));
    ok('"Add it to my cards" adds the card with its last 4 digits, and its bill moves to it', k1.held.includes('marriott') && k1.bills.marriott.l4 === '7777' && (await rowsOf(p)).some(t => /HDFC Marriott Bonvoy/.test(t) && /••7777/.test(t) && /Amount due ₹4,000/.test(t)), JSON.stringify(k1.held));
    await p.evaluate(() => { const d = document.querySelector('#cdBox'); d && (d.open = true); });
    const net = await p.$eval('#cdBox', e => e.textContent.replace(/\s+/g, ' ')).catch(() => '');
    ok('network box: the statement\'s network is offered', /Your statement shows Visa Infinite/.test(net), net.slice(0, 300));
    await p.click('[data-gm-net="infinia:vinf"]'); await p.waitForTimeout(300);
    ok('"Use it" sets the card\'s network', await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).cnet.infinia === 'vinf'));
    await p.click('#gmBox [data-gm-due]'); await p.waitForTimeout(500);
    await p.evaluate(() => { const b = [...document.querySelectorAll('[data-alerts]')].find(x => x.offsetParent) || document.querySelector('[data-alerts]'); b && b.click(); }); await p.waitForSelector('#alertIn .alerts', { timeout: 10000 });
    const al = await p.$eval('#alertIn', e => e.textContent.replace(/\s+/g, ' '));
    ok('Alerts: the bill reminder carries the amount due from Gmail', /Marriott Bonvoy ••7777 bill due/.test(al) && /Amount due ₹4,000, minimum ₹200/.test(al), al.slice(0, 400));
    await p.keyboard.press('Escape');
    await p.goto(P + '?gtest=1#points'); await p.waitForSelector('#ptsOut', { timeout: 20000 }); await p.waitForTimeout(500);
    const pts = await p.$eval('#ptsOut', e => e.textContent.replace(/\s+/g, ' '));
    ok('My points: the statement balance is offered', /Balances on your statements/.test(pts) && /1,21,456 on 10 Dec/.test(pts), pts.slice(0, 200));
    await p.click('[data-gm-bal^="hdfc:"]'); await p.waitForTimeout(400);
    ok('"Use this balance" sets it', await p.evaluate(() => +JSON.parse(localStorage.getItem('four-card-ledger.v1')).bal.hdfc === 121456));
    await p.goto(P + '?gtest=1#spends'); await p.waitForSelector('#stSp', { timeout: 20000 });
    const sp = await p.$eval('#stSp', e => e.textContent.replace(/\s+/g, ' '));
    ok('Spending: months, groups, places and charges from the statement', /Nov 2026/.test(sp) && /Dec 2026/.test(sp) && /Swiggy, Instamart, Dineout\s*₹1,250/.test(sp) && /Annual fee: ₹2,500/.test(sp) && /GST on charges: ₹450/.test(sp) && /Fuel surcharge: ₹20/.test(sp) && /The statement adds up to the bank's own totals/.test(sp), sp.slice(300, 1200));
    const before = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).spend);
    await p.click('[data-gm-spend]'); await p.waitForTimeout(600);
    const after = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).spend);
    ok('"Use these as my monthly spending": monthly spends from the statement, yearly ones kept', after.swiggy === 1250 && after.grocery === 2151 && after.fuel === 2000 && after.amazon === 3499 && after.flights === before.flights && after.insurance === before.insurance, JSON.stringify({ s: after.swiggy, g: after.grocery, f: after.flights, bf: before.flights }));
    await p.click('.vtoast-u'); await p.waitForTimeout(500);
    ok('Undo puts the spending back', await p.evaluate(b => JSON.stringify(JSON.parse(localStorage.getItem('four-card-ledger.v1')).spend) === JSON.stringify(b), before));
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-forget]', { timeout: 20000 });
    await p.click('#gmBox [data-gm-forget]'); await p.waitForTimeout(500);
    const L2 = await ls(p);
    ok('"Remove from this browser" clears bills, statements, saved passwords and the Gmail address', !L2.vm_gbills && !L2.vm_gstmt && !L2.vm_gpw && !L2.vm_gconn, Object.keys(L2).join(','));
    await c.close();
  }
  // B. a statement PDF from the device, no Gmail
  {
    const [c, p] = await page(state(['amazonpay']));
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-file]', { state: 'attached', timeout: 20000 });
    await p.setInputFiles('[data-gm-file]', __dirname + '/fixtures/icici_stmt.pdf');
    await p.waitForSelector('[data-gm-fpw]', { timeout: 20000 });
    ok('a locked PDF from the device asks for its password', /icici_stmt\.pdf needs its password/.test(await p.$eval('#gmBox', e => e.textContent)));
    await p.fill('[data-gm-fpw]', 'nope'); await p.click('[data-gm-fopen]');
    await p.waitForFunction(() => /That password did not open it/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 20000 });
    ok('wrong password: says so', true);
    await p.fill('[data-gm-fpw]', 'ICIC0202'); await p.check('[data-gm-rem]'); await p.click('[data-gm-fopen]');
    await p.waitForFunction(() => /ICICI statement of 10 Dec read: 8 transactions/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    const row = (await rowsOf(p)).join(' | ');
    ok('the card is filled from the PDF alone: amount, due date, limit, network, lifetime free', /Amazon Pay ICICI/.test(row) && /••5678/.test(row) && /Amount due ₹8,420/.test(row) && /7 Jan/.test(row) && /Limit ₹2L · 4% used/.test(row) && /Mastercard/.test(row) && /Lifetime free/.test(row), row);
    await p.goto(P + '?gtest=1#spends'); await p.waitForSelector('#stSp', { timeout: 20000 });
    const sp = await p.$eval('#stSp', e => e.textContent.replace(/\s+/g, ' '));
    ok('Spending: spends abroad, rail, school fees and the forex markup with how to avoid it', /Spends abroad\s*₹1,105/.test(sp) && /Train tickets and rail\s*₹1,543/.test(sp) && /Forex markup: ₹39/.test(sp) && /low or zero forex markup/.test(sp), sp.slice(0, 500));
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-file]', { state: 'attached', timeout: 20000 });
    await p.setInputFiles('[data-gm-file]', __dirname + '/fixtures/icici_stmt.pdf'); await p.waitForTimeout(300);
    await p.waitForFunction(() => { const t = (document.querySelector('#gmBox') || {}).textContent || ''; return !/Opening the statement/.test(t) && /read: 8 transactions|needs its password/.test(t); }, null, { timeout: 25000 });
    ok('with "Remember" ticked, the next statement from that bank opens without asking', !(await p.$('[data-gm-fpw]')) && /Forget saved passwords \(ICICI\)/.test(await p.$eval('#gmBox', e => e.textContent)));
    await p.click('[data-gm-pwx]'); await p.waitForTimeout(300);
    ok('"Forget saved passwords" removes them', await p.evaluate(() => !localStorage.getItem('vm_gpw')));
    await c.close();
  }
  // C. the daily update: Google asked quietly once a day, only new emails read
  {
    const items = [{ bank: 'HDFC', l4: '1234', total: 9500, min: 475, due: '2026-12-05', sd: '2026-11-10', ev: {}, hist: [] }];
    const recs = [{ id: 'h0', k: 'st', src: 2, bank: 'HDFC', l4: '1234', date: '2026-11-10', ts: Date.parse('2026-11-10T10:00:00+05:30'), total: 9500, min: 475, due: '2026-12-05', ev: {}, subj: 'Your HDFC Bank Credit Card Statement', chk: [] }];
    const pre = { vm_gconn: { at: Date.now() - 2 * 864e5, e: 'test.user@example.com', auto: 1 }, vm_gbills: { at: new Date(Date.now() - 2 * 864e5).toISOString(), recs, items, n: 3, miss: 0, errs: 0 } };
    const [c, p] = await page(state(['infinia'], { infinia: { l4: '1234' } }), pre);
    const seen = { auth: [] };
    await c.route('https://accounts.google.com/**', r => { const u = new URL(r.request().url()); seen.auth.push(Object.fromEntries(u.searchParams)); return r.fulfill({ status: 302, headers: { location: TOKURL(u.searchParams.get('state')) } }); });
    await gmailMock(c, seen, ['h1']);
    await p.goto(P + '?gtest=1#cards');
    await p.waitForFunction(() => /12,346/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 30000 });
    const a = seen.auth[0] || {}, conn = await p.evaluate(() => JSON.parse(localStorage.getItem('vm_gconn')));
    ok('once a day Google is asked with no screen (prompt=none) for the same account', a.prompt === 'none' && a.login_hint === 'test.user@example.com' && a.scope === 'https://www.googleapis.com/auth/gmail.readonly', JSON.stringify(a));
    ok('only emails since the last read are listed, and the bill updates', /after:\d{10}/.test(seen.q || '') && Date.now() - conn.at < 6e4 && /#cards$/.test(p.url()), seen.q);
    await p.reload(); await p.waitForSelector('#gmBox', { timeout: 20000 }); await p.waitForTimeout(1500);
    ok('not asked again the same day', seen.auth.length === 1, seen.auth.length);
    await p.uncheck('[data-gm-auto]'); await p.waitForTimeout(200);
    ok('the daily update can be turned off', await p.evaluate(() => JSON.parse(localStorage.getItem('vm_gconn')).auto === 0));
    await c.close();
  }
  {
    const pre = { vm_gconn: { at: Date.now() - 2 * 864e5, e: 'test.user@example.com', auto: 1 }, vm_gbills: { at: new Date().toISOString(), recs: [], items: [], n: 0, miss: 0, errs: 0 } };
    const [c, p] = await page(state(['infinia']), pre);
    let n = 0;
    await c.route('https://accounts.google.com/**', r => { n++; const u = new URL(r.request().url()); return r.fulfill({ status: 302, headers: { location: BASE + '/creditcardplanner/gauth.html#error=interaction_required&state=' + u.searchParams.get('state') } }); });
    await p.goto(P + '?gtest=1#cards');
    await p.waitForFunction(() => /Today's update needs you to confirm with Google/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 30000 });
    ok('when Google needs the person (signed out), the box offers a one-tap update and shows no error', !(await p.$('#gmBox .gm-err')));
    await p.reload(); await p.waitForSelector('#gmBox', { timeout: 20000 }); await p.waitForTimeout(1500);
    ok('and does not keep sending the person to Google', n === 1, n);
    await c.close();
  }
  // E. 18 Dec (.10): Gmail's speed limit (403 userRateLimitExceeded) is waited out; access running out part-way says so
  {
    const [c, p] = await page(state(['infinia'], { infinia: { l4: '1234' } }));
    let hit = 0;
    await c.route('https://accounts.google.com/**', r => r.fulfill({ status: 302, headers: { location: TOKURL(new URL(r.request().url()).searchParams.get('state')) } }));
    await c.route('https://gmail.googleapis.com/**', r => {
      const u = new URL(r.request().url()), m = /\/messages\/([^/?]+)$/.exec(u.pathname);
      if (m && m[1] === 'h0' && !hit++) return r.fulfill({ status: 403, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ error: { errors: [{ domain: 'usageLimits', reason: 'userRateLimitExceeded', message: 'User Rate Limit Exceeded' }], code: 403, message: 'User Rate Limit Exceeded' } }) });
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(m ? MSGS[m[1]] : /profile/.test(u.pathname) ? { emailAddress: 'x@example.com' } : { messages: ['h0', 'old', 'm9'].map(id => ({ id })) }) });
    });
    await c.route('https://oauth2.googleapis.com/**', r => r.fulfill({ status: 200, body: '' }));
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 }); await p.click('#gmBox [data-gm-go]');
    await p.waitForSelector('.gm-l .gm-i', { timeout: 40000 });
    ok('Gmail\'s speed limit (403 userRateLimitExceeded) is waited out, not taken as "no permission"', hit === 2 && !(await p.$('#gmBox .gm-err')) && (await rowsOf(p)).some(t => /Infinia/.test(t) && /9,500/.test(t)), (await rowsOf(p)).join(' | '));
    await c.close();
  }
  {
    const [c, p] = await page(state(['infinia'], { infinia: { l4: '1234' } }));
    const X = { x1: MSGS.h0, x2: MSGS.m9 };
    await c.route('https://accounts.google.com/**', r => r.fulfill({ status: 302, headers: { location: TOKURL(new URL(r.request().url()).searchParams.get('state')) } }));
    await c.route('https://gmail.googleapis.com/**', r => {
      const u = new URL(r.request().url()), m = /\/messages\/([^/?]+)$/.exec(u.pathname);
      if (m && X[m[1]]) return r.fulfill({ status: 401, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ error: { code: 401, message: 'Invalid Credentials' } }) });
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(m ? MSGS[m[1]] : /profile/.test(u.pathname) ? { emailAddress: 'x@example.com' } : { messages: ['h0', 'old', 'm9', 'h1', 'x1', 'x2'].map(id => ({ id })) }) });
    });
    await c.route('https://oauth2.googleapis.com/**', r => r.fulfill({ status: 200, body: '' }));
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 }); await p.click('#gmBox [data-gm-go]');
    await p.waitForSelector('#gmBox .gm-err', { timeout: 40000 });
    const e = await p.$eval('#gmBox', x => x.textContent.replace(/\s+/g, ' '));
    ok('access ending part-way says so, next to Continue reading, with how many are done', /Google's access lasts an hour and ran out part-way\. 4 of 6 emails are done; tap Continue reading for the rest/.test(e) && /Read paused at 4 of 6/.test(e) && !/tick the box/.test(e), e.slice(0, 300));
    await c.close();
  }
  // D. 3-month retention and bill history in the reader itself
  {
    const [c, p] = await page(null);
    await p.goto(P + '?gtest=1'); await p.waitForFunction(() => document.querySelector('meta[name="vm-build"]'));
    await p.addScriptTag({ url: '/creditcardplanner/gmail.js' });
    const r = await p.evaluate(() => { const G = window.VMG, now = Date.now(); const m = G.merge([{ id: 'a', k: 'st', ts: now - 100 * 864e5 }, { id: 'b', k: 'st', ts: now - 10 * 864e5 }], [{ id: 'b', k: 'st', ts: now - 10 * 864e5, total: 1 }, { id: 'c', k: 'pay', ts: now }]); return m.map(x => x.id).join(','); });
    ok('records older than 3 months are dropped; the same email read twice is kept once', r === 'c,b', r);
    await c.close();
  }
  ok('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  const f = R.filter(x => !x).length; console.log(`\n${R.length - f} passed, ${f} failed`); process.exit(f ? 1 : 0);
})();
