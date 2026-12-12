// Release C golden cases (4 Dec 2026): spend abroad. node tests/golden_releaseC.js [core.b.js]
// Hand-calculated: yearly = 12 × monthly spend × (earn % − markup % incl. GST); fees waived when counted spend clears the waiver.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2] || 'core.b.js', 'utf8');
const load = day => new Function((day ? 'const VM_TODAY=' + JSON.stringify(day) + ';' : '') + src + ';return {ENG,CARDS,CATS};')();
const { ENG, CARDS, CATS } = load('2026-12-04');
const base = JSON.parse(fs.readFileSync(__dirname + '/../suite/runtime.json')).state;
const cfg = (spend, extra) => { const st = JSON.parse(JSON.stringify(base)); st.spend = Object.fromEntries(CATS.map(c => [c.id, 0])); Object.assign(st.spend, spend || {}); return Object.assign(st, extra || {}); };
let pass = 0, fail = 0;
const t = (name, ok, got) => { ok ? pass++ : fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  got ' + JSON.stringify(got))); };
const net = (L, id, sp) => { const st = cfg(sp, { held: [id] }); return L.stack(st, [id]); };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 2);
// X2b ACE: offline 10k + abroad 10k a month. 1,800 − 1,20,000 × (4.13 − 1.5)% = −1,356; ₹2.4L counted clears the ₹2L waiver
{ const r = net(ENG, 'ace', { offline: 10000, intl: 10000 }); t('ACE offline ₹10k + abroad ₹10k = −₹1,356, fee waived', near(r.net, -1356) && r.per[0].waived, { net: r.net, waived: r.per[0].waived }); }
// X3 Live+: no cashback abroad (HSBC), 1.99% + GST markup. 1,800 − 2,40,000 × 2.35% = −3,840 (−3,836 at the unrounded 2.3482%)
{ const r = net(ENG, 'liveplus', { offline: 10000, intl: 20000 }); t('Live+ offline ₹10k + abroad ₹20k = −₹3,840', near(r.net, -3840), r.net); }
// SBI Cashback ₹50k a month abroad: 1% offline rate (SBI excludes no foreign spends) − 4.13% → 6,00,000 × −3.13% = −18,780; fee waived
{ const r = net(ENG, 'sbicb', { intl: 50000 }); t('SBI Cashback ₹50k/mo abroad = −₹18,780, fee waived', near(r.net, -18780) && r.per[0].waived, { net: r.net, fee: r.per[0].fee }); }
// Zero-markup cards that earn nothing abroad cost nothing
for (const id of ['scapia', 'auixigo', 'rblsafari']) { const r = net(ENG, id, { intl: 50000 }); t(id + ' ₹50k/mo abroad costs ₹0, is routed, and is not counted toward its milestones', near(r.net + r.per[0].fee, 0, 1) && r.cats.find(c => c.id === 'intl').rem < 1, { net: r.net }); }
// Spend abroad counts toward the waiver: ACE ₹17k/mo abroad = ₹2.04L > ₹2L → −5,365 with no fee
{ const r = net(ENG, 'ace', { intl: 17000 }); t('ACE ₹17k/mo abroad only: waiver met by spend abroad, −₹5,365', near(r.net, -5365) && r.per[0].waived, { net: r.net, waived: r.per[0].waived }); }
// The breakdown shows the same cost as the yearly total
{ const st = cfg({ offline: 10000, intl: 10000 }, { held: ['ace'] }); const pl = ENG.spendPlan(st, { offline: 'ace', intl: 'ace' }); const y = Object.values(pl.by).reduce((a, b) => a + (b.val || 0), 0) * 12;
  t('ACE breakdown total = −₹1,356 and shows the abroad line as a cost', near(y, -1356) && pl.by.intl.val < 0, { y, intl: pl.by.intl }); }
// HSBC RuPay Cashback: 0% markup to 31 Jan 2027, 3.5% + GST from 1 Feb 2027 (1% earn inside the ₹400 cap); ₹1.2L is under the ₹2L waiver, so ₹589 fee
{ const a = net(load('2027-01-31').ENG, 'rupaycb', { intl: 10000 }), b = net(load('2027-02-01').ENG, 'rupaycb', { intl: 10000 });
  t('RuPay Cashback ₹10k/mo abroad: +₹611 to 31 Jan, −₹4,345 from 1 Feb 2027 (E3, 12 Dec: offer ends on its date)', near(a.net, 1200 - 589) && near(b.net, -3756 - 589), { a: a.net, b: b.net }); }
// Every card says what happens abroad (UPI-only Kiwi cards excepted), and every rule charges the markup
{ const miss = CARDS.filter(c => !c.directoryOnly && !c.noIntl && !c.r.intl).map(c => c.id), nofx = CARDS.filter(c => c.r.intl && c.fx && c.r.intl.some(r => !r.fx)).map(c => c.id);
  t('every card has an abroad rule that charges its markup', !miss.length && !nofx.length, { miss, nofx }); }
// Search: a set that cannot pay abroad does not dodge the cost (Kiwi alone is not the answer for big spend abroad)
{ const st = cfg({ intl: 40000, upi: 20000 }, { held: [], mode: 'scratch', max: 1 }); const w = { keep: 60, beam: 120, push: 12, refine: 2, iters: 2, evals: 60, hard: 20000, top: 60 };
  const f = ENG.search(Object.assign(JSON.parse(JSON.stringify(st)), { __w: w })), top = CARDS[f.sList[0].ids[0]].id;
  t('one-card search with ₹40k/mo abroad does not pick a card that cannot pay abroad', !['kiwi', 'kiwineon'].includes(top), top); }
// Without spend abroad nothing changes: ACE offline only
{ const r = net(ENG, 'ace', { offline: 10000 }); t('ACE offline only is untouched (₹1,800, fee charged below ₹2L)', near(r.net, 1800 - 589), r.net); }
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
