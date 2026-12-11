// Release H3: one static page per card, built from the same card data as the planner (core.b.js).
// usage: node split/gen_cardpages.js core.b.js <outDir>   (outDir = lovable/public/creditcardplanner/card)
// No scripts on these pages; every figure comes from the card record, valued at the bank's own redemption value.
const fs = require('fs'), path = require('path');
const [, , srcFile, outDir] = process.argv;
const src = fs.readFileSync(srcFile, 'utf8');
const { ENG, CARDS, CATS, CUR } = new Function('const VM_TODAY="2026-12-05";' + src + ';return {ENG,CARDS,CATS,CUR};')();
const st = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'suite', 'runtime.json'))).state;
st.pv = {}; for (const c in CUR) st.pv[c] = CUR[c].simple; // the bank's own portal or catalogue value
st.opts = {}; st.gates = Object.assign({}, st.gates); st.merchant = null;
const SITE = 'https://vybemoney.co.in', BASE = '/creditcardplanner/card/';
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R = v => '₹' + Math.round(v).toLocaleString('en-IN');
const L = v => v >= 1e5 ? '₹' + (v / 1e5).toFixed(v % 1e5 ? 1 : 0).replace(/\.0$/, '') + ' lakh' : R(v);
const pct = v => (v * 100).toFixed(v * 100 >= 10 ? 0 : v * 100 >= 1 ? 1 : 2).replace(/\.0+$/, '') + '%';
const dateTxt = d => d ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';
const img = fs.existsSync(path.join(__dirname, '..', 'lovable', 'public', 'creditcardplanner', 'cards')) ? new Set(fs.readdirSync(path.join(__dirname, '..', 'lovable', 'public', 'creditcardplanner', 'cards'))) : new Set();
const css = `@font-face{font-family:'Anek Latin';font-weight:400 700;font-display:swap;src:url(/creditcardplanner/fonts/anek-latin.woff2) format('woff2')}@font-face{font-family:'Fraunces';font-weight:500 600;font-display:swap;src:url(/creditcardplanner/fonts/fraunces-latin.woff2) format('woff2')}
:root{--bg:#F3F0EA;--panel:#fff;--ink:#1C1814;--ink2:#4A433A;--ink3:#6B6357;--line:rgba(40,32,20,.12);--gold:#7A5A1F;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0B0A0F;--panel:#17151D;--ink:#F4EEE3;--ink2:#CEC5B6;--ink3:#9A9184;--line:rgba(244,238,227,.12);--gold:#EFD8A6;color-scheme:dark}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Anek Latin',system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:24px 18px 48px}
a{color:var(--gold);text-underline-offset:2px}h1{font:600 clamp(28px,7vw,40px)/1.08 Fraunces,Georgia,serif;margin:8px 0 4px}h2{font-size:19px;margin:28px 0 8px}
.bank{color:var(--ink3);margin:0}.art{width:100%;max-width:340px;aspect-ratio:1.586;object-fit:cover;border-radius:12px;margin:16px 0 4px;display:block}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:18px 0 0}.facts div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px}.facts small{display:block;color:var(--ink3);font-size:13px}.facts b{font-weight:600}
table{width:100%;border-collapse:collapse;font-size:15px}td,th{text-align:left;padding:9px 6px;border-bottom:1px solid var(--line);vertical-align:top}th{font-size:13px;color:var(--ink3);font-weight:600}td.v{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
ul{padding-left:20px}li{margin:4px 0;color:var(--ink2)}.small{font-size:14px;color:var(--ink3)}.cta{display:inline-block;margin-top:20px;padding:12px 18px;border-radius:14px;background:var(--gold);color:var(--bg);text-decoration:none;font-weight:600}
nav{font-size:14px}.list{columns:2 240px;padding:0;list-style:none}.list li{break-inside:avoid;margin:0 0 6px}`;
const page = (title, desc, url, body, ld) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE + url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE + url}"><meta property="og:type" content="article"><meta property="og:site_name" content="VybeMoney"><meta property="og:image" content="${SITE}/creditcardplanner/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="VybeMoney credit card planner"><meta name="twitter:card" content="summary_large_image"><style>${css}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}</head><body><main>${body}</main></body></html>\n`;
fs.mkdirSync(outDir, { recursive: true });
const urls = [], list = [], lastmod = {};
// 10 Dec (audit, SEO): "Who it suits", links to the same bank's cards and to cards that lead the same spend, and a breadcrumb.
const BRAND = new Set(['amazon', 'flipkart', 'swiggy', 'zomato', 'samsung', 'samsungStore', 'phonepe']);
const CAT_SAY = { rail: 'train tickets', flipkart: 'Flipkart or Myntra', samsung: 'the Samsung web store', jewel: 'jewellery or gold', upi: 'UPI payments', offline: 'other shops', govt: 'GST or tax', medical: 'medical bills', transport: 'local rides', subscriptions: 'subscriptions', business: 'business purchases' };
const catTxt = k => { if (CAT_SAY[k.id]) return CAT_SAY[k.id]; const n = k.name.split(',')[0]; return BRAND.has(k.id) ? n : n.charAt(0).toLowerCase() + n.slice(1); };
const andJoin = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const live = CARDS.filter(c => !c.directoryOnly);
const bestOf = {};
for (const c of live) {
  const rs = [];
  CATS.forEach(k => {
    let best = null;
    ENG.rulesFor(c, k.id).forEach(r => { if (!ENG.ruleEligible(st, r, k.id) || r.opt || r.mo) return; const v = ENG.trancheVal(st, c, r); if (v > 0 && (!best || v > best.v)) best = { v, r }; });
    best && rs.push({ k, ...best });
  });
  bestOf[c.id] = rs.sort((a, b) => b.v - a.v);
}
for (const c of CARDS) {
  if (c.directoryOnly) continue;
  const rows = bestOf[c.id];
  const fee = c.relWaived ? 'Waived for the banking relationship' : c.fee ? R(c.fee) + ' + GST a year' : 'None';
  const jf = c.relWaived ? 0 : c.join != null ? +c.join : +c.fee || 0;
  const pv = c.cur === 'cash' ? null : CUR[c.cur];
  const fx = c.fx == null ? 'Not stated' : c.fx ? c.fx.toFixed(2).replace(/\.?0+$/, '') + '% with GST' : 'None';
  const w = c.wel;
  const wv = w ? (+w.v || 0) + (w.pts ? w.pts * (pv ? pv.simple : 1) : 0) : 0;
  const top = rows.slice(0, 3).map(x => x.k.name.split(',')[0] + ' ' + pct(x.v)).join(', ');
  const title = `${c.name}: fees, rewards and who it suits | VybeMoney`;
  const desc = `${c.name} by ${c.bank}: annual fee ${fee.replace(' a year', '')}${c.waiver ? ', waived at ' + L(c.waiver) + ' spend' : ''}. Best value: ${top || 'see the planner'}. Checked ${c.checked ? dateTxt(c.checked) : 'Nov 2026'}.`;
  const url = BASE + c.id + '.html';
  const suits = rows.length ? `Suits you if much of your spending goes on ${andJoin(rows.slice(0, 3).map(x => catTxt(x.k)))}${c.waiver ? `, and you spend at least ${L(c.waiver)} a year so the fee is waived` : c.fee && !c.relWaived ? `, and what it earns there beats the ${R(c.fee)} fee` : ''}.${c.status === 'paused' ? ' It is closed to new applicants, so this matters only if you already hold it.' : ''}` : '';
  const sameBank = live.filter(x => x.bank === c.bank && x.id !== c.id).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  const lead = rows[0] && rows[0].k.id;
  const alike = lead ? live.filter(x => x.id !== c.id && x.bank !== c.bank && x.status !== 'paused' && bestOf[x.id][0] && bestOf[x.id][0].k.id === lead).sort((a, b) => bestOf[b.id][0].v - bestOf[a.id][0].v).slice(0, 4) : [];
  const lnk = x => `<li><a href="${BASE + x.id}.html">${esc(x.name)}</a></li>`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Card planner', item: SITE + '/creditcardplanner/' },
    { '@type': 'ListItem', position: 2, name: 'All cards', item: SITE + BASE },
    { '@type': 'ListItem', position: 3, name: c.name, item: SITE + url }] };
  if (c.checked) lastmod[url] = String(c.checked).slice(0, 10);
  const body = `<nav><a href="/creditcardplanner/">Card planner</a> · <a href="${BASE}">All cards</a></nav>
