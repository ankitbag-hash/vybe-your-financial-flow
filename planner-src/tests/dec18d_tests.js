// 18 Dec 2026 (.11): Ankit's live check ("It's not showing my all cards… When I click read again, it shows 1 of 1").
// Banks' new .bank.in senders, bill-payment apps (CRED, SaveSage) as a source, "₹ .00" amounts, Amex's 5-digit and changed
// card numbers, PDF-only statement emails as card rows, one row per card, per-card PDF passwords, PDFs opened later,
// "Read again" reading everything, and statement figures that cannot be right left out.
// Synthetic data only: made-up cards, numbers and passwords, modelled on the formats of those emails. Google's sign-in and
// the Gmail API are answered by the test. PORT=8790 node tests/dec18d_tests.js (needs the local dev server).
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:' + (process.env.PORT || 8790), P = BASE + '/creditcardplanner/';
const R = []; const ok = (id, c, d = '') => { R.push(!!c); console.log((c ? 'PASS ' : 'FAIL ') + id + (d ? '  ' + String(d).replace(/\s+/g, ' ').slice(0, 400) : '')); };
const b64 = s => Buffer.from(s, 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64b = buf => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const PDF_A = fs.readFileSync(__dirname + '/fixtures/hdfc_stmt.pdf'), PDF_B = fs.readFileSync(__dirname + '/fixtures/icici_stmt.pdf');
const day = n => new Date(Date.now() + n * 864e5), ymd = d => d.toISOString().slice(0, 10);
const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const long = d => `${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()}`, us = d => `${MN[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`, sh = d => `${MN[d.getMonth()].slice(0, 3)} ${String(d.getDate()).padStart(2, '0')}, ${d.getFullYear()}`;
const msg = (id, from, subj, html, date, att) => {
  const headers = [{ name: 'From', value: from }, { name: 'Subject', value: subj }];
  return { id, internalDate: String(Date.parse(ymd(date) + 'T10:00:00+05:30')), payload: att ? { mimeType: 'multipart/mixed', headers, parts: [{ mimeType: 'text/html', body: { data: b64(html) } }, { mimeType: 'application/pdf', filename: att, body: { attachmentId: 'att-' + id, size: 3670 } }] } : { mimeType: 'text/html', headers, body: { data: b64(html) } } };
};
const CRED = 'CRED <protect@cred.club>', SS = 'SaveSage <support@savesage.club>', HSBC = 'HSBC <creditcardstatement@mail.hsbc.bank.in>', AMEX = 'American Express <donotreply@communication.americanexpress.co.in>';
const cell = a => '<table>' + a.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</table>';
const MSGS = {
  cr1: msg('cr1', CRED, 'Important : New bill for your HSBC Bank card XXXX-2468 is here', '<p>Ankit,</p><p>your credit card bill for December has been generated</p>' + cell([['HSBC Bank'], ['•••• 2468'], ['bill summary'], ['total amount due', '₹312.40'], ['minimum due', '₹100.00'], ['due date', us(day(5))], ['bill generated on', sh(day(-10))]]) + '<p>CRED protect detected over ₹830cr in bank charges.</p>', day(-10)),
  ss1: msg('ss1', SS, 'Your HSBC TravelOne XXXX 2468 bill is here. It also revealed something.', '<p>₹312.40 due on ' + long(day(5)) + '.</p><p>Hi Ankit, your bill for the HSBC TravelOne ending in 2468 has been generated.</p>' + cell([['HSBC TravelOne'], ['XXXX 2468'], ['Total amount due', '₹312.40'], ['Due date', long(day(5))]]) + '<p>Up to ₹1,00,000 cashback credited to your SaveSage wallet</p>', day(-11)),
  ss2: msg('ss2', SS, 'Your HSBC Premier Metal XXXX 3579 bill is here. It also revealed something.', '<p>Hi Ankit, your bill for the HSBC Premier Metal ending in 3579 has been generated.</p>' + cell([['HSBC Premier Metal'], ['XXXX 3579'], ['Total amount due', '₹1,23,456.78'], ['Due date', long(day(7))]]), day(-11)),
  ss3: msg('ss3', SS, 'Your HDFC Infinia Plastic XXXX 1234 bill is here. It also revealed something.', '<p>Hi Ankit, your bill for the HDFC Infinia Plastic ending in 1234 has been generated.</p>' + cell([['HDFC Infinia Plastic'], ['XXXX 1234'], ['Total amount due', '₹41,250'], ['Due date', long(day(7))]]), day(-12)),
  hs1: msg('hs1', HSBC, 'Your HSBC Credit Card statement (HSBC TRAVELONE CREDIT CARD)', '<p>Dear Cardholder, Your monthly statement is attached.</p><p>Password protection: This statement is secured by a unique password assigned to you. Your password is a combination of your date of birth (in DDMMYY format) followed by the last 6 digits of the primary credit card number.</p>', day(-10), '20261208.pdf'),
  hs2: msg('hs2', HSBC, 'Your HSBC Credit Card statement (HSBC PREMIER)', '<p>Dear Cardholder, Your monthly statement is attached.</p>', day(-11), '20261207.pdf'),
  hd1: msg('hd1', 'HDFC Bank <Emailstatements.cards@hdfcbank.bank.in>', 'Your HDFC Bank - Tata Neu Infinity HDFC Bank Credit Card Statement - December-2026', '<p>Hey, TEST PERSON</p><p>Here\'s the e-statement for your Tata Neu Infinity HDFC Bank Credit Card</p><p>Your latest eStatement is attached with this mail.</p>', day(-14), '5523XXXXXXXXXX21_05-12-2026_600.pdf'),
  ic1: msg('ic1', 'ICICI Bank <credit_cards@icici.bank.in>', 'ICICI Bank Credit Card Statement for the period October 19 2026 to November 18 2026', '<p>Credit Card Statement</p><p>Payment due by ' + us(day(9)) + '</p><p>ICICI Bank Credit Card XX8642</p><p>Minimum Amount Due: ₹11,730.00</p><p>Total Amount Due: ₹2,34,567.89</p>', day(-20)),
  sv: msg('sv', 'ICICI Bank <estatement@icici.bank.in>', 'ICICI Bank Statement from November 01, 2026 to November 30, 2026 for XXXXXXXX3296', '<p>Enter password to view your Savings Account e-statement.</p>', day(-15), 'savings.pdf'),
  rc: msg('rc', SS, 'Hi Ankit, your November month recap is here!', '<p>Your HSBC TravelOne ending in 2468: Total amount due ₹999</p>', day(-16)),
  ax1: msg('ax1', AMEX, 'Your American Express® Online Statement is ready to view', '<p>Important information about your account</p><p>Account ending: 7531</p><p>Your statement is ready to view</p>' + cell([['Total Amount Due'], ['₹ .00'], ['Payment Due Date'], [long(day(8))]]), day(-9)),
  ax2: msg('ax2', 'American Express <AmericanExpress@welcome.americanexpress.com>', 'Your balance update', '<p>Account ending: 64202</p><p>Balance Update</p>' + cell([['Last statement balance', 'INR 2,222.22'], ['closing date 08-Nov-2026'], ['Minimum payment due', 'INR 100.00']]), day(-34)),
  ax3: msg('ax3', AMEX, 'Payment due reminder', '<p>Account ending: 7531</p><p>This is a reminder that your payment due date is approaching.</p>' + cell([['Minimum amount due', '₹100.00'], ['Total amount due', '₹2,222.22'], ['Payment due date', long(day(-22))]]), day(-31)),
  cp1: msg('cp1', CRED, 'your credit card bill payment was successful', '<p>Ankit, here is your payment confirmation</p><p>Your credit card payment was successful in 4.0 seconds</p>' + cell([['HSBC Bank'], ['•••• 2468'], ['payment details'], ['amount paid', '₹312.40'], ['payment date', sh(day(-2))]]), day(-2)),
  hp1: msg('hp1', 'HSBC <hsbc@hsbc.bank.in>', 'Payment received on your HSBC Credit Card', '<p>Payment of INR 312.40 has been received towards your HSBC Credit Card ending with 2468.</p>', day(-1))
};
const TOKURL = s => BASE + '/creditcardplanner/gauth.html#access_token=TT-synthetic&token_type=Bearer&expires_in=3599&state=' + s;
const ATT = { hs1: PDF_A, hs2: PDF_B, hd1: PDF_A, sv: PDF_B };
async function mock(c, seen) {
  await c.route('https://accounts.google.com/**', r => { seen.auth = (seen.auth || 0) + 1; return r.fulfill({ status: 302, headers: { location: TOKURL(new URL(r.request().url()).searchParams.get('state')) } }); });
  await c.route('https://gmail.googleapis.com/**', r => {
    const u = new URL(r.request().url());
    const a = /\/messages\/([^/]+)\/attachments\//.exec(u.pathname), m = /\/messages\/([^/?]+)$/.exec(u.pathname);
    let body;
    if (a) { const id = decodeURIComponent(a[1]); (seen.att = seen.att || []).push(id); body = { size: ATT[id].length, data: b64b(ATT[id]) }; }
    else if (/\/profile$/.test(u.pathname)) body = { emailAddress: 'test.user@example.com' };
    else if (m) { seen.msgs = (seen.msgs || 0) + 1; body = MSGS[decodeURIComponent(m[1])]; }
    else { (seen.q = seen.q || []).push(u.searchParams.get('q')); body = { messages: Object.keys(MSGS).map(id => ({ id })) }; }
    return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
  });
  await c.route('https://oauth2.googleapis.com/**', r => { seen.revoke = (seen.revoke || 0) + 1; return r.fulfill({ status: 200, body: '' }); });
}
(async () => {
  const b = await chromium.launch(); const errs = [];
  const st0 = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
  const state = (held, bills) => Object.assign(JSON.parse(JSON.stringify(st0)), { held, onb: true, bills: bills || {}, bal: {}, cnet: {}, ltf: {} });
  const page = async st => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    st && await c.addInitScript(s => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.setItem('four-card-ledger.v1', JSON.stringify(s)); } }, st);
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    return [c, p];
  };
  const rowsOf = p => p.$$eval('.gm-l .gm-i', a => a.map(e => e.textContent.replace(/\s+/g, ' ').trim()));
  const boxT = p => p.$eval('#gmBox', e => e.textContent.replace(/\s+/g, ' '));
  // A. the reader on its own
  {
    const [c, p] = await page(state([]));
    await p.goto(P + '?gtest=1'); await p.waitForFunction(() => document.querySelector('meta[name="vm-build"]'));
    await p.addScriptTag({ url: '/creditcardplanner/gmail.js' });
    const r = await p.evaluate(M => { const T = window.VMG._t, x = {}; for (const k in M) x[k] = T.parse(M[k]); return { x, c: T.combine(Object.values(x)), l: [T.last4('Account ending: 64202'), T.last4('Account ending: 7531'), T.last4('card ending with 2468 by'), T.last4('ref 123456')] }; }, MSGS);
    const x = r.x, it = q => r.c.items.find(q) || {};
    ok('ICICI from its new icici.bank.in address is read: amount, minimum, due date', x.ic1 && x.ic1.bank === 'ICICI' && x.ic1.l4 === '8642' && x.ic1.total === 234567.89 && x.ic1.min === 11730 && x.ic1.due === ymd(day(9)), JSON.stringify(x.ic1));
    ok('"₹ .00" is read as nothing due (Amex, IndusInd)', x.ax1 && x.ax1.total === 0 && x.ax1.due === ymd(day(8)), JSON.stringify(x.ax1));
    ok('Amex "Account ending: 64202" gives the last four digits; other endings unchanged', r.l.join() === '4202,7531,2468,', r.l.join());
    ok('CRED bill: the bank and card come from the email text; amount, minimum and due date read', x.cr1 && x.cr1.bank === 'HSBC' && x.cr1.l4 === '2468' && x.cr1.total === 312.40 && x.cr1.min === 100 && x.cr1.due === ymd(day(5)) && x.cr1.via === 'CRED', JSON.stringify(x.cr1));
    ok('SaveSage bill: card name "HSBC Premier Metal", amount in Indian grouping', x.ss2 && x.ss2.bank === 'HSBC' && x.ss2.l4 === '3579' && x.ss2.total === 123456.78 && /HSBC Premier Metal/.test(x.ss2.cn), JSON.stringify(x.ss2));
    ok('a bill-payment app\'s payment receipt is a payment', x.cp1 && x.cp1.k === 'pay' && x.cp1.amt === 312.40 && x.cp1.l4 === '2468', JSON.stringify(x.cp1));
    ok('bank-account statements and a bill-payment app\'s monthly recap are not cards', !x.sv && !x.rc, JSON.stringify([x.sv, x.rc]));
    ok('a statement email with the amounts only in the PDF keeps the card\'s name and the digits in the file name', x.hd1 && x.hd1.k === 'miss' && /Tata Neu Infinity/.test(x.hd1.cn) && x.hd1.l2 === '21' && x.hs1 && /TRAVELONE/.test(x.hs1.cn), JSON.stringify([x.hd1, x.hs1]));
    ok('the HSBC PDF-only email joins the TravelOne card named by SaveSage; no separate row', it(o => o.l4 === '2468').key === 'HSBC|2468' && !r.c.items.some(o => /~/.test(o.key) && o.bank === 'HSBC'), JSON.stringify(r.c.items.map(o => o.key)));
    ok('Amex\'s old and new numbers for one card are joined by the same bill; the newest bill shows', r.c.items.filter(o => o.bank === 'Amex').length === 1 && it(o => o.bank === 'Amex').total === 0 && (it(o => o.bank === 'Amex').alt || []).concat(it(o => o.bank === 'Amex').l4).sort().join() === '4202,7531', JSON.stringify(r.c.items.filter(o => o.bank === 'Amex')));
    ok('one payment reported by CRED and by the bank counts once', it(o => o.l4 === '2468').paid === 312.40, JSON.stringify(it(o => o.l4 === '2468')));
    ok('a card known only from its PDF email still gets a row', it(o => o.bank === 'HDFC' && o.inPdf).name === 'Tata Neu Infinity HDFC Bank', JSON.stringify(r.c.items.filter(o => o.bank === 'HDFC')));
    // Statement PDF figures that cannot be right
    const s = await p.evaluate(async () => {
      await new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = '/creditcardplanner/stmt.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
      const ln = (t, y) => ({ p: 1, y, t, cells: t.split('  ').map((x, i) => ({ t: x, x0: i * 200, x1: i * 200 + 150 })) });
      return window.VMS._t.parse([ln('HSBC Credit Card Statement', 800), ln('Card number  XXXX XXXX XXXX 2468', 780), ln('Statement Date  09/12/2026', 760), ln('Credit Limit  11', 740), ln('Payment Due Date  16/10/2026', 720), ln('Total Amount Due  312.40', 700)], { bank: 'HSBC', date: '2026-12-09', cn: 'HSBC TravelOne' });
    });
    ok('statement PDF: a limit under ₹1,000 and a due date before the statement are left out; the card\'s name comes from its email', s.limit === undefined && s.due === null && s.total === 312.40 && s.l4 === '2468' && s.cn === 'HSBC TravelOne', JSON.stringify({ limit: s.limit, due: s.due, total: s.total, l4: s.l4, cn: s.cn }));
    await c.close();
  }
  // B. end to end: every card, one row each, per-card PDF passwords
  {
    const [c, p] = await page(state(['infinia', 'tataneu', 'travelone', 'premier', 'amexpt'], { amexpt: { l4: '7531' }, travelone: { l4: '2468' }, premier: { l4: '3579' } }));
    const seen = {};
    await mock(c, seen);
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
    ok('the box says it reads card emails from banks and bill-payment apps', /banks and bill-payment apps like CRED/.test(await boxT(p)));
    await p.click('#gmBox [data-gm-go]');
    await p.waitForSelector('#gmBox [data-gm-n4]', { timeout: 30000 }); await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true));
    ok('the Gmail search covers the banks\' new addresses and bill-payment apps', /icici\.bank\.in/.test(seen.q[0]) && /idfcfirst\.bank\.in/.test(seen.q[0]) && /cred\.club/.test(seen.q[0]) && /savesage\.club/.test(seen.q[0]) && !/after:/.test(seen.q[0]), seen.q[0]);
    const rows = await rowsOf(p), box = await boxT(p);
    const r = re => rows.find(t => re.test(t)) || '';
    ok('every card: TravelOne paid, Premier, Infinia, Tata Neu (PDF only), Amex, ICICI — one row each', rows.length === 6 && /Amount due ₹312/.test(r(/TravelOne/)) && /Paid ₹312/.test(r(/TravelOne/)) && /Amount due ₹1,23,457/.test(r(/Premier/)) && /Amount due ₹41,250/.test(r(/Infinia/)) && /Amounts are in the statement PDF/.test(r(/Tata Neu/)) && /Nothing due/.test(r(/Platinum Travel|Plat Travel/)) && /Amount due ₹2,34,568/.test(r(/ICICI/)), JSON.stringify(rows));
    ok('passwords asked per card, with the bank\'s own hint once', /3 statement PDFs found/.test(box) && !!(await p.$('[data-gm-pw="HSBC|2468"]')) && !!(await p.$('[data-gm-pw="HSBC|3579"]')) && !!(await p.$('[data-gm-pw^="HDFC|~"]')) && /works out each bank's password/.test(box) && !!(await p.$('[data-gm-l6="HSBC|2468"]')) && !!(await p.$('[data-gm-l6="HSBC|3579"]')) && !(await p.$('[data-gm-l6^="HDFC"]')) && (box.match(/HSBC's email says/g) || []).length === 1, box.slice(0, 700));
    await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw="HSBC|2468"]', 'SYNT0101'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /1 statement opened/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    const box2 = await boxT(p);
    ok('one card\'s password opens that card only; the others still ask (and are not called wrong)', !(await p.$('[data-gm-pw="HSBC|2468"]')) && !!(await p.$('[data-gm-pw="HSBC|3579"]')) && !/Wrong/.test(box2), box2.slice(0, 500));
    await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw="HSBC|3579"]', 'ICIC0202'); await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw^="HDFC|~"]', 'SYNT0101'); await p.check('[data-gm-rem]'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /2 statements opened/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    const L = await p.evaluate(() => ({ st: JSON.parse(localStorage.getItem('vm_gstmt') || '{}'), pw: Object.keys(JSON.parse(localStorage.getItem('vm_gpw') || '{}')) }));
    ok('statements kept per card; remembered passwords per card, never as text', Object.keys(L.st.cards || {}).length === 3 && L.pw.includes('HSBC|3579') && L.pw.some(k => /^HDFC\|/.test(k)) && !(await p.evaluate(() => Object.values(localStorage).some(v => /SYNT0101|ICIC0202/.test(v)))), JSON.stringify({ cards: Object.keys(L.st.cards || {}), pw: L.pw }));
    ok('Forget saved passwords names the banks', /Forget saved passwords \((HSBC, HDFC|HDFC, HSBC)\)/.test(await boxT(p)), (await boxT(p)).slice(-300));
    // Read again: every email read again (no "after:"), not "1 of 1"
    const n0 = seen.q.length, m0 = seen.msgs, a0 = seen.att.length;
    await p.click('#gmBox .gm-acts [data-gm-go]');
    await p.waitForFunction(n => window.__x = 1, null); await p.waitForSelector('.gm-l .gm-i', { timeout: 30000 }); await p.waitForTimeout(800);
    ok('"Read again" reads every email again, not only new ones', seen.q.length === n0 + 1 && !/after:/.test(seen.q[n0]) && seen.msgs - m0 === Object.keys(MSGS).length, JSON.stringify({ q: seen.q[n0], msgs: seen.msgs - m0 }));
    ok('statement PDFs are fetched only when there is a password to try, and never again once opened', a0 === 7 && seen.att.length === a0, JSON.stringify(seen.att) + ' rows: ' + (await rowsOf(p)).join(' | '));
    await c.close();
  }
  // C. statement PDFs opened later, without reading the emails again
  {
    const [c, p] = await page(state(['tataneu']));
    const seen = {};
    await mock(c, seen);
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
    await p.click('#gmBox [data-gm-go]'); await p.waitForSelector('#gmBox [data-gm-n4]', { timeout: 30000 }); await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true));
    await p.click('[data-gm-skip]'); await p.waitForTimeout(500);
    const box = await boxT(p);
    ok('"Not now" hands Google\'s access back; the box offers to open the PDFs later', seen.revoke >= 1 && /3 statement PDFs are not opened yet/.test(box) && !!(await p.$('[data-gm-pdfgo]')), box.slice(0, 500));
    const q0 = seen.q.length, m0 = seen.msgs;
    await p.click('[data-gm-pdfgo]'); await p.waitForSelector('#gmBox [data-gm-n4]', { timeout: 30000 }); await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true));
    ok('"Open statement PDFs" asks Google again and fetches only the PDFs: no email read again', seen.auth === 2 && seen.q.length === q0 && seen.msgs === m0 && /3 statement PDFs found/.test(await boxT(p)), JSON.stringify({ auth: seen.auth, q: seen.q.length - q0, m: seen.msgs - m0 }));
    await p.evaluate(() => document.querySelectorAll('.gm-own').forEach(d => d.open = true)); await p.fill('[data-gm-pw^="HDFC|~"]', 'SYNT0101'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /1 statement opened/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    ok('the PDF opens and its card shows the statement', /Tata Neu/.test((await rowsOf(p)).join(' ')), (await rowsOf(p)).join(' | '));
    await c.close();
  }
  // D. (.12) the statement password worked out from the person's details
  {
    const [c, p] = await page(null);
    await p.goto(P + '?gtest=1'); await p.waitForFunction(() => document.querySelector('meta[name="vm-build"]'));
    await p.addScriptTag({ url: '/creditcardplanner/gmail.js' }); await p.addScriptTag({ url: '/creditcardplanner/stmt.js' });
    const r = await p.evaluate(() => { const V = window.VMS._t, det = { n4: 'Test', dob: '1990-08-15', l6: { 'HSBC|6813': '246813' } };
      return { hs: V.ruleOf("Your password is a combination of your date of birth (in DDMMYY format) followed by the last 6 digits of the primary credit card number"),
        ic: V.ruleOf("First 4 letters of your name on the card + Date of Birth in DDMM format (Enter all letters in lowercase)"), id: V.ruleOf("The password is your date of birth in DD/MM format"),
        c1: V.cands(det, { bank: 'HSBC', ck: 'HSBC|6813', l4: '6813', hint: 'date of birth (in DDMMYY format) followed by the last 6 digits' }).slice(0, 2),
        c2: V.cands(det, { bank: 'ICICI', ck: 'ICICI|5678', l4: '5678', hint: 'First 4 letters of your name + Date of Birth in DDMM format (all letters in lowercase)' })[0],
        c3: V.cands(det, { bank: 'HDFC', ck: 'HDFC|0101', l4: '0101' }).slice(0, 2), n: V.cands(det, { bank: 'Axis', l4: '1111' }).length, none: V.cands({}, { bank: 'HDFC', l4: '1234' }).length }; });
    ok('the bank\'s own rule is read from its email: HSBC, ICICI (lower case), IDFC FIRST', r.hs[0].join() === 'DDMMYY,L6' && r.ic[0].join() === 'NL,DDMM' && r.id[0].join() === 'DDMM', JSON.stringify([r.hs, r.ic, r.id]));
    ok('passwords worked out, the email\'s rule first: HSBC 150890246813, ICICI test1508, HDFC TEST0101 then TEST1508', r.c1[0] === '150890246813' && r.c2 === 'test1508' && r.c3.join() === 'TEST0101,TEST1508' && r.n > 5 && r.n <= 80 && r.none === 0, JSON.stringify(r));
    await c.close();
  }
  {
    const st = state(['travelone'], { travelone: { l4: '6813' } });
    const [c, p] = await page(st);
    const seen = {}, leaks = [];
    const M2 = { hs9: msg('hs9', HSBC, 'Your HSBC Credit Card statement (HSBC TRAVELONE CREDIT CARD)', '<p>HSBC TravelOne Credit Card ending with 6813.</p><p>Your password is a combination of your date of birth (in DDMMYY format) followed by the last 6 digits of the primary credit card number.</p>', day(-10), '20261208.pdf') };
    await c.route('https://accounts.google.com/**', r => r.fulfill({ status: 302, headers: { location: TOKURL(new URL(r.request().url()).searchParams.get('state')) } }));
    await c.route('https://gmail.googleapis.com/**', r => { const u = new URL(r.request().url()), a = /\/attachments\//.test(u.pathname), m = /\/messages\/([^/?]+)$/.exec(u.pathname);
      const PH = fs.readFileSync(__dirname + '/fixtures/hsbc_stmt.pdf'), body = a ? { size: PH.length, data: b64b(PH) } : /\/profile$/.test(u.pathname) ? { emailAddress: 'test.user@example.com' } : m ? M2[decodeURIComponent(m[1])] : { messages: [{ id: 'hs9' }] };
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) }); });
    await c.route('https://oauth2.googleapis.com/**', r => r.fulfill({ status: 200, body: '' }));
    p.on('request', q => { if (q.url().startsWith(BASE) && /246813|1990-08-15|150890/.test(q.url() + ' ' + (q.postData() || ''))) leaks.push(q.url()); });
    await p.goto(P + '?gtest=1#cards'); await p.waitForSelector('#gmBox [data-gm-go]', { timeout: 20000 });
    await p.click('#gmBox [data-gm-go]'); await p.waitForSelector('#gmBox [data-gm-n4]', { timeout: 30000 });
    const box = await boxT(p);
    ok('the PDF box asks for name letters and date of birth once, and the HSBC card\'s last 6 digits', /First 4 letters of your name/.test(box) && /Date of birth/.test(box) && /Last 6 digits of your HSBC TravelOne ••6813 card/.test(box), box.slice(0, 600));
    await p.fill('[data-gm-n4]', 'Test'); await p.fill('[data-gm-dob]', '1990-08-15'); await p.fill('[data-gm-l6="HSBC|6813"]', '246813'); await p.check('[data-gm-rem]'); await p.click('[data-gm-open]');
    await p.waitForFunction(() => /1 statement opened/.test((document.querySelector('#gmBox') || {}).textContent || ''), null, { timeout: 25000 });
    const L = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map(k => [k, localStorage.getItem(k)])));
    ok('the statement opens with the password worked out (date of birth + last 6 digits); no password typed', /4,321|4321/.test(L.vm_gstmt || '') && /Forget saved passwords \(your details\)/.test(await boxT(p)), (await boxT(p)).slice(-300));
    ok('the details are kept only locked on this device and never sent anywhere', !Object.values(L).some(v => /246813|1990-08-15|150890|"Test"|TEST/.test(v)) && /~det/.test(L.vm_gpw || '') && !leaks.length, Object.keys(L).join(',') + ' ' + leaks.join(' '));
    // A PDF from the device opens with the remembered details, without asking
    await p.setInputFiles('[data-gm-file]', __dirname + '/fixtures/hsbc_stmt.pdf');
    await p.waitForFunction(() => { const t = (document.querySelector('#gmBox') || {}).textContent || ''; return !/Opening the statement/.test(t) && /read: 2 transactions|needs its password/.test(t); }, null, { timeout: 25000 });
    ok('a statement PDF from the device opens with the remembered details', /HSBC statement of 8 Dec read: 2 transactions/.test(await boxT(p)), (await boxT(p)).slice(-300));
    await c.close();
  }
  // E. (.12) Gmail early access follows the account: a plan saved with it on shows the box on another device
  {
    const st = Object.assign(state(['infinia']), { gmb: 1 });
    const [c, p] = await page(st);
    await p.goto(P + '#cards'); await p.waitForSelector('#v-cards', { timeout: 20000 }); await p.waitForTimeout(800);
    ok('signed in on another device: the Gmail box shows without ?gmail=1', !!(await p.$('#gmBox [data-gm-go]')));
    await c.close();
    const [c2, p2] = await page(state(['infinia']));
    await p2.goto(P + '?gmail=1#cards'); await p2.waitForSelector('#gmBox', { timeout: 20000 }); await p2.waitForTimeout(800);
    ok('?gmail=1 saves the switch with the plan (so it syncs to the account)', await p2.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).gmb === 1));
    await p2.goto(P + '?gmail=0#cards'); await p2.waitForTimeout(1500);
    ok('?gmail=0 turns it off again, on the plan too', await p2.evaluate(() => JSON.parse(localStorage.getItem('four-card-ledger.v1')).gmb === 0 && !document.querySelector('#gmBox')));
    await c2.close();
  }
  ok('no page errors', !errs.length, errs.join(' | '));
  await b.close();
  const f = R.filter(x => !x).length; console.log(`\n${R.length - f} passed, ${f} failed`); process.exit(f ? 1 : 0);
})();
