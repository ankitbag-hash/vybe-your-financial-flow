// 18 Dec 2026 (.5): card bills from Gmail read in the browser, programme rules, seat links, programme pages, changes page.
// Synthetic data only: Google's sign-in and the Gmail API are answered by the test, never the real services.
// PORT=8790 node tests/dec18b_tests.js   or   BASE=https://vybemoney.co.in node tests/dec18b_tests.js (Gmail parts need the dev server)
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/', LOCAL = /127\.0\.0\.1|localhost/.test(BASE);
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 260) : '')); };
const b64 = s => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const msg = (id, from, subj, html, date) => ({ id, internalDate: String(Date.parse(date + 'T10:00:00+05:30')), payload: { mimeType: 'text/html', headers: [{ name: 'From', value: from }, { name: 'Subject', value: subj }], body: { data: b64(html) } } });
const MSGS = {
  m1: msg('m1', 'HDFC Bank <emailstatements.cards@hdfcbank.net>', 'Your HDFC Bank Credit Card Statement for December 2026', '<html><head><style>p{}</style></head><body><img src="https://tracker.example/p.gif"><p>Dear Customer, your statement for the HDFC Bank Credit Card ending 1234 is ready.</p><table><tr><td><table><tr><td>Credit Limit</td><td>Available Credit Limit</td></tr><tr><td>5,00,000.00</td><td>4,80,000.00</td></tr></table></td></tr><tr><td><table><tr><td>Statement Date</td><td>Payment Due Date</td><td>Total Dues</td><td>Minimum Amount Due</td></tr><tr><td>10/12/2026</td><td>05/01/2027</td><td>Rs. 12,345.67</td><td>Rs. 620.00</td></tr></table></td></tr></table><p>To avoid a late fee of Rs. 1,300, pay by the due date.</p></body></html>', '2026-12-10'),
  m2: msg('m2', 'ICICI Bank <credit_cards@icicibank.com>', 'ICICI Bank Credit Card XX5678 Statement', '<p>ICICI Bank Credit Card XX5678. Total Amount Due: INR 8,420.00 Minimum Amount Due: INR 430.00 Payment Due Date: 07-Jan-2027</p>', '2026-12-12'),
  m3: msg('m3', 'HDFC Bank <alerts@hdfcbank.net>', 'Payment received on your credit card', '<p>Payment of Rs. 12,345.67 has been received towards your HDFC Bank Credit Card ending 1234 on 15-12-2026.</p>', '2026-12-15'),
  m4: msg('m4', 'Axis Bank <cc.statements@axisbank.com>', 'Your Axis Bank Credit Card statement', '<p>Your Axis Bank Credit Card XX1111 statement is attached as a password protected PDF.</p>', '2026-12-11'),
  m6: msg('m6', 'HDFC Bank <alerts@hdfcbank.net>', 'Important: your credit card statement due date', '<pre>' + ('*'.repeat(400) + '\n').repeat(5) + ' XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX end ' + 'x*'.repeat(3000) + ' ' + '-'.repeat(500) + '</pre>', '2026-12-01'),
  m7: msg('m7', 'Axis Bank <cc.statements@axisbank.com>', 'Axis Bank Credit Card Statement - December 2026', '<p>Card No. 4567XXXXXXXX9999</p><table><tr><td>Credit Limit</td><td>₹ 3,00,000</td></tr><tr><td>Total Payment Due</td><td>₹ 3,210.50</td></tr><tr><td>Minimum Payment Due</td><td>₹ 160.00</td></tr><tr><td>Payment Due Date</td><td>02/01/2027</td></tr></table>', '2026-12-08'),
  m8: msg('m8', 'HDFC Bank <emailstatements.cards@hdfcbank.net>', 'Your HDFC Bank Credit Card Statement', '<p>Credit Card ending 4321</p><table><tr><td><b>Total Amount Due:</b> Rs 2,000.00</td></tr><tr><td><b>Minimum Amount Due:</b> Rs 100.00</td></tr><tr><td><b>Payment Due Date:</b> 28 Dec 2026</td></tr></table>', '2026-12-06'),
  m5: msg('m5', 'HDFC Bank <estatement@hdfcbank.net>', 'Your savings account statement', '<p>Your savings account statement for November is attached.</p>', '2026-12-02')
};
(async () => {
  const b = await chromium.launch(); const errs = [];
  const st0 = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
  const page = async (st, w = 390) => {
    const c = await b.newContext({ viewport: { width: w, height: 844 } });
    if (st) await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); if (process.env.DBG) { p.on('console', m => console.log('  console', m.type(), m.text().slice(0, 160))); p.on('framenavigated', f => f === p.mainFrame() && console.log('  nav', f.url())); } return [c, p];
  };
  const state = () => Object.assign(JSON.parse(JSON.stringify(st0)), { held: ['infinia', 'amazonpay', 'tataneu'], onb: true, bills: { infinia: { l4: '1234' } } });
  if (LOCAL) {
    // 1. the parser on its own
    {
      const [c, p] = await page(null);
      await p.goto(P + '?gtest=1'); await p.waitForFunction(() => document.querySelector('meta[name="vm-build"]'));
      await p.addScriptTag({ url: '/creditcardplanner/gmail.js' });
      const r = await p.evaluate(() => { const T = window.VMG._t; return {
        a: T.fields('Payment Due Date Total Amount Due Minimum Amount Due 05/01/2027 Rs. 12,345.67 Rs. 620.00'),
        b: T.fields('Total Amount Due: INR 8,420.00 Minimum Amount Due: INR 430.00 Payment Due Date: 07-Jan-2027'),
        c: T.fields('Total Amount Due Rs. 1,200.00 Cr'),
        d: T.fields('Minimum Amount Due ₹500 Total Amount Due ₹9,999 Due by January 9, 2027'),
        l: [T.last4('card ending 4321'), T.last4('Card XX1234 statement'), T.last4('Card No. 5241XXXXXXXX9876'), T.last4('no card here 2027')] }; });
      const r2 = await p.evaluate(() => { const T = window.VMG._t; return {
        e: T.fields('Statement Date 10/12/2026 Credit Limit Rs 5,00,000 Payment Due Date 05/01/2027 Total Amount Due Rs 1,000.00 Minimum Amount Due Rs 50.00'),
        f: T.fields('Statement Date Payment Due Date Total Dues Minimum Amount Due 10/12/2026 05/01/2027 Rs. 12,345.67 Rs. 620.00'),
        g: T.fields('To avoid a late fee, pay the Total Amount Due of Rs 4,500.00 soon.'),
        h: T.tables('<table><tr><td>Statement Date</td><td>Payment Due Date</td><td>Total Dues</td><td>Minimum Amount Due</td></tr><tr><td>10/12/2026</td><td>05/01/2027</td><td>Rs. 12,345.67</td><td>Rs. 620.00</td></tr></table>'),
        i: T.tables('<table><tr><td>Credit Limit</td><td>₹ 3,00,000</td></tr><tr><td>Total Payment Due</td><td>₹ 3,210.50</td></tr><tr><td>Minimum Payment Due</td><td>₹ 160</td></tr><tr><td>Payment Due Date</td><td>02/01/2027</td></tr></table>'),
        j: T.tables('<table><tr><td><b>Total Amount Due:</b> Rs 999.00</td></tr></table>'),
        k: T.parse({ id: 'z', internalDate: String(Date.parse('2026-12-10T10:00:00+05:30')), payload: { mimeType: 'text/plain', headers: [{ name: 'From', value: 'x@hdfcbank.net' }, { name: 'Subject', value: 'Credit Card Statement' }], body: { data: btoa('Credit Card ending 1234. Total Amount Due Rs 100.00 Minimum Amount Due Rs 500.00 Payment Due Date 05/06/2027').replace(/\+/g, '-').replace(/\//g, '_') } } }) }; });
      ok('statement date and credit limit are never taken for the due figures (in a line and in a labels row)', r2.e.due === '2027-01-05' && r2.e.total === 1000 && r2.e.min === 50 && r2.f.due === '2027-01-05' && r2.f.total === 12345.67 && r2.f.min === 620, JSON.stringify([r2.e, r2.f]));
      ok('a value right after its label belongs to it, even with other labels earlier in the sentence', r2.g.total === 4500, JSON.stringify(r2.g));
      ok('tables read like a person: value below the label, beside it, or in the same cell', r2.h.due === '2027-01-05' && r2.h.total === 12345.67 && r2.h.min === 620 && r2.i.total === 3210.5 && r2.i.min === 160 && r2.i.due === '2027-01-02' && r2.j.total === 999, JSON.stringify([r2.h, r2.i, r2.j]));
      ok('figures that cannot be right are left out and marked: minimum above the total, due date months away', r2.k && r2.k.min === undefined && r2.k.due === null && r2.k.chk.join() === 'min,due' && r2.k.total === 100, JSON.stringify(r2.k));
      ok('statement table (labels row, then values row) reads total, minimum and due date', r.a.total === 12345.67 && r.a.min === 620 && r.a.due === '2027-01-05', JSON.stringify(r.a));
      ok('inline labels read; month names in dates', r.b.total === 8420 && r.b.min === 430 && r.b.due === '2027-01-07', JSON.stringify(r.b));
      ok('a credit balance counts as nothing due; minimum before total and "Month d, yyyy" dates', r.c.total === 0 && r.d.min === 500 && r.d.total === 9999 && r.d.due === '2027-01-09', JSON.stringify([r.c, r.d]));
      const sp = await p.evaluate(() => { const T = window.VMG._t, chars = 'xX*• -1234567890'; let worst = 0;
        const tries = ['*'.repeat(20000), 'x'.repeat(20000) + ' end', ('XXXX ').repeat(4000), ('**** ').repeat(4000) + '12', 'x*'.repeat(10000), ('Total Amount Due ').repeat(2000), ('Rs. 1,').repeat(4000), ('12/').repeat(6000)];
        for (let k = 0; k < 30; k++) { let r = ''; for (let i = 0; i < 8000; i++) r += chars[Math.floor(Math.random() * chars.length)]; tries.push(r); }
        for (const x of tries) { const t0 = performance.now(); T.fields(x); T.last4(x); worst = Math.max(worst, performance.now() - t0); }
        return Math.round(worst); });
      ok('no email text can stall the reader: worst case under 300 ms on 20,000-character traps', sp < 300, sp + ' ms');
      ok('last 4 digits from "ending", masked and full-masked numbers only', r.l.join() === '4321,1234,9876,', r.l.join());
      await c.close();
    }
    // 2. read from Gmail end to end, with Google answered by the test
    {
      const [c, p] = await page(state());
      const seen = { auth: null, revoke: '', calls: 0, bad: 0 }, leaks = [];
      await c.route('https://accounts.google.com/**', r => { const u = new URL(r.request().url()); seen.auth = Object.fromEntries(u.searchParams); return r.fulfill({ status: 302, headers: { location: BASE + '/creditcardplanner/gauth.html#access_token=TT-synthetic&token_type=Bearer&expires_in=3599&state=' + u.searchParams.get('state') } }); });
      await c.route('https://gmail.googleapis.com/**', r => {
        seen.calls++; if (r.request().headers().authorization !== 'Bearer TT-synthetic') seen.bad++;
        const u = new URL(r.request().url()), m = /\/messages\/([^/?]+)/.exec(u.pathname);
        const body = m ? MSGS[decodeURIComponent(m[1])] : { messages: Object.keys(MSGS).map(id => ({ id })) };
        return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
      });
      await c.route('https://oauth2.googleapis.com/**', r => { seen.revoke = r.request().postData() || ''; return r.fulfill({ status: 200, body: '' }); });
      p.on('request', q => { if (q.url().startsWith(BASE) && /12,?345|8,?420/.test(q.postData() || '')) leaks.push(q.url()); });
      await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
      const box = await p.$eval('#gmBox', e => e.textContent);
      ok('bills box offers "Read from Gmail" and says what happens to the data', /Read from Gmail/.test(box) && /Read-only/.test(box) && /not sent to VybeMoney/.test(box), box);
      await p.click('#gmBox [data-gm-go]');
      await p.waitForSelector('.gm-l .gm-i', { timeout: 25000 }); await p.waitForTimeout(400);
      ok('Google is asked for read-only Gmail only, coming back to gauth.html, with a state check', seen.auth && seen.auth.scope === 'https://www.googleapis.com/auth/gmail.readonly' && seen.auth.response_type === 'token' && /\/creditcardplanner\/gauth\.html$/.test(seen.auth.redirect_uri) && (seen.auth.state || '').length >= 32 && /apps\.googleusercontent\.com$/.test(seen.auth.client_id), JSON.stringify(seen.auth));
      const rows = await p.$$eval('.gm-l .gm-i', a => a.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
      ok('every card statement found; matched by last 4 digits or by the only card from that bank', rows.length === 5 && rows.some(t => /Infinia/.test(t) && /••1234/.test(t)) && rows.some(t => /Amazon Pay/.test(t) && /••5678/.test(t)) && rows.some(t => /^Axis card/.test(t) && /••9999/.test(t) && /Amount due ₹3,211/.test(t) && /2 Jan/.test(t)), JSON.stringify(rows));
      const pk = await p.$$eval('select[data-gm-l4] option', a => a.map(o => o.textContent));
      ok('two cards from one bank: asks which card ••4321 is, offering only the card not yet linked', pk.join('|') === 'Choose|Tata Neu Infinity HDFC', pk.join('|'));
      const evt = await p.$$eval('.gm-l .gm-i', a => (a.find(e => /••1234/.test(e.textContent)) || a[0]).querySelector('.gm-ev').textContent);
      ok('each card shows what was read and from which email', /What was read/.test(evt) && /Total Dues → Rs\. 12,345\.67/.test(evt) && /Minimum Amount Due → Rs\. 620\.00/.test(evt) && /Payment Due Date → 05\/01\/2027/.test(evt) && /HDFC Bank Credit Card Statement/.test(evt), evt);
      await p.selectOption('select[data-gm-l4="4321"]', 'tataneu'); await p.waitForTimeout(400);
      const rows2 = await p.$$eval('.gm-l .gm-i', a => a.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
      ok('choosing the card links its digits and the bill moves to it', rows2.some(t => /Tata Neu Infinity HDFC/.test(t) && /••4321/.test(t) && /Amount due ₹2,000/.test(t) && /28 Dec/.test(t)) && await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).bills.tataneu.l4 === '4321'), rows2.join(' | '));
      ok('HDFC: the payment email marks the bill paid', rows.some(t => /Infinia/.test(t) && /Paid ₹12,346/.test(t) && /5 Jan/.test(t)), rows.join(' | '));
      ok('ICICI: amount due, minimum and due date', rows.some(t => /Amazon Pay/.test(t) && /Amount due ₹8,420/.test(t) && /minimum ₹430/.test(t) && /7 Jan/.test(t)), rows.join(' | '));
      ok('a card whose statement email has the amounts only in the PDF still gets its row (.11); the savings statement is ignored', rows.some(t => /^Axis card ••1111 ?Amounts are in the statement PDF/.test(t)) && !rows.some(t => /savings/i.test(t)), rows.join(' | '));
      ok('Gmail reached only with the token; access handed back afterwards', seen.calls >= 9 && !seen.bad && /token=TT-synthetic/.test(seen.revoke), JSON.stringify(seen));
      const store = await p.evaluate(() => ({ g: localStorage.getItem('vm_gbills') || '', k: localStorage.getItem('four-card-ledger.v1') || '', tok: sessionStorage.getItem('vm_gtok') || localStorage.getItem('vm_gtok') || localStorage.getItem('vm_gstate'), url: location.href }));
      ok('amounts kept in this browser apart from the planner data an account saves; token and address bar clean', /8420/.test(store.g) && !/8420|12345/.test(store.k) && !store.tok && !/access_token/.test(store.url), store.url);
      ok('nothing from the emails sent to VybeMoney', !leaks.length, leaks.join(' '));
      await p.click('#gmBox [data-gm-due]'); await p.waitForTimeout(500);
      const due = await p.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).bills);
      ok('"Use these due dates for reminders" sets each card\'s due day', due.infinia.due === 5 && due.amazonpay.due === 7 && due.tataneu.due === 28 && due.infinia.l4 === '1234', JSON.stringify(due));
      await p.click('#gmBox [data-gm-forget]'); await p.waitForTimeout(300);
      ok('"Remove from this browser" clears the amounts', await p.evaluate(() => !localStorage.getItem('vm_gbills') && !!document.querySelector('#gmBox [data-gm-go]')));
      await c.close();
    }
    // 2b. phone app: Google opens in a separate in-app tab (own sessionStorage, shared localStorage)
    {
      const [c, p] = await page(state());
      let st = null;
      await c.route('https://accounts.google.com/**', r => { st = new URL(r.request().url()).searchParams.get('state'); return r.fulfill({ status: 200, contentType: 'text/html', body: '<p>Google</p>' }); });
      await c.route('https://gmail.googleapis.com/**', r => { const u = new URL(r.request().url()), m = /\/messages\/([^/?]+)/.exec(u.pathname); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(m ? MSGS[decodeURIComponent(m[1])] : { messages: Object.keys(MSGS).map(id => ({ id })) }) }); });
      await c.route('https://oauth2.googleapis.com/**', r => r.fulfill({ status: 200, body: '' }));
      await p.goto(P + '?gmail=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
      await p.click('#gmBox [data-gm-go]'); await p.waitForURL(/accounts\.google\.com/, { timeout: 15000 });
      const t2 = await c.newPage(); t2.on('pageerror', e => errs.push(e.message));
      await t2.goto(BASE + '/creditcardplanner/gauth.html#access_token=TT-synthetic&token_type=Bearer&expires_in=3599&state=' + st);
      await t2.waitForSelector('.gm-l .gm-i', { timeout: 25000 });
      ok('Google in a separate tab (installed app on a phone): the state still checks out and the read works', (await t2.$$('.gm-l .gm-i')).length === 5 && await t2.evaluate(() => !localStorage.getItem('vm_gtok') && !localStorage.getItem('vm_gstate')));
      await p.goto(P + '#cards'); await p.waitForSelector('#gmBox .gm-l', { timeout: 20000 });
      ok('the app window shows the result too', (await p.$$('.gm-l .gm-i')).length === 5);
      const t3 = await c.newPage(); await t3.goto(BASE + '/creditcardplanner/gauth.html#access_token=x&state=forged');
      await t3.goto(P + '?gtest=1#cards'); await t3.waitForSelector('#gmBox .gm-err', { timeout: 20000 });
      ok('a token with a state that was never issued is refused, with a code', /code: nostate|code: state/.test(await t3.$eval('#gmBox .gm-err', e => e.textContent)), await t3.$eval('#gmBox .gm-err', e => e.textContent));
      await c.close();
    }
    // 2c. a read cut short (app closed) continues where it stopped, without reading any email twice
    {
      const [c, p] = await page(state());
      const hits = {}; let slowMode = true;
      await c.route('https://accounts.google.com/**', r => { const u = new URL(r.request().url()); return r.fulfill({ status: 302, headers: { location: BASE + '/creditcardplanner/gauth.html#access_token=TT-synthetic&token_type=Bearer&expires_in=3599&state=' + u.searchParams.get('state') } }); });
      await c.route('https://gmail.googleapis.com/**', async r => {
        const u = new URL(r.request().url()), m = /\/messages\/([^/?]+)/.exec(u.pathname), id = m && decodeURIComponent(m[1]);
        if (id) { hits[id] = (hits[id] || 0) + 1; if (slowMode && Object.keys(MSGS).indexOf(id) >= 4) await new Promise(z => setTimeout(z, 8000)); }
        return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(id ? MSGS[id] : { messages: Object.keys(MSGS).map(x => ({ id: x })) }) }).catch(() => {});
      });
      await c.route('https://oauth2.googleapis.com/**', r => r.fulfill({ status: 200, body: '' }));
      await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
      await p.click('#gmBox [data-gm-go]');
      await p.waitForFunction(() => { try { return JSON.parse(localStorage.getItem('vm_gprog')).done >= 4; } catch (e) { return false; } }, null, { timeout: 25000 });
      await p.close(); slowMode = false;
      const p2 = await c.newPage(); p2.on('pageerror', e => errs.push(e.message));
      await p2.goto(P + '?gtest=1#cards'); await p2.waitForSelector('#gmBox .gm-cont', { timeout: 20000 });
      const pausedTxt = await p2.$eval('#gmBox .gm-cont', e => e.textContent);
      await p2.click('#gmBox .gm-cont [data-gm-go]'); await p2.waitForSelector('.gm-l .gm-i', { timeout: 25000 });
      const twice = Object.keys(hits).filter(id => Object.keys(MSGS).indexOf(id) < 4 && hits[id] > 1);
      ok('a read cut short shows "Read paused at 4 of 8" and Continue finishes it without reading any email twice', /Read paused at 4 of 8/.test(pausedTxt) && (await p2.$$('.gm-l .gm-i')).length === 5 && !twice.length && await p2.evaluate(() => !localStorage.getItem('vm_gprog')), pausedTxt + ' twice:' + twice.join());
      await c.close();
    }
    // 3. declining at Google
    {
      const [c, p] = await page(state());
      await c.route('https://accounts.google.com/**', r => { const u = new URL(r.request().url()); return r.fulfill({ status: 302, headers: { location: BASE + '/creditcardplanner/gauth.html#error=access_denied&state=' + u.searchParams.get('state') } }); });
      let hit = 0; await c.route('https://gmail.googleapis.com/**', r => { hit++; return r.abort(); });
      await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
      await p.click('#gmBox [data-gm-go]'); await p.waitForSelector('#gmBox .gm-err', { timeout: 20000 });
      ok('declining at Google reads nothing and says so', !hit && /chose not to give access/.test(await p.$eval('#gmBox .gm-err', e => e.textContent)));
      await c.close();
    }
    // 4. hidden until invited (testing mode at Google)
    {
      const [c, p] = await page(state());
      await p.goto(P + '#cards'); await p.waitForSelector('#wStrip', { timeout: 20000 });
      const off = await p.evaluate(() => !document.querySelector('#gmBox'));
      await p.goto(P + '?gmail=1#cards'); await p.waitForSelector('#wStrip', { timeout: 20000 });
      const on = await p.evaluate(() => /Early access/.test((document.querySelector('#gmBox') || {}).textContent || ''));
      ok('Gmail box hidden by default; ?gmail=1 shows it as early access', off && on, JSON.stringify({ off, on }));
      await c.close();
    }
  }
  // 5. programme rules on the transfer page and seat links on a points trip
  {
    const st = state(); st.held = ['infinia']; st.tp = { rows: [{ c: 'hdfc', n: 300000 }], pax: 1, ret: 0, cab: 'any', mpn: 0, from: 'BOM', to: '', nts: 0 };
    const [c, p] = await page(st);
    await p.goto(P + '#transfer'); await p.waitForSelector('#xfOut summary', { timeout: 20000 });
    const tr = await p.evaluate(() => { const d = [...document.querySelectorAll('#xfOut details')].find(x => /Before you move/.test(x.textContent)); return d ? { t: d.textContent.replace(/\s+/g, ' '), a: d.querySelectorAll('a[href^="https://"]').length } : null; });
    ok('transfer page: expiry and family rules for this bank\'s partners, with sources', tr && /Singapore KrisFlyer/.test(tr.t) && /3 years from the month earned/.test(tr.t) && /Marriott Bonvoy/.test(tr.t) && tr.a >= 5, tr && tr.t.slice(0, 200));
    await p.goto(P + '#fly'); await p.waitForSelector('.tp-i', { state: 'attached', timeout: 25000 });
    const fl = await p.evaluate(() => ({ gf: document.querySelectorAll('.tp-chk a[href^="https://www.google.com/travel/flights?q="]').length, site: document.querySelectorAll('.tp-chk a[href^="https://www."]').length, pr: document.querySelectorAll('.pr-d .pr-l').length }));
    ok('flights on points: each bookable trip links to award seats and Google Flights, with the programme rules', fl.gf >= 1 && fl.site > fl.gf && fl.pr >= 1, JSON.stringify(fl));
    await c.close();
  }
  // 6. static pages
  {
    const [c, p] = await page(null, 1280);
    const r = await p.goto(BASE + '/creditcardplanner/best/for-krisflyer'); const t = await p.evaluate(() => document.body.innerText);
    ok('best card for KrisFlyer page: ranked table, ratios and the programme rules', r.status() === 200 && /Best credit cards for Singapore KrisFlyer miles/.test(t) && /Ratio/.test(t) && /Before you move points/.test(t) && /3 years/.test(t), t.slice(0, 160));
    const ix = await (await p.goto(BASE + '/creditcardplanner/best/' + (LOCAL ? 'index.html' : ''))).text();
    ok('best index links the programme pages and the changes page', /for-avios/.test(ix) && /for-marriott-bonvoy/.test(ix) && /\/creditcardplanner\/changes/.test(ix));
    const ch = await p.goto(BASE + '/creditcardplanner/changes'); const ct = await p.evaluate(() => document.body.innerText);
    ok('changes page: dated, sourced, upcoming first', ch.status() === 200 && /Card and points changes/.test(ct) && /Coming up/.test(ct) && /Already in effect/.test(ct) && /Source:/.test(ct), ct.slice(0, 160));
    const ga = await p.goto(BASE + '/creditcardplanner/gauth.html'); await p.waitForURL(/\/creditcardplanner\/(#cards)?$/, { timeout: 15000 });
    ok('gauth.html with no token goes straight back to the planner (My cards)', ga.status() === 200 && /#cards$/.test(p.url()), p.url());
    await c.close();
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close();
  const n = R.filter(Boolean).length; console.log(`\n${n} passed, ${R.length - n} failed`); process.exit(R.length - n ? 1 : 0);
})();