<h1>${esc(c.name)}</h1><p class="bank">${esc(c.bank)}${c.status === 'paused' ? ' · closed to new applicants' : ''}</p>
${img.has(c.id + '.webp') ? `<img class="art" src="/creditcardplanner/cards/${c.id}.webp?v=${({ sbicb: 3, liveplus: 3, travelone: 3 })[c.id] || 2}" alt="${esc(c.name)} card" width="340" height="214" loading="eager" fetchpriority="high" decoding="async">` : ''}
<div class="facts"><div><small>Annual fee</small><b>${esc(fee)}</b></div><div><small>Fee waiver</small><b>${c.relWaived ? 'Relationship' : c.waiver ? esc(L(c.waiver)) + ' spend a year' : c.fee ? 'No spend waiver' : 'Not needed'}</b></div><div><small>Points worth</small><b>${pv ? '₹' + pv.simple.toFixed(2) + ' each' : 'Cashback'}</b></div><div><small>Charge on spends abroad</small><b>${esc(fx)}</b></div></div>
${suits ? `<h2>Who it suits</h2><p>${esc(suits)}</p>` : ''}
<h2>First year</h2><p>${jf ? 'Joining fee ' + R(jf) + ' + GST' + (c.fee && jf !== +c.fee ? ' (' + R(c.fee) + ' from the second year)' : '') + '.' : 'No joining fee.'} ${w ? 'Welcome: ' + esc(w.d) + (wv > 0 && !w.uc ? ', worth about ' + R(wv) + (w.pts ? ' at the bank’s own redemption value' : '') : '') + '.' : jf ? 'No welcome benefit recorded; check the bank’s current offer.' : ''}</p>
<h2>Where it pays most</h2>${rows.length ? `<table><thead><tr><th>Spend</th><th>How it earns</th><th class="v">Back</th></tr></thead><tbody>${rows.slice(0, 8).map(x => `<tr><td>${esc(x.k.name)}</td><td>${esc(x.r.via || '')}</td><td class="v">${pct(x.v)}</td></tr>`).join('')}</tbody></table><p class="small">Value back per rupee at the bank's own portal or catalogue value, before caps and fees. Caps, exclusions and the fee change the real figure; the planner works them out for your spends.</p>` : '<p>No category earns at the default point value.</p>'}
${(c.ms || []).length ? `<h2>Milestones</h2><ul>${c.ms.map(m => `<li>${esc(m.label)}</li>`).join('')}</ul>` : ''}
${c.perks ? `<h2>Good to know</h2><p>${esc(c.perks)}</p>` : ''}
${(c.notes || []).length ? `<ul>${c.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
<p class="small">${c.source ? `Source: <a href="${esc(c.source)}" rel="noopener">the issuer's page or terms</a>${c.checked ? ', checked on ' + dateTxt(c.checked) : ''}. ` : ''}Terms change often; confirm with ${esc(c.bank)} before you apply. Partner links elsewhere on VybeMoney never change a ranking. <a href="mailto:contact@vybemoney.co.in?subject=${encodeURIComponent('Wrong figure: ' + c.name)}">Spotted a wrong figure? Tell us</a>.</p>
<a class="cta" href="/creditcardplanner/">See what it earns on your spends</a>
${alike.length ? `<h2>Other cards that lead on ${esc(catTxt(rows[0].k))}</h2><ul class="list">${alike.map(lnk).join('')}</ul>` : ''}
${sameBank.length ? `<h2>More ${esc(c.bank)} cards</h2><ul class="list">${sameBank.map(lnk).join('')}</ul>` : ''}`;
  fs.writeFileSync(path.join(outDir, c.id + '.html'), page(title, desc, url, body, ld));
  urls.push(url); list.push(c);
}
list.sort((a, b) => a.bank.localeCompare(b.bank) || a.name.localeCompare(b.name));
fs.writeFileSync(path.join(outDir, 'index.html'), page('Every card in the VybeMoney planner | Indian credit cards', `${list.length} Indian credit cards with fees, waivers, forex charges and best categories, from the same data as the VybeMoney card planner.`, BASE,
  `<nav><a href="/creditcardplanner/">Card planner</a></nav><h1>Every card in the planner</h1><p class="bank">${list.length} cards, from the same data the planner uses.</p><ul class="list">${list.map(c => `<li><a href="${BASE + c.id}.html">${esc(c.name)}</a> <span class="small">${esc(c.bank)}</span></li>`).join('')}</ul>`));
urls.unshift(BASE);
const lm = Object.values(lastmod).sort(); if (lm.length) lastmod[BASE] = lm[lm.length - 1];
// the site's own /sitemap.xml lists these pages (src/data/card-pages.ts)
const tsOut = process.argv[4];
if (tsOut) fs.writeFileSync(tsOut, `// Generated by planner-src/split/gen_cardpages.js from the card planner's data. Do not edit by hand.\n// One static page per card at /creditcardplanner/card/<id>.html (listed in the sitemap).\nexport const CARD_PAGE_PATHS: string[] = ${JSON.stringify(urls, null, 1)};\n// Each page's card check date, for the sitemap's lastmod.\nexport const CARD_PAGE_LASTMOD: Record<string, string> = ${JSON.stringify(lastmod, null, 1)};\n`);
console.log('card pages', list.length);
