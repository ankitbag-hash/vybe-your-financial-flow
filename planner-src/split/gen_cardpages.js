// Release H3: one static page per card, built from the same card data as the planner (core.b.js).
// usage: node split/gen_cardpages.js core.b.js <outDir>   (outDir = lovable/public/creditcardplanner/card)
// No scripts on these pages; every figure comes from the card record, valued at the bank's own redemption value.
const fs = require('fs'), path = require('path');
const [, , srcFile, outDir] = process.argv;
const src = fs.readFileSync(srcFile, 'utf8');
const { ENG, CARDS, CATS, CUR, TG, REF, PRESETS, CHANGES, XFER, LOUNGES, LNG_CARD, PROG_RULES, AWARD_CHANGE } = new Function('const VM_TODAY="' + new Date().toISOString().slice(0, 10) + '";' + src + ';return {ENG,CARDS,CATS,CUR,TG,REF,PRESETS,CHANGES,XFER,LOUNGES,LNG_CARD,PROG_RULES,AWARD_CHANGE};')();
// 13 Dec issue audit (11): dated bank changes that name this card (or name no card of its bank) are shown on its page,
// each with its own source; where that source is not the bank's own site it says who reported it.
const GENW = /^(card|credit|bank|select|the|signature|platinum|world)$/i;
const CNW = c => [c.short, c.name].filter(Boolean).map(x => x.split(/[ (]+/).find(w => w.length > 3 && !GENW.test(w) && w.toLowerCase() !== String(c.bank).toLowerCase())).filter(Boolean);
const BANKHOST = /(axis\.bank|axisbank|sbicard|hdfc|hsbc|americanexpress|idfcfirst|federal\.bank|federalbank|bobcard|icici|kotak|rblbank|rbl\.bank|indusind|yes\.bank|yesbank|au\.bank|aubank|sc\.com|gokiwi|scapia)/i;
const dayN = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10), TODAY = new Date(Date.now() + 198e5).toISOString().slice(0, 10);
const changesFor = c => (CHANGES || []).filter(x => x.bank === c.bank && x.d >= dayN(TODAY, -45) && x.d <= dayN(TODAY, 180)).filter(x => {
  if (Array.isArray(x.cards)) return x.cards.includes(c.id); // a change that lists its cards applies to exactly those
  const named = CARDS.filter(o => o.bank === c.bank && CNW(o).some(w => new RegExp('\\b' + w + '\\b', 'i').test(x.t)));
  return !named.length || named.some(o => o.id === c.id);
}).sort((a, b) => a.d.localeCompare(b.d));
const srcTxt = u => { if (!u) return ''; let h = ''; try { h = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } return BANKHOST.test(h) ? ` <a href="${esc(u)}" rel="noopener">Source for this change</a>.` : ` Reported by <a href="${esc(u)}" rel="noopener nofollow">${esc(h)}</a>, not yet on the bank's site.`; };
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
const css = `@font-face{font-family:'Schibsted Grotesk';font-weight:400 900;font-display:swap;src:url(/creditcardplanner/fonts/schibsted-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Schibsted Grotesk';font-weight:400 900;font-display:swap;src:url(/creditcardplanner/fonts/schibsted-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
:root{--bg:#F7F4F5;--panel:#fff;--ink:#1E1219;--ink2:#4E3C47;--ink3:#6E5B67;--line:rgba(46,18,38,.12);--gold:#5B2847;--lift:0 18px 36px -24px rgba(46,18,38,.35);color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0F0C0E;--panel:#1B1719;--ink:#F6EEF2;--ink2:#D9C9D2;--ink3:#A8939F;--line:rgba(255,255,255,.10);--gold:#F6A890;--lift:0 18px 36px -24px rgba(0,0,0,.9);color-scheme:dark}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Schibsted Grotesk',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:760px;margin:0 auto;padding:0 18px 48px}
a{color:var(--gold);text-underline-offset:3px;text-decoration-thickness:1px}
h1{font-weight:800;font-size:clamp(30px,7vw,46px);line-height:1.05;letter-spacing:-.025em;margin:10px 0 6px}
h2{font-size:20px;font-weight:700;letter-spacing:-.01em;margin:34px 0 10px}h3{font-size:16px;margin:20px 0 8px}
.tb{position:sticky;top:0;z-index:5;background:linear-gradient(180deg,#33172C,#1F0E1A);box-shadow:0 1px 0 rgba(255,255,255,.06),0 10px 30px -18px rgba(0,0,0,.6)}
.tb-in{max-width:960px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:10px 18px}
.tb .brand{display:flex;align-items:center;gap:10px;color:#fff;font-weight:700;font-size:22px;letter-spacing:-.02em;text-decoration:none}
.tb .brand img{width:32px;height:32px;border-radius:9px;background:#fff}
.tb .brand i{font-style:normal;color:#7FE0B6}
.tb nav{margin-left:auto;display:flex;gap:4px;align-items:center;font-size:15px}
.tb nav a{color:#E9D3DF;text-decoration:none;padding:9px 13px;border-radius:999px;min-height:40px;display:inline-flex;align-items:center}
.tb nav a:hover{background:rgba(255,255,255,.08);color:#fff}
.tb nav a.go{background:linear-gradient(180deg,#FCC6B1 0%,#F59D7F 34%,#F08A6B 58%,#D9714F 100%);color:#2A0E06;font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 10px 24px -12px rgba(240,138,107,.7);margin-left:6px}
@media (max-width:640px){.tb nav a:not(.go){display:none}.tb .brand{font-size:20px}}
.hero{position:relative;overflow:hidden;margin:0 -18px 6px;padding:18px 18px 30px;color:#fff;border-radius:0 0 28px 28px;background:radial-gradient(65% 55% at 6% 102%,rgba(240,138,107,.17) 0%,transparent 72%),radial-gradient(120% 90% at 88% 0%,#5B2847 0%,transparent 58%),linear-gradient(180deg,#33172C 0%,#1F0E1A 72%);box-shadow:inset 0 -1px 0 rgba(255,255,255,.06)}
@media (min-width:800px){.hero{margin:18px -18px 6px;border-radius:28px;padding:26px 30px 34px}}
.hero nav,.hero nav a,.hero .crumb a{color:#E9D3DF}.hero h1{color:#fff}.hero p{color:#E9D3DF}.hero .bank{color:#D9C2CF}.hero a{color:#FFD9CB}
.bank{color:var(--ink3);margin:0}
.artw{position:relative;display:block;width:100%;max-width:380px;margin:22px 0 0;border-radius:14px;overflow:hidden;box-shadow:0 34px 60px -26px rgba(0,0,0,.85),0 0 0 1px rgba(255,255,255,.06)}
.artw .art{margin:0;max-width:none;border-radius:0}
.artw::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.28) 50%,transparent 65%);transform:translateX(-120%)}
@keyframes sweep{0%{transform:translateX(-120%)}22%{transform:translateX(120%)}100%{transform:translateX(120%)}}
@media (prefers-reduced-motion:no-preference){.artw::after{animation:sweep 7s ease-in-out .8s infinite}}
.art{width:100%;height:auto;max-width:340px;aspect-ratio:1.586;object-fit:cover;border-radius:12px;margin:16px 0 4px;display:block}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin:18px 0 0}
.facts div{border:1px solid transparent;background:linear-gradient(var(--panel),var(--panel)) padding-box,linear-gradient(160deg,rgba(240,138,107,.45),var(--line) 45%,var(--line)) border-box;border-radius:16px;padding:13px 15px;box-shadow:var(--lift)}
.facts small{display:block;color:var(--ink3);font-size:13px;margin-bottom:2px}.facts b{font-weight:700;font-size:16px}
table{width:100%;border-collapse:separate;border-spacing:0;font-size:15px;background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden}
td,th{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}tr:last-child td{border-bottom:0}th{font-size:13px;color:var(--ink3);font-weight:600;background:color-mix(in srgb,var(--gold) 6%,transparent)}td.v{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;font-weight:600}
ul{padding-left:20px}li{margin:5px 0;color:var(--ink2)}.small{font-size:14px;color:var(--ink3)}
.cta{display:inline-flex;align-items:center;min-height:48px;margin-top:22px;padding:12px 22px;border-radius:999px;background:linear-gradient(180deg,#FCC6B1 0%,#F59D7F 34%,#F08A6B 58%,#D9714F 100%);color:#2A0E06;text-decoration:none;font-weight:700;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -1px 0 rgba(110,36,14,.28),0 12px 28px -12px rgba(240,138,107,.75)}
.cta.ghost{background:none;color:var(--gold);box-shadow:inset 0 0 0 1.5px var(--gold);margin-top:10px}
nav{font-size:14px}.list{columns:2 240px;padding:0;list-style:none}.list li{break-inside:avoid;margin:0 0 6px}
.grid{list-style:none;padding:0;margin:12px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.grid li{margin:0}.ct{display:flex;flex-direction:column;gap:8px;height:100%;padding:10px 10px 12px;border-radius:16px;background:var(--panel);border:1px solid var(--line);text-decoration:none;color:var(--ink);box-shadow:var(--lift);transition:transform .2s,box-shadow .2s}
.ct:hover{transform:translateY(-3px)}.ct img,.ct .ph{width:100%;height:auto;aspect-ratio:1.586;object-fit:cover;border-radius:9px;display:block;box-shadow:0 8px 18px -10px rgba(0,0,0,.6)}
.ct .ph{background:linear-gradient(135deg,#5B2847,#1F0E1A);color:#FFD9CB;display:grid;place-items:center;font-weight:700;font-size:13px;padding:8px;text-align:center}
.ct b{font-size:15px;line-height:1.25}.ct small{font-size:13px;color:var(--ink3)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.chips a{display:inline-flex;align-items:center;min-height:36px;padding:6px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.22);color:#FFE9E0;text-decoration:none;font-size:14px;background:rgba(255,255,255,.05)}.chips a:hover{background:rgba(255,255,255,.12)}
details summary{cursor:pointer;color:var(--gold);margin:4px 0 8px;font-weight:600}.pf{max-width:760px;margin:0 auto;padding:0 18px 40px;border-top:1px solid var(--line)}.pf p{margin-top:16px}.lk{font:inherit;color:var(--gold);background:none;border:0;padding:0;text-decoration:underline;text-underline-offset:2px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.ct{transition:none}}`;
const page = (title, desc, url, body, ld) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE + url}"><script defer src="/creditcardplanner/analytics.js" data-measurement-id="G-544148577" data-also="G-PP0NP10JL2"></script><script defer src="/creditcardplanner/pages.js"></script><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE + url}"><meta property="og:type" content="article"><meta property="og:site_name" content="VybeMoney"><meta property="og:image" content="${SITE}/creditcardplanner/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="VybeMoney credit card planner"><meta name="twitter:card" content="summary_large_image"><style>${css}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}</head><body><header class="tb"><div class="tb-in"><a class="brand" href="/creditcardplanner/"><img src="/icon-192.png" alt="" width="32" height="32"><span>vybe<i>.</i></span></a><nav aria-label="Site"><a href="/creditcardplanner/card/">All cards</a><a href="/creditcardplanner/best/">Best card for…</a><a class="go" href="/creditcardplanner/">Open the planner</a></nav></div></header><main>${body}</main><footer class="pf"><p class="small">Some links are partner links. · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · Part of <a href="/">VybeMoney</a></p></footer></body></html>\n`;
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
  // SEO (13 Dec): titles within about 60 characters and descriptions within about 158, so search results show them whole
  const t1 = `${c.name}: fees, rewards and who it suits | VybeMoney`, t2 = `${c.name}: fees and rewards | VybeMoney`;
  const title = t1.length <= 62 ? t1 : t2.length <= 62 ? t2 : `${c.name} | VybeMoney`;
  const who = c.name.toLowerCase().startsWith(String(c.bank).toLowerCase()) ? c.name : `${c.name} by ${c.issuers || c.bank}`;
  const mk = n => `${who}: annual fee ${fee.replace(' a year', '')}${c.waiver ? ', waived at ' + L(c.waiver) + ' spend' : ''}. Top rates before caps: ${rows.slice(0, n).map(x => x.k.name.split(',')[0] + ' ' + pct(x.v)).join(', ') || 'see the planner'}. Checked ${c.checked ? dateTxt(c.checked) : 'Nov 2026'}.`;
  let desc = mk(3); for (let n = 2; desc.length > 158 && n >= 1; n--) desc = mk(n);
  desc.length > 158 && (desc = mk(1).replace(/\. Checked [^.]*\.$/, '.'));
  const url = BASE + c.id; // OQ12 (Ankit, 12 Dec): addresses without .html; the file stays <id>.html and Netlify serves it at both
  // audit 13 Dec (#12): "Who it suits" names only spends where the card beats its own everyday rate, not travel-portal
  // or one-shop bonuses, so a flat-rate card is described as one
  const baseR = (rows.find(x => x.k.id === 'offline') || rows[rows.length - 1] || { v: 0 }).v, strong = rows.filter(x => !x.r.pt && (!(x.r.m && x.r.m.length) || BRAND.has(x.k.id)) && x.v > baseR * 1.25 + 1e-9);
  const tail = `${c.waiver ? `, and you spend at least ${L(c.waiver)} a year so the fee is waived` : c.fee && !c.relWaived ? `, and what it earns there beats the ${R(c.fee)} fee` : ''}.${c.status === 'paused' ? ' It is closed to new applicants, so this matters only if you already hold it.' : ''}`;
  const xferC = pv && pv.savvy >= 1.5 * pv.simple;
  const suits = !rows.length ? '' : !strong.length && xferC ? `Suits you if you book flights and hotels and will move points to airline or hotel partners, where a point is worth about ₹${pv.savvy} instead of ₹${pv.simple}${tail}` : strong.length ? `Suits you if much of your spending goes on ${andJoin(strong.slice(0, 3).map(x => catTxt(x.k)))}${tail}` : (sp => sp ? `Suits you if you use ${sp.r.pt ? 'its booking portal or app' : 'the brands it rewards'} for ${catTxt(sp.k)} (about ${pct(sp.v)}: ${String(sp.r.via || '').replace(/\s*\(assumes about [^)]*\)/, '').split(/;|, similar to/)[0].trim()}); elsewhere it earns about ${pct(baseR)}${tail}` : `Suits you if you want one simple card: it earns about ${pct(baseR)} on most spends${baseR < .01 ? ', so it is mainly for its other benefits' : ''}${tail}`)(rows.find(x => x.v > Math.max(baseR * 1.5, baseR + .005) + 1e-9));
  const sameBank = live.filter(x => x.bank === c.bank && x.id !== c.id).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  const lead = rows[0] && rows[0].k.id;
  const alike = lead ? live.filter(x => x.id !== c.id && x.bank !== c.bank && x.status !== 'paused' && bestOf[x.id][0] && bestOf[x.id][0].k.id === lead).sort((a, b) => bestOf[b.id][0].v - bestOf[a.id][0].v).slice(0, 4) : [];
  const lnk = x => `<li><a href="${BASE + x.id}">${esc(x.name)}</a></li>`;
  // 16 Dec (Ankit: "user should understand all these easily, simple words"): a 30-second summary, one earn table with the
  // bank's value and the partner value side by side, a worked example in rupees, the full partner list and a short
  // watch-out list. Nothing below it is removed; these sit above the detail.
  const pS = pv ? pv.simple : 1, pB = pv && pv.savvy > pv.simple ? pv.savvy : 0, isPts = !!pv;
  const RS = v => v >= 100 ? R(v) : '₹' + (Math.round(v * 100) / 100).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
  const ptsN = v => { const n = v * 100 / pS; return (Math.round(n * 100) / 100).toString(); };
  const viaS = r => String(r.via || '').replace(/\s*\(assumes about [^)]*\)/, '').split(/;|, similar to/)[0].trim();
  const rowsP = []; CATS.forEach(k => { const cand = []; ENG.rulesFor(c, k.id).forEach(r => { if (!ENG.ruleEligible(st, r, k.id) || r.opt || r.mo) return; const v = ENG.trancheVal(st, c, Object.assign({}, r, { fx: 0 })); v > 0 && cand.push({ v, r }); }); cand.sort((a, b) => b.v - a.v); if (!cand.length) return; rowsP.push({ k, ...cand[0] }); const d = cand[0].r.pt && cand.find(x => !x.r.pt); d && d.v < cand[0].v - 1e-9 && rowsP.push({ k, ...d }); });
  rowsP.sort((a, b) => b.v - a.v);
  const grp = []; rowsP.forEach(x => { const key = Math.round(x.v * 1e5) + '|' + viaS(x.r); const g = grp.find(y => y.key === key); g ? g.ks.push(x.k) : grp.push({ key, v: x.v, r: x.r, ks: [x.k] }); });
  const gLow = g => g.ks.length === 1 ? catTxt(g.ks[0]) : gName(g) === 'Most other spends' ? 'everyday spends' : BRAND.has(g.ks[0].id) ? gName(g) : gName(g).charAt(0).toLowerCase() + gName(g).slice(1);
  const g1 = g => g.ks.some(k => k.id === 'offline') && g.ks.length > 3 ? 'everyday spends' : catTxt(g.ks[0]);
  const gName = g => { const n = g.ks.map(catTxt); const t = n.length > 3 ? (g.ks.some(k => k.id === 'offline') ? 'most other spends' : n.slice(0, 3).join(', ') + ' and ' + (n.length - 3) + ' more') : andJoin(n); return t.charAt(0).toUpperCase() + t.slice(1); };
  const earnT = grp.length ? `<h2>On every ₹100 you spend</h2><table><thead><tr><th>Where</th><th class="v">You get</th>${isPts ? `<th class="v">Worth at ${esc(c.bank)}</th>${pB ? '<th class="v">Worth moved to partners</th>' : ''}` : ''}</tr></thead><tbody>${(gb => grp.slice(0, 6).concat(gb && grp.indexOf(gb) >= 6 ? [gb] : grp.slice(6, 7)))(grp.find(g => g.ks.some(k => k.id === 'offline'))).map(g => `<tr><td>${esc(gName(g))}<br><span class="small">${esc(viaS(g.r))}</span></td><td class="v">${isPts ? ptsN(g.v) + (ptsN(g.v) === '1' ? ' point' : ' points') : RS(g.v * 100) + ' back'}</td>${isPts ? `<td class="v">${RS(g.v * 100)}</td>${pB ? `<td class="v">${RS(g.v * 100 / pS * pB)}</td>` : ''}` : ''}</tr>`).join('')}</tbody></table><p class="small">Before monthly caps. ${isPts ? `1 point = ₹${pS} at ${esc(c.bank)}'s own catalogue or portal${pB ? `, or about ₹${pB} when moved to airline or hotel partners` : ''}.` : 'Cashback is paid into the card account.'}</p>` : '';
  const g0 = grp[0], amt0 = g0 && g0.ks.some(k => ['flights', 'hotels', 'intl'].includes(k.id)) ? 50000 : 10000;
  const exT = g0 ? `<h2>An example</h2><p>Spend ${R(amt0)} on ${esc(g1(g0))}${viaS(g0.r) ? ` (${esc(viaS(g0.r))})` : ''}: ${isPts ? `you earn ${Math.round(g0.v * amt0 / pS).toLocaleString('en-IN')} points, worth about ${R(g0.v * amt0)} at ${esc(c.bank)}'s own value${pB ? ` or about ${R(g0.v * amt0 / pS * pB)} moved to partners` : ''}` : `you get about ${R(g0.v * amt0)} back`}. Monthly caps can lower this on large amounts.</p>` : '';
  const vI = Math.max(0, ...rowsP.filter(x => x.k.id === 'intl').map(x => x.v)), fxN = c.fx == null ? null : +c.fx / 100;
  const abroad = c.r && c.r.intl && fxN != null ? (() => { const keep = vI - fxN, keepB = pB && vI > 0 ? vI / pS * pB - fxN : null; const w = n => (n >= 0 ? 'keep about ' : 'lose about ') + pct(Math.abs(n)); return `Abroad: you earn ${vI > 0 ? 'about ' + pct(vI) : 'nothing'}${pB && vI > 0 ? ` (${pct(vI / pS * pB)} moved to partners)` : ''}${fxN ? ` but pay a ${pct(fxN)} charge with GST, so you ${w(keep)}${keepB != null ? ` (${w(keepB)} with partners)` : ''}` : ' with no forex charge'}.`; })() : '';
  const xf = Object.values(XFER || {}).find(x => (x.cards || []).includes(c.id));
  const pList = xf ? (() => { const r = q => `${q.a}:${q.b}`; const H = xf.partners.filter(q => q.al === 'Hotel'), A = xf.partners.filter(q => q.al !== 'Hotel'); const one = q => `${esc(q.p)} ${r(q)}`; return `<h2>Where you can move points</h2>${H.length ? `<p><b>Hotels:</b> ${H.map(one).join(', ')}.</p>` : ''}${A.length ? `<p><b>Airlines:</b> ${A.map(one).join(', ')}.</p>` : ''}<p class="small">1:1 means 1 card point becomes 1 partner point; 2:1 means 2 card points become 1. ${xf.how ? 'How: ' + esc(xf.how) + '. ' : ''}${xf.time ? 'Time: ' + esc(xf.time) + '. ' : ''}A move cannot be undone, so check the award you want is available first.</p>`; })() : '';
  const capL = Object.values(c.pools || {}).map(q => q.label).filter(Boolean);
  const msTxt = m => m.pts && isPts ? `${m.label} (about ${R(m.pts * pS)} at ${c.bank}'s value${pB ? `, ${R(m.pts * pB)} with partners` : ''})` : m.label;
  const quick = [
    c.relWaived ? 'No annual fee while you keep the banking relationship.' : c.fee ? `Costs ${R(1.18 * c.fee)} a year with GST${c.waiver ? `; the fee is waived if you spend ${L(c.waiver)} in a card year` : ''}.` : 'No annual fee.',
    isPts ? `You earn ${esc(pv.label)}: 1 point = ₹${pS} at ${esc(c.bank)}'s own catalogue${pB ? `, or about ₹${pB} moved to airline or hotel partners` : ''}.` : 'You earn cashback, paid into the card account.',
    grp.length ? `Best on ${esc(andJoin(grp.slice(0, 2).map(g => `${gLow(g)} (${pct(g.v)}${pB ? `, or ${pct(g.v / pS * pB)} with partners` : ''})`)))}.` : '',
    (c.ms || []).length ? 'Bonus: ' + esc(c.ms.map(msTxt).join('; ')) + '.' : ''
  ].filter(Boolean);
  // 16 Dec: airport lounges on every card page that has them (LOUNGES), with the programme abroad
  const lg = (LOUNGES || []).find(x => x.card === c.id), none = t => !t || /^none/i.test(t);
  const lgP = lg && !none(lg.intl) ? ((lg.intl.match(/Priority Pass|LoungeKey|DragonPass|DreamFolks|Diners Club/i) || [])[0] || (LNG_CARD || {})[c.id] || '') : '';
  lg && (!none(lg.dom) || !none(lg.intl)) && quick.push(`Airport lounges: ${none(lg.dom) ? 'none in India' : esc(lg.dom) + ' in India'}; ${none(lg.intl) ? 'none abroad' : esc(lg.intl) + ' abroad' + (lgP && !new RegExp(lgP, 'i').test(lg.intl) ? ' (' + esc(lgP) + ')' : '')}.`);
  const lgH = lg ? `<h2>Airport lounges</h2><ul><li><b>In India:</b> ${esc(lg.dom || 'None')}</li><li><b>Abroad:</b> ${esc(lg.intl || 'None')}${lgP && !new RegExp(lgP, 'i').test(lg.intl) ? ` (${esc(lgP)})` : ''}</li>${lg.guest && !none(lg.guest) ? `<li><b>Guests:</b> ${esc(lg.guest)}</li>` : ''}${lg.rule ? `<li><b>Condition:</b> ${esc(lg.rule)}</li>` : ''}</ul>${lgP === 'Priority Pass' ? '<p class="small">Priority Pass also lists airport restaurants, sleep pods and spas at many airports; each takes one visit where your membership includes them. Some bank memberships are lounge-only, so check the outlet in the app first.</p>' : ''}<p class="small">The planner's trip guide lists the lounges at each country's main airports and what your cards get there.</p>` : '';
  const quickH = `<h2>In 30 seconds</h2><ul>${quick.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const watch = [abroad, ...capL.map(x => 'Monthly cap: ' + x + '.'), xf ? 'Moving points to a partner cannot be undone.' : ''].filter(Boolean);
  const watchH = watch.length ? `<h2>Watch out</h2><ul>${watch.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';

  // SE1 (13 Dec): fuller pages. A worked example on the planner's own sample profile, the fee break-even, what a point is
  // worth, and three plain questions (also as FAQ data). Every figure comes from the engine and the card record.
  const yr = (() => { try { const s = Object.assign({}, st, { spend: Object.assign({}, PRESETS.young.s), portalOk: false }); const p = ENG.spendPlan(s, Object.fromEntries(CATS.map(k => [k.id, c.id]))); let m = 0; for (const k in p.by) m += p.by[k].lines.reduce((a, l) => a + l.val, 0); return 12 * m; } catch (e) { return 0; } })();
  const feeY = c.relWaived ? 0 : 1.18 * (+c.fee || 0), waived = c.waiver && 12 * 85000 >= c.waiver, netY = yr - (waived ? 0 : feeY);
  const be = feeY > 0 && baseR > 0 ? feeY / baseR / 12 : 0;
  const example = yr > 0 ? `<h2>What it could earn</h2><p>On the planner's sample profile, a young professional spending ₹85,000 a month on everyday spends with no rent (groceries, food delivery, online shopping, flights and hotels, bills, fuel and UPI), putting everything on the ${esc(c.name)} would earn about <b>${R(yr)} a year</b> at ${esc(c.bank)}'s own point value${feeY > 0 ? (waived ? `. That spend also clears the ${L(c.waiver)} fee waiver, so the ${R(feeY)} fee (with GST) is not charged` : `, ${netY >= 0 ? `or about <b>${R(netY)}</b>` : `a loss of about <b>${R(-netY)}</b>`} after the ${R(feeY)} annual fee with GST`) : ''}. That is ${pct(yr / (12 * 85000))} of the spend. Most people do better splitting spends across two or three cards; the planner works out the mix for your own spending.</p>${be > 0 ? `<p>At its everyday rate of ${pct(baseR)}, the card needs about ${R(Math.round(be / 100) * 100)} a month of ordinary spend just to earn back its fee${c.waiver ? `, unless you reach the ${L(c.waiver)} waiver` : ''}.</p>` : ''}` : '';
  const ptsTxt = pv ? `<h2>What a point is worth</h2><p>${esc(pv.label)} are valued here at ₹${pv.simple} each, the bank's own catalogue or portal value. ${pv.savvy && pv.savvy > pv.simple ? `Moved to airline or hotel partners they can be worth about ₹${pv.savvy}${pv.max && pv.max > pv.savvy ? ' and up to ₹' + pv.max + ' for premium-cabin flights' : ''}.` : ''} ${pv.how ? esc(String(pv.how).replace(/\.$/, '')) + '.' : ''}</p>` : '';
  const faq = [[`What is the annual fee of the ${c.name}?`, `${fee}${c.waiver ? `, waived if you spend ${L(c.waiver)} or more in a card year` : ''}${jf && jf !== +c.fee ? `. The joining fee is ${R(jf)} + GST` : ''}.`],
    [`What is the forex markup on the ${c.name}?`, fx === 'Not stated' ? `${c.bank} does not state it on the card's page; check the card's terms before you travel.` : fx === 'None' ? 'There is no forex markup on foreign-currency spends.' : `${fx} on foreign-currency spends.`],
    rows.length ? [`Where does the ${c.name} earn the most?`, (t => t.charAt(0).toUpperCase() + t.slice(1))(`${rows.slice(0, 3).map(x => catTxt(x.k) + ' at about ' + pct(x.v)).join('; ')}, valued at ${c.bank}'s own point value.`)] : null].filter(Boolean);
  const faqH = `<h2>Questions people ask</h2>${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`;
  const ldCard = { '@context': 'https://schema.org', '@type': 'CreditCard', name: c.name, url: SITE + url, provider: { '@type': 'BankOrCreditUnion', name: c.bank }, feesAndCommissionsSpecification: `Annual fee: ${fee}${c.waiver ? '; waived at ' + L(c.waiver) + ' spend a year' : ''}. Forex markup: ${fx}.`, ...(img.has(c.id + '.webp') ? { image: SITE + '/creditcardplanner/cards/' + c.id + '.webp' } : {}) };
  const ldFaq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const ldCrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Card planner', item: SITE + '/creditcardplanner/' },
    { '@type': 'ListItem', position: 2, name: 'All cards', item: SITE + BASE },
    { '@type': 'ListItem', position: 3, name: c.name, item: SITE + url }] };
  const ld = [ldCrumb, ldCard, ldFaq];
  if (c.checked) lastmod[url] = String(c.checked).slice(0, 10);
  const body = `<section class="hero"><nav><a href="/creditcardplanner/">Card planner</a> · <a href="${BASE}">All cards</a></nav>
<h1>${esc(c.name)}</h1><p class="bank">${esc(c.issuers || c.bank)}${c.status === 'paused' ? ' · closed to new applicants' : ''}</p>
${img.has(c.id + '.webp') ? `<span class="artw"><img class="art" src="/creditcardplanner/cards/${c.id}.webp?v=${({ sbicb: 3, liveplus: 3, travelone: 3, premier: 3, rupaycb: 3, hsbcplat: 3 })[c.id] || 2}" alt="${esc(c.name)} card" width="340" height="214" loading="eager" fetchpriority="high" decoding="async"></span>` : ''}</section>
<div class="facts"><div><small>Annual fee</small><b>${esc(fee)}</b></div><div><small>Fee waiver</small><b>${c.relWaived ? 'Relationship' : c.waiver ? esc(L(c.waiver)) + ' spend a year' : c.fee ? 'No spend waiver' : 'Not needed'}</b></div><div><small>Points worth</small><b>${pv ? '₹' + pv.simple.toFixed(2) + ' each' + (pv.savvy > pv.simple ? `, about ₹${pv.savvy} with partners` : '') : 'Cashback'}</b></div><div><small>Charge on spends abroad</small><b>${esc(fx)}</b></div></div>
${quickH}
${suits ? `<h2>Who it suits</h2><p>${esc(suits)}</p>` : ''}
<h2>First year</h2><p>${jf ? 'Joining fee ' + R(jf) + ' + GST' + (c.fee && jf !== +c.fee ? ' (' + R(c.fee) + ' from the second year)' : '') + '.' : 'No joining fee.'} ${w ? 'Welcome: ' + esc(w.d) + (wv > 0 && !w.uc ? ', worth about ' + R(wv) + (w.pts ? ' at the bank’s own redemption value' : '') : '') + '.' : jf ? 'No welcome benefit recorded; check the bank’s current offer.' : ''}</p>
${earnT}
${exT}
${watchH}
${lgH}
<h2>Where it pays most</h2>${rows.length ? `<details><summary>Every spend, in detail</summary><table><thead><tr><th>Spend</th><th>How it earns</th><th class="v">Back</th></tr></thead><tbody>${rows.slice(0, 8).map(x => `<tr><td>${esc(x.k.name)}</td><td>${esc(x.r.via || '')}</td><td class="v">${pct(x.v)}</td></tr>`).join('')}</tbody></table></details><p class="small">Value back per rupee at the bank's own portal or catalogue value, before caps and fees. Caps, exclusions and the fee change the real figure; the planner works them out for your spends.</p>` : '<p>No category earns at the default point value.</p>'}
${example}
${ptsTxt}
${pList}
${(c.ms || []).length ? `<h2>Milestones</h2><ul>${c.ms.map(m => `<li>${esc(msTxt(m))}</li>`).join('')}</ul>${c.msSrc ? `<p class="small"><a href="${esc(c.msSrc)}" rel="noopener">Milestone terms</a></p>` : ''}` : ''}
${(ch => ch.length ? `<h2>Recent and coming changes</h2><ul>${ch.map(x => `<li><b>${dateTxt(x.d)}${x.d > TODAY ? ' (coming)' : ''}:</b> ${esc(x.t)}${srcTxt(x.src)}</li>`).join('')}</ul>` : '')(changesFor(c))}
${c.perks ? `<h2>Good to know</h2><p>${esc(c.perks)}</p>` : ''}
${(c.notes || []).length ? `<ul>${c.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
<p class="small">${c.source ? `Source: <a href="${esc(c.source)}" rel="noopener">the issuer's page or terms</a>${c.checked ? ', checked on ' + dateTxt(c.checked) : ''}. ` : ''}Terms change often; confirm with ${esc(c.issuers ? c.issuers.replace(/ or /, ' or ') : c.bank)} before you apply. <a href="mailto:contact@vybemoney.co.in?subject=${encodeURIComponent('Wrong figure: ' + c.name)}">Spotted a wrong figure? Tell us</a>.</p>
${c.status === 'open' && REF[c.id] ? `<p><a class="cta" href="${esc(REF[c.id])}" rel="sponsored noopener" target="_blank" data-apply="${c.id}">Apply on ${esc(c.bank)}'s site</a></p><p class="small">Partner link.</p>` : ''}
<p><a class="cta ghost" href="/creditcardplanner/#try.${c.id}" data-try="${c.id}">See what it earns on your spends</a></p>
${faqH}
${alike.length ? `<h2>Other cards that lead on ${esc(catTxt(rows[0].k))}</h2><ul class="list">${alike.map(lnk).join('')}</ul>` : ''}
${sameBank.length ? `<h2>More ${esc(c.bank)} cards</h2><ul class="list">${sameBank.map(lnk).join('')}</ul>` : ''}`;
  fs.writeFileSync(path.join(outDir, c.id + '.html'), page(title, desc, url, body, ld));
  urls.push(url); list.push(c);
}
list.sort((a, b) => a.bank.localeCompare(b.bank) || a.name.localeCompare(b.name));
fs.writeFileSync(path.join(outDir, 'index.html'), page('Every card in the VybeMoney planner | Indian credit cards', `${list.length} Indian credit cards with fees, waivers, forex charges and best categories, from the same data as the VybeMoney card planner.`, BASE,
  // 13 Dec issue audit (13): 112 cards in one list was hard to scan; jump links by bank and by annual fee, no script needed
  (() => {
    const slug = x => String(x).toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const banks = [...new Set(list.map(c => c.bank))];
    const band = c => !(c.fee > 0) ? 'free' : c.fee <= 1000 ? 'low' : c.fee <= 5000 ? 'mid' : 'high';
    const BANDS = [['free', 'Lifetime free'], ['low', 'Up to ₹1,000'], ['mid', '₹1,001 to ₹5,000'], ['high', 'Above ₹5,000']];
    const feeT = c => !(c.fee > 0) ? 'Lifetime free' : R(c.fee) + ' + GST a year';
    const pic = c => img.has(c.id + '.webp') ? `<img src="/creditcardplanner/cards/${c.id}.webp?v=${({ sbicb: 3, liveplus: 3, travelone: 3, premier: 3, rupaycb: 3, hsbcplat: 3 })[c.id] || 2}" alt="" width="320" height="202" loading="lazy" decoding="async">` : `<span class="ph">${esc(c.short || c.name)}</span>`;
    const tile = c => `<li><a class="ct" href="${BASE + c.id}">${pic(c)}<b>${esc(c.name)}</b><small>${esc(c.issuers || c.bank)} · ${esc(feeT(c))}</small></a></li>`;
    const li = c => `<li><a href="${BASE + c.id}">${esc(c.name)}</a> <span class="small">${esc(c.issuers || c.bank)}</span></li>`;
    return `<section class="hero"><nav><a href="/creditcardplanner/">Card planner</a> · <a href="/credit-cards">Best cards by how you spend</a> · <a href="/creditcardplanner/best/">Best card for a brand or trip</a></nav><h1>Every card in the planner</h1><p class="bank">${list.length} cards, from the same data the planner uses.</p>
<div class="chips" aria-label="By bank">${banks.map(b => `<a href="#bank-${slug(b)}">${esc(b)}</a>`).join('')}</div>
<div class="chips" aria-label="By annual fee">${BANDS.map(([k, t]) => `<a href="#fee-${k}">${t}</a>`).join('')}</div></section>
${banks.map(b => `<h2 id="bank-${slug(b)}">${esc(b)}</h2><ul class="grid">${list.filter(c => c.bank === b).map(tile).join('')}</ul>`).join('\n')}
<h2>By annual fee</h2>${BANDS.map(([k, t]) => `<h3 id="fee-${k}">${t}</h3><ul class="list">${list.filter(c => band(c) === k).map(li).join('')}</ul>`).join('\n')}`;
  })()));

// OQ27 (Ankit, 12 Dec): search pages, "best card for Swiggy" and "best card for a Dubai trip", from the same engine as the planner.
// Each ranks cards on one ₹10,000 purchase (or ₹1 lakh abroad) at the bank's own point value; fees are not deducted on one purchase.
(() => {
  const BB = '/creditcardplanner/best/', bDir = path.join(outDir, '..', 'best'); fs.mkdirSync(bDir, { recursive: true });
  const zero = Object.fromEntries(CATS.map(k => [k.id, 0]));
  const val = (c, cat, mer, amt) => { const s = Object.assign({}, st, { spend: Object.assign({}, zero, { [cat]: amt }), oneOff: true, merchant: mer || '__unlisted', portalOk: false }); const b = ENG.spendPlan(s, { [cat]: c.id }).by[cat]; const v = b.lines.reduce((a, l) => a + l.val, 0); return { v, via: (b.lines.find(l => l.val > 0 && l.t && l.t.via) || {}).t ? b.lines.find(l => l.val > 0 && l.t && l.t.via).t.via : '' }; };
  const pool = CARDS.filter(c => !c.directoryOnly && (c.status === 'open' || c.status === 'gated'));
  const rank = (cat, mer, amt) => pool.map(c => { let b = val(c, cat, mer, amt); if (mer) for (const n in c.r) { if (n === cat || !(c.r[n] || []).some(r => r.m && r.m.includes(mer))) continue; const x = val(c, n, mer, amt); if (x.v > b.v) b = x; } return { c, ...b }; }).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  const checked = pool.map(c => c.checked).filter(Boolean).sort().pop();
  const M = [
    ['swiggy', 'Swiggy', 'swiggy', 'swiggy', 'Swiggy food delivery and Instamart'],
    ['zomato', 'Zomato', 'zomato', 'zomato', 'Zomato orders'],
    ['amazon', 'Amazon', 'amazon', 'amazon', 'Amazon shopping'],
    ['flipkart', 'Flipkart', 'flipkart', 'flipkart', 'Flipkart shopping'],
    ['myntra', 'Myntra', 'flipkart', 'myntra', 'Myntra fashion orders'],
    ['nykaa', 'Nykaa', 'online', 'nykaa', 'Nykaa beauty orders'],
    ['bookmyshow', 'BookMyShow', 'online', 'bookmyshow', 'movie and event tickets on BookMyShow'],
    ['irctc', 'IRCTC train tickets', 'rail', 'irctc', 'IRCTC train tickets'],
    ['fuel', 'fuel', 'fuel', '', 'petrol and diesel at the pump'],
    ['utilities', 'electricity and utility bills', 'utilities', '', 'electricity, gas and water bills'],
  ];
  const D = [['dubai', 'a Dubai trip', 'ae'], ['thailand', 'a Thailand trip', 'th'], ['singapore', 'a Singapore trip', 'sg'], ['uk', 'a UK trip', 'gb'], ['usa', 'a USA trip', 'us']];
  const all = M.map(m => [m[0], 'Best credit card for ' + m[1]]).concat(D.map(d => [d[0], 'Best credit card for ' + d[1]]));
  const more = cur => `<h2>More</h2><ul class="list">${all.filter(a => a[0] !== cur).map(a => `<li><a href="${BB + a[0]}">${esc(a[1])}</a></li>`).join('')}</ul>`;
  const gl = c => c.status === 'gated' ? ' <span class="small">(needs a banking relationship or invite)</span>' : '';
  const tbl = (rows, amt, head) => `<table><thead><tr><th>#</th><th>Card</th><th class="v">${esc(head)}</th></tr></thead><tbody>${rows.map((x, i) => `<tr><td>${i + 1}</td><td><a href="${BASE + x.c.id}">${esc(x.c.name)}</a>${gl(x.c)}${x.via ? `<br><span class="small">${esc(x.via)}</span>` : ''}</td><td class="v">${R(x.v)}<br><span class="small">${pct(x.v / amt)}</span></td></tr>`).join('')}</tbody></table>`;
  const cta = `<a class="cta" href="/creditcardplanner/">Find the best cards for all your spending</a><p class="small">Free, no sign-in, never asks for card numbers.</p>`;
  // 13 Dec issue audit (13): /credit-cards is the hub for "best credit card" searches; each best page sits under it
  const nav = t => `<nav><a href="/credit-cards">Best credit cards</a> › <a href="${BB}">Best card for…</a> › ${esc(t)}</nav>`;
  const ldFor = (title, url, rows) => ({ '@context': 'https://schema.org', '@graph': [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Card planner', item: SITE + '/creditcardplanner/' }, { '@type': 'ListItem', position: 2, name: 'Best card for…', item: SITE + BB }, { '@type': 'ListItem', position: 3, name: title, item: SITE + url }] }, { '@type': 'ItemList', name: title, itemListElement: rows.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.c.name, url: SITE + BASE + x.c.id })) }] });
  for (const [slug, nm, cat, mer, what] of M) {
    const rows = rank(cat, mer, 1e4).slice(0, 7); if (!rows.length) continue;
    const url = BB + slug, title = `Best credit card for ${nm} in India (${new Date(checked + 'T00:00:00Z').toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' })})`;
    const desc = `${rows[0].c.name} leads for ${what}: ${R(rows[0].v)} back on ₹10,000 (${pct(rows[0].v / 1e4)}). The top ${rows.length} cards, ranked from banks' own terms.`;
    const body = `<section class="hero">${nav(nm)}<h1>Best credit cards for ${esc(nm)}</h1></section><p>Ranked by what one ₹10,000 purchase of ${esc(what)} earns on each card, at the bank's own redemption value, paying directly with the card. Buying a brand voucher on your bank's rewards site first can earn more on some cards; the planner's Pay tab shows those routes. Annual fees are not taken off here, because one purchase does not decide a fee; the planner does that across your whole spending.</p>${tbl(rows, 1e4, 'Back on ₹10,000')}<h2>Before you pay</h2><ul><li>Most of these rates have a monthly cap. If you spend more than ₹10,000 a month here, the planner shows when each cap runs out and which card should take over.</li><li>Rates come from each bank's own pages, last checked ${dateTxt(checked)}. Confirm on the bank's page before a large payment.</li><li>Apply links are partner links.</li></ul>${cta}${more(slug)}`;
    fs.writeFileSync(path.join(bDir, slug + '.html'), page(title + ' | VybeMoney', desc, url, body, ldFor(title, url, rows)));
    urls.push(url); lastmod[url] = checked;
  }
  for (const [slug, nm, iso] of D) {
    const g = (TG || []).find(x => x.id === iso); if (!g) continue;
    const rows = rank('intl', '', 1e5).slice(0, 7); if (!rows.length) continue;
    const url = BB + slug, title = `Best credit card for ${nm} from India`;
    const desc = `${rows[0].c.name} gives the most on spending in ${g.n}: about ${R(rows[0].v)} net on ₹1 lakh after the card's own markup. Plus how to pay in ${g.cur}.`;
    const body = `<section class="hero">${nav(nm)}<h1>Best credit cards for ${esc(nm)}</h1></section><p>Ranked by what ₹1 lakh spent in ${esc(g.n)} (in ${esc(g.cur)}) leaves you with on each card: rewards at the bank's own value, minus the card's foreign currency markup with GST.</p>${tbl(rows, 1e5, 'Net on ₹1 lakh')}<h2>Paying in ${esc(g.n)}</h2><ul>${[g.pay, g.cash, g.tax, g.tip ? 'Tipping: ' + g.tip : ''].filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ul><ul><li>Always pay in ${esc(g.cur)}, not rupees: when a shop or ATM offers to charge in rupees, the conversion rate is usually worse than the card's markup.</li><li>Card rates last checked ${dateTxt(checked)}. The planner's trip guide also covers visas, lounges and the best card for flights and hotels.</li></ul>${cta}${more(slug)}`;
    fs.writeFileSync(path.join(bDir, slug + '.html'), page(title + ' | VybeMoney', desc, url, body, ldFor(title, url, rows)));
    urls.push(url); lastmod[url] = checked;
  }
  // 18 Dec (Ankit: "add the features you suggested"): best cards for one airline or hotel programme, ranked by the miles
  // ₹10,000 of everyday in-store spending earns once moved at the bank's own ratio, with the programme's own rules below.
  const PROGS = [
    ['for-krisflyer', 'Singapore KrisFlyer miles', ['KrisFlyer'], 'miles'],
    ['for-avios', 'Avios (Qatar Airways or British Airways)', ['Qatar Privilege', 'British Airways', 'Finnair'], 'Avios'],
    ['for-air-india', 'Air India Maharaja points', ['Maharaja'], 'points'],
    ['for-marriott-bonvoy', 'Marriott Bonvoy points', ['Marriott'], 'points'],
    ['for-accor', 'ALL Accor points', ['Accor'], 'points'],
    ['for-flying-blue', 'Air France-KLM Flying Blue miles', ['Flying Blue'], 'miles'],
    ['for-turkish-miles', 'Turkish Miles&Smiles', ['Turkish'], 'miles'],
    ['for-aeroplan', 'Air Canada Aeroplan points', ['Aeroplan'], 'points'],
    ['for-asia-miles', 'Cathay Asia Miles', ['Asia Miles'], 'miles'],
    ['for-etihad-guest', 'Etihad Guest miles', ['Etihad'], 'miles'],
    ['for-united', 'United MileagePlus miles', ['United MileagePlus'], 'miles'],
    ['for-ihg', 'IHG One Rewards points', ['IHG'], 'points']
  ];
  const ptsOn = c => { const s = Object.assign({}, st, { spend: Object.assign({}, zero, { offline: 1e4 }), oneOff: true, merchant: '__unlisted', portalOk: false }); const b = ENG.spendPlan(s, { offline: c.id }).by.offline; return b.lines.reduce((a, l) => a + (l.pts || 0), 0); };
  const byId = Object.fromEntries(pool.map(c => [c.id, c]));
  const progLinks = [];
  for (const [slug, nm, ms, unit] of PROGS) {
    const rows = [];
    for (const X of Object.values(XFER || {})) for (const id of X.cards || []) {
      const c = byId[id]; if (!c) continue;
      const pts = ptsOn(c); if (!(pts > 0)) continue;
      let best = null;
      for (const p of X.partners || []) if (ms.some(m => String(p.p).indexOf(m) >= 0) && p.a > 0 && p.b > 0) { const mi = pts * p.b / p.a; if (!best || mi > best.mi) best = { mi, p }; }
      if (best) rows.push({ c, pts, mi: best.mi, p: best.p, X });
    }
    const seen = new Set(), list = rows.sort((a, b) => b.mi - a.mi || (a.c.fee || 0) - (b.c.fee || 0)).filter(r => { const k = r.c.id + '|' + r.mi.toFixed(1); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 10);
    if (list.length < 2) continue;
    const rules = (PROG_RULES || []).filter(r => ms.some(m => r.m === m || String(r.n).indexOf(m) >= 0 || m.indexOf(r.m) >= 0));
    const url = BB + slug, title = `Best credit card for ${nm} in India`;
    const n0 = Math.round(list[0].mi).toLocaleString('en-IN');
    const desc = `${list[0].c.name} earns the most ${nm}: about ${n0} ${unit} on ₹10,000 of everyday spending. The top ${list.length} cards, ratios and the programme's expiry rules.`;
    const multi = ms.length > 1;
    const tb = `<table><thead><tr><th>#</th><th>Card</th><th class="v">Bank points on ₹10,000</th><th class="v">Ratio</th><th class="v">${esc(unit.charAt(0).toUpperCase() + unit.slice(1))}</th></tr></thead><tbody>${list.map((r, i) => `<tr><td>${i + 1}</td><td><a href="${BASE + r.c.id}">${esc(r.c.name)}</a>${gl(r.c)}${multi ? `<br><span class="small">to ${esc(r.p.p)}</span>` : ''}${r.p.note ? `<br><span class="small">${esc(r.p.note)}</span>` : ''}</td><td class="v">${Math.round(r.pts).toLocaleString('en-IN')}</td><td class="v">${r.p.a}:${r.p.b}</td><td class="v"><b>${Math.round(r.mi).toLocaleString('en-IN')}</b></td></tr>`).join('')}</tbody></table>`;
    const ru = rules.length ? `<h2>Before you move points</h2>${rules.map(r => `<h3>${esc(r.n)}</h3><ul><li><b>Expiry:</b> ${esc(r.e)}</li>${r.p ? `<li><b>Family:</b> ${esc(r.p)}</li>` : ''}${r.o ? `<li><b>Book for others:</b> ${esc(r.o)}</li>` : ''}</ul><p class="small">Source: ${r.s.map(u => `<a href="${esc(u)}" rel="nofollow noopener" target="_blank">${esc(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>`).join(', ')}, checked Dec 2026.</p>`).join('')}` : '';
    const body = `<section class="hero">${nav(nm)}<h1>Best credit cards for ${esc(nm)}</h1></section><p>Ranked by the ${esc(unit)} that ₹10,000 of everyday in-store spending earns on each card, once its points are moved at the bank's transfer ratio. Category bonuses, monthly caps, fees and yearly transfer limits are left out here; the planner works those out for your own spending.</p>${tb}<p class="small">Ratios as listed by each bank. Banks change ratios and add caps often, so check the bank's page before you move points.</p>${ru}${cta}${more(slug)}`;
    fs.writeFileSync(path.join(bDir, slug + '.html'), page(title + ' | VybeMoney', desc, url, body, ldFor(title, url, list)));
    urls.push(url); lastmod[url] = checked; progLinks.push([slug, 'Best credit card for ' + nm]);
  }
  console.log('programme pages', progLinks.length);
  fs.writeFileSync(path.join(bDir, 'index.html'), page('Best credit card for each spend and trip | VybeMoney', 'Which credit card earns most on Swiggy, Amazon, IRCTC, fuel, bills and trips abroad, from the same data as the VybeMoney card planner.', BB, `<section class="hero"><nav><a href="/credit-cards">Best credit cards</a> · <a href="/creditcardplanner/">Card planner</a></nav><h1>Best credit card for…</h1><p class="bank">One brand or one trip at a time. For the best cards overall by how you spend, see <a href="/credit-cards">Best credit cards in India</a>.</p></section><ul class="list">${all.map(a => `<li><a href="${BB + a[0]}">${esc(a[1])}</a></li>`).join('')}</ul>${progLinks.length ? `<h2>Best card for an airline or hotel programme</h2><ul class="list">${progLinks.map(a => `<li><a href="${BB + a[0]}">${esc(a[1])}</a></li>`).join('')}</ul>` : ''}<p><a href="/creditcardplanner/changes">Card and points changes, by date</a></p>${cta}`));
  urls.push(BB); lastmod[BB] = checked;
  console.log('best pages', all.length);
})();
// 18 Dec (Ankit: "add the features you suggested"): every dated card and points change the planner knows, one page, newest first,
// each with its source. Upcoming changes first, so people can act before they happen.
(() => {
  const today = new Date(Date.now() + 198e5).toISOString().slice(0, 10), url = '/creditcardplanner/changes';
  const extra = [{ d: '2026-05-04', bank: 'Flying Blue', t: 'Air France-KLM Flying Blue moved every member to one 24-month date for all miles; each eligible activity, such as a flight, pushes the whole balance out 24 months.', src: 'https://www.flyingblue.com/en/news/extend-your-flyingblue-miles' }];
  const all = (CHANGES || []).concat(extra).filter(c => c && c.d && c.t);
  const dt = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const li = c => `<li><p><b>${esc(dt(c.d))}</b> · <span class="small">${esc(c.bank)}</span></p><p>${esc(c.t)}</p>${c.src ? `<p class="small">Source: <a href="${esc(c.src)}" rel="nofollow noopener" target="_blank">${esc(host(c.src))}</a></p>` : ''}</li>`;
  const up = all.filter(c => c.d > today).sort((a, b) => a.d.localeCompare(b.d)), past = all.filter(c => c.d <= today).sort((a, b) => b.d.localeCompare(a.d));
  const css = '<style>.chg{list-style:none;padding:0;margin:12px 0 0}.chg li{margin:0 0 12px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel)}.chg li p{margin:4px 0}</style>';
  const body = `${css}<section class="hero"><nav><a href="/creditcardplanner/">Card planner</a> · <a href="/creditcardplanner/best/">Best card for…</a></nav><h1>Card and points changes</h1><p class="bank">Dated changes to Indian credit cards and points programmes, each with its source. ${all.length} changes.</p></section>${up.length ? `<h2>Coming up</h2><ul class="chg">${up.map(li).join('')}</ul>` : ''}${past.length ? `<h2>Already in effect</h2><ul class="chg">${past.map(li).join('')}</ul>` : ''}<p>The planner applies these to your own cards. <a href="/account">Sign in</a> to get a short monthly reminder email that has no figures in it.</p><a class="cta" href="/creditcardplanner/">Check your cards in the planner</a>`;
  fs.writeFileSync(path.join(outDir, '..', 'changes.html'), page('Credit card and points changes in India, by date | VybeMoney', `${up.length} upcoming and ${past.length} recent changes to Indian credit cards and points programmes, newest first, each with its source.`, url, body, { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Card and points changes', url: SITE + url }));
  urls.push(url); lastmod[url] = all.map(c => c.d).filter(d => d <= today).sort().pop() || today;
  console.log('changes page', all.length);
})();
urls.unshift(BASE);
const lm = Object.values(lastmod).sort(); if (lm.length) lastmod[BASE] = lm[lm.length - 1];
// the site's own /sitemap.xml lists these pages (src/data/card-pages.ts)
const tsOut = process.argv[4];
if (tsOut) fs.writeFileSync(tsOut, `// Generated by planner-src/split/gen_cardpages.js from the card planner's data. Do not edit by hand.\n// One static page per card at /creditcardplanner/card/<id> (file <id>.html; listed in the sitemap).\nexport const CARD_PAGE_PATHS: string[] = ${JSON.stringify(urls, null, 1)};\n// Each page's card check date, for the sitemap's lastmod.\nexport const CARD_PAGE_LASTMOD: Record<string, string> = ${JSON.stringify(lastmod, null, 1)};\n`);
console.log('card pages', list.length);
