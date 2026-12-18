(() => {
 "use strict";
 const e = (e, t = document) => t.querySelector(e), t = (e, t = document) => Array.from(t.querySelectorAll(e)), a = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0
 }), s = e => (e <= -.5 ? "−" : "") + "₹" + a.format(Math.round(Math.abs(e))), n = e => (e >= .5 ? "+" : e <= -.5 ? "−" : "") + "₹" + a.format(Math.round(Math.abs(e))), i = e => {
  const t = Math.abs(e), s = e < -.5 ? "−" : "";
  return t >= 1e7 ? s + "₹" + (t / 1e7).toFixed(2).replace(/\.?0+$/, "") + " Cr" : t >= 1e5 ? s + "₹" + (t / 1e5).toFixed(t >= 1e6 ? 1 : 2).replace(/\.?0+$/, "") + "L" : s + "₹" + a.format(Math.round(t));
 }, r = e => {
  let t = (100 * e).toFixed(1).replace(/\.0$/, "");
  return "-0" === t && (t = "0"), (t.startsWith("-") ? "−" + t.slice(1) : t) + "%";
 }, o = e => a.format(Math.round(e)), l = e => String(e ?? "").replace(/[&<>"']/g, (e => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
 }[e]))), c = (e, t) => {
  let a;
  return (...s) => {
   clearTimeout(a), a = setTimeout((() => e(...s)), t);
  };
 }, d = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, p = CARDS.concat(DIRECTORY), u = Object.fromEntries(p.map((e => [ e.id, e ]))), h = Object.fromEntries(CATS.map((e => [ e.id, e ]))), m = {
  HDFC: "https://www.hdfc.bank.in/credit-cards",
  ICICI: "https://www.icici.bank.in/personal-banking/cards/credit-card",
  Axis: "https://www.axis.bank.in/cards/credit-card",
  HSBC: "https://www.hsbc.bank.in/credit-cards",
  Amex: "https://www.americanexpress.com/in/credit-cards/",
  SBI: "https://www.sbicard.com/en/personal/credit-cards.html",
  "IDFC FIRST": "https://www.idfcfirstbank.com/credit-card",
  AU: "https://www.au.bank.in/personal-banking/credit-cards",
  YES: "https://www.yes.bank.in/personal-banking/yes-individual/cards/credit-cards",
  IndusInd: "https://www.indusind.com/in/en/personal/cards/credit-card.html",
  Federal: "https://www.federal.bank.in/credit-cards",
  Kiwi: "https://www.gokiwi.in/",
  RBL: "https://www.rblbank.com/personal-banking/cards/credit-cards",
  Kotak: "https://www.kotak.com/en/personal-banking/cards/credit-cards.html",
  "Standard Chartered": "https://www.sc.com/in/credit-cards/"
 }, b = 1e8;
 function f(e) {
  // audit 13 Dec (#14): accept "Rs 5,000", "INR 5000", "5000/-" and a trailing "." while typing
  let t = String(e ?? "").trim().replace(/^(?:₹|rs\.?|inr)\s*/i, "").replace(/\s/g, "").replace(/\/-$/, "").replace(/\.$/, "");
  const a = /^(\d+(?:\.\d+)?)(k|thousand|l|lakh|lakhs|lac|lacs|cr|crore|crores)$/i.exec(t);
  if (a) {
   const e = {
    k: 1e3,
    thousand: 1e3,
    l: 1e5,
    lakh: 1e5,
    lakhs: 1e5,
    lac: 1e5,
    lacs: 1e5,
    cr: 1e7,
    crore: 1e7,
    crores: 1e7
   }[a[2].toLowerCase()];
   const kv = Math.round(+a[1] * e);
   return kv <= b ? {
    ok: !0,
    value: kv
   } : {
    ok: !1,
    value: 0
   };
  }
  if (!t) return {
   ok: !0,
   value: 0
  };
  t.startsWith("+") && (t = t.slice(1));
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3})(?:\.\d{1,2})?$/.test(t)) return {
   ok: !1,
   value: 0
  };
  const s = Number(t.replace(/,/g, ""));
  return Number.isFinite(s) && s <= b ? {
   ok: !0,
   value: s
  } : {
   ok: !1,
   value: 0
  };
 }
 const v = e => {
  const t = f(e);
  return t.ok ? t.value : 0;
 }, y = new Set, g = "four-card-ledger.v1", $ = (e, st) => {
  if ("easy" === e) {
   const t0 = $("simple"), E = {}, R = "undefined" != typeof REDEEM ? REDEEM : {}, NT = /(voucher|catalog|statement|cash|gift card|product|apple|tanishq|titan|gold collection|fuel|brands|phonepe|rewards redemption|miles redemption)/i;
   for (const c in CUR) {
    const rows = (R[c] || []).filter((r => +r[2] > 0 && NT.test(r[0])));
    E[c] = rows.length ? Math.max(...rows.map((r => +r[2]))) : t0[c];
   }
   return E;
  }
  const t = {}, a = {}, n = {};
  for (const e in CUR) t[e] = CUR[e].simple, n[e] = CUR[e].savvy;
  Object.assign(t, {
   hdfcRG: .65,
   axisRP: .2,
   axisM: .2,
   axisEM: 1,
   axisHZ: 1,
   axisOL: 1,
   hsbcPL: .25,
   jewel: .2
  });
  if ("simple" !== e && "accor" !== e && "savvy" !== e) return t;
  const i = Object.assign({}, ...Object.keys(CUR).map((e => ({
   [e]: CUR[e].simple
  }))), {
   hsbc: 2,
   axisPR: 10,
   axisBP: 1.6,
   hsbcPL: 1,
   hdfcRG: 1,
   axisEM: 1,
   sbiTC: 1,
   equitas: 1
  });
  Object.assign(n, {
   sbiTC: 1.2,
   equitas: 1
  });
  for (const e in CUR) a[e] = Math.max(t[e], i[e]), n[e] = Math.max(n[e], a[e]);
  let acc = !1;
  try { const s0 = st || k; acc = !!(s0 && s0.stays && s0.stays.accor); } catch (x) { acc = !!(st && st.stays && st.stays.accor); }
  // E6 (Ankit, 12 Dec): Accor counts only when "I stay at Accor hotels" is ticked; Business values HSBC at the airline route (1:1, about ₹1.60)
  return "accor" === e ? (acc ? a : Object.assign({}, a, { hsbc: 1.4, axisPR: Math.max(t.axisPR || 1, 1), axisBP: 1.12, hsbcPL: .7, hdfcRG: t.hdfcRG })) : "savvy" === e ? (acc ? n : Object.assign({}, n, { hsbc: 1.6, axisPR: Math.max(t.axisPR || 1, 1), axisBP: 1.28, hsbcPL: .8 })) : t;
 }, w = () => ({
  v: 8,
  spend: Object.fromEntries(CATS.map((e => [ e.id, 0 ]))),
  preset: null,
  askSeen: 0,
  held: [],
  find: "",
  bank: "All",
  pvMore: !1,
  name: "",
  gates: {
   hdfc: !1,
   icici: !1,
   hsbcPremier: !1,
   axisBurgundy: !1,
   axisBurgPvt: !1,
   axisInvite: !1,
   indusPioneer: !1,
   business: !1
  },
  // 9 Dec: gates switched on from the eligibility answers (gateAuto) and switches the person set by hand (gateUser)
  gateAuto: {},
  gateUser: {},
  gateSig: "",
  noCard: 0,
  alSeen: "",
  instNo: 0,
  syncNo: 0,
  useChosen: 0,
  payChecked: 0,
  acc2: 1,
  ia2: 1,
  mode: "around",
  max: 3, // audit 13 Dec (#8): new visitors start at 3 cards; each new card is a credit enquiry
  maxSet: 0,
  val: "easy",
  pv: $("easy"),
  pump: "hpcl",
  jewelBrand: "unknown",
  prime: !0,
  hdfcRel: !1,
  trips: [], // U6 (13 Dec): saved trip guides (country ids)
  icicinb: 0, // P4 (13 Dec): set when the visitor says they bank with ICICI (iShop NetBanking cashback)
  catX: "grocery",
  catF: "all",
  catAll: !1,
  onb: !1,
  spMode: "quick",
  theme: "system",
  per: "m",
  ltf: {},
  stays: {},
  pick: {},
  sub: {
   travel: "country",
   plan: "build",
   pay: "merchant"
  },
  proSeen: 0,
  proGlow: 0,
  elig: {
   work: "",
   inc: "",
   rel: "",
   city: "",
   score: ""
  },
  eligSeen: 0,
  wzAuto: 0,
  inc: null,
  guide: "",
  cmp: [],
  useF: "",
  live: {
   from: "",
   to: "",
   date: "",
   ret: "",
   cabin: "economy",
   adults: 1
  },
  pay: {
   q: "",
   key: "",
   cat: "offline",
   amt: 5e3,
   fxSpend: 1e5,
   fxCash: 4e4,
   fxN: 2,
   grp: "all",
   view: "best",
   recent: []
  },
  use: "portal",
  pvTouched: 0,
  accorOff: !1,
  accent: "emerald", // OQ21 (13 Dec): new visitors start on Emerald to match the main site; a saved choice (even Gold) is kept
  coach: 0,
  whyHide: 0,
  bal: {},
  prog: {},
  opts: {},
  mode2: "",
  ux: "",
  feeCap: 0,
  recentQ: [],
  monthSeen: "",
  ts: 0,
  seenAt: "",
  cSort: "bank",
  scen: [],
  sample: 0,
  trkF: "all",
  perAsk: 0,
  cmpView: "",
  checks: {},
  route: {
   g: "All",
   open: "hotels"
  },
  cy: {},
  exp: {},
  want: "",
  trip: {
   flights: 12e4,
   hotels: 9e4,
   intl: 15e4,
   cash: 0,
   nights: 5
  },
  xf: {
   src: "",
   amt: 5e4,
   partner: 0
  },
  fly: {
   dest: "europe",
   fare: 25e4,
   tax: 15e3
  },
  stay: {
   rate: 12e3,
   nights: 2,
   ppv: 2,
   mcash: 25e3,
   mpts: 4e4
  },
  off: Object.assign({}, OFFER_PRESETS[0], {
   pv: 1
  }),
  acc: {
   portal: "smartbuy",
   v: null
  },
  bills: {},
  mo: {},
  xcards: [],
  vouch: [],
  al: {},
  duo: {
   accor: !0,
   biz: !0
  },
  tp: null,
  lf: null,
  cnet: {},
  ctry: null,
  cg: null
 });
 let k = function() {
  const e = w();
  let t = null;
  try {
   t = JSON.parse(localStorage.getItem(g) || "null");
  } catch (e) {
   t = null;
  }
  if (!t || "object" != typeof t) return e;
  for (const a in e) void 0 !== t[a] && null !== t[a] && (e[a] && "object" == typeof e[a] && !Array.isArray(e[a]) ? e[a] = Object.assign(e[a], t[a]) : e[a] = t[a]);
  e.opts && e.opts.direct && (e.opts.direct = !1);
  e.held = [ ...new Set((Array.isArray(e.held) ? e.held : []).filter((e => u[e] && !u[e].directoryOnly))) ];
  e.trips = (Array.isArray(e.trips) ? e.trips : []).filter((x => "string" == typeof x && /^[a-z0-9-]{2,20}$/.test(x))).slice(0, 8), e.icicinb = e.icicinb ? 1 : 0;
  if (e.elig && 2 !== e.elig.v) {
   // version 2 widened the income bands; "0" used to mean under ₹12 lakh
   "0" === e.elig.inc && (e.elig.inc = "");
   const m = { stu: [ "stu", "" ], ret: [ "ret", "" ], lt50: [ "", "3" ], mid: [ "", "6" ], hi: [ "", "18" ] }[e.inc];
   m && (e.elig.work || (e.elig.work = m[0]), "" === e.elig.inc && m[1] && (e.elig.inc = m[1])), e.inc = null, e.elig.v = 2;
  }
  for (const t in e.pick) h[t] && u[e.pick[t]] && !u[e.pick[t]].directoryOnly || delete e.pick[t];
  [ "track", "points", "benefits", "guide", "transfer", "fly", "stay", "lounge", "country" ].includes(e.sub.travel) || (e.sub.travel = "points"), 
  e.bills && "object" == typeof e.bills && !Array.isArray(e.bills) || (e.bills = {});
  for (const t in e.bills) {
   const a = e.bills[t];
   a && "object" == typeof a ? ([ "st", "due", "fm" ].forEach((e => {
    const t = Math.round(+a[e] || 0);
    t >= 1 && t <= ("fm" === e ? 12 : 31) ? a[e] = t : delete a[e];
   })), /^\d{4}$/.test(a.l4 || "") || delete a.l4, a.paid && !/^\d{4}-\d{2}-\d{2}$/.test(a.paid) && delete a.paid, 
   a.auto = !!a.auto) : delete e.bills[t];
  }
  e.xcards = (Array.isArray(e.xcards) ? e.xcards : []).filter((e => e && /^x[a-z0-9]{1,10}$/.test(e.id) && "string" == typeof e.name)).map((e => ({
   id: e.id,
   name: e.name.slice(0, 40)
  }))).slice(0, 20), e.vouch = (Array.isArray(e.vouch) ? e.vouch : []).filter((e => e && "object" == typeof e && "string" == typeof e.id)).map((e => ({
   id: e.id.slice(0, 12),
   card: String(e.card || "").slice(0, 40),
   item: String(e.item || "").slice(0, 80),
   type: [ "Voucher", "Free night", "Points", "Buy one get one", "Other" ].includes(e.type) ? e.type : "Voucher",
   partner: String(e.partner || "").slice(0, 40),
   pts: Math.max(0, Math.min(1e9, +e.pts || 0)),
   val: Math.max(0, Math.min(1e9, +e.val || 0)),
   exp: /^\d{4}-\d{2}-\d{2}$/.test(e.exp || "") ? e.exp : "",
   fee: Math.max(0, Math.min(1e8, +e.fee || 0)),
   used: !!e.used
  }))).slice(0, 300), e.al && "object" == typeof e.al || (e.al = {}), "lounge" === e.sub.travel && (e.sub.travel = "benefits"), 
  [ "build", "apply", "route", "compare", "accelerate", "implement", "cguide" ].includes(e.sub.plan) || (e.sub.plan = "build"), 
  [ "travel", "plan", "pay" ].forEach((t => {
   const a = {
    transfer: "guide",
    apply: "build",
    offers: "deals",
    abroad: "trip"
   }[e.sub[t]];
   a && (e.sub[t] = a);
  })), [ "quick", "detail" ].includes(t.spMode) || (e.spMode = !t.preset && CATS.some((t => !BUCKET_OF[t.id] && +(e.spend || {})[t.id] > 0)) ? "detail" : "quick");
  for (const t in e.cy) {
   const a = e.cy[t];
   u[t] && a && "object" == typeof a ? (a.m = Math.min(12, Math.max(0, Math.round(+a.m || 0))), 
   a.spent = Math.max(0, Math.min(1e9, +a.spent || 0))) : delete e.cy[t];
  }
  for (const t in e.exp) "string" == typeof e.exp[t] && /^\d{4}-\d{2}-\d{2}$/.test(e.exp[t]) || delete e.exp[t];
  "string" != typeof e.want && (e.want = ""), [ "flights", "hotels", "intl", "cash", "nights" ].forEach((t => {
   e.trip[t] = Math.max(0, Math.min(1e8, +e.trip[t] || 0));
  })), e.max = Math.max(2, Math.min(7, Math.round(+e.max || 5))), t.maxSet || 4 !== e.max || (e.max = 5), 
  Array.isArray(e.cmp) || (e.cmp = []), e.cmp = e.cmp.filter((e => u[e] && !u[e].directoryOnly)).slice(0, 3), 
  [ "ltf", "fx0", "lounge", "miles", "cash", "fuel", "upi", "biz" ].includes(e.useF) || (e.useF = ""), 
  [ "merchant", "oneoff", "trip", "abroad", "tricks", "cats", "deals", "offers" ].includes(e.sub.pay) || (e.sub.pay = "merchant"), 
  "string" != typeof e.pay.q && (e.pay.q = ""), [ "from", "to", "date", "ret", "cabin" ].forEach((t => {
   "string" != typeof e.live[t] && (e.live[t] = w().live[t]);
  })), [ "economy", "premium_economy", "business", "first" ].includes(e.live.cabin) || (e.live.cabin = "business"), 
  e.live.adults = Math.min(6, Math.max(1, Math.round(+e.live.adults || 1))), MERCHANTS.some((t => t[0] === e.pay.key)) || (e.pay.key = ""), 
  h[e.pay.cat] || (e.pay.cat = "offline"), e.pay.recent = (Array.isArray(e.pay.recent) ? e.pay.recent : []).filter((e => MERCHANTS.some((t => t[0] === e)))).slice(0, 6), 
  MER_GROUPS.some((t => t[0] === e.pay.grp)) || (e.pay.grp = "all"), [ "best", "direct", "upi" ].includes(e.pay.view) || (e.pay.view = "best"), 
  [ "amt", "fxSpend", "fxCash", "fxN" ].forEach((t => {
   const a = +e.pay[t];
   e.pay[t] = isFinite(a) && a >= 0 && a <= b ? a : w().pay[t];
  }));
  const a = t.pv && "object" == typeof t.pv ? t.pv : {};
  for (const t in CUR) null == a[t] && (e.pv[t] = CUR[t]["savvy" === e.val ? "savvy" : "simple"]);
  e.bal && +e.bal.hdfc > 0 && null == e.bal.hdfcBB && e.held.includes("bizblack") && !e.held.some((e => "infinia" === e || "dcb" === e)) && (e.bal.hdfcBB = e.bal.hdfc, delete e.bal.hdfc);
  e.bal && +e.bal.axisRP > 0 && null == e.bal.axisBP && e.held.includes("burgprivate") && !e.held.includes("m4b") && (e.bal.axisBP = e.bal.axisRP, delete e.bal.axisRP);
  e.bal && +e.bal.amex > 0 && null == e.bal.amexMRCC && e.held.includes("amexmrcc") && !e.held.includes("amexgold") && (e.bal.amexMRCC = e.bal.amex, delete e.bal.amex);
  e.bal && +e.bal.amex > 0 && null == e.bal.amexPC && e.held.includes("amexplat") && !e.held.some((e => "amexpt" === e || "amexmrcc" === e || "amexgold" === e)) && (e.bal.amexPC = e.bal.amex, delete e.bal.amex);
  e.bal && +e.bal.amex > 0 && null == e.bal.amexPT && e.held.includes("amexpt") && !e.held.some((e => "amexplat" === e || "amexmrcc" === e || "amexgold" === e)) && (e.bal.amexPT = e.bal.amex, delete e.bal.amex);
  e.bal && +e.bal.idfc > 0 && null == e.bal.idfcStd && !e.held.includes("mayura") && e.held.some((e => "idfcselect" === e || "idfcwow" === e)) && (e.bal.idfcStd = e.bal.idfc, delete e.bal.idfc);
  t.acc2 || (e.stays = Object.assign({}, e.stays, { accor: !1 }), e.accorOff = !0), e.acc2 = 1, e.opts = e.opts || {}, DUAL_NET.forEach((id => { e.opts["rupay_" + id] = !!(e.cnet && "rupay" === e.cnet[id]); })), t.ia2 || (e.sub && (e.sub.travel = "country")), e.ia2 = 1, /* IA2 (Ankit, 12 Dec): Travel opens on planning a trip, once */ e.accorOff = !(e.stays || {}).accor, e.pvTouched || ("both" === e.use || "air" === e.use ? e.pv = $("savvy", e) : "accor" === e.use ? e.pv = $("accor", e) : (e.val = "easy", e.pv = $("easy")));
  return "string" != typeof e.name && (e.name = ""), [ "unknown", "tanishq", "mia", "other", "scheme" ].includes(e.jewelBrand) || (e.jewelBrand = "unknown"), 
  t.v >= 7 || (e.per = "m"), [ "", "easy", "expert" ].includes(e.mode2) || (e.mode2 = ""), 
  e.ux = "everyday", e.feeCap = Math.max(0, Math.min(1e5, +e.feeCap || 0)), 
  t.v >= 8 || "pro" !== t.preset || !CATS.every((e => (+(t.spend || {})[e.id] || 0) === (PRESETS.pro.s[e.id] || 0))) || (e.spend = Object.fromEntries(CATS.map((e => [ e.id, 0 ]))), 
  e.preset = null), e.v = 8, e;
 }();
 const x = () => {
  // Release S2: once the account copy has replaced this browser's plan and the page is reloading, the planner must not
  // write its older copy back on the way out (it did when the planner had started before the account was checked)
  if (window.VM_HOLD_SAVE) return;
  try {
   // F-24: keep every saved spend a number between ₹0 and ₹50 lakh a month
   k.spend && "object" == typeof k.spend && Object.keys(k.spend).forEach((e => {
    const t = +k.spend[e];
    k.spend[e] = isFinite(t) ? Math.max(0, Math.min(5e6, t)) : 0;
   }));
   localStorage.setItem(g, JSON.stringify(k));
  } catch (e) {}
 };
 window.addEventListener("pagehide", (() => {
  k.seenNext && (k.seenAt = k.seenNext, delete k.seenNext, x());
 }));
 const S = c(x, 300), A = {
  cards: "M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5zM3 10h18M7 15h3",
  wallet: "M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3M4 7.5V17a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5zM16 13.5h1.5",
  calendar: "M4.5 6.5h15v13h-15zM4.5 10.5h15M8.5 4v4M15.5 4v4M8 14h2.5M13.5 14H16M8 17h2.5",
  chart: "M4.5 19.5h15M7 16.5v-5M11 16.5V8M15 16.5v-3.5M19 16.5V6",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z",
  refresh: "M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1M17.5 3.5v3.4h-3.4M6.5 20.5v-3.4h3.4",
  arrows: "M4.5 8.5h13l-3.5-3.5M19.5 15.5h-13l3.5 3.5",
  bolt: "M13 2.5 5 13.5h6l-1 8 8-11h-6z",
  lounge: "M7 4.5 8.5 12H17a1.5 1.5 0 0 1 1.5 1.5V15H7.2M8.5 12 7 15M7 15l-1 5M17.5 15l1 5M10 8.5h6",
  compare: "M5 19.5V9M10 19.5V4.5M14 19.5v-8M19 19.5V7M3.5 19.5h17",
  tag: "M3.5 12.2V4.5h7.7l9.3 9.3-7.7 7.7zM8 8.5h.01",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z",
  flights: "M12 2.8c.8 0 1.3.9 1.3 2v5.1l7.2 4.2v1.8l-7.2-2.2v4.6l2.2 1.7v1.4L12 20.6l-3.5.8V20l2.2-1.7v-4.6l-7.2 2.2v-1.8l7.2-4.2V4.8c0-1.1.5-2 1.3-2z",
  hotels: "M3 18.5V6.5M3 14h18v4.5M21 14v-1.5A3.5 3.5 0 0 0 17.5 9H11v5M7 12.2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  intl: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3.3 9.5h17.4M3.3 14.5h17.4M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z",
  amazon: "M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5 12 12l8.5-4.5M12 12v9M7.7 5.3l8.6 4.5",
  flipkart: "M5 8.5h14l-1.1 11.3a1.5 1.5 0 0 1-1.5 1.2H7.6a1.5 1.5 0 0 1-1.5-1.2zM9 8.5V7a3 3 0 0 1 6 0v1.5",
  online: "M3.5 12.4V5A1.5 1.5 0 0 1 5 3.5h7.4l8.4 8.4a1.4 1.4 0 0 1 0 2l-6.9 6.9a1.4 1.4 0 0 1-2 0zM8.2 8.2h.01",
  electronics: "M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5V15H5zM2.5 18.5h19",
  swiggy: "M6 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 18.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 16.5h6.5l2.6-6.5H19M14.5 7.5h2.8l-.4 2.5M3 9h6.5v5.5H4.8",
  zomato: "M3.5 12h17a8.5 8.5 0 0 1-17 0zM8.5 21h7M13 8.5l7.5-4.5M15.5 9.5l5.5-2.5",
  dining: "M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17.5 21V3c-2.3 1.3-3.3 3.6-3.3 6.4V13h3.3",
  grocery: "M3 10h18l-1.8 9.2a1.5 1.5 0 0 1-1.5 1.3H6.3a1.5 1.5 0 0 1-1.5-1.3zM7.5 10l3.3-6M16.5 10l-3.3-6M9 14v3M12 14v3M15 14v3",
  utilities: "M13 2.5 5 13.5h6l-1 8 8-11h-6z",
  telecom: "M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2",
  insurance: "M12 2.8 19.5 6v5.5c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7V6zM8.8 12l2.2 2.2 4.2-4.4",
  education: "M2.5 9 12 4.5 21.5 9 12 13.5zM6.5 11v4.6c1.5 1.5 3.4 2.2 5.5 2.2s4-.7 5.5-2.2V11M21.5 9v5",
  fuel: "M4.5 20.5V5A1.5 1.5 0 0 1 6 3.5h7A1.5 1.5 0 0 1 14.5 5v15.5M3 20.5h13M7 8h5M14.5 10h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V9l-3-3",
  upi: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM18 14h2v2.5M14 18.5V20h2.5M18.5 18.5H20V20",
  offline: "M4.5 10v10h15V10M3 4.5h18l-1.2 4.2a2.4 2.4 0 0 1-4.6 0 2.4 2.4 0 0 1-4.4 0 2.4 2.4 0 0 1-4.4 0 2.4 2.4 0 0 1-4.6 0zM9.5 20v-5h5v5",
  govt: "M3 9.5 12 4l9 5.5zM5.5 9.5v8M9.8 9.5v8M14.2 9.5v8M18.5 9.5v8M3 20.5h18M4 17.5h16",
  jewel: "M6.5 4h11l3.5 5-9 11L3 9zM3 9h18M9.5 4 8 9l4 11 4-11-1.5-5",
  rent: "M8 14.5a4 4 0 1 1 3.9-4.9H21v3h-2v2h-3v-2h-4.1A4 4 0 0 1 8 14.5zM8 10.5v.01",
  search: "M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM16 16l5 5",
  chev: "M6.5 9.5 12 15l5.5-5.5",
  bell: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2 2 0 0 0 4 0",
  chat: "M4 5.5h16v10H9l-4 3.5v-3.5H4zM8 9.5h8M8 12.5h5",
  chevR: "M9.5 6l6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
  check: "M5 12.5l4.5 4.5L19 7.5",
  plus: "M12 5v14M5 12h14",
  gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1zm0 0c1.5-3 5-3 5-1s-3 1-5 1z",
  cash: "M3 7h18v10H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 10v4M18 10v4",
  portal: "M4 5h16v14H4zM4 9h16M8 13h3M8 16h6",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v10M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5.5M12 7.6v.01",
  swap: "M4 8h13l-3.5-3.5M20 16H7l3.5 3.5",
  plane2: "M3 15.5 21 8M8.5 13.2 6 7.5l2-.7 4.8 4.5M13 11.3l1.6 6.4-2 .8-3.2-5.7",
  car: "M4 15.5V12l2-4.5h12l2 4.5v3.5M4 15.5h16M6.5 18.5v-3M17.5 18.5v-3M7 12h10"
 }, M = (e, t) => `<svg class="i${t ? " " + t : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${A[e] || A.offline}"/></svg>`, E = {
  flights: "Flights",
  hotels: "Hotels",
  rail: "Train / rail",
  intl: "Abroad",
  amazon: "Amazon",
  flipkart: "Flipkart",
  online: "Online",
  electronics: "Gadgets",
  samsung: "Samsung web",
  samsungStore: "Samsung store",
  swiggy: "Swiggy",
  zomato: "Zomato",
  dining: "Dining",
  grocery: "Groceries",
  utilities: "Bills",
  telecom: "Mobile",
  insurance: "Insurance",
  ppInsurance: "PP insurance",
  ppUtilities: "PP bills",
  education: "Education",
  fuel: "Fuel",
  upi: "UPI",
  phonepe: "PhonePe",
  offline: "Everyday",
  govt: "Tax",
  jewel: "Jewellery",
  rent: "Rent",
  car: "Car"
 };
 const C = {};
 function T(e) {
  if (!C[e]) {
   const t = document.createElement("div");
   t.className = "guil", t.setAttribute("aria-hidden", "true"), t.innerHTML = function(e, t, a, s, n, i, r) {
    const o = e / 2;
    let l = "";
    for (let i = 0; i < t; i++) {
     const c = e * (r || .2) + i * (.26 * e / t), d = .35 * i;
     for (let e = 0; e <= n; e++) {
      const t = e / n * Math.PI * 2, i = c + s * Math.sin(a * t + d) + .35 * s * Math.sin(3 * a * t - d);
      l += (e ? "L" : "M") + (o + i * Math.cos(t)).toFixed(1) + " " + (o + i * Math.sin(t)).toFixed(1);
     }
    }
    return `<svg viewBox="0 0 ${e} ${e}" aria-hidden="true" focusable="false"><path d="${l}" fill="none" stroke="currentColor" stroke-width="${i}" stroke-linejoin="round"/></svg>`;
   }(760, 14, 7, 26, 200, .7, .18), C[e] = t;
  }
  return C[e];
 }
 const I = '<svg class="cc-chip" viewBox="0 0 30 22" aria-hidden="true"><rect x=".5" y=".5" width="29" height="21" rx="4" fill="#d9c58f" fill-opacity=".86" stroke="#8a7440" stroke-opacity=".6"/><path d="M10 1v20M20 1v20M1 8h9M20 8h9M1 14h9M20 14h9" stroke="#8a7440" stroke-opacity=".55" fill="none"/></svg>', j = I.replace('class="cc-chip"', 'class="a-chip"'), L = {
  "Standard Chartered": [ "#0473EA", "SC" ],
  AU: [ "#6D2077", "AU" ],
  Kotak: [ "#ED1C24", "KOTAK" ],
  HDFC: [ "#004C8F", "HDFC" ],
  ICICI: [ "#AE282E", "ICICI" ],
  HSBC: [ "#DB0011", "HSBC" ],
  Axis: [ "#97144D", "AXIS" ],
  Amex: [ "#016FD0", "AMEX" ],
  SBI: [ "#2D4CA5", "SBI" ],
  IndusInd: [ "#8C2332", "IIB" ],
  "IDFC FIRST": [ "#9C1D26", "IDFC" ],
  YES: [ "#0060AF", "YES" ],
  RBL: [ "#21409A", "RBL" ],
  Federal: [ "#1B4C9B", "FED" ],
  Kiwi: [ "#1F7A4D", "KIWI" ],
  AU: [ "#742b7a", "AU" ],
  Kotak: [ "#bd1732", "KOTAK" ],
  "Standard Chartered": [ "#007a53", "SC" ]
 }, B = e => {
  if (!e) return "";
  const t = L[e] || [ "#5b5566", String(e).slice(0, 4).toUpperCase() ];
  return `<span class="bk" style="--bk:${t[0]}" title="${l(e)}">${l(t[1])}</span>`;
 }, R = {
  Travel: "#0E9F9A",
  Shopping: "#D9468B",
  Food: "#E8731C",
  Bills: "#2F7BD6",
  Everyday: "#7A6AD8",
  Business: "#5B6B7F"
 }, O = {
  fuel: "#C98A0B"
 }, F = {
  abroad: "#2F7BD6",
  shop: "#D9468B",
  food: "#E8731C",
  bills: "#2F7BD6",
  travel: "#0E9F9A",
  fuel: "#C98A0B",
  other: "#7A6AD8"
 }, _ = {
  shop: "online",
  food: "grocery",
  bills: "utilities",
  travel: "flights",
  fuel: "fuel",
  other: "offline"
 }, P = e => O[e] || (h[e] ? R[h[e].g] : "") || "#7A6AD8", N = (e, t) => `<span class="ci" style="--ci:${t}" aria-hidden="true">${M(e)}</span>`, CI = new Set(["ace", "airtelaxis", "amazonpay", "bobcashback", "idfcwealth", "kotakcbplus", "amexgold", "amexmrcc", "amexplat", "amexpr", "amexpt", "atlas", "auixigo", "aurum", "aviosind", "axiscash", "axisiocl", "axisioilprem", "axisneo", "bizblack", "bizgrow", "bizpower", "bobetihad", "bpclsbi", "burgprivate", "dcb", "eazydiner", "emeralde", "epm", "eterna", "eternalsbi", "flipkartaxis", "flipkartsbi", "hdfcfreedom", "horizon", "hsbcplat", "icicicoral", "icicihpcl", "icicimmt", "icicirubyx", "icicisapphiro", "idfcselect", "idfcwow", "infinia", "iochdfc", "irctcsbi", "jupiteredge", "krisflyersbi", "liveplus", "magnus", "marquee", "marriott", "mayura", "millennia", "myzone", "octane", "paytmselect", "phonepeblack", "phonepepurple", "phonepeultimo", "phonepeuno", "pioneerheritage", "powermiles", "powerplus", "premier", "rblsafari", "rblsafarilite", "regalia", "relianceprime", "reserve", "rupaycb", "samsungaxissig", "sbicb", "sbielite", "sbimiles", "sbimileselite", "sbimilesprime", "sbiprime", "scultimate", "simplyclick", "simplysave", "smartsc", "solitaire", "swiggy", "swiggyblck", "swiggyornge", "tataneu", "tataneusbi", "timesblack", "titansbi", "travelone", "zenithplus"]), VERT = new Set([ "sbicb", "liveplus", "travelone", "premier", "rupaycb", "hsbcplat" ]), CIU = e => "/creditcardplanner/cards/" + e + ".webp?v=" + ({ sbicb: 3, liveplus: 3, travelone: 3, premier: 3, rupaycb: 3, hsbcplat: 3 }[e] || 2), D = (e, t) => CI.has(e.id) ? `<span class="art img${VERT.has(e.id) ? " vert" : ""}" style="--a:${e.a};--b:${e.b}"><img src="${CIU(e.id)}" alt="" aria-hidden="true" loading="lazy" decoding="async" width="640" height="404"><span class="vh">${l(e.short)}</span>${t ? `<span class="a-x">${l(t)}</span>` : ""}</span>` : `<span class="art${(e => /Metal|Infinia|Magnus|Reserve|Olympus|Emeralde|Times Black|Platinum Charge|Burgundy|Marquee|Mayura|Premier/.test(e.name))(e) ? " metal" : ""}" style="--a:${e.a};--b:${e.b}"><span class="a-bank">${B(e.bank)}</span>${j}<svg class="a-nfc" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8.5a5 5 0 0 1 0 7M11.5 6a8.5 8.5 0 0 1 0 12M15 3.5a12 12 0 0 1 0 17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span class="a-nm">${l(e.short)}</span>${t ? `<span class="a-x">${l(t)}</span>` : ""}</span>`, H = e => (CI.has(e.id) ? `<span class="sw img" style="--ci:url(${CIU(e.id)})" aria-hidden="true"></span>` : `<span class="sw" style="--a:${e.a};--b:${e.b}" aria-hidden="true"></span>`) + B(e.bank);
 let z = 0;
 const G = {
  me: {
   sky: [ "#1E1430", "#8C4A55", "#E7A867" ],
   sun: [ 212, 126, 24, "#F6D395" ],
   layers: [ [ "M0 136 C60 118 110 130 160 124 S262 110 320 122 V200 H0Z", "#6B3D3A" ], [ "M0 156 C70 138 130 158 190 146 S282 138 320 148 V200 H0Z", "#472829" ], [ "M0 176 C80 160 150 182 220 170 S300 166 320 172 V200 H0Z", "#24161C" ] ],
   extra: '<path d="M28 136V104h5v32M38 136V92h6v44M49 136V110h4v26M57 136V98h7v38M69 136V114h4v22" fill="#5A3434"/><path d="M66 36a11 11 0 1 0 7 19.5 9 9 0 1 1-7-19.5z" fill="#F3E3C2" opacity=".85"/>'
  },
  sea: {
   sky: [ "#0D1C31", "#23566A", "#E3A77A" ],
   sun: [ 160, 140, 30, "#F2C08A" ],
   layers: [ [ "M0 120h18v-34h14v34h10V70h16v50h8V96h18v24h12V60l10-8 10 8v60h14V84h16v36h10V100h16v20h14V76h12v44h16V92h18v28h20V200H0Z", "#16293A" ], [ "M0 150 H320 V200 H0Z", "#0A1724" ] ],
   extra: '<path d="M10 160h60M90 168h80M200 160h90M40 176h120M180 184h110" stroke="#E3A77A" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/><g fill="#F2C98F" opacity=".7"><circle cx="65" cy="80" r="1.2"/><circle cx="65" cy="92" r="1.2"/><circle cx="130" cy="72" r="1.2"/><circle cx="135" cy="88" r="1.2"/><circle cx="222" cy="100" r="1.2"/><circle cx="270" cy="96" r="1.2"/></g>'
  },
  japan: {
   sky: [ "#1B1C38", "#8B5576", "#F2BFA0" ],
   sun: [ 238, 64, 30, "#EE8F6E" ],
   layers: [ [ "M30 152 L150 58 C156 53 164 53 170 58 L292 152Z", "#3B2C4A" ], [ "M0 150 C80 140 160 156 320 146 V200 H0Z", "#24193A" ], [ "M0 172 C90 164 200 178 320 168 V200 H0Z", "#160F26" ] ],
   extra: '<path d="M128 75 L150 58 C156 53 164 53 170 58 L193 76 C183 72 177 80 169 74 C161 80 153 72 146 78 C139 72 135 80 128 75Z" fill="#F1E4E4"/><path d="M40 162h50M120 166h70M220 160h60M70 182h90M190 186h90" stroke="#F2BFA0" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>'
  },
  hk: {
   sky: [ "#0A1230", "#2E2A62", "#A86A86" ],
   sun: null,
   layers: [ [ "M0 126h12V82h10v44h8V60h12v66h6V92h14v34h10V48h12v78h8V70h16v56h6V88h12v38h10V56h10v70h8V80h14v46h8V64h12v62h10V90h12v36h12V74h10v52h12V100h10v26h16V200H0Z", "#141A3A" ], [ "M0 146 H320 V200 H0Z", "#0A0F24" ] ],
   extra: '<g stroke="#F2C98F" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"><path d="M18 156v14M50 154v22M84 158v12M112 152v24M150 156v16M186 154v20M222 158v12M258 152v24M292 156v14"/></g><g fill="#F2C98F" opacity=".75"><circle cx="45" cy="74" r="1.1"/><circle cx="96" cy="60" r="1.1"/><circle cx="102" cy="84" r="1.1"/><circle cx="160" cy="70" r="1.1"/><circle cx="215" cy="78" r="1.1"/><circle cx="262" cy="96" r="1.1"/><circle cx="140" cy="100" r="1.1"/></g>'
  },
  europe: {
   sky: [ "#121C38", "#4D5F8E", "#E6B07A" ],
   sun: [ 70, 118, 22, "#F3C98E" ],
   layers: [ [ "M0 132h20v-22l8-12 8 12v22h14V96l6-14 6 14v36h18v-16a12 12 0 0 1 24 0v16h12V84h4V60l4-8 4 8v24h4v48h16v-26h22v26h12v-34l10-10 10 10v34h16v-20h18v20h22v-30l8-14 8 14v30h16V200H0Z", "#1E2742" ], [ "M0 160 C70 150 150 166 230 156 S300 152 320 156 V200 H0Z", "#141B30" ] ],
   extra: ""
  },
  maldives: {
   sky: [ "#0D3A52", "#2C8BA3", "#F4D5A3" ],
   sun: [ 250, 112, 20, "#FBE3B4" ],
   layers: [ [ "M0 124 H320 V200 H0Z", "#0F5E73" ], [ "M0 158 C80 150 200 164 320 154 V200 H0Z", "#0A3446" ] ],
   extra: '<g fill="#0B2733"><path d="M120 118l10-8 10 8zM146 118l10-8 10 8zM172 118l10-8 10 8zM198 118l10-8 10 8z"/><path d="M122 118h16v8h-16zM148 118h16v8h-16zM174 118h16v8h-16zM200 118h16v8h-16z"/></g><path d="M110 127h120M126 127v9M152 127v9M178 127v9M204 127v9" stroke="#0B2733" stroke-width="1.6"/><path d="M40 168 C44 140 50 116 62 96" stroke="#0B2733" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M62 96c-14-4-26 2-32 10M62 96c-6-12-18-16-28-14M62 96c4-12 16-18 28-16M62 96c12-2 24 6 28 16M62 96c0 10 -4 20-10 26" stroke="#0B2733" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M150 170h70M100 182h90M230 178h60" stroke="#F4D5A3" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>'
  },
  aus: {
   sky: [ "#24122C", "#A9473A", "#F1A85E" ],
   sun: [ 240, 92, 22, "#F8CC86" ],
   layers: [ [ "M56 150 C66 128 88 118 128 116 L198 114 C236 114 262 124 278 150Z", "#6A2A22" ], [ "M0 148 H320 V200 H0Z", "#3A1714" ], [ "M0 170 C90 162 200 176 320 166 V200 H0Z", "#24100E" ] ],
   extra: '<path d="M90 128c20-3 50-4 80-4M110 138c30-2 70-2 110 0" stroke="#4A1C17" stroke-width="1.4" fill="none"/>'
  },
  usa: {
   sky: [ "#0C1124", "#29386A", "#D68A68" ],
   sun: null,
   layers: [ [ "M0 130h16V96h12v34h10V70h14v60h8V86h12v44h10V40l6-14 6 14v90h10V78h16v52h10V92h14v38h12V60h12v70h10V100h12v30h14V84h12v46h12V104h14v26h16V200H0Z", "#151C36" ], [ "M0 152 H320 V200 H0Z", "#0B1022" ] ],
   extra: '<g fill="#F2C98F" opacity=".7"><circle cx="70" cy="80" r="1.1"/><circle cx="118" cy="56" r="1.1"/><circle cx="118" cy="76" r="1.1"/><circle cx="186" cy="74" r="1.1"/><circle cx="244" cy="96" r="1.1"/><circle cx="160" cy="104" r="1.1"/></g><g stroke="#D68A68" stroke-opacity=".35" stroke-width="1.5" stroke-linecap="round"><path d="M20 162h50M100 166h80M210 162h80M60 180h110M190 184h100"/></g>'
  },
  stay: {
   sky: [ "#10121F", "#2A2F55", "#7A5F8A" ],
   sun: [ 256, 44, 14, "#F3E6C8" ],
   layers: [ [ "M0 128 C60 112 120 120 170 116 S270 104 320 112 V200 H0Z", "#1A1C33" ], [ "M40 150V112h240v38Z", "#232644" ], [ "M0 150 H320 V200 H0Z", "#0E1020" ] ],
   extra: '<path d="M40 112l120-18 120 18" fill="#1E2140"/><g fill="#F2C98F" opacity=".85"><rect x="58" y="122" width="10" height="8" rx="1"/><rect x="82" y="122" width="10" height="8" rx="1"/><rect x="106" y="122" width="10" height="8" rx="1"/><rect x="154" y="122" width="10" height="8" rx="1"/><rect x="202" y="122" width="10" height="8" rx="1"/><rect x="226" y="122" width="10" height="8" rx="1"/><rect x="250" y="122" width="10" height="8" rx="1"/><rect x="130" y="134" width="10" height="8" rx="1"/><rect x="178" y="134" width="10" height="8" rx="1"/></g><rect x="90" y="160" width="140" height="10" rx="5" fill="#3E6E8C" opacity=".55"/><path d="M100 176h120" stroke="#F2C98F" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round"/>'
  },
  transfer: {
   sky: [ "#120F20", "#251D3D", "#4A3460" ],
   sun: null,
   layers: [],
   extra: '<g fill="none" stroke="#D8B676" stroke-opacity=".28" stroke-width="1"><circle cx="232" cy="120" r="70"/><ellipse cx="232" cy="120" rx="30" ry="70"/><ellipse cx="232" cy="120" rx="56" ry="70"/><path d="M162 120h140M170 86h124M170 154h124"/></g><g fill="none" stroke="#EFD8A6" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 6"><path d="M30 150 C90 40 170 40 230 92"/><path d="M40 170 C120 110 200 130 290 70"/></g><circle cx="30" cy="150" r="4" fill="#EFD8A6"/><circle cx="230" cy="92" r="4" fill="#EFD8A6"/><circle cx="290" cy="70" r="4" fill="#EFD8A6"/>'
  }
 };
 function q(e) {
  const t = G[e] || G.europe, a = "g" + ++z, s = t.sun ? `<radialGradient id="${a}s"><stop offset="0" stop-color="${t.sun[3]}" stop-opacity=".55"/><stop offset="1" stop-color="${t.sun[3]}" stop-opacity="0"/></radialGradient>` : "";
  return `<svg class="art-s" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset=".62" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient>${s}</defs><rect width="320" height="200" fill="url(#${a})"/>${t.sun ? `<circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="${3 * t.sun[2]}" fill="url(#${a}s)"/><circle cx="${t.sun[0]}" cy="${t.sun[1]}" r="${t.sun[2]}" fill="${t.sun[3]}"/>` : ""}<g fill="#F4EEE3" opacity=".55"><circle cx="24" cy="22" r=".9"/><circle cx="96" cy="14" r=".7"/><circle cx="150" cy="30" r=".8"/><circle cx="292" cy="18" r=".9"/><circle cx="200" cy="12" r=".6"/></g>${t.layers.map((e => `<path d="${e[0]}" fill="${e[1]}"/>`)).join("")}${t.extra}</svg>`;
 }
 let V = null, U = null, W = null, Y = null;
 const K = {}, J = [ "cancel", "track", "benefits", "build", "apply", "route", "accelerate", "offers", "oneoff", "trip", "merchant", "abroad", "tricks", "cats", "deals", "guide", "compare", "transfer", "fly", "stay", "implement", "points", "lounge", "cover", "country", "cguide" ], Q = "infinia", Z = 18e5, X = e => {
  const t = h[e].name.split(",")[0];
  return /^(Amazon|Flipkart|Swiggy|Zomato|GST|UPI)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
 }, ee = e => e.length < 2 ? e[0] || "" : e.slice(0, -1).join(", ") + " and " + e[e.length - 1], te = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11
 };
 function ae(e) {
  const t = /^To (\d{1,2}) (\w{3}) (\d{4})/.exec(e.when || "");
  return !t || null == te[t[2]] || new Date(+t[3], te[t[2]], +t[1], 23, 59) >= new Date;
 }
 const se = () => "accor" === Fe() ? "at Travel values: bank travel sites and economy airline miles" + (k.stays && k.stays.accor ? ", plus Accor hotel stays" : "") : "both" === Fe() ? "at business-class transfer values" + (k.stays && k.stays.accor ? ", plus Accor hotel stays" : "") : "custom" === Fe() ? "at your own point values" : "easy" === k.val ? "at each card's best voucher, product or cash value, with no travel" : "simple" === k.val ? "at each card's best easy redemption value, with no transfers" : "savvy" === k.val ? "at business-class transfer values" : k.pvTouched ? "at your own point values" : "accor" === k.use ? "at Travel values: bank travel sites and economy airline miles" + (k.stays && k.stays.accor ? ", plus Accor hotel stays" : "") : "at your own point values";
 let ne = null, ie = !0, re = 0;
 const oe = new Map;
 function le(e) {
  // the optimiser search runs on VybeMoney's server; the page sends the plan inputs and gets ranked card sets back
  return "function" == typeof window.VM_SEARCH ? Promise.race([ window.VM_SEARCH(e).catch((() => null)), new Promise((r => setTimeout((() => r(null)), 21e3))) ]) : Promise.resolve(null);
 }
 function vmLoss(cat, spend, ids) {
  // N-10: when every held card loses money on a spend (forex markup or a fee), say what paying with the least-bad card costs
  let w = null;
  (Array.isArray(ids) && ids.length ? ids : k.held).forEach((id => {
   const c = u[id];
   if (!c || !CARDS.includes(c)) return;
   try {
    const v = ENG.catValue(k, cat, id);
    v && void 0 !== v.loss && v.loss < 0 && (!w || v.loss > w.loss) && (w = {
     c: c,
     loss: v.loss
    });
   } catch (e) {}
  }));
  return w ? `<small class="warn-t">${l(w.c.short)} costs ${r(-w.loss)}, about ${s(-w.loss * spend * 12)} a year. Pay another way if you can.</small>` : "";
 }
 let ce = null;
 // 8 Dec: a plan from the cards you hold, worked out here at once, so the planner never waits on the server's search
 // for the best cards; the search runs in the background and replaces it when it arrives
 const localF = t => {
  const ids = [ ...new Set((t.held || []).map((e => CARDS.findIndex((a => a.id === e)))).filter((e => e >= 0))) ];
  if (!ids.length || ls() <= 0) return null;
  const x = [ { ids: ids, net: 0, n: ids.length } ];
  return { sList: x, aList: x, local: 1 };
 };
 function vmLazyOpts(VV, sc, fn) {
  // speed (6 Dec): the add, swap and drop suggestions are the slowest part of a plan (over a second with 14 cards on a phone),
  // and most pages never show them, so they are worked out the first time a page asks for them
  let oc;
  Object.defineProperty(VV, "opts", {
   configurable: !0,
   enumerable: !0,
   get() {
    if (void 0 === oc) {
     const Vg = V;
     V = VV;
     try {
      oc = fn(sc);
     } finally {
      V = Vg;
     }
    }
    return oc;
   },
   set(x) {
    oc = x;
   }
  });
 }
 function de() {
  if (!ce && !lastF) {
   // first load and the server could not be reached: show the offline note, keep the page usable
   is = !1, document.body.classList.add("vm-offline");
   const n = document.getElementById("vmNet");
   // 13 Dec issue audit (14): say what actually happened (slow, busy, server fault or no connection)
   const why = window.VM_SEARCH_ERR || "", WHY = {
    timeout: "Working out your best cards is taking longer than usual. Try again in a moment.",
    busy: "Lots of visits from your network right now, so your best cards are not worked out yet. Try again in a minute.",
    server: "VybeMoney's server had a problem working out your best cards. Try again in a moment."
   };
   why && window.track && track("plan_error", { mode: why });
   n && (n.dataset.msg = WHY[why] || n.dataset.msg || "Could not reach VybeMoney's server, so your best cards are not worked out yet.", n.hidden = !1);
   if (!V) {
    // a first visit with no cards or spending needs no plan: show the start page rather than the bare shell
    if (!k.held.length && ls() <= 0) {
     K.home = !0;
     try {
      pt();
     } catch (x) {}
    }
    return;
   }
  }
  const src = ce || lastF;
  is = !1, V = ce ? ENG.assemble(k, ce) : lastF ? ENG.assemble(k, lastF) : V, ce = null;
  V && (V.local = !!(src && src.local));
  V && !window.__vmFN && (window.__vmFN = 1, window.__vmVital && window.__vmVital("first_number", performance.now()));
  document.body.classList.remove("vm-offline");
  {
   const n = document.getElementById("vmNet");
   n && (V && V.local && !lastOk ? (n.dataset.msg = "Your own cards are shown. Suggestions for better cards could not be worked out just now.", n.hidden = !1) : n.dataset.msg !== "Could not reach VybeMoney's server, so your best cards are not worked out yet." && (n.dataset.msg = "Could not reach VybeMoney's server, so your best cards are not worked out yet.", n.hidden = !0));
  }
  const e = ENG.scorer(k, V.M), t = V.best.cards.map((e => e.id)), a = e.fast(t);
  V.adds = CARDS.filter((e => !t.includes(e.id) && ENG.eligible(k, e))).map((s => ({
   c: s,
   q: e.fast(t.concat(s.id)) - a
  }))).sort(((e, t) => t.q - e.q)).slice(0, 6).map((a => ({
   c: a.c,
   // 10 Dec (E4, N3): the same full scoring as the plan, so adding a card never shows as lowering it
   n: (e.full ? e.full(t.concat(a.c.id)) : e(t.concat(a.c.id))) - V.best.net,
   fills: me(a.c)
  }))).filter((e => e.n > 300)).sort(((e, t) => t.n - e.n)), function() {
   if (V.ret = null, !V.best.cards.some((e => e.id === Q))) return;
   const e = ENG.protect(k, V.best.ids, Q, Z, V.M);
   if (!e || e.ok) return;
   if (V.ret = {
    p: e,
    pnet: e.feasible ? e.net : null,
    win: null
   }, !e.feasible) return;
   const t = V.alts.map((e => {
    const t = e.cards.some((e => e.id === Q)) ? ENG.protect(k, e.ids, Q, Z, V.M) : null;
    return !t || t.ok || t.feasible ? {
     a: e,
     pnet: !t || t.ok ? e.net : t.net
    } : null;
   })).filter(Boolean).sort(((e, t) => t.pnet - e.pnet));
   t.length && t[0].pnet > e.net + 500 && (V.ret.win = t[0]);
  }(), vmLazyOpts(V, e, function(e) {
   const t = k.held.filter((e => u[e])), a = V.best.cards.map((e => e.id)), s = [], n = [], r = [], o = [], l = (e, t, a, s, D) => {
    let n = null;
    return t.length < k.max && (n = {
     kind: "add",
     c: e,
     g: s(t.concat(e.id)) - a
    }), (D || t).forEach((i => {
     const r = s(t.filter((e => e !== i)).concat(e.id)) - a;
     (!n || r > n.g + 1) && (n = {
      kind: "swap",
      c: e,
      h: u[i],
      g: r
     });
    })), n;
   }, c = t.length ? e(t) : 0, d = t.length ? e.fast(t) : 0, p = e.fast(a), h = [], m = [], 
   // speed (6 Dec): with many cards held, a swap only ever drops one of the cards adding least today, so try the 4 (quick check) or 6 (exact check) weakest instead of every card held
   wo = t.length > 1 ? new Map(t.map((i => [ i, e(t.filter((x => x !== i))) ]))) : new Map, Df = t.length > 6 ? t.slice().sort(((x, y) => wo.get(y) - wo.get(x))).slice(0, 6) : null, Dq = t.length > 4 ? t.map((i => [ i, e.fast(t.filter((x => x !== i))) ])).sort(((x, y) => y[1] - x[1])).slice(0, 4).map((x => x[0])) : null;
   CARDS.forEach((s => {
    if ("paused" !== s.status) if (ENG.eligible(k, s)) {
     if (!t.length || t.includes(s.id)) return;
     const a = l(s, t, d, e.fast, Dq);
     a && h.push(a);
    } else if (!a.includes(s.id) && !(ENG.hasProf(k.elig) && "no" === ENG.fit(k.elig, s).st)) {
     // audit 13 Dec (#3): a card the user's own answers rule out (income, work, credit history) is never offered here
     const t = l(s, a, p, e.fast);
     t && m.push(t);
    }
   }));
   const b = (e, t) => t.g - e.g;
   return h.sort(b).slice(0, 8).forEach((a => {
    const n = l(a.c, t, c, e, Df);
    n && n.g >= 500 && s.push(n);
   })), m.sort(b).slice(0, 6).forEach((t => {
    const s = l(t.c, a, V.best.net, e);
    s && s.g >= 2e3 && n.push(Object.assign(s, {
     ref: "best"
    }));
   })), t.length > 1 && t.forEach((a => {
    const s = wo.get(a) - c;
    s > 300 && r.push({
     kind: "drop",
     c: u[a],
     g: s
    });
   })), V.best.per.forEach((e => {
    const t = e.c, a = [];
    (t.ms || []).forEach((t => {
     t.at > e.cnt && a.push({
      at: t.at,
      label: t.label
     });
    })), t.fee && t.waiver && !t.relWaived && !e.waived && a.push({
     at: t.waiver,
     label: "Fee waived at " + i(t.waiver)
    }), a.sort(((e, t) => e.at - t.at)).slice(0, 2).forEach((a => {
     if (a.at - e.cnt > Math.max(3e5, .5 * a.at)) return;
     const s = ENG.protect(k, V.best.ids, t.id, a.at, V.M);
     s && !s.ok && s.feasible && s.net - V.best.net > 500 && o.push({
      kind: "top",
      c: t,
      label: a.label,
      at: a.at,
      g: s.net - V.best.net,
      moves: s.moves
     });
    }));
   })), (() => {
    // 10 Dec (N3, OQ25): measure every shortlisted move with the same full yearly scoring as the plan's own figures, so a
    // swap and the suggested set can be compared fairly (the quick scoring left out the milestone push)
    if (!e.full) return;
    const sw = (m, base) => "swap" === m.kind ? base.filter((x => x !== m.h.id)).concat(m.c.id) : base.concat(m.c.id), CF = t.length ? e.full(t) : 0;
    s.forEach((m => m.g = e.full(sw(m, t)) - CF)), n.forEach((m => m.g = e.full(sw(m, a)) - V.best.net)), r.forEach((m => m.g = e.full(t.filter((x => x !== m.c.id))) - CF));
    for (const [L, min] of [ [ s, 500 ], [ n, 2e3 ], [ r, 300 ] ]) for (let i = L.length - 1; i >= 0; i--) L[i].g < min && L.splice(i, 1);
   })(), {
    held: t.length,
    moves: s.sort(b).slice(0, 5),
    gated: n.sort(b).slice(0, 4),
    drops: r.sort(b),
    tops: o.sort(b).slice(0, 3)
   };
  }), J.concat([ "home" ]).forEach((e => {
   K[e] = !0;
  })), k.held.length || Ee(), K.spends = !0, pt(), S(), vmWarm();
 }
 function vmWarm() {
  // work out the suggestions in a quiet moment after the page shows, so Get a card opens without a wait
  const VV = V;
  clearTimeout(vmWarm.t), vmWarm.t = setTimeout((() => {
   const go = () => {
    if (V === VV && VV) try {
     VV.opts;
    } catch (e) {}
   };
   window.requestIdleCallback ? requestIdleCallback(go, {
    timeout: 4e3
   }) : go();
  }), 1500);
 }
 let pe = 0, wzFin = 1;
 // AN2 (13 Dec): note when a visitor's headline figure moves by ₹1,000 or more since they last saw it (no amount sent)
 // O4: a reference for failure screens: the time in IST, so it matches the server's log, plus a short random tail
 const vmRef = () => { const d = new Date(Date.now() + 198e5), p = x => String(x).padStart(2, "0"); return "VM-" + String(d.getUTCFullYear()).slice(2) + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + "-" + p(d.getUTCHours()) + p(d.getUTCMinutes()) + "-" + Math.random().toString(36).slice(2, 5).toUpperCase(); };
 const hlSeen = v => { try { const r = Math.round(v / 1e3), p = localStorage.getItem("vm-hl"); null !== p && +p !== r && window.track && track("headline_changed", { surface: r > +p ? "up" : "down" }), localStorage.setItem("vm-hl", String(r)); } catch (e) {} };
 let lastF = null, lastFIn = "";
 // the plan inputs other than monthly spends; when only spends change, the last ranking can be re-scored at once
 const fIn = a => {
  try {
   return JSON.stringify([ a.held, a.max, a.gates, a.val, a.use, a.pv, a.ltf, a.opts, a.feeCap, a.pump, a.stays, a.jb, a.mode2, a.ts, a.inc, a.elig ]);
  } catch (e) {
   return "x";
  }
 };
 const fKey = a => {
  try {
   return "f10|" + CARDS.length + "|" + ((document.querySelector('meta[name="vm-build"]') || {}).content || "") + "|" + (ENG.datedKey ? ENG.datedKey() : "") + "|" + JSON.stringify([ a.held, a.spend, a.max, a.gates, a.val, a.use, a.pv, a.ltf, a.opts, a.feeCap, a.pump, a.stays, a.jb, a.mode2, a.ts, a.inc, a.elig ]);
  } catch (e) {
   return "";
  }
 }, fSig = a => {
  // speed (6 Dec): the same inputs and the same card list in the same order give a result the new build can show at once, refreshed in the background
  try {
   let h = 0;
   const ids = CARDS.map((c => c.id)).join(",");
   for (let i = 0; i < ids.length; i++) h = 31 * h + ids.charCodeAt(i) | 0;
   return "s11|" + ((document.querySelector('meta[name="vm-build"]') || {}).content || "") + "|" + CARDS.length + "|" + h + "|" + (ENG.datedKey ? ENG.datedKey() : "") + "|" + JSON.stringify([ a.held, a.spend, a.max, a.gates, a.val, a.use, a.pv, a.ltf, a.opts, a.feeCap, a.pump, a.stays, a.jb, a.mode2, a.ts, a.inc, a.elig ]);
  } catch (e) {
   return "";
  }
 }, sGet = e => {
  try {
   const t = JSON.parse(localStorage.getItem("four-card-ledger.fs") || "[]").find((t => t[0] === e));
   return t ? t[1] : null;
  } catch (e) {
   return null;
  }
 }, sPut = (e, t) => {
  try {
   e && t && localStorage.setItem("four-card-ledger.fs", JSON.stringify([ [ e, t ] ]));
  } catch (e) {}
 }, fGet = e => {
  try {
   const t = JSON.parse(localStorage.getItem("four-card-ledger.fc") || "[]").find((t => t[0] === e));
   return t ? t[1] : null;
  } catch (e) {
   return null;
  }
 }, fPut = (e, t) => {
  try {
   const a = JSON.parse(localStorage.getItem("four-card-ledger.fc") || "[]").filter((t => t[0] !== e));
   a.unshift([ e, t ]), localStorage.setItem("four-card-ledger.fc", JSON.stringify(a.slice(0, 4)));
  } catch (e) {}
 };
 function ueFee(id) {
  // a fee-only change (lifetime free on/off): re-rank the last search at once, then refresh quietly
  const c = u[id], ix = CARDS.indexOf(c);
  if (!lastF || !c || ix < 0) return ue();
  const d = (c.fee || 0) * 1.18 * (k.ltf[id] ? 1 : -1), adj = e => e.map((e => ({
   ids: e.ids.slice(),
   n: e.n,
   net: e.net + (e.ids.includes(ix) ? d : 0)
  }))).sort(((e, t) => t.net - e.net || e.n - t.n));
  lastFIn = fIn(k), lastF = ce = {
   sList: adj(lastF.sList),
   aList: adj(lastF.aList)
  };
  ++pe, requestAnimationFrame((() => {
   de(), clearTimeout(ueFee.t), ueFee.t = setTimeout((() => ue(null, !0)), 1200);
  }));
 }
 let lastOk = 1;
 // 9 Dec (owner): invite and banking-relationship cards are switched on from the eligibility answers instead of
 // asking people to mark themselves eligible. Income-tested cards (Diners Black, Infinia by invite) go in when the
 // income meets the bank's figure. Relationship cards (HSBC Premier, Emeralde Private, Magnus Burgundy, Pioneer) need
 // money or salary moved to that bank, so at most two go in: one paid for by the money kept with one bank, one by
 // the salary credit, picking the ones that add most. A switch the person set by hand always wins.
 // D20: the "checked" period comes from the card data (most cards' check dates up to the latest), not a fixed phrase
 let chkr = "";
 function CHKR() {
  if (chkr) return chkr;
  try {
   const C = typeof CARDS !== "undefined" ? CARDS : {}, d = Object.values(C).filter((c => c && c.checked && "paused" !== c.status && !c.directoryOnly)).map((c => String(c.checked))).sort();
   if (!d.length) return "recently";
   const M = [ "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec" ], a = d[Math.floor(.1 * d.length)], b = d[d.length - 1], fm = x => M[+x.slice(5, 7) - 1], fy = x => x.slice(0, 4);
   chkr = fy(a) === fy(b) ? fm(a) === fm(b) ? fm(b) + " " + fy(b) : fm(a) + "–" + fm(b) + " " + fy(b) : fm(a) + " " + fy(a) + "–" + fm(b) + " " + fy(b);
  } catch (x) {
   chkr = "recently";
  }
  return chkr;
 }
 function vmAutoGates() {
  try {
   const p = k.elig || {}, sig = JSON.stringify([ p.work, p.inc, p.rel, p.city, p.score, k.held.slice().sort() ]);
   if (k.gateSig === sig) return;
   const user = k.gateUser || {}, prev = k.gateAuto || {}, auto = {};
   if (Za()) {
    const inc = +p.inc, rel = +p.rel, sal = "sal" === p.work || "gov" === p.work, cand = [];
    // a gate the person switched by hand is left to them and does not use up a route
    Ka.filter((x => x.gate && !(x.gate in user) && u[x.id] && !u[x.id].directoryOnly)).forEach((x => {
     const st = Qa(x), incYes = !!(x.inc && p.work && "yes" === Ya(inc, x.inc[p.work]));
     "yes" === st || "invite" === st && incYes ? auto[x.gate] = "inc" : ("bank" === st || "invite" === st) && cand.push(x);
    }));
    if (cand.length) {
     const base = k.held.filter((id => u[id] && !u[id].directoryOnly)), sc = ENG.scorer(k), b0 = base.length ? sc(base) : 0;
     let ra = !0, rs = !0;
     cand.map((x => ({
      x: x,
      v: sc(base.concat(x.id)) - b0,
      a: null != x.rel && rel >= x.rel,
      s: null != x.salM && sal && inc >= x.salM
     }))).filter((o => o.v > 0)).sort(((a, b) => b.v - a.v)).forEach((o => {
      if (auto[o.x.gate]) return;
      o.a && ra ? (ra = !1, auto[o.x.gate] = "rel") : o.s && rs && (rs = !1, auto[o.x.gate] = "sal");
     }));
    }
   }
   for (const g in GATES) g in user || (auto[g] ? k.gates[g] = !0 : prev[g] && (k.gates[g] = !1));
   k.gateAuto = auto, k.gateSig = sig;
  } catch (x) {}
 }
 // 10 Dec (outside report): a callback used to be dropped when a newer update started first (e.g. tapping Show my plan
 // within 220 ms of picking a points option), which left "Building your plan…" up for good. Callbacks now wait for the latest run.
 let ueCbs = [];
 const ueFlush = () => ueCbs.splice(0).forEach((f => {
  try {
   f();
  } catch (x) {
   console.error("plan", x);
  }
 }));
 // Gemini check (13 Dec, Ankit approved): Get a card looks one card past what you hold. Until "Up to" is picked by hand,
 // the set size is the cards you hold plus one (2 to 7), so "Add to my cards" can always add a card.
 const vmAutoMax = () => {
  if (k.maxSet || "scratch" === k.mode) return;
  const n = k.held.filter((id => u[id] && !u[id].directoryOnly)).length;
  n && (k.max = Math.max(2, Math.min(7, n + 1)));
 };
 function ue(e, quiet) {
  vmAutoMax(), vmAutoGates(), e && ueCbs.push(e);
  const t = ++pe, a = JSON.parse(JSON.stringify(k)), fk = fKey(a), hit = fk && fGet(fk), 
  // speed (6 Dec): a spend change re-scores the last ranking straight away; the server's fresh search then refines it in place
  prov = !hit && !quiet && !!lastF && !!V && lastFIn === fIn(a);
  quiet || document.body.classList.add(prov ? "refining" : "busy");
  prov && requestAnimationFrame((() => {
   if (t === pe) try {
    de();
   } catch (x) {}
  }));
  // AUD1/EX1 (13 Dec): the first search of a visit has nothing to show while the server works (2-5 s). A quick search
  // (about a third of the time) answers first; the full search then refines the page in place, as a spend change does.
  let full = !1;
  !hit && !quiet && !lastF && "function" == typeof window.VM_SEARCH && window.VM_SEARCH(a, 0, 1).then((fs => {
   !fs || full || t !== pe || lastF || (lastF = fs, lastFIn = fIn(a), ce = fs, document.body.classList.remove("busy"), document.body.classList.add("refining"), track("plan_fast"),
   requestAnimationFrame((() => { try { t === pe && !full && de(); } catch (x) {} t === pe && ueFlush(); })));
  })).catch((() => {}));
  (hit ? Promise.resolve(hit) : le(a)).then((s => {
   full = !0;
   if (quiet && s && lastF && t === pe && JSON.stringify(s) === JSON.stringify(lastF)) {
    // a quiet refresh that changed nothing: keep the page as it is
    return !hit && fk && (fPut(fk, s), sPut(fSig(a), s)), document.body.classList.remove("busy", "refining"), void ueFlush();
   }
   lastOk = !!s, s && (lastF = s, lastFIn = fIn(a), !hit && fk && (fPut(fk, s), sPut(fSig(a), s)));
   t === pe && (ce = s && JSON.stringify(a.spend) === JSON.stringify(k.spend) && a.held.join() === k.held.join() ? s : null, 
   requestAnimationFrame((() => setTimeout((() => {
    try {
     de();
    } catch (x) {
     console.error("plan", x);
    } finally {
     if (t === pe) {
      // peak-end: when a visible update finishes, the headline figure settles once (skipped for quiet refreshes and Reduce Motion)
      const wasBusy = document.body.classList.contains("busy") || document.body.classList.contains("refining");
      document.body.classList.remove("busy", "refining");
      wasBusy && !quiet && !vmRM() && document.querySelectorAll("#v-home .hx-big, .hero .big.num").forEach((x => {
       x.classList.remove("vm-done"), void x.offsetWidth, x.classList.add("vm-done"), setTimeout((() => x.classList.remove("vm-done")), 700);
      }));
     }
    }
    t === pe && ueFlush();
   }), 0))));
  })).catch((x => {
   console.error("plan", x), t === pe && (document.body.classList.remove("busy", "refining"), lastOk = !1, ueFlush());
  }));
 }
 const he = c((() => ue()), 220);
 function me(e) {
  let t = null;
  return CATS.forEach((a => {
   +k.spend[a.id] > 0 && ENG.rulesFor(e, a.id).forEach((s => {
    if (!ENG.ruleEligible(k, s, a.id)) return;
    const n = ENG.trancheVal(k, e, s);
    (!t || n > t.v) && (t = {
     cat: a,
     v: n
    });
   }));
  })), t;
 }
 function be(e) {
  return e.directoryOnly ? '<span class="tag warn">Catalogue only · not scored</span>' : k.held.includes(e.id) ? '<span class="tag good">You hold it</span>' : "paused" === e.status ? '<span class="tag warn">Closed to new applicants</span>' : "gated" === e.status ? k.gates[e.gate] ? (k.gateAuto || {})[e.gate] && !(e.gate in (k.gateUser || {})) ? "inc" === k.gateAuto[e.gate] ? '<span class="tag good">Likely, from your answers</span>' : `<span class="tag warn">Needs ${l(GATES[e.gate].need || GATES[e.gate].label)}</span>` : '<span class="tag good">Marked as eligible</span>' : `<span class="tag warn">Needs ${l(GATES[e.gate].need || GATES[e.gate].label)}</span>` : ENG.hasProf(k.elig) && "no" === ENG.fit(k.elig, e).st ? '<span class="tag warn">Likely not eligible on your answers</span>' : '<span class="tag">Open to apply</span>';
 }
 const fe = e => Math.max(0, +k.spend[e] || 0), ve = e => Object.keys(e.cats).reduce(((e, t) => e + fe(t)), 0);
 function ye(e, t) {
  const a = ve(e);
  Object.keys(e.cats).forEach((s => {
   k.spend[s] = a > 0 ? fe(s) * t / a : t * e.cats[s];
  }));
 }
 const ge = () => CATS.reduce(((e, t) => e + (BUCKET_OF[t.id] ? 0 : fe(t.id))), 0), $e = new Map;
 function we(e) {
  if (!U || !U.ids.length) return "";
  const t = {};
  let a = 0;
  Object.keys(e.cats).forEach((e => {
   const s = U.plan.by[e];
   if (!(s && fe(e) > 0)) return;
   const n = U.sel[e];
   n && (t[n] = (t[n] || 0) + s.val, a += s.val);
  }));
  const n = Object.keys(t).sort(((e, a) => t[a] - t[e]));
  if (!n.length) return "";
  if (!(a > .01)) return '<span class="qk-c none">No card earns here</span>';
  const i = u[n[0]], r = n.length > 1 ? ` + ${n.length - 1} more` : "", o = k.held.length ? function(e) {
   if (!V || !V.best) return null;
   const t = JSON.stringify([ e.id, k.held, k.spend, k.use, k.pv, k.gates ]);
   if ($e.has(t)) return $e.get(t);
   const a = Object.keys(e.cats).filter((e => fe(e) > 0));
   let s = null;
   if (a.length) {
    const e = [ ...new Set(V.best.cards.map((e => e.id)).concat((V.adds || []).slice(0, 6).map((e => e.c.id)))) ].filter((e => !k.held.includes(e) && u[e] && ENG.eligible(k, u[e]))), t = a.reduce(((e, t) => {
     const a = U && U.plan.by[t];
     return e + (a ? a.val : 0);
    }), 0);
    e.forEach((e => {
     const n = a.reduce(((t, a) => t + (ENG.catValue(k, a, e).val || 0)), 0);
     n - t > 40 && (!s || n > s.v) && (s = {
      c: u[e],
      v: n,
      more: n - t
     });
    }));
   }
   return $e.size > 60 && $e.clear(), $e.set(t, s), s;
  }(e) : null;
  return `<button class="qk-c" type="button" data-card="${i.id}"><span class="qk-l">${k.held.length ? "Best of your cards" : "Best card"}</span>${H(i)}<span><b>${l(i.short)}</b>${l(r)}</span><b class="num">${s(12 * a)}<small> a year</small></b></button>${o ? `<button class="qk-c get" type="button" data-card="${o.c.id}"><span class="qk-l">Better card to get</span>${H(o.c)}<span><b>${l(o.c.short)}</b></span><b class="num pos">+${s(12 * o.more)}<small> a year more</small></b></button>` : ""}`;
 }
 const ke = () => "y" === k.per ? 12 : 1, xe = () => "y" === k.per ? "a year" : "a month", Se = () => `<span class="per" role="group" aria-label="Enter spends per"><button type="button" data-per="m" aria-pressed="${"y" !== k.per}">Monthly</button><button type="button" data-per="y" aria-pressed="${"y" === k.per}">Yearly</button></span>`;
 const Ae = new Map;
 let Me = "";
 function Ee() {
  if (!k.pumpSet) {
   const pp = new Set;
   k.held.forEach((e => (u[e] && u[e].r && u[e].r.fuel || []).forEach((e => e.pump && "unknown" !== e.pump && pp.add(e.pump)))));
   1 === pp.size && (k.pump = [ ...pp ][0]);
  }
  const e = function() {
   const e = k.held.filter((e => u[e]));
   return e.length ? e : V ? V.best.cards.map((e => e.id)) : [];
  }(), t = {};
  for (const e in k.pick) u[k.pick[e]] && fe(e) > 0 && (t[e] = k.pick[e]);
  const a = e.length ? ENG.bestSel(k, e) : {}, s = Object.keys(t).length ? ENG.bestSel(k, e, t) : a, n = ENG.spendPlan(k, s);
  U = {
   ids: e,
   best: a,
   sel: s,
   plan: n,
   fixed: t
  };
  const i = JSON.stringify([ k.pv, k.gates, k.pump, k.jewelBrand, k.prime, k.held ]);
  i !== Me && (Ae.clear(), Me = i);
 }
 function Ce(e, t) {
  const a = fe(e), s = e + ":" + a;
  if (!Ae.has(s)) {
   const t = [];
   CARDS.forEach((a => {
    if (k.held.includes(a.id) || U.ids.includes(a.id) || !ENG.eligible(k, a)) return;
    const s = ENG.catValue(k, e, a.id);
    s.val > .01 && t.push({
     id: a.id,
     c: a,
     b: s
    });
   })), t.sort(((e, t) => t.b.val - e.b.val)), Ae.set(s, t.slice(0, 4));
  }
  return Ae.get(s).slice(0, t || 3);
 }
 function Te(e) {
  return DIRECTORY.filter((t => t.focusCats && t.focusCats.includes(e)));
 }
 const Ie = e => {
  if (!e || !e.m || e.mo || e.sh || e.opt) return "";
  const t = e.m.map((e => Or[e] ? Or[e][1].replace(/ \(.*$/, "") : "")).filter(Boolean);
  return t.length ? " (assumes you pay on " + ee(t.slice(0, 3)) + ")" : "";
 }, je = e => "cash" === e.cur ? "cashback" : CUR[e.cur] ? CUR[e.cur].label : "points";
 function Le(e, t) {
  return "cash" === e.cur ? s(t.pts) + " cashback a month" : o(t.pts) + " " + je(e) + " a month";
 }
 function Be(e) {
  if (!e.lines.length) return e.amt > 0 ? "Earns nothing here" : "";
  const t = e.lines, a = t[0], n = u[e.card], i = n && (n.r[e.cat] || []).find((e => e.p));
  if (i && !t.some((e => e.t === i))) {
   const t = Object.keys(i.p), s = Object.keys(U.sel).filter((a => a !== e.cat && U.sel[a] === n.id && fe(a) > 0 && (n.r[a] || []).some((e => e.p && t.some((t => e.p[t])))))), r = i.via.replace(/;.*$/, "");
   return s.length ? `${r} bonus used up by ${ee(s.map(X))} on this card, so ${a.t.via.replace(/;.*$/, "").toLowerCase()} rate` : `${r} bonus cap used up, so base rate`;
  }
  const o = a.t.via.replace(/;.*$/, "") + Ie(a.t);
  if (1 === t.length && e.rem < 1) return o;
  if (1 === t.length) return `${o} on ${s(a.amt)}; the rest earns nothing`;
  const l = t.slice(1).reduce(((e, t) => e + t.val), 0) / Math.max(1, t.slice(1).reduce(((e, t) => e + t.amt), 0));
  return `${o} on the first ${s(a.amt)}, then ${r(l)}`;
 }
 function Re(e) {
  k.useChosen = 1;
  "accorstay" === e && (e = "accor", k.stays = Object.assign({}, k.stays, { accor: !0 }), k.accorOff = !1);
  k.use = e, k.pvTouched = 0, "portal" === e ? (k.val = "easy", k.pv = $("easy")) : "both" === e ? (k.val = "savvy", 
  k.pv = $("savvy")) : "accor" === e ? (k.val = "custom", k.pv = $("accor")) : (k.val = "custom", k.pv = $("savvy")), 
  Ae.clear(), Me = "", Ee(), K.spends = !0, K.home = !0, t("[data-use]").forEach((e => e.setAttribute("aria-pressed", String(e.dataset.use === k.use)))), 
  "spends" === tt && gs(), S(), he();
 }
 const Oe = [ [ "portal", "Cashback", "Vouchers, products, catalogue or cash back. No travel." ], [ "accor", "Travel", "Flights and hotels on the bank's travel site (SmartBuy, Travel EDGE and others), or economy seats with airline miles." ], [ "both", "Business class", "Move points to airlines for business-class seats." ] ], Fe = () => k.pvTouched ? "custom" : "air" === k.use ? "both" : "accor" === k.use ? "accor" : [ "portal", "both" ].includes(k.use) ? k.use : "savvy" === k.val ? "both" : "portal", _e = {
  portal: "vouchers or cash back",
  accor: "the bank's travel site or airline miles",
  accorstay: "Accor hotels",
  both: "business-class flights",
  custom: "Your own values"
 }, Pe = {
  portal: "cashback",
  accor: "travel",
  accorstay: "travel",
  both: "business class",
  custom: "Custom"
 }, De = () => `<div class="ptswrap"><div class="pts3" role="radiogroup" aria-label="How you use your points">${Oe.map((([e, t, a]) => `<button type="button" class="pts3-o" role="radio" aria-checked="${Fe() === e}" data-ptspick="${e}"><b>${l(t)}</b><small>${l(a)}</small></button>${"both" === e ? `<label class="pts-acc${"accor" === Fe() || "both" === Fe() ? "" : " off"}"><input type="checkbox" data-accor ${(k.stays || {}).accor ? "checked" : ""} ${"accor" === Fe() || "both" === Fe() ? "" : "disabled"}><span>I stay at Accor hotels<small>Counts HSBC, Axis and other points moved to ALL Accor (about ₹2 a point). Off: valued at airline miles or the bank's travel site.</small></span></label>` : ""}`)).join("")}</div>${"custom" === Fe() ? '<p class="small" style="margin:8px 0 0">You set your own values. Picking one of these resets them.</p>' : ""}</div>`, pvRefresh = () => {
  t(".ptswrap").forEach((e => e.outerHTML = De()));
  const D = pvBase();
  for (const c in CUR) {
   const v = document.getElementById("pvv-" + c), d = document.getElementById("pvd-" + c);
   v && (v.textContent = "₹" + (+k.pv[c]).toFixed(2)), d && (d.innerHTML = pvDef(c, D));
  }
 };
 document.addEventListener("click", (a => {
  if (a.target.closest("[data-ptsopen]")) return e("#uxIn").innerHTML = gt("uxT", "How you use points", "Not sure? Pick Cashback.") + De() + '<p class="small" style="margin:12px 0 0"><button class="linkbtn" type="button" data-close data-settings-pv>Set my own value for each points type</button></p>', 
  void vt("uxDlg");
  const s = a.target.closest("[data-ptspick]");
  if (s) {
   const pk = s.dataset.ptspick, inDlg = !!s.closest("#uxDlg");
   Re(pk), track("points_" + pk);
   for (const e in K) K[e] = !0;
   zt(), pvRefresh(), inDlg && "accor" !== pk && setTimeout((() => yt(e("#uxDlg"))), 180), vbToast("Points set to " + (Pe[pk] || pk) + ". Values updated.");
   return;
  }
  const st = a.target.closest("[data-pvstep]");
  if (st) {
   const c = st.dataset.pvstep, mx = +(CUR[c] && CUR[c].max) || 5, v = Math.round(100 * Math.min(mx, Math.max(0, (+k.pv[c] || 0) + .05 * +st.dataset.d))) / 100;
   k.pv[c] = v, k.val = "custom", k.pvTouched = 1;
   for (const e in K) K[e] = !0;
   return _s(), zt(), S(), void pvRefresh();
  }
  if (a.target.closest("[data-pvreset]")) {
   const old = { pv: Object.assign({}, k.pv), val: k.val, t: k.pvTouched };
   setTimeout((() => vbToast("Values reset to defaults", (() => { k.pv = old.pv, k.val = old.val, k.pvTouched = old.t; for (const e in K) K[e] = !0; _s(), zt(), S(), pvRefresh(); }))), 0);
   Re([ "portal", "accor", "both", "air" ].includes(k.use) ? k.use : "portal");
   for (const e in K) K[e] = !0;
   _s(), zt(), S(), pvRefresh();
  }
 })), document.addEventListener("change", (a => {
  const c = a.target.closest && a.target.closest("[data-accor]");
  if (!c) return;
  k.accorOff = !c.checked, k.stays = Object.assign({}, k.stays, { accor: c.checked }), k.pvTouched || (k.pv = $("both" === Fe() ? "savvy" : "accor"));
  for (const e in K) K[e] = !0;
  track("points_accor_" + (c.checked ? "on" : "off")), _s(), zt(), S(), pvRefresh(), vbToast(c.checked ? "Accor hotel stays included" : "Accor hotel stays left out");
 }));
 const He = [ [ "payeazy", "I pay restaurant bills via EazyDiner PayEazy" ], [ "district", "I pay restaurant bills in the District app" ], [ "weekend", "I often eat at standalone restaurants on weekends" ] ], ze = () => `<div class="chips" style="margin-top:12px" role="group" aria-label="How you pay at restaurants">${He.map((([e, t]) => `<button class="chip" type="button" data-payopt="${e}" aria-pressed="${!(!k.opts || !k.opts[e])}">${l(t)}</button>`)).join("")}</div><p class="small" style="margin:8px 0 0">These discounts work only at partner restaurants when you pay through that app, so they are off unless you tick them.</p>`, Ge = () => `<div class="chips" style="margin-top:12px" role="group" aria-label="Hotel stays"><button class="chip" type="button" data-stay="marriott" aria-pressed="${!(!k.stays || !k.stays.marriott)}">I stay at Marriott hotels</button></div><p class="small" style="margin:8px 0 0">Tick this only if you stay at Marriott. It counts the Bonvoy card's free nights.</p>`, qe = () => `<div class="sheet"><h2 class="h3">Hotel and restaurant options</h2>${Ge()}${ze()}</div>`;
 const Ve = [ "home", "cards", "spends", "pay", "plan", "travel", "pro" ], Ue = {
  guide: "travel",
  cancel: "travel",
  cover: "travel",
  compare: "plan",
  cguide: "plan",
  accelerate: "plan",
  offers: "pay",
  transfer: "travel",
  fly: "travel",
  stay: "travel",
  benefits: "travel",
  lounge: "travel",
  country: "travel",
  track: "travel",
  tricks: "pay",
  cats: "pay",
  deals: "pay"
 }, We = new Set([ "implement", "cats", "tricks", "route", "accelerate", "cover", "cancel", "trip", "guide", "benefits" ]), Ye = {
  plan: "build",
  travel: "points",
  pay: "merchant"
 }, Ke = {
  cancel: "Change or cancel an award ticket",
  guide: "Ways to use points, step by step",
  build: "Best cards for your spending",
  apply: "Cards you can apply for",
  route: "Card for each spend",
  cover: "Travel insurance on your cards",
  compare: "Compare cards",
  cguide: "Card guides",
  accelerate: "Spending bonuses and fee waivers",
  offers: "Spending bonuses and fee waivers",
  transfer: "Move points to airlines and hotels",
  fly: "Flights on points",
  stay: "Hotels on points",
  benefits: "Insurance and card benefits",
  lounge: "Airport lounges",
  country: "Trip guide by country",
  track: "Reminders",
  tricks: "Money-saving tips",
  cats: "Best cards by category",
  deals: "Offers and deals"
 }, Je = (e, t) => !1, Qe = {
  build: [ "build", "apply" ],
  accelerate: [ "accelerate" ],
  deals: [ "deals", "offers" ],
  trip: [ "trip", "abroad" ],
  guide: [ "guide", "transfer" ],
  benefits: [ "benefits", "lounge" ],
  points: [ "points", "track" ],
  country: [ "country" ]
 }, Ze = {
  track: "points",
  cover: "country",
  cancel: "country",
  apply: "build",
  offers: "deals",
  abroad: "trip",
  transfer: "guide",
  lounge: "benefits"
 }, Xe = {
  travel: [ "track", "points", "benefits", "guide", "transfer", "fly", "stay", "lounge", "cover", "cancel", "country" ],
  plan: [ "build", "apply", "route", "compare", "accelerate", "implement", "cguide" ],
  pay: [ "merchant", "oneoff", "trip", "abroad", "tricks", "cats", "deals", "offers" ]
 }, et = {
  cancel: "travel",
  cover: "travel",
  track: "travel",
  build: "plan",
  apply: "plan",
  route: "plan",
  accelerate: "plan",
  offers: "pay",
  implement: "plan",
  compare: "plan",
  cguide: "plan",
  merchant: "pay",
  oneoff: "pay",
  trip: "pay",
  abroad: "pay",
  tricks: "pay",
  cats: "pay",
  deals: "pay",
  transfer: "travel",
  fly: "travel",
  stay: "travel",
  points: "travel",
  lounge: "travel",
  country: "travel",
  guide: "travel",
  benefits: "travel"
 };
 let tt = "home";
 const at = {};
 function st() {
  const e = location.hash.slice(1);
  if (/^cguide\.[a-z0-9]+$/.test(e)) {
   const t = e.split(".")[1];
   return u[t] && CG_IDS.includes(t) && (k.cg = {
    id: t,
    m: k.cg && k.cg.m || "mix"
   }), {
    t: "plan",
    sub: "cguide"
   };
  }
  if (/^country\.[a-z]{2}$/.test(e)) {
   // a shareable link to one country's guide, e.g. #country.tz
   return (k.ctry && "object" == typeof k.ctry || (k.ctry = {}), k.ctry.c = e.split(".")[1], k.ctry.nts = 0), {
    t: "travel",
    sub: "country"
   };
  }
  if (/^try\.[a-z0-9]+$/.test(e)) {
   // EX9 (13 Dec): a card page's "See what it earns" link opens Get a card with that card's sheet open, ready to add
   const t = e.split(".")[1];
   return u[t] && !u[t].directoryOnly && setTimeout((() => {
    try { history.replaceState(history.state, "", location.pathname + location.search + "#plan"); } catch (x) {}
    track("card_page_try", { card_id: t }), Es(t);
   }), 900), {
    t: "plan"
   };
  }
  if (/^compare\.[a-z0-9.]+$/.test(e)) {
   const t = e.split(".").slice(1).filter((e => u[e] && !u[e].directoryOnly)).slice(0, 3);
   return t.length && (k.cmp = t), {
    t: "plan",
    sub: "compare"
   };
  }
  return Ve.includes(e) ? (
  {
   t: e
  }) : et[e] ? {
   t: et[e],
   sub: e
  } : null;
 }
 // P2 (8 Dec): the example fills every tab. While it is on, three sample cards and a sample points balance stand in
 // for the visitor's own; "Clear the example" (or adding a real card) removes them again.
 const SAMPLE_HELD = [ "amazonpay", "regalia", "flipkartaxis" ], SAMPLE_BAL = { hdfcRG: 8500 };
 function sampleOn() {
  k.held = SAMPLE_HELD.filter((e => u[e])), k.bal = Object.assign({}, k.bal, SAMPLE_BAL);
 }
 function sampleOff() {
  k.held = k.held.filter((e => !SAMPLE_HELD.includes(e)));
  for (const c in SAMPLE_BAL) k.bal && +k.bal[c] === SAMPLE_BAL[c] && delete k.bal[c];
  k.sample = 0;
 }
 function exSync() {
  let b = document.getElementById("exBar");
  const on = !!k.sample && "home" !== tt;
  // Gemini check (13 Dec): the notice no longer floats over content; it sits in the page, under the view's sticky bars
  const v = on && document.getElementById("v-" + tt);
  if (b && (!v || b.parentElement !== v)) b.remove(), b = null;
  if (!on || !v || b) return;
  const at = v.querySelector(":scope > .wherebar") || v.querySelector(":scope > .subnav") || v.querySelector(":scope > .vhd");
  const h = '<div class="ex-bar" id="exBar" role="status"><span>You are looking at example data, not yours</span><button class="hx-lnk" type="button" data-sample-exit aria-label="Clear the example">Clear</button></div>';
  at ? at.insertAdjacentHTML("afterend", h) : v.insertAdjacentHTML("afterbegin", h);
 }
 (() => { let q = 0; const mo = new MutationObserver((() => { q || (q = requestAnimationFrame((() => { q = 0, k.sample && exSync(), vmShared && shSync(); }))); })); const go = () => { const a = document.querySelector(".app") || document.body; mo.observe(a, { childList: !0, subtree: !0 }); }; "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", go) : go(); })();
 // 9 Dec navigation fixes: tap the current tab to go to the top (then to its first section); each tab and
 // sub-tab keeps its scroll position; tabs replace each other in history, so Back from a tab returns to Home
 // (and Back from Home leaves the site); an open sheet gets its own history entry, so Back closes it first.
 let vmPdTab = null, vmPdAt = 0, vmTabTap = !1, vmSkipPop = !1, vmGoing = !1;
 const vmDepth = () => +(history.state && history.state.vmDepth) || 0;
 function vmTabNav(h, tab) {
  // history.go finishes later: never start a second one before it lands
  if (vmGoing) return;
  it = !0, vmTabTap = !0;
  const dep = vmDepth();
  if ("home" === tab && dep > 0) return vmGoing = !0, setTimeout((() => vmGoing = !1), 1500), void history.go(-dep);
  if ("home" === tt && "home" !== tab) {
   location.hash = h;
   try { history.replaceState({ vmDepth: 1 }, "", h); } catch (x) {}
   return;
  }
  const old = location.href;
  try {
   history.replaceState({ vmDepth: "home" === tab ? 0 : dep }, "", h);
  } catch (x) {
   return void (location.hash = h);
  }
  window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL: old, newURL: location.href }));
 }
 function vmReselect(tab) {
  if (window.scrollY > 8) return void window.scrollTo({ top: 0, behavior: d() ? "auto" : "smooth" });
  Ye[tab] && k.sub[tab] !== Ye[tab] && nt(tab, Ye[tab], { top: !0 });
 }
 function vmRestoreY(y) {
  if (!y) return void window.scrollTo(0, 0);
  let stop = !1;
  const quit = () => stop = !0;
  window.addEventListener("touchstart", quit, { once: !0, passive: !0 }), window.addEventListener("wheel", quit, { once: !0, passive: !0 });
  const t0 = performance.now(), step = () => {
   if (stop) return;
   const max = document.documentElement.scrollHeight - window.innerHeight;
   window.scrollTo(0, Math.min(y, max));
   // results can render after the tab shows: keep trying for up to 600 ms
   max < y && performance.now() - t0 < 600 && requestAnimationFrame(step);
  };
  window.scrollTo(0, y), requestAnimationFrame(step);
 }
 function vmSheetBack(ev) {
  if (vmSkipPop) return vmSkipPop = !1, !0;
  const ds = Array.from(document.querySelectorAll("dialog[open]")), dl = ds[ds.length - 1];
  if (!dl || !dl.dataset.vmH || ev.state && ev.state.vmSheet === dl.id) return !1;
  return delete dl.dataset.vmH, dl.close(), !0;
 }
 new MutationObserver((list => list.forEach((m => {
  const dl = m.target;
  // 15 Dec: only the planner's own sheets (they all have ids) get a history entry; the account chooser has none
  if ("DIALOG" !== dl.tagName || "open" !== m.attributeName || !dl.id) return;
  if (dl.open && !dl.dataset.vmH) {
   dl.dataset.vmH = "1";
   try { history.pushState({ vmSheet: dl.id, vmDepth: vmDepth() }, "", location.href); } catch (x) {}
  } else if (!dl.open && dl.dataset.vmH) {
   // closed by its own button, Escape or a drag: take its history entry away again. Checked a moment later: when a link
   // in the sheet opened another tab, nt() has already replaced the sheet's entry, and going back here used to undo that
   // (10 Dec: Alerts "Open the tracker" landed on the previous tab)
   const id = dl.id;
   delete dl.dataset.vmH, setTimeout((() => {
    history.state && history.state.vmSheet === id && !(document.getElementById(id) || {}).open && (vmSkipPop = !0, history.back());
   }), 0);
  }
 })))).observe(document.documentElement, { subtree: !0, attributes: !0, attributeFilter: [ "open" ] });
 function nt(e, t, a) {
  a = a || {}, t && Xe[e] && Xe[e].includes(t) ? k.sub[e] = t : !t && Xe[e] && We.has(k.sub[e]) && (k.sub[e] = Ye[e]);
  const s = t && We.has(t) ? t : e;
  if (location.hash.slice(1) !== s) try {
   // from inside an open sheet, the tab takes the sheet's history entry instead of adding one after it
   history.state && history.state.vmSheet ? history.replaceState({ vmDepth: "home" === tt ? 1 : vmDepth() + 1 }, "", "#" + s) : history.pushState({ vmDepth: "home" === tt ? 1 : vmDepth() + 1 }, "", "#" + s);
  } catch (e) {
   return void (location.hash = s);
  }
  rt(e, a);
 }
 let it = !1;
 function rt(e, t) {
  if (it && document.startViewTransition && !d() && e !== tt) return it = !1, void document.startViewTransition((() => ot(e, Object.assign({}, t, {
   vt: !0
  }))));
  it = !1, ot(e, t);
 }
 function ot(a, s) {
  s = s || {}, Ve.includes(a) || (a = "home");
  const n = tt;
  if (n !== a && (at[n] = at[n + "/" + (k.sub[n] || "")] = window.scrollY), tt = a, setTimeout((() => { exSync(), shSync(); }), 0), is && "cards" === n && "cards" !== a && (is = !1, 
  ue()), t(".view").forEach((e => {
   e.hidden = e.dataset.view !== a;
  })), n !== a && !s.boot && !s.vt && !d()) {
   const t = e("#v-" + a);
   t && (t.classList.remove("enter"), t.offsetWidth, t.classList.add("enter"));
  }
  if (window.track && a && track("tab_view", { surface: a }), "travel" === a && ensureTravel(), Ft(), e("#app").classList.toggle("wide", "travel" === a || "plan" === a || "pay" === a), 
  Xe[a] && lt(a, k.sub[a], !0), pt(), Pt(), zt(), n !== a && !s.boot) {
   const t = e("#v-" + a + " h1");
   t && (t.setAttribute("tabindex", "-1"), setTimeout((() => t.focus({
    preventScroll: !0
   })), 30));
  }
  s.keepScroll || (s.top || n === a ? n !== a && window.scrollTo(0, 0) : vmRestoreY(at[a + "/" + (k.sub[a] || "")] || 0));
 }
 function lt(a, s, n) {
  Xe[a].includes(s) || (s = Ye[a] || Xe[a][0]);
  const i = s;
  !Ze[s] || We.has(s) && !We.has(Ze[s]) || (s = Ze[s]), k.sub[a] = s;
  const r = e("#v-" + a), o = We.has(i) && i !== s ? [ i ] : Qe[s] || [ s ];
  !function(a, s) {
   const n = e("#v-" + a);
   if (!n) return;
   const i = Je(a, s);
   n.classList.toggle("in-pro", i), t(".pro-crumb", n).forEach((e => e.remove()));
   const r = e(".kick", n), o = e("#t-" + a);
   if (i) {
    const t = e(".subnav", n);
    t && t.insertAdjacentHTML("beforebegin", `<nav class="pro-crumb" aria-label="Breadcrumb"><a href="#pro">‹ Vybe Pro</a><b aria-current="page">${l(Ke[s] || "")}</b></nav>`), 
    r && (r.textContent = "Vybe Pro"), o && (o.textContent = Ke[s] || "");
   } else Bt.everyday[a] && (r && (r.textContent = Bt.everyday[a][0]), o && (o.textContent = "travel" === a && "country" === s ? "Plan a trip" : Bt.everyday[a][1]));
  }(a, We.has(i) ? i : s), t(".subnav button[data-sub]", r).forEach((e => e.setAttribute("aria-pressed", String(e.dataset.sub === s)))), 
  Ut(), t("[data-mod]", r).forEach((e => {
   e.hidden = !o.includes(e.dataset.mod);
  })), o.forEach(mt), (x => x && shcKeep(x.dataset.mod) < 0 && shcModOpen(x, !0))(i !== s || 1 === o.length ? e(`[data-mod="${i}"]`, r) : null), i === s || n || setTimeout((() => {
   const t = e(`[data-mod="${i}"]`, r);
   t && shcKeep(t.dataset.mod) < 0 && shcModOpen(t, !0), t && t.scrollIntoView({
    block: "start"
   });
  }), 60), La(), n || S();
 }
 document.addEventListener("click", (e => {
  const a = e.target.closest && e.target.closest("#tabbar a[data-tab]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button > 0) return;
  e.preventDefault();
  // a touch or mouse press already moved on pointerdown; the click only acts for the keyboard (or a lone click)
  const recent = e.detail > 0 && null !== vmPdTab && Date.now() - vmPdAt < 1500, was = recent ? vmPdTab : tt, h = a.getAttribute("href") || "";
  if (vmPdTab = null, a.dataset.tab === was) return void vmReselect(was);
  recent || "#" === h.charAt(0) && h !== location.hash && vmTabNav(h, a.dataset.tab);
 }), !0);
 document.addEventListener("pointerdown", (e => {
  if (!e.isPrimary || e.button > 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest("#tabbar a[data-tab]");
  if (!a) return;
  if (vmPdTab = tt, vmPdAt = Date.now(), a.dataset.tab === tt) return;
  const h = a.getAttribute("href") || "";
  h.charAt(0) === "#" && h !== location.hash && vmTabNav(h, a.dataset.tab);
 }), !0);
 const ct = [ [ "Points", [ [ "travel", "guide", "Ways to use points", "Every option for each currency, with steps" ], [ "travel", "transfer", "Move points to airlines and hotels", "A points calculator, partners, ratios and steps" ], [ "travel", "fly", "Flights on points", "Whether points beat paying cash" ], [ "travel", "stay", "Hotels on points", "Whether points beat paying for the room" ], [ "travel", "cancel", "Change or cancel an award", "Fees for 26 airline programmes, and which are free" ] ] ], [ "Research", [ [ "plan", "compare", "Compare cards", "Fees, lounges, forex and what each earns for you" ], [ "plan", "cguide", "Card guides", "25 popular cards, one slide deck each: earn, partners, lounges, fine print" ], [ "pay", "cats", "Best cards by category", "Groceries, fuel, tax and more, plus low-forex, lounge and no-fee cards" ], [ "pay", "deals", "Offers and deals", "Live bank, Visa and status offers, movies and hotel deals" ] ] ], [ "Travel extras", [ [ "travel", "lounge", "Airport lounges", "Which cards get you in, and how often" ], [ "travel", "country", "Trip guide by country", "Visa, money, transport, hotels and your points for 52 countries" ], [ "travel", "cover", "Travel insurance on your cards", "Cover you get when you pay for a trip with the card" ], [ "travel", "benefits", "Insurance and card benefits", "Your cards' benefits, plus Visa and Mastercard perks" ] ] ], [ "Tools", [ [ "plan", "accelerate", "Spending bonuses and fee waivers", "How close you are to each bonus and waiver" ], [ "pay", "tricks", "Money-saving tips", "Small habits that add up" ], [ "", "settings", "How you use points", "Set what a point is worth to you" ], [ "", "alltools", "All tools", "Search everything in the planner" ] ] ] ];
 function vmPop(e) {
   const t = ra.filter((([e]) => u[e])), a = k.held.filter((e => u[e] && !u[e].directoryOnly));
   let n = t.map((([e, t]) => ({
    c: u[e],
    why: t,
    g: null
   })));
   const i = V && ls() > 0;
   if (i) {
    const e = ENG.scorer(k, V.M), t = a.length ? e(a) : 0;
    n = n.filter((e => !a.includes(e.c.id) && ENG.eligible(k, e.c))).map((s => Object.assign(s, {
     g: e(a.concat(s.c.id)) - t
    }))).sort(((e, t) => t.g - e.g));
   }
   if (i) {
    const e = n.filter((e => e.g > 300));
    n = e.length >= 2 ? e : n.slice(0, 3);
   }
   return n = n.slice(0, e || 6), n.length ? `<div class="sec-h"><h2>${i ? "Cards worth considering" : "Popular cards in India"}</h2><a class="more" href="#cards">All cards</a></div>\n  <p class="small" style="margin:-4px 2px 8px">${i ? "What each would add to " + (a.length ? "your cards" : "your spending") + " a year, after its fee." : "Tap a card to see what it earns. Enter your spends to rank them for you."}</p>\n  <div class="pop">${n.map((e => `<button type="button" class="sheet pop-i" data-card="${e.c.id}">${D(e.c)}<span class="pop-t"><b>${l(e.c.name)}</b><small>${l(e.why)}</small><small class="pop-f">${l(Va(e.c))}${"gated" === e.c.status ? " · needs eligibility" : ""}</small>${null !== e.g ? `<span class="pop-g num ${e.g > 300 ? "pos" : ""}">${e.g > 300 ? "+" + s(e.g) + " a year for you" : "Adds little for you"}</span>` : ""}</span></button>`)).join("")}</div>` : "";
  }
 function dt() {
  const t = e("#v-pro");
  if (!t) return;
  k.proSeen || (k.proSeen = 1, S());
  const PI = { guide: "coin", transfer: "transfer", fly: "flights", stay: "hotels", cancel: "close", compare: "compare", cguide: "info", cats: "chart", deals: "tag", lounge: "lounge", country: "intl", cover: "shield", benefits: "shield", accelerate: "star", tricks: "gift", settings: "coin", alltools: "search" }, a = ([e, t, a, s]) => e ? `<button type="button" class="pro-t" data-go="${e}" data-gosub="${t}">${M(PI[t] || "chev", "pro-ic")}<span><b>${l(a)}</b><small>${l(s)}</small></span></button>` : `<button type="button" class="pro-t" ${"settings" === t ? "data-settings-pv" : "data-alltools"}>${M(PI[t] || "chev", "pro-ic")}<span><b>${l(a)}</b><small>${l(s)}</small></span></button>`, n = e => "pg-" + e.replace(/\W/g, ""), i = (e, t) => `<section class="pro-g" aria-labelledby="${n(e)}"><h2 id="${n(e)}">${l(e)}</h2>${t}</section>`, r = LIVE.filter(ae).slice(0, 4);
  t.innerHTML = `<div class="vhd"><div class="vhd-t"><p class="kick">All tools</p><h1 class="title" id="t-pro">Everything in the planner</h1></div><div class="vhd-r"><span class="modeslot"></span><button class="avatar" type="button" data-settings aria-label="Settings: account, settings and shortcuts"></button></div></div>\n    <div class="pro-find"><label class="vh" for="proQ">Find a tool</label><input class="inp" id="proQ" type="search" autocomplete="off" placeholder="Find a tool: lounge, insurance, fee waiver, transfer…"><p class="small" id="proQn" hidden></p></div>\n    ${ct.map((([e, t]) => i(e, `<div class="pro-tiles">${t.map(a).join("")}</div>`))).join("")}\n    ${Zt()}\n    ${r.length ? i("Bank news this month", `<div class="sheet"><div class="live">${r.map((e => `<div><b>${l(e.t)}</b><span class="tag">${l(e.tag)}</span><small>${l(e.when)}. ${l(e.d)}</small></div>`)).join("")}</div></div>`) : ""}\n    <details class="sheet faq"><summary><b>Common questions</b></summary>${ul.map((([e, t]) => `<div class="faq-q"><b>${l(e)}</b><p>${l(t)}</p></div>`)).join("")}</details>`, 
  Fa(t), zt();
 }
 // Playbook (13 Dec): All tools gets a filter box; it hides tools and groups that don't match, as you type
 document.addEventListener("input", (ev => {
  if (!ev.target || "proQ" !== ev.target.id) return;
  const q = ev.target.value.trim().toLowerCase(), v = document.getElementById("v-pro");
  if (!v) return;
  let n = 0;
  v.querySelectorAll(".pro-g").forEach((g => {
   let any = 0;
   g.querySelectorAll(".pro-t").forEach((b => { const hit = !q || b.textContent.toLowerCase().includes(q); b.hidden = !hit, hit && (any = 1, n++); })), g.querySelector(".pro-t") ? g.hidden = !any : g.hidden = !!q;
  }));
  const c = document.getElementById("proQn");
  c && (c.hidden = !q, c.textContent = n ? n + (1 === n ? " tool" : " tools") + " match" : "No tool matches. Try Ask Rupi.");
 }));
 function pt() {
  "pro" === tt && dt(), "home" !== tt || !K.home && e("#v-home").childElementCount || Aa(), 
  "cards" !== tt || !K.cards && e("#v-cards").childElementCount || ts(), "spends" !== tt || !K.spends && e("#v-spends").childElementCount || (e("#v-spends").contains(document.activeElement) && e("#spSum") ? (gs(), K.spends = !1) : ys()), Xe[tt] && (Qe[k.sub[tt]] || [ k.sub[tt] ]).forEach(mt), 
  La();
 }
 // L4 (12 Dec): your own value for each points type has its own page, out of the menu
 const pvPage = () => {
  e("#uxIn").innerHTML = gt("uxT", "Your own value for each points type", "Tap − or + to change a value. Defaults follow how you use your points.") + `<button class="btn ghost sm" type="button" data-pvreset style="margin:4px 0 12px">Reset all to defaults</button><div id="pvBox">${Bs.map(Os).join("")}</div>${Rs.map(Os).join("")}`, vt("uxDlg");
 };
 document.addEventListener("click", (t => {
  if (t.target.closest("[data-settings-pv]")) return void setTimeout(pvPage, 60);
  if (t.target.closest("[data-pvpage]")) {
   const d = e("#setDlg");
   d && d.open && d.close(), setTimeout(pvPage, 60);
  }
 }));
 const ut = {
  track: "Your bill, fee and expiry dates in one place, with reminders in the bell at the top.",
  benefits: "Everything your cards give you besides points, and how to use it.",
  points: "Type your balances to see what each is worth and its best use.",
  transfer: "Move bank points to airlines and hotels. Find the seat or room first: transfers cannot be undone.",
  fly: "Live cash fares, and whether points beat paying cash.",
  stay: "Whether points beat paying cash for a hotel night.",
  country: "Pick a country and month for a plan built on your cards and points.",
  lounge: "Which cards get you into airport lounges, and how often.",
  apply: "Cards you can apply for online, ranked by what each adds to your cards.",
  build: "",
  route: "For each kind of spend: which card to use, and why.",
  accelerate: "Bonuses you get for crossing a yearly spend level, and how close you are.",
  offers: "Current bank offers and movie deals. Offers past their end date drop off on their own.",
  compare: "Pick up to three cards and see which earns most on your spend.",
  cguide: "Swipe through one card: how it earns, its value and the fine print.",
  guide: "Every way to use your points, best first, with the steps.",
  merchant: "Paying somewhere right now? Type the shop or app and the amount to see which card to use.",
  abroad: "What your cards cost abroad, and the cheapest way to get cash.",
  tricks: "Small habits that add up. Tap a tile to read more.",
  cats: "Pick a spend to see which cards pay most on it, at your point values.",
  deals: "Offers running now, grouped by what they are for. Each runs at least another month.",
  trip: "The card to use for flights, hotels and spends on a trip.",
  oneoff: "One big spend, like a phone or school fees: the card that earns most.",
  implement: "A short to-do list: what to set up once, and what to check every month, quarter and year."
 }, ht = new Set([ "build", "apply" ]);
 function mt(e) {
  V && K[e] && (K[e] = !1, {
   cancel: Er,
   cover: Cn,
   build: Xs,
   apply: Ds,
   route: nn,
   accelerate: fn,
   offers: vn,
   oneoff: vs,
   trip: $o,
   merchant: Jr,
   track: si,
   guide: Mo,
   compare: dl,
   cguide: cgRender,
   abroad: no,
   tricks: lo,
   cats: bo,
   deals: yo,
   transfer: An,
   fly: yl,
   stay: wl,
   implement: kl,
   points: Ln,
   lounge: fl,
   country: ctyRender,
   benefits: ml
  }[e](), function(e) {
   if (!ht.has(e)) return;
   const t = document.querySelector(`[data-mod="${e}"]`);
   if (!t || !ut[e]) return;
   const a = t.firstElementChild;
   a && a.classList.contains("intro") || t.insertAdjacentHTML("afterbegin", `<p class="intro">${l(ut[e])}</p>`);
  }(e), null != shcKeep(e) && shcWatch(e), tt && innerWidth >= 1280 && setTimeout(La, 0));
 }
 function shcKeep(m) {
  return {
   fly: 2,
   stay: 2,
   guide: 2,
   transfer: 1,
   lounge: 1,
   deals: 2,
   offers: 1,
   accelerate: 2,
   abroad: 1,
   country: 2,
   implement: 2,
   cover: -1,
   cancel: -1,
   track: -1
  }[m];
 }
 function shcModT(m) {
  return {
   cover: "Travel insurance on your cards",
   cancel: "Change or cancel an award ticket",
   track: "Reminders: bills, fees, vouchers and expiry"
  }[m];
 }
 // 10 Dec (outside report): a link to a section inside a tab (e.g. Alerts "Open the tracker" → Reminders under My points)
 // opened the tab at the top, so it looked like the wrong page. Now it opens that section and scrolls to it.
 function vmModGo(v, m) {
  let n = 0;
  const f = () => {
   const box = document.querySelector(`#v-${v} [data-mod="${m}"]`);
   if (!box || box.hidden || !box.offsetParent) return void (++n < 20 && setTimeout(f, 50));
   shcKeep(m) < 0 && shcModOpen(box, !0);
   const sn = document.querySelector(`#v-${v} .subnav`), y = box.getBoundingClientRect().top + window.scrollY - (sn ? sn.offsetHeight : 0) - (innerWidth >= 960 ? 78 : 4);
   window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
  };
  setTimeout(f, 80);
 }
 function shcModOpen(box, o) {
  box.classList.toggle("open", o);
  const b = box.querySelector(":scope > .modc-h");
  b && b.setAttribute("aria-expanded", String(o)), o ? shcSet().add("mod|" + box.dataset.mod) : shcSet().delete("mod|" + box.dataset.mod);
 }
 function spOpen() {
  return spOpen.s || (spOpen.s = new Set);
 }
 document.addEventListener("toggle", (a => {
  const d = a.target;
  d && d.classList && d.classList.contains("sp-add") && (d.open ? spOpen().add(d.dataset.g) : spOpen().delete(d.dataset.g));
 }), !0);
 function shcSet() {
  return shcSet.s || (shcSet.s = new Set);
 }
 function shcApply(m) {
  const box = document.querySelector(`[data-mod="${m}"]`), keep = shcKeep(m);
  if (!box || null == keep) return;
  if (keep < 0) {
   if (!box.querySelector(":scope > .modc-h")) {
    const o = shcSet().has("mod|" + m) || location.hash === "#" + m;
    location.hash === "#" + m && !shcSet().has("mod|" + m) && box.previousElementSibling && setTimeout((() => box.scrollIntoView({
     block: "start"
    })), 350), o && shcSet().add("mod|" + m), box.classList.add("modc"), box.classList.toggle("open", o), box.insertAdjacentHTML("afterbegin", `<button type="button" class="modc-h" aria-expanded="${o}">${l(shcModT(m))}</button>`);
   }
   return;
  }
  let n = 0;
  box.querySelectorAll(":scope > .sheet, :scope > .stack > .sheet").forEach((sh => {
   if ("DETAILS" === sh.tagName) return;
   const hd = sh.firstElementChild;
   if (!hd || !hd.matches("h2, h3.h3, .between")) return;
   if (n++ < keep || sh.classList.contains("shc")) return;
   const key = m + "|" + hd.textContent.trim().slice(0, 60), o = shcSet().has(key);
   sh.dataset.shk = key, sh.classList.add("shc"), sh.classList.toggle("open", o), hd.classList.add("shc-h"), 
   hd.setAttribute("role", "button"), hd.setAttribute("tabindex", "0"), hd.setAttribute("aria-expanded", String(o));
  }));
 }
 function shcWatch(m) {
  const box = document.querySelector(`[data-mod="${m}"]`);
  if (!box) return;
  if (shcApply(m), box._shc) return;
  let q = 0;
  box._shc = new MutationObserver((() => {
   q || (q = 1, requestAnimationFrame((() => {
    q = 0, shcApply(m);
   })));
  })), box._shc.observe(box, {
   childList: !0,
   subtree: !0
  });
 }
 function shcToggle(hd) {
  const sh = hd.parentElement, o = !sh.classList.contains("open");
  sh.classList.toggle("open", o), hd.setAttribute("aria-expanded", String(o)), o ? shcSet().add(sh.dataset.shk) : shcSet().delete(sh.dataset.shk);
 }
 document.addEventListener("click", (a => {
  const mb = a.target.closest && a.target.closest(".modc-h");
  if (mb) return void shcModOpen(mb.parentElement, !mb.parentElement.classList.contains("open"));
  const hd = a.target.closest && a.target.closest(".shc-h");
  !hd || a.target !== hd && a.target.closest("a, button, input, select, textarea, label, [data-pop]") || shcToggle(hd);
 })), document.addEventListener("keydown", (a => {
  a.target && a.target.classList && a.target.classList.contains("shc-h") && ("Enter" === a.key || " " === a.key) && (a.preventDefault(), 
  shcToggle(a.target));
 }));
 function bt(t) {
  nt("spends", null, {
   top: !0
  }), setTimeout((() => function(t) {
   const a = e("#row-" + t);
   if (!a) return;
   const dd = a.closest("details");
   dd && (dd.open = !0);
   a.scrollIntoView({
    block: "center",
    behavior: d() ? "auto" : "smooth"
   }), a.classList.add("flash"), setTimeout((() => a.classList.remove("flash")), 1600);
   const s = e("#sp-" + t);
   s && setTimeout((() => s.focus({
    preventScroll: !0
   })), d() ? 0 : 400);
  }(t)), 30);
 }
 let ft = null;
 function vt(t) {
  const a = e("#" + t);
  "secDlg" === t && a.classList.toggle("drawer", !!e("#toolQ", a));
  if (ft = document.activeElement, a.open) return;
  a.showModal ? a.showModal() : a.setAttribute("open", "");
  const s = e("[data-autofocus]", a) || e(".x", a);
  s && s.focus();
 }
 function yt(e) {
  e && e.open && (e.close ? e.close() : e.removeAttribute("open"));
 }
 const gt = (e, t, a) => `<div class="grab" aria-hidden="true"></div><div class="dlg-hd"><div><h2 id="${e}">${l(t)}</h2>${a ? `<p class="sub">${a}</p>` : ""}</div><button class="x" type="button" data-close aria-label="Close">${M("close")}</button></div>`, $t = () => !0, wt = /Accor|Air India|Marriott|Club ITC|\bITC\b|IHG|Taj|NeuCoins|Tata|Hilton|Wyndham|Radisson|Lemon Tree|Shangri|Leela|Hyatt/i, kt = /Avios|Qatar|British Airways|Finnair|Iberia|KrisFlyer|Flying Blue|JAL|Asia Miles|Cathay|Etihad|Turkish|Lufthansa|Miles ?& ?More|Qantas|United|Emirates|Thai|Lotusmiles|Vietnam|AirAsia|SpiceJet|Ethiopian|Aeroplan|Malaysia|Enrich|Velocity|Saudia|Virgin|Delta|EVA|Air Canada|Japan/i, xt = e => !kt.test(e.t || e.p || "") || wt.test(e.t || e.p || ""), Mt = () => "everyday", Et = [ [ "home", "Home", "home", [ "home", "pro" ] ], [ "pay", "Pay", "pay", [ "pay" ] ], [ "cards", "My cards", "cards", [ "cards", "spends" ] ], [ "plan", "Get a card", "cardadd", [ "plan" ] ], [ "travel", "Travel", "travel", [ "travel" ] ] ], Ct = {
  home: "M3.5 10.5 12 4l8.5 6.5V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z",
  cards: "M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5zM3 10h18M7 15h3",
  spends: "M7 4.5h10M7 9h10M7 4.5h3.2a4.5 4.5 0 0 1 0 9H7l7.5 6.5",
  pay: "M4 5.5h16v13H4zM4 9.5h16M8 14.5h2.5M14 14.5h2",
  plan: "M9.5 6H20M9.5 12H20M9.5 18H20M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17",
  travel: "M12 2.8c.8 0 1.3.9 1.3 2v5.1l7.2 4.2v1.8l-7.2-2.2v4.6l2.2 1.7v1.4L12 20.6l-3.5.8V20l2.2-1.7v-4.6l-7.2 2.2v-1.8l7.2-4.2V4.8c0-1.1.5-2 1.3-2z",
  bolt: "M13 2.5 5 13.5h6l-1 8 8-11h-6z",
  star: "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z",
  explore: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z",
  points: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5v9M9.5 9.8c0-1.1 1.1-1.8 2.5-1.8s2.5.7 2.5 1.8-1.1 1.6-2.5 1.9-2.5.8-2.5 1.9 1.1 1.8 2.5 1.8 2.5-.7 2.5-1.8",
  pro: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z",
  cardadd: "M13 5H5.5A2.5 2.5 0 0 0 3 7.5v9A2.5 2.5 0 0 0 5.5 19h13a2.5 2.5 0 0 0 2.5-2.5V12M3 10h10M7 15h3M18.5 3v6M15.5 6h6"
 }, Tt = 960, Em = Et, It = () => window.innerWidth < Tt ? Em : Et, jt = {
  cards: "Cards",
  spends: "Spending",
  plan: "Get a card",
  pay: "Pay",
  home: "Home",
  travel: "Travel",
  pro: "All tools"
 }, Lt = e => "quick" === Mt() && "home" === e ? "Quick pay" : "quick" === Mt() && "pay" === e ? "More pay tools" : "easy" === Mt() && "plan" === e ? "Are they good?" : jt[e], Bt = {
  pro: {
   pay: [ "At the till", "Pay with the right card" ],
   plan: [ "Best cards", "Best fit for your spending" ],
   travel: [ "Rewards", "Use your points well" ]
  },
  everyday: {
   pay: [ "Pay", "Which card should I pay with?" ],
   plan: [ "Get a card", "The best cards for what you spend" ],
   travel: [ "Travel", "Trips, points and lounges" ]
  },
  quick: {
   pay: [ "Pay", "Which card wins this?" ],
   plan: [ "Best cards", "Best cards for you" ],
   travel: [ "Points", "Your points" ]
  },
  easy: {
   pay: [ "Pay", "Which card should I pay with?" ],
   plan: [ "My cards", "Are my cards good for me?" ],
   travel: [ "Points", "Use my points" ]
  }
 };
 function Rt(e) {
  const t = It();
  return (t.find((t => t[3].includes(e))) || t[0])[0];
 }
 function Ot() {
  const t = It(), a = e("#tabbar");
  if (!a) return;
  e("#tbN"), k.held.length;
  a.innerHTML = `<span class="tb-brand">${Ht}</span>` + t.map((e, a) => [e, a]).map((([[e, t, a], n]) => `<a href="#${e}" data-tab="${e}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ct[a]}"/></svg><i class="tb-dot" aria-hidden="true"></i><span>${"Best cards" === t ? '<i class="tl">Best cards</i><i class="ts">Best</i>' : "Spending" === t ? '<i class="tl">Spending</i><i class="ts">Spends</i>' : l(t)}</span></a>`)).join("") + "" + [].map((([e, t, a]) => `<a href="#${e}" data-tab="${e}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${Ct[a]}"/></svg><i class="tb-dot" aria-hidden="true"></i><span>${"Best cards" === t ? '<i class="tl">Best cards</i><i class="ts">Best</i>' : "Spending" === t ? '<i class="tl">Spending</i><i class="ts">Spends</i>' : l(t)}</span></a>`)).join("") + `<span class="tb-foot"><button type="button" class="tb-x" data-ask>${M("chat")}<span>Ask ${ci}</span></button><button type="button" class="tb-x tb-al" data-alerts aria-label="Alerts">${M("bell")}<span>Alerts</span><span class="bell-n" hidden></span></button><button type="button" class="tb-x" data-settings-pv>${Oa}<span>Settings</span></button></span>`, 
  a.style.setProperty("--tabs", t.length), Ot.m = window.innerWidth < Tt, Ft();
 }
 // 13 Dec (Ankit): the current-tab highlight slides to the tab you pick (none with reduced motion)
 function tbInd() {
  const w = e("#tabbar .tabbar-in") || e("#tabbar");
  if (!w) return;
  let i = w.querySelector(".tb-ind");
  const c = w.querySelector('a[aria-current="page"]');
  if (!c) return void (i && (i.style.opacity = "0"));
  i || (i = document.createElement("span"), i.className = "tb-ind", i.setAttribute("aria-hidden", "true"), w.prepend(i));
  const a = w.getBoundingClientRect(), r = c.getBoundingClientRect();
  i.style.width = r.width + "px", i.style.height = r.height + "px", i.style.transform = `translate(${r.left - a.left - w.clientLeft}px,${r.top - a.top - w.clientTop}px)`, i.style.opacity = "1", i.dataset.tab = c.dataset.tab || "", w.classList.add("has-ind");
 }
 window.addEventListener("resize", (() => requestAnimationFrame(tbInd)));
 function Ft() {
  const e = Rt(tt);
  t("#tabbar a").forEach((t => {
   t.dataset.tab === e ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
  })), requestAnimationFrame(tbInd), t(".propill").forEach((t => {
   "pro" === e ? t.setAttribute("aria-current", "page") : t.removeAttribute("aria-current");
  }));
 }
 let _t = window.innerWidth >= Tt;
 window.addEventListener("resize", (() => {
  const e = window.innerWidth < Tt;
  e !== Ot.m && (Ot.m = e, Ot(), Pt());
 }));
 function Pt() {
  t(".wsw").forEach((e => e.remove()));
  const a = It().find((e => e[3].includes(tt)));
  if (!a || a[3].length < 2 || "home" === tt) return;
  const s = e("#v-" + tt), n = s && e(".vhd, .home-top", s);
  n && n.insertAdjacentHTML("afterend", `<nav class="wsw" aria-label="${l(a[1])}">${a[3].map((e => `<a href="#${e}" ${e === tt ? 'aria-current="page"' : ""}>${l(Lt(e))}</a>`)).join("")}</nav>`);
 }
 function Nt() {
  const t = Bt[Mt()];
  [ "pay", "plan", "travel" ].forEach((a => {
   const s = e("#v-" + a);
   if (!s) return;
   const n = e(".kick", s), i = e("#t-" + a);
   n && (n.textContent = t[a][0]), i && (i.textContent = "travel" === a && "country" === k.sub.travel ? "Plan a trip" : t[a][1]);
  }));
 }
 window.addEventListener("resize", (() => {
  const e = window.innerWidth >= Tt;
  e !== _t && (_t = e, Ot(), Pt());
 }));
 const Ht = '<a class="brand" href="/" aria-label="vybe. Card planner, part of VybeMoney. Go to VybeMoney home"><img class="brand-ic" src="/icon-192.png" alt="" width="30" height="30" data-fb="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 rx=%2216%22 fill=%22%2394702F%22/%3E%3Ctext x=%2232%22 y=%2244%22 font-family=%22Georgia,serif%22 font-size=%2236%22 text-anchor=%22middle%22 fill=%22%23FFF8E7%22%3Ev%3C/text%3E%3C/svg%3E"><b>vybe<i>.</i></b><small>Card planner · part of VybeMoney</small></a>';
 window.VM_UI_REFRESH = () => {
  try {
   zt();
  } catch (e) {}
 };
 function zt() {
  const a = "quick" === Mt() || "easy" === Mt();
  t(".vhd-t, .home-top > div:first-child").forEach((t => {
   e(".brand", t) || t.insertAdjacentHTML("afterbegin", Ht);
  })), t(".modeslot").forEach((e => {
   e.innerHTML = vmAcctChip();
  })), document.documentElement.classList.toggle("mode-easy", !$t()), Ut();
 }
 function Gt() {
  e("#uxIn").addEventListener("click", (a => {
   const s = a.target.closest("[data-uxpick]");
   if (s) return e("#uxIn").dataset.pick = s.dataset.uxpick, void t("[data-uxpick]").forEach((e => e.setAttribute("aria-checked", String(e === s))));
   const n = a.target.closest("[data-uxgo]"), i = a.target.closest("[data-uxskip]");
   if (!n && !i) return;
   const r = "1" === e("#uxIn").dataset.first, o = i ? "everyday" : e("#uxIn").dataset.pick || "everyday", l = e("#uxBiz") && e("#uxBiz").checked;
   l !== !!k.gates.business && (k.gates.business = l), yt(e("#uxDlg")), function(e, t) {
    t = t || {}, k.ux = e, t.fresh && (k.mode2 = "pro" === e ? "expert" : "easy", k.feeCap = "quick" === e ? 1770 : 0, 
    "easy" === e && (k.ts = Math.max(k.ts || 0, 1))), "quick" !== e && "easy" !== e || (k.mode2 = "easy"), 
    document.documentElement.setAttribute("data-ux", e), Ps(), Ot(), Nt(), zt(), Ae.clear(), 
    Me = "", Ee();
    for (const e in K) K[e] = !0;
    S();
   }(o, {
    fresh: r || o !== k.ux
   }), track("look_" + o), ue((() => {
    rt("home" === tt || r ? "home" : tt, {
     top: !0
    }), r && !k.onb && "quick" !== o ? El(0) : r && (k.onb = !0, S());
   }));
  }));
 }
 // typical payment size for everyday spends (Release H3); kept in opts so it reaches the server search unchanged
 function tkSet() {
  const v = +(k.opts && k.opts.ticket) || 0;
  return `<details class="sheet more-set"${v ? " open" : ""}><summary><b>Small payments</b><small>${v ? "Usual payment about ₹" + v.toLocaleString("en-IN") : "Usual payment size for everyday spends"}</small></summary><p class="small" style="margin:8px 0">Cards that pay "per ₹150" or "per ₹200" pay only on full blocks of each payment, so ₹299 on a per-₹200 card earns on ₹200. Pick your usual payment for food, groceries, shopping, fuel and UPI; offers with a minimum order (like Swiggy's ₹249) drop out below it.</p><div class="seg" role="group" aria-label="Usual payment size">${[ [ 0, "Don't adjust" ], [ 200, "₹200" ], [ 300, "₹300" ], [ 500, "₹500" ], [ 1e3, "₹1,000" ] ].map((([e, t]) => `<button type="button" data-ticket="${e}" aria-pressed="${v === e}">${t}</button>`)).join("")}</div></details>`;
 }
 document.addEventListener("click", (t => {
  const tkb = t.target.closest("[data-ticket]");
  if (tkb) {
   k.opts = Object.assign({}, k.opts || {});
   const v = +tkb.dataset.ticket || 0;
   v ? k.opts.ticket = v : delete k.opts.ticket, Ae.clear(), Me = "", Ee();
   const g = tkb.closest("details");
   g && (g.querySelectorAll("[data-ticket]").forEach((b => b.setAttribute("aria-pressed", String(+b.dataset.ticket === v)))), 
   g.querySelector("summary small") && (g.querySelector("summary small").textContent = v ? "Usual payment about ₹" + v.toLocaleString("en-IN") : "Usual payment size for everyday spends"));
   for (const e in K) K[e] = !0;
   return S(), void ue();
  }
  const a = t.target.closest("[data-optcard]");
  if (a) {
   k.opts = k.opts || {};
   const e = a.dataset.optcard;
   k.opts[e] = !k.opts[e], a.setAttribute("aria-checked", String(!!k.opts[e])), Ae.clear(), 
   Me = "", Ee();
   for (const e in K) K[e] = !0;
   return S(), void ue();
  }
  const n = t.target.closest("[data-ltf-card]");
  if (n) {
   const e = n.dataset.ltfCard;
   k.ltf[e] = !k.ltf[e], k.ltf[e] || delete k.ltf[e], n.setAttribute("aria-checked", String(!!k.ltf[e]));
   {
    const t = n.querySelector("small"), a = u[e];
    t && a && (t.textContent = k.ltf[e] ? "free" : s(1.18 * a.fee));
   }
   Ae.clear(), Me = "", Ee();
   for (const e in K) K[e] = !0;
   return S(), void ueFee(e);
  }
  const i = t.target.closest("[data-feecap]");
  i && (k.feeCap = +i.dataset.feecap, S(), Ae.clear(), Me = "", Ee(), ue());
  // leave the example: its sample spending is not the visitor's, so clear it and go back to the empty start
  t.target.closest("[data-sample-exit]") && (sampleOff(), exSync(), k.preset = "", k.spend = Object.fromEntries(CATS.map((e => [ e.id, 0 ]))), 
  Object.keys(K).forEach((e => K[e] = !0)), S(), Ae.clear(), Me = "", Ee(), ue());
 }));
 const qt = (e, t) => e > 0 ? `<p class="xmore">${e} more ${l(t)} in Expert mode. <button class="linkbtn" type="button" data-mode2="expert">Show them</button></p>` : "", Vt = [ [ "My cards and spending", [ [ "cards", "", "Add or remove my cards", "Search 100+ Indian cards; no card numbers" ], [ "spends", "", "My monthly spending", "Six quick boxes, or 30+ detailed categories" ] ] ], [ "Which card", [ [ "pay", "merchant", "Which card at a shop or app", "Type where you are paying and how much" ], [ "pay", "oneoff", "A big purchase", "Phone, car, jewellery, insurance or school fees" ], [ "pay", "trip", "Travel or abroad", "Flights, hotels, forex and carrying cash" ] ] ], [ "Best set of cards", [ [ "plan", "build", "Best set of cards for me", "What your cards earn, and what would earn more" ], [ "plan", "route", "Card for each spend", "Which card to use for what, and why" ] ] ], [ "Use my points", [ [ "travel", "points", "My points and what they are worth", "Type your balances; see the best way to use each" ], [ "travel", "guide", "Ways to use points", "Every way to use points, best value first, with steps" ] ] ], [ "Vybe Pro", [] ] ];
 function snSync(e) {
  const f = () => {
   // measured from the last real tab, so the arrow's own width never keeps itself on screen
   const bs = Array.from(e.querySelectorAll("button:not(.sn-arr)")).filter((b => !b.hidden && b.offsetWidth)), lb = bs[bs.length - 1], rr = e.getBoundingClientRect().right;
   e.classList.toggle("sn-l", e.scrollLeft > 4), e.classList.toggle("sn-r", !!lb && lb.getBoundingClientRect().right > rr + 4);
  };
  // EX7 (13 Dec): on phones a small arrow sits at the right edge while more sections are off screen; a tap scrolls on
  if (!e.querySelector(".sn-arr")) {
   e.insertAdjacentHTML("beforeend", '<button type="button" class="sn-arr" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>');
   e.querySelector(".sn-arr").addEventListener("click", (t => {
    t.stopPropagation(), e.scrollBy({ left: .6 * e.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
   }));
  }
  e._sn || (e._sn = 1, e.addEventListener("scroll", f, {
   passive: !0
  }), window.ResizeObserver && new ResizeObserver(f).observe(e), new MutationObserver(f).observe(e, { subtree: !0, attributes: !0, attributeFilter: [ "hidden" ] }), setTimeout(f, 300));
  // 15 Dec (Google AI audit #7): the arrow shows only while tabs really run off screen; it is re-checked when tabs hide or the row resizes
  const b = e.querySelector('button[aria-pressed="true"]');
  b && e.scrollWidth > e.clientWidth && (e.scrollLeft = Math.max(0, b.offsetLeft - (e.clientWidth - b.offsetWidth) / 2)), f();
 }
 window.addEventListener("resize", (() => t(".subnav").forEach(snSync)), {
  passive: !0
 });
 function Ut() {
  t(".subnav button[data-sub]").forEach((e => {
   const v = e.closest(".view");
   e.hidden = We.has(e.dataset.sub) && !(v && k.sub && k.sub[v.dataset.view] === e.dataset.sub);
  })), t(".subnav").forEach((e => {
   // P1 (8 Dec): no "More" link on the sub-tab rows; the extra tools stay in Menu, All tools
   e.classList.toggle("solo", t("button[data-sub]", e).filter((e => !e.hidden)).length < 2), requestAnimationFrame((() => snSync(e)));
  })), t("[data-submore]").forEach((e => e.remove())), t(".view[data-view]").forEach((v => v.dataset.sub = k.sub && k.sub[v.dataset.view] || ""));
 }
 function Wt() {
  const e = (new Date).getHours();
  return e < 5 ? "Good night" : e < 12 ? "Good morning" : e < 17 ? "Good afternoon" : "Good evening";
 }
 document.addEventListener("click", (t => {
  t.target.closest("[data-alltools]") && (t.stopPropagation(), Vt[Vt.length - 1][1] = ct.flatMap((e => e[1])).filter((e => e[0])), 
  e("#secIn").innerHTML = gt("secT", "All tools", "Everything in the planner, in plain words.") + `<label class="vh" for="toolQ">Search tools</label><input class="inp" id="toolQ" type="search" placeholder="What do you want to do? e.g. lounge, Amazon, transfer" autocomplete="off" style="margin-bottom:12px">\n    <div id="toolL">${Vt.map((([e, t]) => `<div class="tl-g"><p class="lbl" style="margin:12px 0 4px">${l(e)}</p>${t.map((([t, a, s, n]) => `<button type="button" class="sec-r tl-i" data-go="${t}"${a ? ` data-gosub="${a}"` : ""} data-close data-k="${l((e + " " + s + " " + n).toLowerCase())}"><b>${l(s)}</b><small>${l(n)}</small></button>`)).join("")}</div>`)).join("")}\n    <div class="tl-g"><p class="lbl" style="margin:12px 0 4px">Help</p><button type="button" class="sec-r tl-i" data-ask data-close data-k="ask rupi help question chat"><b>Ask ${ci}</b><small>Type any question in plain words</small></button><button type="button" class="sec-r tl-i" data-settings data-close data-k="settings point values look theme data"><b>Settings</b><small>Point values, the look, theme and your data</small></button></div></div>\n    <p class="small" id="toolNone" hidden>Nothing matches. Try another word, or ask ${ci}.</p>`, 
  vt("secDlg"), track("all_tools"));
 }), !0), document.addEventListener("input", (a => {
  if ("toolQ" !== a.target.id) return;
  const s = a.target.value.trim().toLowerCase();
  let n = 0;
  t("#toolL .tl-i").forEach((e => {
   const t = !s || s.split(/\s+/).every((t => e.dataset.k.includes(t)));
   e.hidden = !t, t && n++;
  })), t("#toolL .tl-g").forEach((e => {
   e.hidden = !t(".tl-i", e).some((e => !e.hidden));
  })), e("#toolNone").hidden = n > 0;
 }));
 const Yt = e => e.p && e.p.yrSpend < 6e3;
 function Kt() {
  if (!V || !V.current || !k.held.length || ls() <= 0) return null;
  const e = Math.max(V.best.net, V.scratchBest ? V.scratchBest.net : -Infinity);
  if (!(e > 0)) return null;
  const t = V.current.net, a = V.scratchBest && V.scratchBest.net > V.best.net;
  return {
   cur: t,
   best: e,
   cards: a ? V.scratchBest.cards : V.best.cards,
   fromScratch: a,
   pct: Math.max(0, Math.min(100, Math.round(100 * Math.max(0, t) / e))),
   gap: Math.max(0, e - t)
  };
 }
 function Jt(e) {
  return `<div class="cvb" role="img" aria-label="Your cards today ${l(s(e.cur))} a year; ${e.fromScratch ? "best if starting today" : "best fit"} ${l(s(e.best))} a year">\n    <div class="cvb-r"><span>Your cards today</span><span class="cvb-t"><i style="width:${t = e.cur, 
  Math.max(2, Math.min(100, 100 * Math.max(0, t) / e.best)).toFixed(1) + "%"}"></i></span><b class="num">${s(e.cur)}</b></div>\n    <div class="cvb-r"><span>${e.fromScratch ? "Best if starting today" : "Best fit"}</span><span class="cvb-t best"><i style="width:100%"></i></span><b class="num">${s(e.best)}</b></div>\n  </div>`;
  var t;
 }
 const Qt = e => e.gap > 500 ? `You're leaving <b>${s(e.gap)}</b> a year on the table.` : "You don't need another card for this spend.";
 // 14 Dec (calmer Home): the same bank changes as Zt, as a count and a list for Home's folded rows
 function zParts() {
  const e = new Set(k.held.map((e => u[e] && u[e].bank)).filter(Boolean));
  if (!e.size) return null;
  const t = new Date(Date.now() + 198e5).toISOString().slice(0, 10), a = k.seenAt || "", s = CHANGES.filter((s => e.has(s.bank) && s.d <= t && (!a || s.d > a))).sort(((e, t) => t.d.localeCompare(e.d))), n = CHANGES.filter((a => e.has(a.bank) && a.d > t)).sort(((e, t) => e.d.localeCompare(t.d))).slice(0, 2);
  if (!s.length && !n.length) return null;
  const dd = x => new Date(x + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  return { n: s.length ? s.length + " new" : n.length + " coming", hot: s.length > 0, b: `<ul class="pts-b chg-l">${s.slice(0, 4).concat(n).map((x => `<li><b>${l(dd(x.d))} · ${l(x.bank)}${x.d > t ? " (coming)" : ""}</b>: ${l(x.t)}</li>`)).join("")}</ul>` };
 }
 function Zt() {
  const e = new Set(k.held.map((e => u[e] && u[e].bank)).filter(Boolean));
  if (!e.size) return "";
  const t = new Date(Date.now() + 198e5).toISOString().slice(0, 10), a = k.seenAt || "", s = CHANGES.filter((s => e.has(s.bank) && s.d <= t && (!a || s.d > a))).sort(((e, t) => t.d.localeCompare(e.d))), n = CHANGES.filter((a => e.has(a.bank) && a.d > t)).sort(((e, t) => e.d.localeCompare(t.d))).slice(0, 2);
  if (!s.length && !n.length) return "";
  return `<details class="sheet chg"${s.length ? " open" : ""}><summary><b>${s.length ? `${s.length} change${1 === s.length ? "" : "s"} for your banks${a ? " since your last visit" : ""}` : "Coming up for your banks"}</b></summary><ul class="pts-b">${s.slice(0, 4).concat(n).map((e => {
   return `<li><b>${l((a = e.d, new Date(a + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
   })))} · ${l(e.bank)}${e.d > t ? " (upcoming)" : ""}</b>: ${l(e.t)}</li>`;
   var a;
  })).join("")}</ul></details>`;
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-month-ok]");
  if (!t) return;
  k.monthSeen = t.dataset.monthOk, S();
  const a = t.closest(".month");
  a && a.remove();
 }));
 const Xt = [ [ "first", "First card or student" ], [ "young", "Salaried" ], [ "fam", "Family" ], [ "senior", "Retired" ], [ "biz", "Business owner" ], [ "trav", "Frequent traveller" ] ];
 function ea(e) {
  ps((Xt.find((t => t[0] === e)) || [ 0, "This" ])[1], (() => function(e) {
   "first" === e ? (k.preset = "genz", k.spend = Object.assign({}, PRESETS.genz.s), 
   k.useF = "first", k.mode2 = "easy", k.cSort = "value") : (k.preset = e, k.spend = Object.assign({}, PRESETS[e].s), 
   k.useF = "");
   "senior" === e && (k.mode2 = "easy", k.ts = Math.max(k.ts || 0, 1), Ps());
   "young" !== e && "fam" !== e || (k.mode2 = "easy");
   "biz" === e && (k.gates.business = !0);
   "trav" === e && (k.mode2 = "expert");
   zt(), Ae.clear(), Me = "", Ee();
   for (const e in K) K[e] = !0;
   S(), ue((() => nt("first" === e ? "cards" : "spends", null, {
    top: !0
   })));
  }(e)));
 }
 document.addEventListener("click", (t => {
  t.target.closest("[data-shareimg]") && function() {
   const e = Kt();
   if (!e) return;
   const t = document.createElement("canvas");
   t.width = 1080, t.height = 1080;
   const a = t.getContext("2d"), n = a.createLinearGradient(0, 0, 0, 1080);
   n.addColorStop(0, "#1F1B26"), n.addColorStop(1, "#0B0A0F"), a.fillStyle = n, a.fillRect(0, 0, 1080, 1080), 
   a.fillStyle = "#D8B676", a.font = "600 40px system-ui, sans-serif", a.fillText("VybeMoney Card Planner", 80, 130), 
   a.fillStyle = "#F4EEE3", a.font = "400 200px Georgia, serif", a.fillText(e.pct + "%", 80, 400), 
   a.font = "500 52px system-ui, sans-serif", a.fillText("of the best my cards can do", 80, 480), 
   a.fillStyle = "#6FD0A8", a.font = "600 64px system-ui, sans-serif", a.fillText(s(e.cur) + " a year in rewards", 80, 620), 
   a.fillStyle = "#CEC5B6", a.font = "400 40px system-ui, sans-serif", a.fillText("after annual fees", 80, 680);
   const i = k.held.map((e => u[e] && u[e].short)).filter(Boolean).slice(0, 4).join(" + ");
   a.fillStyle = "#F4EEE3", a.font = "500 38px system-ui, sans-serif", a.fillText(i.slice(0, 48), 80, 820), 
   a.fillStyle = "#9A9184", a.font = "400 34px system-ui, sans-serif", a.fillText("Check yours free: vybemoney.co.in/creditcardplanner", 80, 980), 
   t.toBlob((e => {
    if (!e) return;
    const t = document.createElement("a");
    t.href = URL.createObjectURL(e), t.download = "my-card-score.png", document.body.appendChild(t), 
    t.click(), setTimeout((() => {
     URL.revokeObjectURL(t.href), t.remove();
    }), 1e3);
   }), "image/png");
  }(), t.target.closest("#toTop") && !e("#toTop").classList.contains("sec") && window.scrollTo({
   top: 0,
   behavior: d() ? "auto" : "smooth"
  }), (() => { const ap = t.target.closest('a[rel~="sponsored"]'); if (!ap) return; const id = Object.keys(REF).find((x => REF[x] === ap.getAttribute("href"))) || "other", vw = ap.closest(".view");
   // X10: with apply links switched off, the button opens the bank's own page for that card instead
   if (window.VM_OFF.has("apply") && u[id] && u[id].source) { t.preventDefault(); window.open(u[id].source, "_blank", "noopener"); } track("apply", { card_id: id, surface: vw ? vw.id.replace(/^v-/, "") : "sheet", mode: k.mode }); })(), t.target.closest('[data-go="plan"][data-gosub="compare"]') && track("compare");
 }));
 const ta = () => {
  const e = (k.name || "").trim();
  return `<div class="home-top"><div>${e || k.held.length || k.sample || ls() > 0 ? `<p class="hello-k">${l(Wt())}${e ? ", " + l(e) : ""}</p>` : ""}</div><div class="vhd-r"><span class="modeslot"></span><button class="avatar" type="button" data-settings aria-label="Settings: account, settings and shortcuts"></button></div></div>`;
 };
 function aa(e, t) {
  const a = e ? Fr(e) : [], s = a.length ? a.find((t => Br(t[1]) === Br(e))) || a[0] : null, n = s ? s[3] : "offline", i = s ? s[0] : "", r = s ? s[4] : null, o = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly));
  return {
   m: s,
   cat: n,
   L: _r(i, n, t, r, !1, o.length ? o : CARDS.filter((e => "open" === e.status && ENG.eligible(k, e)))).sort(((e, t) => t.val - e.val)),
   mine: !!o.length
  };
 }
 // N8 (12 Dec): a note for amounts too big for any card or too small to earn
 const amtWarn = t => t > 1e6 ? `<p class="note amt-w">Check your card limit first: ${s(t)} is more than most cards allow at once, and monthly reward caps will stop most of the points. The figures below assume the whole amount goes through.</p>` : t > 0 && t < 100 ? '<p class="note amt-w">Too small to earn much: most cards give points per ₹100 or ₹150, so amounts under ₹100 often earn nothing.</p>' : "";
 function sa() {
  const e = k.pay, t = +e.amt || 0, a = (e.q || "").trim();
  if (!(a && t > 0)) return '<p class="small" style="margin:4px 2px 0">Type a shop or app, like Swiggy or Amazon, and the amount.</p>';
  if (t < 100) return amtWarn(t);
  k.payChecked || (k.payChecked = 1, K.home = !0);
  const n = aa(a, t), i = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), o = i.length ? i : CARDS.filter((e => "open" === e.status && ENG.eligible(k, e))), c = Ur(n.m, n.cat, t, o).filter((e => e.val > .5)), d = new Set, p = [];
  if (c.forEach((e => {
   const t = "icash" === e.kind ? "icash" : e.c.id;
   !d.has(t) && p.length < 3 && (d.add(t), p.push(e));
  })), c.forEach((e => {
   p.length < 3 && !p.includes(e) && p.push(e);
  })), !p.length) return window.track && track("pay_no_result", { surface: n.mine ? "mine" : "all" }), `<div class="qwin none"><b>${n.mine ? "None of your cards earns here" : "No card earns here"}</b><span>${l(TIPS[n.cat] || "Rent, fuel, wallets and tax are often excluded.")}</span></div>`;
  let h = "";
  if (i.length) {
   const e = Ur(n.m, n.cat, t, CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e))))[0];
   e && e.val > p[0].val + 50 && (h = `<p class="small" style="margin:8px 2px 0">A card you don't have would give more: <button class="linkbtn" type="button" data-card="${e.c.id}">${l(e.c.short)}</button>, about ${s(e.val)}.</p>`);
  }
  return amtWarn(t) + `<p class="lbl" style="margin:2px 2px 8px">${n.mine ? "Best ways to pay with your cards" : "Best cards for this (you can apply for these)"}</p>\n    <ol class="q3">${p.map(((e, a) => `<li class="${a ? "" : "top"}"><span class="q3-n" aria-hidden="true">${a + 1}</span><span class="q3-t"><b>${l("icash" === e.kind ? "ICICI NetBanking" : e.c.short)}</b><small>${l((e => "icash" === e.kind ? "Pay by ICICI NetBanking on iShop" : "direct" === e.kind ? "Pay with the card" : Xr(e, n.m))(e))}</small></span><span class="q3-v num"><b>${s(e.val)}</b><small>${l(r(e.val / t))} back</small></span></li>`)).join("")}</ol>${h}\n    <p class="small" style="margin:8px 2px 0">${n.m ? "Shop: " + l(n.m[1]) + ". " : "Not a shop we know, so counted as an everyday spend. "}<button class="linkbtn" type="button" data-go="pay" data-gosub="merchant">Steps and details</button></p>`;
 }
 const na = [ "Swiggy", "Zomato", "Amazon", "Flipkart", "Myntra", "Blinkit", "Uber", "BookMyShow", "Electricity bill", "IRCTC train tickets" ];
 function ia() {
  K.home = !1;
  const t = e("#v-home"), a = k.pay;
  t.innerHTML = `${ta()}\n  <form class="qpay" id="qPay" autocomplete="off"><h1 class="qask">Paying somewhere?</h1>\n    <div class="qrow"><input class="inp" id="qk-q" list="pn-list2" aria-label="Where are you paying?" placeholder="Swiggy, Amazon, a shop…" value="${l(a.q || "")}"><datalist id="pn-list2">${MERCHANTS.map((e => `<option value="${l(e[1])}"></option>`)).join("")}</datalist><div class="money qamt"><span aria-hidden="true">₹</span><input id="qk-amt" inputmode="numeric" aria-label="Amount" value="${+a.amt > 0 ? o(a.amt) : ""}"></div></div>\n    <div class="chips qchips">${na.map((e => `<button class="chip" type="button" data-qkq="${l(e)}">${l(e)}</button>`)).join("")}</div>\n    <div id="qkRes" aria-live="polite">${sa()}</div></form>\n  ${ei()}\n  ${Sr()}\n  ${function() {
   const e = Kt();
   if (!e) return "";
   const t = V && V.opts, a = t && t.moves && t.moves[0], s = a ? Math.min(100, Math.round((e.cur + a.g) / Math.max(e.cur + a.g, e.best) * 100)) : 0;
   return `<button class="qscore" type="button" data-go="plan"><b class="num">${e.pct}</b><span>Your card score out of 100.${a && s > e.pct ? ` One change gets you to ${s}.` : " You are close to the best."}</span><span aria-hidden="true">→</span></button>`;
  }()}\n  ${k.held.length ? "" : '<div class="sheet"><h2 class="h3">Add the cards you have</h2><p class="sub">Then every answer uses your own cards.</p><a class="btn sm" href="#cards" style="margin-top:12px">Add my cards</a></div>'}\n  ${function(e) {
   if (!V) return "";
   const t = k.held.filter((e => u[e] && !u[e].directoryOnly)), a = ENG.scorer(k, V.M), s = t.length ? a(t) : 0, i = CARDS.filter((e => "open" === e.status && ENG.eligible(k, e) && !t.includes(e.id))).map((e => ({
    c: e,
    g: a(t.concat(e.id)) - s
   }))).filter((e => e.g > 300)).sort(((e, t) => t.g - e.g)).slice(0, e);
   return i.length ? `<div class="sec-h"><h2>${t.length ? "Cards that would add the most" : "Best cards to start with"}</h2><button class="more" type="button" data-go="plan">See all</button></div>\n    <div class="qcards">${i.map((e => `<div class="sheet qcard"><button class="qcard-hd" type="button" data-card="${e.c.id}">${D(e.c)}<span><b>${l(e.c.name)}</b><small>${l(Va(e.c))}</small></span></button><div class="qgain"><b class="num pos">${n(e.g)}</b> a year for you, after fees</div>${xs(e.c) ? `<a class="btn block applyBtn" href="${l(REF[e.c.id])}" target="_blank" rel="sponsored noopener noreferrer">Apply: ${l(n(e.g))} a year</a><p class="small ref-tag">Partner link</p>` : ""}</div>`)).join("")}</div>` : "";
  }(3)}\n  <div class="sheet qmore"><h2 class="h3">More help</h2><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="pay" data-gosub="oneoff">A big purchase</button><button class="chip" type="button" data-go="pay" data-gosub="trip">Travel or abroad</button><button class="chip" type="button" data-go="pay" data-gosub="tricks">Money-saving tips</button><button class="chip" type="button" data-go="travel" data-gosub="points">My points</button></div></div>\n  ${Sa()}`, 
  Fa(t), zt();
 }
 const ra = [ [ "millennia", "Online shopping: 5% on Amazon, Flipkart, Myntra and Swiggy" ], [ "sbicb", "5% back on most online spends" ], [ "liveplus", "10% on food delivery, dining, groceries and bills" ], [ "amazonpay", "Amazon and bills, with no annual fee" ], [ "flipkartaxis", "Flipkart, Myntra and Cleartrip" ], [ "swiggyblck", "10% on Swiggy, Instamart and Dineout" ], [ "tataneu", "Tata brands: BigBasket, Croma, Air India, Taj" ], [ "regalia", "Travel and shopping, with lounges and SmartBuy" ], [ "travelone", "Flights and hotels; points move 1:1 to airlines and Accor" ], [ "hsbcplat", "No fee, and a way into airline transfers" ], [ "magnus", "Big spenders: high rewards above ₹1.5 lakh a month" ], [ "infinia", "Premium all-rounder, if you qualify" ] ];
 const oa = [ "amazonpay", "sbicb", "flipkartaxis", "swiggyblck", "millennia", "simplyclick", "simplysave", "tataneu", "liveplus", "icicicoral", "eternalsbi", "scapia", "idfcselect", "regalia", "infinia", "travelone", "magnus", "dcb" ];
 // Release T1: a Travel entry on Home that opens a country guide straight away
 const VM_TRIP = [ [ "ae", "Dubai" ], [ "th", "Thailand" ], [ "sg", "Singapore" ], [ "id", "Bali" ], [ "vn", "Vietnam" ], [ "jp", "Japan" ], [ "tz", "Tanzania" ] ];
 function vmTrip() {
  return `<section class="sheet hm-trip" aria-labelledby="hmTripT"><div class="between">${ha("intl", "#0E7490", "Planning a trip abroad?", "hmTripT")}<button class="more linkbtn" type="button" data-go="travel" data-gosub="country">All countries</button></div><p class="small" style="margin:4px 0 0">Country guides with visas, Indian food, lounges, which card to pay with, and a budget for your family.</p><div class="chips scroll" style="margin-top:10px">${VM_TRIP.map((([id, n]) => `<button class="chip" type="button" data-go="travel" data-gosub="country" data-hmcty="${id}">${l(n)}</button>`)).join("")}</div><p class="small hm-trip-x">Before you fly: <button class="linkbtn" type="button" data-go="pay" data-gosub="trip">Trip costs and the card to use</button> · <button class="linkbtn" type="button" data-go="pay" data-gosub="deals">Offers abroad</button> · <button class="linkbtn" type="button" data-go="travel" data-gosub="benefits" data-npcat="esim">Free eSIMs on my cards</button> · <button class="linkbtn" type="button" data-go="travel" data-gosub="lounge">Lounges on my cards</button></p></section>`;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-hmcty]");
  if (!a) return;
  const S = ctyState();
  S.c = a.dataset.hmcty, S.nts = 0, x(), track("home_trip", {
   c: S.c
  });
 }), !0);
 const la = [ [ "plan", "build", "star", "Best cards for me", "Which cards fit my spending" ], [ "pay", "trip", "flights", "Travel or abroad", "Flights, hotels, forex" ], [ "pay", "oneoff", "gift", "A big purchase", "Phone, car, jewellery" ], [ "travel", "guide", "coin", "Use my points", "Best value first" ] ], ca = [ "Which card should I use for a ₹50,000 purchase?", "How can I get the most from my points?", "Is there a better card combination for me?", "Explain how my yearly value is worked out" ], da = .2, pa = [ [ "pay", "merchant", "tag", "jw-bronze", "Pay at a shop" ], [ "plan", "build", "star", "jw-onyx", "Best cards" ], [ "plan", "cguide", "info", "jw-plum", "Card guides" ], [ "pay", "trip", "flights", "jw-petrol", "Travel abroad" ], [ "travel", "points", "coin", "jw-gold", "My points" ], [ "travel", "lounge", "lounge", "jw-emerald", "Lounges" ], [ "plan", "compare", "compare", "jw-sapphire", "Compare" ], [ "travel", "country", "intl", "jw-ruby", "Trip guide" ] ], ua = () => `<nav class="hm-jewels" aria-label="Shortcuts">${pa.map((([e, t, a, s, n]) => `<button type="button" class="hm-jw ${s}" data-go="${e}" data-gosub="${t}"><span class="jw-ic" aria-hidden="true">${M(a)}</span><span class="jw-l">${l(n)}</span></button>`)).join("")}</nav>`, ha = (e, t, a, s) => `<h2 class="h3 hh"${s ? ` id="${s}"` : ""}>${N(e, "var(--gold)")}<span>${a}</span></h2>`;
 function ma(e) {
  const t = k.pay, a = k.held.filter((e => u[e]));
  return `<form class="sheet qpay sm-pay hm-pay" id="qPay" autocomplete="off"><div class="between">${ha("tag", "#E2721B", e)}<button class="linkbtn hm-ask" type="button" data-askp="Which card should I use for a ₹50,000 purchase?">${M("chat")} Ask ${ci}</button></div>\n    <div class="qrow"><label class="vh" for="qk-q">Where are you paying?</label><input class="inp" id="qk-q" list="pn-list2" placeholder="Shop or app" value="${l(t.q || "")}"><datalist id="pn-list2">${MERCHANTS.map((e => `<option value="${l(e[1])}"></option>`)).join("")}</datalist><label class="vh" for="qk-amt">Amount in rupees</label><div class="money qamt"><span aria-hidden="true">₹</span><input id="qk-amt" inputmode="numeric" placeholder="Amount" value="${+t.amt > 0 ? o(t.amt) : ""}"></div></div>\n    <div class="chips qchips">${na.slice(0, 6).map((e => `<button class="chip" type="button" data-qkq="${l(e)}">${l(e)}</button>`)).join("")}</div>\n    <div id="qkRes" role="status" aria-live="polite">${sa()}</div>${a.length ? "" : '<p class="small" style="margin:8px 2px 0">Until you add your cards, this shows the best card anyone can get.</p>'}</form>`;
 }
 document.addEventListener("click", (t => {
  if (t.target.closest("[data-why-hide]")) {
   k.whyHide = 1, S();
   const t = e(".hm-why");
   t && t.remove();
  }
 }));
 const ba = () => `<nav class="hm-acts" aria-label="Quick actions">${la.map((([e, t, a, s, n]) => `<button type="button" data-go="${e}" data-gosub="${t}">${N(a, "#167D69")}<b>${l(s)}</b><small>${l(n)}</small></button>`)).join("")}</nav>`;
 function fa() {
  const e = function() {
   const e = k.held.filter((e => u[e] && !u[e].directoryOnly));
   if (!V || !V.current || !V.opts || !e.length || ls() <= 0) return [];
   const t = V.opts, a = ENG.scorer(k, V.M), n = a(e), o = e => {
    const t = me(e);
    return t ? `It gives about ${r(t.v)} back on ${t.cat.name.toLowerCase()}` : "It fits your spending better";
   }, l = e => e.fee && !e.relWaived ? `Yearly fee ${s(1.18 * e.fee)}${e.waiver ? ", waived if you spend " + i(e.waiver) + " a year" : ""}` : "No yearly fee", c = [], d = new Set;
   return (t.moves || []).forEach((t => {
    const s = "swap" === t.kind ? t.h.id : "add:" + t.c.id;
    if (!(d.has(s) || c.length >= 3)) if (d.add(s), "swap" === t.kind) {
     const s = a(e.concat(t.c.id)) - n, i = t.g - s;
     c.push({
      kind: "swap",
      t: `Replace ${t.h.short} with ${t.c.short}`,
      g: t.g,
      card: t.c.id,
      from: t.h,
      to: t.c,
      lines: [ [ `${t.c.short} on your spending`, s ], [ i >= 0 ? `Closing ${t.h.short}: its fee, less what it earned` : `What ${t.h.short} earned that you give up, less its fee`, i ] ],
      pts: [ o(t.c), l(t.c), `You stop paying for ${t.h.short}` ]
     });
    } else c.push({
     kind: "add",
     t: `Get the ${t.c.short} card`,
     g: t.g,
     card: t.c.id,
     to: t.c,
     lines: [],
     pts: [ o(t.c), l(t.c), "Keep the cards you have" ]
    });
   })), (t.drops || []).forEach((e => {
    d.has(e.c.id) || (d.add(e.c.id), c.push({
     kind: "drop",
     t: `Close ${e.c.short}, or ask for a free version`,
     g: e.g,
     card: e.c.id,
     from: e.c,
     lines: [],
     pts: [ "Its fee is more than it gives you", "Its spends move to your other cards", "Use up its points first" ]
    }));
   })), (t.tops || []).slice(0, 1).forEach((e => c.push({
    kind: "top",
    t: `Spend a little more on ${e.c.short}`,
    g: e.g,
    lines: [],
    pts: [ e.label, `Move ${ee(e.moves.slice(0, 2).map((e => X(e.cat).toLowerCase())))} to it` ]
   }))), c.filter((e => e.g > 500)).sort(((e, t) => t.g - e.g));
  }().slice(0, 3);
  return e.length ? `<section class="sheet hm-move" aria-labelledby="hmMvT"><div class="between">${ha("sparkle", "", "Ways to earn more", "hmMvT")}<button class="more linkbtn" type="button" data-go="plan" data-gosub="build">Details</button></div>\n    <ul class="hm-mvl">${e.map(((e, t) => `<li><button type="button" ${e.card ? `data-card="${e.card}"` : 'data-go="plan" data-gosub="build"'}><span><b>${l(e.t)}</b>${0 === t ? "<small>Best single change</small>" : ""}</span><span class="pos num">+${s(e.g)}<small>a year</small></span></button></li>`)).join("")}</ul>\n    ${e.length > 1 ? '<p class="small" style="margin:8px 0 0">Alternatives: pick one, the gains do not add up. After card fees.</p>' : '<p class="small" style="margin:8px 0 0">After card fees.</p>'}</section>` : "";
 }
 function va(e, t) {
  const a = function() {
   const e = pn(), t = [];
   Vn().filter((e => e.days >= 0 && e.days <= 30 && "news" !== e.kind)).forEach((e => t.push({
    dt: e.when,
    t: e.title,
    d: e.detail,
    go: "travel",
    sub: "track"
   })));
   const a = new Set(k.held.map((e => u[e] && u[e].bank)).filter(Boolean)), n = [ "HDFC", "SBI", "IndusInd", "ICICI", "HSBC", "Axis", "Federal", "RBL", "IDFC", "Amex", "YES", "Standard Chartered", "Kotak", "AU" ];
   DEADLINES.forEach((s => {
    const i = new Date(s.date + "T00:00:00"), r = Math.round((i - e) / 864e5);
    if (r < 0 || r > 30) return;
    const o = n.find((e => new RegExp("\\b" + e + "\\b").test(s.t)));
    o && ![ ...a ].some((e => e.startsWith(o))) || t.push({
     dt: i,
     t: s.t,
     d: s.d,
     go: "travel",
     sub: "track"
    });
   }));
   for (const a in k.exp) {
    const s = new Date(k.exp[a] + "T00:00:00"), n = Math.round((s - e) / 864e5);
    CUR[a] && n >= 0 && n <= 90 && !t.some((e => e.t.includes(CUR[a].label))) && t.push({
     dt: s,
     t: `${CUR[a].label.replace(/ at \d+:\d+$/, "")} expire`,
     d: "See the best way to use them",
     go: "travel",
     sub: "guide"
    });
   }
   if (t.sort(((e, t) => e.dt - t.dt)), V && V.current) {
    const e = V.current.per.filter((e => e.c.fee && e.c.waiver && !e.c.relWaived && !e.waived && 1.18 * e.c.fee > 500 && e.c.waiver - e.cnt > 1e3 && e.c.waiver - e.cnt < .35 * e.c.waiver)).sort(((e, t) => (e.c.waiver - e.cnt) / e.c.waiver - (t.c.waiver - t.cnt) / t.c.waiver))[0];
    e && t.push({
     t: `${s(e.c.waiver - e.cnt)} more spend a year saves the ${e.c.short} fee`,
     d: `Its ${s(1.18 * e.c.fee)} fee is waived at ${i(e.c.waiver)} a year`,
     go: "plan",
     sub: "accelerate"
    });
    const a = [];
    V.current.per.forEach((e => (e.c.ms || []).forEach((t => {
     t.at > e.cnt && t.at - e.cnt < .3 * t.at && a.push({
      p: e,
      m: t
     });
    })))), a.sort(((e, t) => e.m.at - e.p.cnt - (t.m.at - t.p.cnt))).slice(0, 1).forEach((({p: e, m: a}) => t.push({
     t: `${s(a.at - e.cnt)} more to a ${e.c.short} bonus`,
     d: a.label,
     go: "plan",
     sub: "accelerate"
    })));
   }
   return t.slice(0, 3);
  }().slice(0, t || 3);
  if (!a.length) return !On().length || Object.keys(k.bills || {}).length || (k.vouch || []).length ? "" : `<section class="sheet hm-up ${e}"><h2 class="h3">Never miss a due date</h2><p class="sub">Add your bill dates and vouchers once; we remind you here and in the bell at the top.</p><button class="btn sm ghost" type="button" data-go="travel" data-gosub="track" style="margin-top:12px">Add dates</button></section>`;
  return `<section class="sheet hm-up ${e}" aria-label="Coming up and opportunities"><div class="between">${ha("calendar", "#BE185D", "Coming up")}<button class="more linkbtn" type="button" data-alerts>All alerts</button></div>\n    <ul class="hm-upl">${a.map((e => `<li><button type="button" data-go="${e.go}" data-gosub="${e.sub}">${(e => e.dt ? `<span class="hm-dt" aria-hidden="true"><small>${l(e.dt.toLocaleDateString("en-IN", {
   month: "short"
  }))}</small><b>${e.dt.getDate()}</b></span>` : `<span class="hm-dt op" aria-hidden="true">${M("star")}</span>`)(e)}<span><b>${l(e.t)}</b><small>${l((e => e.dt ? (() => {
   const t = Math.round((e.dt - pn()) / 864e5);
   return t > 1 ? `In ${t} days` : 1 === t ? "Tomorrow" : "Today";
  })() : "Opportunity")(e))} · ${l(e.d)}</small></span></button></li>`)).join("")}</ul></section>`;
 }
 function moItems() {
  const e = pn(), a = [], n = e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0"), i = new Date(e.getFullYear(), 3 * Math.floor(e.getMonth() / 3) + 3, 0), r = Math.round((i - e) / 864e5), o = "Quarter ends " + i.toLocaleDateString("en-IN", {
   day: "numeric",
   month: "short"
  });
  try {
   Vn().filter((e => e.days >= 0 && e.days <= 31 && "news" !== e.kind)).slice(0, 5).forEach((e => a.push({
    id: "r:" + e.title,
    t: e.title,
    d: (e.days > 1 ? "In " + e.days + " days" : 1 === e.days ? "Tomorrow" : "Today") + (e.detail ? " · " + e.detail : ""),
    due: 1
   })));
  } catch (e) {}
  const s = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly));
  s.forEach((e => {
   (e.ms || []).forEach(((t, n) => {
    const i = (t.label || "").replace(/\s*\([^)]*\)/g, "");
    /a month|each month|monthly|statement cycle/i.test(i) ? a.push({
     id: "m:" + e.id + n,
     t: e.short + ": " + i,
     d: "Monthly bonus",
     card: e.id
    }) : /quarter/i.test(i) && r <= 62 && a.push({
     id: "q:" + e.id + n,
     t: e.short + ": " + i,
     d: o,
     card: e.id
    });
   })), r <= 62 && (e.perks || "").split(/;\s*/).forEach(((t, n) => {
    /quarter/i.test(t) && /lounge|visit/i.test(t) && a.push({
     id: "p:" + e.id + n,
     t: e.short + ": " + t.charAt(0).toLowerCase() + t.slice(1),
     d: o,
     card: e.id
    });
   }));
  })), ("undefined" != typeof MONTHLY ? MONTHLY : []).forEach(((e, t) => {
   const n = s.filter((t => e.pool ? t.pools && t.pools[e.pool] : e.cards.includes(t.id)));
   n.length && a.push({
    id: "x:" + t,
    t: e.t,
    d: e.d + " · " + ee(n.slice(0, 3).map((e => e.short))) + (n.length > 3 ? " and more" : "")
   });
  }));
  return {
   ym: n,
   items: a
  };
 }
 function moBox() {
  const {ym: e, items: t} = moItems();
  k.mo && k.mo.m === e || (k.mo = {
   m: e,
   d: {}
  });
  const a = k.mo.d || {}, n = pn().toLocaleDateString("en-IN", {
   month: "long"
  });
  if (!t.length) return k.held.length ? `<section class="sheet hm-mo"><h2 class="h3">This month</h2><p class="sub">Nothing to do yet. Add bill dates, vouchers and point expiry dates, and they show here as a checklist.</p><button class="btn sm ghost" type="button" data-go="travel" data-gosub="track" style="margin-top:12px">Add dates</button></section>` : "";
  const s = t.filter((e => a[e.id])).length;
  return `<section class="sheet hm-mo" aria-labelledby="hmMoT"><div class="between"><h2 class="h3" id="hmMoT">Before ${l(n)} ends</h2><span class="mo-n num" id="moN">${s} of ${t.length} done</span></div>
    <ul class="mo-l">${t.map((e => `<li><label class="mo-i"><input type="checkbox" data-mo="${l(e.id)}"${a[e.id] ? " checked" : ""}><span><b>${l(e.t)}</b><small>${l(e.d)}</small></span></label></li>`)).join("")}</ul>
    <p class="small mo-f">Finish a few days early: some cards count the day a payment settles, not the day you pay. <button class="linkbtn" type="button" data-go="travel" data-gosub="track">Add bill dates</button></p></section>`;
 }
 const TIERS = [ [ 25e3, "₹25,000", "genz", 2 ], [ 5e4, "₹50,000", "young", 2 ], [ 1e5, "₹1 lakh", "young", 2 ], [ 2e5, "₹2 lakh", "pro", 3 ], [ 5e5, "₹5 lakh", "trav", 3 ] ];
 function tierChips() {
  return `<div class="chips" role="group" aria-label="Monthly card spend" style="margin-top:12px">${TIERS.map((e => `<button class="chip" type="button" data-tier="${e[0]}" aria-pressed="false">${e[1]}</button>`)).join("")}</div><div id="tierOut" aria-live="polite"></div>`;
 }
 function tierBox() {
  return `<section class="sheet tier" aria-labelledby="tierT"><h2 class="h3" id="tierT">In a hurry? Pick your monthly card spend</h2><p class="sub">See the best cards for a typical mix at that level. Open-to-apply cards only.</p>
    <div class="chips" role="group" aria-label="Monthly card spend" style="margin-top:16px">${TIERS.map((e => `<button class="chip" type="button" data-tier="${e[0]}" aria-pressed="false">${e[1]}</button>`)).join("")}</div><div id="tierOut" aria-live="polite"></div></section>`;
 }
 function tierSpend(e) {
  const t = TIERS.find((t => t[0] === e)) || TIERS[1], a = PRESETS[t[2]].s, n = Object.values(a).reduce(((e, t) => e + t), 0), i = {};
  return CATS.forEach((t => i[t.id] = 100 * Math.round((a[t.id] || 0) * e / n / 100))), {
   T: t,
   spend: i
  };
 }
 function tierRun(a) {
  const n = e("#tierOut");
  if (!n) return;
  t("[data-tier]").forEach((e => e.setAttribute("aria-pressed", String(+e.dataset.tier === a)))), n.innerHTML = '<p class="small" style="margin-top:16px">Working it out…</p>', 
  setTimeout((async () => {
   try {
    const {T: e, spend: t} = tierSpend(a), cfg = Object.assign(JSON.parse(JSON.stringify(k)), {
     held: [],
     spend: t,
     mode: "scratch",
     max: e[3],
     sample: 0,
     stays: {}
    }), f = await le(JSON.parse(JSON.stringify(cfg)));
    if (!f) return void (n.innerHTML = '<p class="small" style="margin-top:16px">Could not reach the planner server. Check your connection and try again.</p>');
    const i = ENG.assemble(cfg, f), r = i.best || i, o = (r.cards || []).filter(Boolean);
    if (!o.length) return void (n.innerHTML = '<p class="small" style="margin-top:16px">No clear winner at this level. Add your own spending for a proper answer.</p>');
    n.innerHTML = `<div class="tier-r"><p class="tier-k">Best ${o.length > 1 ? o.length + " cards" : "card"} for about ${e[1]} a month</p><ul class="tier-c">${o.map((e => `<li><button type="button" data-card="${e.id}">${D(e)}<span><b>${l(e.short)}</b><small>${e.fee ? s(1.18 * e.fee) + " a year" + (e.waiver ? ", waived at " + i2(e.waiver) : "") : "No annual fee"}</small></span></button></li>`)).join("")}</ul><p class="tier-v"><b class="num">${s(r.net)}</b> a year back, after fees</p><p class="small">A typical spending mix, with travel booked on the bank portal and points at their easy value. Your own numbers will change this.</p><button class="btn" type="button" data-tier-use="${a}">Make it mine</button></div>`;
   } catch (e) {
    n.innerHTML = '<p class="small" style="margin-top:16px">Could not work that out. Add your cards and spending instead.</p>';
   }
  }), 40);
 }
 const i2 = e => e >= 1e5 ? "₹" + +(e / 1e5).toFixed(1) + " lakh" : s(e);
 // 18 Dec (engagement, Ankit approved "Build"): a card score before setup. 76% of visitors left without starting setup, and the
 // example was the most used action, so people want to see value before typing. Tap the cards you hold and a monthly card
 // spend; the server's quick search scores them on the typical mix for that budget (the "In a hurry?" mix), shown as an
 // estimate. "Make it exact" keeps those cards, fills the typical amounts and opens the spends step, so setup starts half
 // done. Nothing is saved until then. Only the score can be shared, never amounts or cards.
 let qsPick = [], qsTier = 5e4, qsSeq = 0, qsW = 0;
 // the most held everyday cards first, then the premium ones people in this audience hold (all with the bank's own card picture)
 const QS_IDS = () => [ "amazonpay", "flipkartaxis", "simplyclick", "millennia", "tataneu", "swiggyblck", "ace", "icicicoral", "regalia", "infinia", "magnus", "atlas" ].filter((x => u[x] && !u[x].directoryOnly && CI.has(x) && !VERT.has(x))).slice(0, 12);
 const QS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 function vmQS() {
  const ids = QS_IDS();
  if (ids.length < 3) return "";
  qsPick = qsPick.filter((x => ids.includes(x)));
  return `<section class="hp-s hp-qs" id="hpQs" aria-labelledby="hpQsT"><h2 class="hp-h2" id="hpQsT">What's your card score?</h2><p class="hp-p">Tap the cards you have. See in seconds how much of their possible value you get.</p>
    <div class="qs-g" role="group" aria-label="Cards you have">${ids.map((x => `<button type="button" class="qs-c" data-qs="${x}" aria-pressed="${qsPick.includes(x)}"><span class="art img" style="--a:${u[x].a};--b:${u[x].b}" aria-hidden="true"><img src="${CIU(x)}" alt="" loading="lazy" decoding="async" width="640" height="404"></span><span class="qs-cn">${l(u[x].short)}</span></button>`)).join("")}</div>
    <p class="qs-more">Card not here? <button class="linkbtn" type="button" data-qsmore>Add it in setup</button></p>
    <p class="qs-l" id="qsTierL">About how much goes on your cards each month?</p><div class="chips qs-t" role="group" aria-labelledby="qsTierL">${TIERS.map((t => `<button class="chip" type="button" data-qst="${t[0]}" aria-pressed="${t[0] === qsTier}">${t[1]}</button>`)).join("")}</div>
    <button class="btn ghost hp-go qs-go" type="button" data-qsgo>Get my card score</button><div id="qsOut" aria-live="polite"></div></section>`;
 }
 // the score card, drawn once from the quick answer and updated in place when the full search answers
 const qsCalc = (cfg, f) => {
  const A = ENG.assemble(cfg, f), cur = A.current ? A.current.net : 0, best = Math.max(A.best ? A.best.net : 0, A.scratchBest ? A.scratchBest.net : -Infinity);
  return best > 0 ? { cur: Math.max(0, cur), best: best, pct: Math.max(0, Math.min(100, Math.round(100 * Math.max(0, cur) / best))), gap: Math.max(0, best - cur) } : null;
 };
 const qsGap = r => r.gap > 500 ? `You could earn about <b>${s(r.gap)}</b> more a year.` : "Your cards already suit this spending well.";
 function qsFill(o, r) {
  const ring = o.querySelector(".qs-r .hx-ring");
  ring && (ring.style.setProperty("--p", r.pct), ring.querySelector("b").textContent = r.pct);
  const set = (q, v) => { const x = o.querySelector(q); x && (x.innerHTML = v); };
  set(".qs-pct", `Card score ${r.pct}/100`), set(".qs-cur", s(r.cur) + " a year"), set(".qs-best", s(r.best) + " a year"), set(".qs-gap", qsGap(r));
  const b = o.querySelector(".qs-r [data-brag]");
  b && (b.dataset.brag = r.pct);
 }
 async function qsRun() {
  const o = e("#qsOut");
  if (!o) return;
  if (!qsPick.length) return void (o.innerHTML = '<p class="small qs-msg">Tap at least one card you have.</p>');
  const my = ++qsSeq, go = e("[data-qsgo]"), wait = (p => Promise.race([ p, new Promise((r => setTimeout((() => r(null)), 21e3))) ]).catch((() => null)));
  go && (go.disabled = !0, go.textContent = "Working it out…"), o.innerHTML = "", track("score_quick", { surface: "n" + qsPick.length });
  try {
   const {T: T, spend: sp} = tierSpend(qsTier), cfg = Object.assign(JSON.parse(JSON.stringify(k)), {
    held: qsPick.slice(),
    spend: sp,
    mode: "around",
    max: Math.max(2, Math.min(7, qsPick.length + 1)),
    sample: 0,
    stays: {}
   });
   if ("function" != typeof window.VM_SEARCH) throw 0;
   // the quick search answers in a second or two; the full one (a few seconds more) checks more card sets and can only
   // find a better best set, so the score can go down a little, never up
   const fullP = wait(window.VM_SEARCH(JSON.parse(JSON.stringify(cfg)))), f = await wait(window.VM_SEARCH(JSON.parse(JSON.stringify(cfg)), 0, 1)) || await fullP;
   if (my !== qsSeq) return;
   if (!f) return void (o.innerHTML = '<p class="small qs-msg">Could not reach the planner server. Check your connection and try again.</p>');
   const r = qsCalc(cfg, f);
   if (!r) return void (o.innerHTML = '<p class="small qs-msg">No clear answer at this spend. Set up your cards for a proper one.</p>');
   const pend = !!f.fast;
   o.innerHTML = `<div class="qs-r"><div class="qs-r-h"><span class="hx-ring" style="--p:${r.pct}" aria-hidden="true"><b>${r.pct}</b></span><p><b class="qs-pct">Card score ${r.pct}/100</b><small>An estimate for ${T[1]} a month of typical spending</small></p></div>
    <dl class="qs-kv"><dt>Your cards earn about</dt><dd class="qs-cur">${s(r.cur)} a year</dd><dt>The best set for this spending</dt><dd class="qs-best">${s(r.best)} a year</dd></dl>
    <p class="qs-gap">${qsGap(r)}</p>${pend ? '<p class="qs-chk" role="status">Checking more card sets…</p>' : ""}
    <div class="qs-acts"><button class="btn hm-cta qs-fix" type="button" data-qsfix>Make it exact</button><button class="hx-share" type="button" data-brag="${r.pct}" aria-label="Share your card score">${QS_SVG}<span>Share</span></button></div>
    <p class="qs-n">Make it exact keeps these cards and fills in typical amounts for you to change. About a minute.</p></div>`;
   const rc = o.querySelector(".qs-r");
   rc && rc.scrollIntoView && innerWidth < 760 && rc.getBoundingClientRect().bottom > innerHeight && rc.scrollIntoView({ behavior: vmRM() ? "auto" : "smooth", block: "nearest" });
   pend && fullP.then((f2 => {
    if (my !== qsSeq) return;
    const c = o.querySelector(".qs-chk"), r2 = f2 && qsCalc(cfg, f2);
    r2 && qsFill(o, r2), c && c.remove();
   }));
  } catch (x) {
   my === qsSeq && (o.innerHTML = '<p class="small qs-msg">Could not work that out. Set up your cards instead.</p>');
  } finally {
   my === qsSeq && go && (go.disabled = !1, go.textContent = "Get my card score");
  }
 }
 function qsKeep(withSpend) {
  const h = qsPick.filter((x => u[x]));
  h.length && (k.held = [ ...new Set(k.held.concat(h)) ]), withSpend && (k.spend = Object.assign({}, tierSpend(qsTier).spend), k.preset = null), qsW = 1, S();
 }
 document.addEventListener("click", (ev => {
  const g = ev.target && ev.target.closest ? ev.target : null;
  if (!g) return;
  const c = g.closest("[data-qs]");
  if (c) {
   const id = c.dataset.qs, on = !qsPick.includes(id);
   qsPick = on ? qsPick.concat(id) : qsPick.filter((x => x !== id)), c.setAttribute("aria-pressed", String(on));
   const m = e("#qsOut .qs-msg");
   return void (m && on && m.remove());
  }
  const tb = g.closest("[data-qst]");
  if (tb) return qsTier = +tb.dataset.qst, void t("[data-qst]").forEach((b => b.setAttribute("aria-pressed", String(+b.dataset.qst === qsTier))));
  if (g.closest("[data-qsgo]")) return void qsRun();
  if (g.closest("[data-qsfix]")) return track("score_exact"), qsKeep(1), void El(1);
  if (g.closest("[data-qsmore]")) return qsKeep(0), void El(0, 1);
  if (g.closest("[data-qsjump]")) {
   const q = e("#hpQs");
   q && q.scrollIntoView({ behavior: vmRM() ? "auto" : "smooth", block: "start" });
  }
 }));
 function sweetFeeds(e, t) {
  const a = {};
  return (PROGS[e] ? PROGS[e].feeds : []).forEach((e => {
   t.includes(e.cur) && CUR[e.cur] && (a[e.cur] = {
    cur: e.cur,
    a: e.a,
    b: e.b
   });
  })), t.forEach((t => {
   if (a[t] || !XFER[t] || !CUR[t]) return;
   const n = XFER[t].partners.find((t => t.p === SWEET_P[e] && t.a > 0 && t.b > 0));
   n && (a[t] = {
    cur: t,
    a: n.a,
    b: n.b
   });
  })), Object.values(a);
 }

 function famBox() {
  const rows = FAMILY.map((f => `<li class="ally"><b>${l(f[0])}</b><dl class="kv wide mini"><dt>Pool</dt><dd>${l(f[1])}</dd><dt>Book for</dt><dd>${l(f[2])}</dd><dt>Catch</dt><dd>${l(f[3])}</dd></dl></li>`)).join("");
  return `<details class="acc"><summary><span>Share points with family</span></summary><div class="body"><p class="small" style="margin:0 0 8px">Pooling puts a family's points in one place; booking rules decide who those points can fly. Rules from each programme's own pages, Nov 2026.</p><ul class="ally-l">${rows}</ul></div></details>`;
 }
 function allyBox() {
  const mine = {}, all = {};
  for (const x in XFER) {
   const held = (XFER[x].cards || []).some((c => k.held.includes(c)));
   (XFER[x].partners || []).forEach((p => {
    if (!p.al || "skip" === p.v || !(p.a > 0 && p.b > 0)) return;
    (all[p.al] = all[p.al] || new Set).add(p.p);
    held && (mine[p.al] = mine[p.al] || new Set).add(p.p);
   }));
  }
  const li = ALLY.map((a => {
   const m = mine[a[0]] ? [ ...mine[a[0]] ] : [], r = all[a[0]] ? [ ...all[a[0]] ] : [];
   return `<li class="ally"><b>${l(a[0])}</b><div class="small">${l(a[1])}</div><div class="small" style="margin-top:4px">${m.length ? "<b>From your cards:</b> " + l(m.join(", ")) : r.length ? "<b>Indian bank points reach:</b> " + l(r.slice(0, 6).join(", ")) + (r.length > 6 ? " and " + (r.length - 6) + " more" : "") : ""}</div></li>`;
  })).join("");
  return `<details class="acc"><summary><span>Airline alliances in one minute</span></summary><div class="body"><p class="small" style="margin:0 0 8px">Airlines in the same alliance sell seats to each other's members, so the programme you transfer to doesn't have to be the airline you fly. Air India miles can book Lufthansa; Avios can book Japan Airlines.</p><ul class="ally-l">${li}</ul><p class="small" style="margin-top:8px"><b>Not in any alliance:</b> Emirates, Etihad and IndiGo. They have their own partner deals instead.</p><p class="small"><b>Avios are one currency.</b> Qatar Privilege Club and British Airways Club move Avios between linked accounts free and instantly, and Finnair Plus Avios can move to either. Check seats and surcharges before you move points; transfers can't be undone.</p></div></details>`;
 }
 function meetBox() {
  const rows = MEETASSIST.slice().sort(((a, b) => (b[0] && k.held.includes(b[0])) - (a[0] && k.held.includes(a[0])))).map((m => {
   const mine = m[0] && k.held.includes(m[0]);
   return `<li class="ally"><div class="ally-h"><b>${l(m[1])}</b>${mine ? ' <span class="tag">Yours</span>' : ""}<span class="ally-n">${l(m[2])}</span></div><dl class="kv wide mini"><dt>Where</dt><dd>${l(m[3])}</dd><dt>Covers</dt><dd>${l(m[4])}</dd><dt>Book</dt><dd>${l(m[5])}</dd></dl></li>`;
  })).join("");
  return `<div class="sheet"><h2 class="h3">Free meet-and-assist</h2><p class="small" style="margin-top:4px">A staff member meets you at the terminal and walks you through check-in, security and immigration. Paid, it costs a few thousand rupees per person; these cards include it. From each bank's or Visa's own terms, Nov 2026; confirm before you book.</p><ul class="ally-l" style="margin-top:12px">${rows}</ul></div>`;
 }

 const PC_AMTS = [ 1e4, 25e3, 5e4, 1e5, 2e5 ], PC_BON = [ 0, 15, 20, 25, 30 ], PC_SORT = [ [ "most", "Most points" ], [ "value", "Best value" ], [ "fast", "Fastest" ], [ "az", "A to Z" ] ];
 // PV1: a programme is worth more when the points setting is business class
 const pgV = e => e ? "both" === Fe() && null != e.vb ? e.vb : e.v : 0;
 const pcProg = n => /Avios/i.test(n) ? PROGRAMS.find((p => "avios" === p.id)) : ko[n] ? PROGRAMS.find((p => p.id === ko[n])) : null;
 const pcDays = t => {
  const m = /(\d+)(?:–(\d+))?/.exec(t || "");
  return m ? +(m[2] || m[1]) : 99;
 };
 const pcMin = s => {
  const m = /minimum ([\d,]+)/i.exec((s.how || "") + " " + (s.cap || ""));
  return m ? +m[1].replace(/,/g, "") : 0;
 };
 const pcRatio = p => {
  const f = x => Number.isInteger(x) ? o(x) : String(+x.toFixed(2));
  return f(p.a) + ":" + f(p.b);
 };
 function pcSrcs() {
  const h = gn(), all = Object.keys(XFER).filter((x => (XFER[x].partners || []).some((p => p.a > 0 && p.b > 0))));
  return [ ...all.filter((x => h.includes(x))), ...all.filter((x => !h.includes(x))) ];
 }
 function pcRows() {
  const s = XFER[k.xf.src], amt = +k.pc.amt || 0, bon = +k.pc.bonus || 0, so = k.pc.sort || "most";
  const r = (s.partners || []).filter((p => p.a > 0 && p.b > 0)).map((p => {
   const out = Math.floor(amt * p.b / p.a * (1 + bon / 100)), pr = pcProg(p.p);
   return {
    p: p,
    out: out,
    rs: pr ? Math.round(out * pgV(pr)) : null,
    unit: pr ? pr.unit : /Accor|Bonvoy|ITC|IHG|Hilton|Wyndham|Shangri|Radisson|Postcard|Orchid Hotels|Jumeirah/i.test(p.p) ? "points" : "miles"
   };
  }));
  const poor = x => "skip" === x.p.v ? 1 : 0;
  return r.sort("value" === so ? (a, b) => (null == b.rs ? -1 : b.rs) - (null == a.rs ? -1 : a.rs) || b.out - a.out : "fast" === so ? (a, b) => pcDays(a.p.t) - pcDays(b.p.t) || b.out - a.out : "az" === so ? (a, b) => a.p.p.localeCompare(b.p.p) : (a, b) => poor(a) - poor(b) || b.out - a.out), r;
 }
 function pcLi(x) {
  const p = x.p;
  return `<li class="pc-i${"skip" === p.v ? " pc-poor" : ""}"><div class="pc-n"><b>${l(p.p)}</b>${"skip" === p.v ? ' <span class="tag">Poor value</span>' : ""}<div class="small">${pcRatio(p)}${p.t ? " · " + l(p.t) : ""}${p.g ? " · Group " + l(p.g) : ""}</div></div><div class="pc-v"><b class="num">${o(x.out)}</b><div class="small">${l(x.unit)}${null != x.rs ? ", about ₹" + o(x.rs) : ""}</div></div></li>`;
 }
 function pcOut() {
  const s = XFER[k.xf.src], amt = +k.pc.amt || 0, bon = +k.pc.bonus || 0, rows = pcRows();
  if (!rows.length) return '<p class="small">No transfer partners for these points.</p>';
  const top = rows.slice().sort(((a, b) => ("skip" === a.p.v) - ("skip" === b.p.v) || b.out - a.out))[0], mn = pcMin(s), cut = 8;
  const pv = rows.filter((x => null != x.rs)).sort(((a, b) => b.rs - a.rs))[0];
  return `<div class="pc-route" aria-hidden="true"><span class="pc-end">${l(s.label.split(" and ")[0].replace(/ \(.*\)$/, ""))}</span><span class="pc-line"><svg class="pc-plane" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0v5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5.5z"/></svg></span><span class="pc-end">${l(top.p.p)}</span></div>
  <p class="pc-big"><b class="num" data-count="${top.out}">${o(top.out)}</b> <span>${l(top.unit)} in ${l(top.p.p)} is the most ${o(amt)} points can become${bon ? " with a " + bon + "% bonus" : ""}.</span></p>
  ${pv && pv.p !== top.p ? `<p class="small" style="margin:4px 0 0">At the planner's values, ${l(pv.p.p)} is worth the most: about ₹${o(pv.rs)}.</p>` : ""}
  ${mn && amt && amt < mn ? `<p class="note" style="margin-top:8px">Below the bank's minimum transfer of ${o(mn)}.</p>` : ""}
  <div class="chips" role="group" aria-label="Sort partners" style="margin-top:12px">${PC_SORT.map((([v, t]) => `<button class="chip" type="button" data-pc-sort="${v}" aria-pressed="${(k.pc.sort || "most") === v}">${t}</button>`)).join("")}</div>
  <ul class="pc-l">${rows.slice(0, cut).map(pcLi).join("")}</ul>
  ${rows.length > cut ? `<details class="acc"><summary><span>All ${rows.length} partners</span></summary><div class="body"><ul class="pc-l">${rows.slice(cut).map(pcLi).join("")}</ul></div></details>` : ""}
  <p class="small" style="margin-top:8px">Rupee values use the planner's typical value for that programme; blank where it has none. ${s.cap ? "Caps: " + l(s.cap) : ""}</p>`;
 }
 function pcBox() {
  k.pc = k.pc || {};
  const s = XFER[k.xf.src];
  if (!s) return "";
  if (k.pc.src !== k.xf.src) {
   k.pc.src = k.xf.src;
   const b = +(k.bal || {})[k.xf.src] || 0;
   k.pc.amt = b > 0 ? b : k.pc.amt || 25e3;
  }
  const amt = +k.pc.amt || 0, bon = +k.pc.bonus || 0, h = gn(), src = pcSrcs();
  return `<div class="sheet pc pc-go" id="pcBox"><h2 class="h3">What your points become</h2><p class="small" style="margin-top:4px">Every partner for one balance at the bank's current ratio. Transfers are one-way, so move only what a booking needs.</p>
  <div class="grid-inp" style="margin-top:12px"><div><label class="lbl" for="pc-src">Points from</label><select class="inp" id="pc-src" data-pc-src>${src.map((x => `<option value="${x}" ${x === k.xf.src ? "selected" : ""}>${l(XFER[x].label)}${h.includes(x) ? " (yours)" : ""}</option>`)).join("")}</select></div>
  <div><label class="lbl" for="pc-amt">How many</label><div class="money"><span aria-hidden="true">#</span><input id="pc-amt" data-pc-amt inputmode="numeric" value="${o(amt)}"></div></div></div>
  <div class="chips scroll" role="group" aria-label="Quick amounts" style="margin-top:8px">${PC_AMTS.map((a => `<button class="chip" type="button" data-pc-q="${a}" aria-pressed="${a === amt}">${o(a)}</button>`)).join("")}</div>
  <div class="pc-bon"><span class="small">Is a transfer bonus running?</span><div class="chips" role="group" aria-label="Transfer bonus">${PC_BON.map((b => `<button class="chip" type="button" data-pc-b="${b}" aria-pressed="${b === bon}">${b ? "+" + b + "%" : "None"}</button>`)).join("")}</div></div>
  <div id="pcOut">${pcOut()}</div></div>`;
 }
 function pcRefresh(focus) {
  const b = e("#pcBox");
  if (!b) return;
  if (focus) {
   const t = e("#pcOut");
   t && (t.innerHTML = pcOut());
  } else b.outerHTML = pcBox();
  e("#pcBox") && e("#pcBox").classList.add("pc-go");
  vmCount();
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-pc-q],[data-pc-b],[data-pc-sort]");
  if (!a || !a.closest("#pcBox")) return;
  k.pc = k.pc || {};
  a.dataset.pcQ ? k.pc.amt = +a.dataset.pcQ : a.dataset.pcB ? k.pc.bonus = +a.dataset.pcB : k.pc.sort = a.dataset.pcSort;
  x(), pcRefresh();
 }));
 document.addEventListener("change", (t => {
  const a = t.target;
  a.matches && a.matches("[data-pc-src]") && (k.xf.src = a.value, k.xf.partner = 0, K.transfer = !0, mt("transfer"), S());
 }));
 let pcT = 0;
 document.addEventListener("input", (t => {
  const a = t.target;
  a.matches && a.matches("[data-pc-amt]") && (k.pc = k.pc || {}, k.pc.amt = Math.min(1e8, v(a.value)), clearTimeout(pcT), pcT = setTimeout((() => {
   x(), pcRefresh(1);
   e("#pcBox") && e("#pcBox").querySelectorAll("[data-pc-q]").forEach((b => b.setAttribute("aria-pressed", String(+b.dataset.pcQ === k.pc.amt))));
  }), 220));
 }));
 const FEATS = [ [ "fx", "Low or zero forex" ], [ "lounge", "Unlimited lounges" ], [ "air", "Points to airlines" ], [ "accor", "Points to Accor" ], [ "ai", "Points to Air India" ], [ "meet", "Free meet-and-assist" ], [ "start", "Good first cards" ], [ "prem", "Fee ₹10,000 or more" ], [ "invite", "Invite or relationship" ], [ "biz", "For business owners" ] ];
 function featList(f) {
  const C = Object.values(u).filter((c => c && c.id)), xcards = (re, al) => {
   const m = new Map;
   for (const xk in XFER) {
    const ps = (XFER[xk].partners || []).filter((p => p.a > 0 && p.b > 0 && (re ? re.test(p.p) : !/^(Hotel)$/.test(p.al))));
    ps.length && (XFER[xk].cards || []).forEach((id => u[id] && m.set(id, ps)));
   }
   return m;
  }, first = s => String(s || "").split(";")[0];
  if ("fx" === f) return C.filter((c => null != c.fx && c.fx <= 2.36)).sort(((a, b) => a.fx - b.fx || a.fee - b.fee)).map((c => [ c, 0 === c.fx ? "No forex markup" : `Markup about ${String(+c.fx.toFixed(2))}% with GST` ]));
  if ("lounge" === f) return LOUNGES.filter((L => u[L.card] && (/^Unlimited/.test(L.dom || "") || /^Unlimited/.test(L.intl || "")))).map((L => [ u[L.card], `In India: ${L.dom}. Abroad: ${L.intl}.` ]));
  if ("air" === f || "accor" === f || "ai" === f) {
   const m = xcards("accor" === f ? /Accor/ : "ai" === f ? /Air India/ : null);
   return [ ...m ].map((([id, ps]) => [ u[id], "air" === f ? `${ps.length} airline programmes, e.g. ${ps.filter((p => "skip" !== p.v)).slice(0, 3).map((p => p.p.replace(/ \(Avios\)/, "") + " " + pcRatio(p))).join(", ")}` : ps.map((p => p.p + " " + pcRatio(p) + ("skip" === p.v ? " (poor value)" : ""))).join(", ") ])).map((r => (r.ok = m.get(r[0].id).some((p => "skip" !== p.v)) ? 1 : 0, r))).sort(((a, b) => k.held.includes(b[0].id) - k.held.includes(a[0].id) || b.ok - a.ok || a[0].bank.localeCompare(b[0].bank)));
  }
  if ("meet" === f) return MEETASSIST.filter((M => M[0] && u[M[0]])).map((M => [ u[M[0]], `${M[2]}. ${M[3]}` ]));
  if ("start" === f) return C.filter((c => "open" === c.status && !c.gate && c.fee <= 1e3)).sort(((a, b) => a.fee - b.fee)).map((c => [ c, first(c.perks) ]));
  if ("prem" === f) return C.filter((c => c.fee >= 1e4)).sort(((a, b) => b.fee - a.fee)).map((c => [ c, first(c.perks) ]));
  if ("invite" === f) return C.filter((c => c.gate && "business" !== c.gate)).map((c => [ c, GATES[c.gate] ? "Needs " + GATES[c.gate].need : "By invitation" ]));
  if ("biz" === f) return C.filter((c => "business" === c.gate || /^biz/.test(c.id))).map((c => [ c, first(c.perks) ]));
  return [];
 }
 function featBox() {
  const f = k.featX || "fx", L = featList(f), all = k.featAll, n = all ? L.length : Math.min(8, L.length);
  const held = L.filter((([c]) => k.held.includes(c.id))).length;
  return `<section class="sheet" aria-labelledby="ftT"><h2 class="h3" id="ftT">Find a card by feature</h2><p class="small" style="margin-top:4px">For what a card gives you rather than what it earns. Cards you hold are marked.</p>
  <div class="chips scroll" role="group" aria-label="Card feature" style="margin-top:12px">${FEATS.map((([v, t]) => `<button class="chip" type="button" data-featx="${v}" aria-pressed="${f === v}">${l(t)}</button>`)).join("")}</div>
  <p class="small" style="margin:12px 0 0">${L.length} card${1 === L.length ? "" : "s"}${held ? `, ${held} of them yours` : ""}</p>
  <ul class="roles" style="margin-top:8px">${L.slice(0, n).map((([c, why]) => `<li style="grid-template-columns:minmax(0,1fr) auto"><div><b><button class="linkbtn" type="button" data-card="${c.id}">${l(c.name)}</button></b>${k.held.includes(c.id) ? ' <span class="tag">You hold</span>' : ""}${"paused" === c.status ? ' <span class="tag">Closed to new applicants</span>' : ""}<div class="what">${l(why)}</div></div><div class="small" style="text-align:right">${l(bl(c))}</div></li>`)).join("")}</ul>
  ${L.length > 8 ? `<button class="linkbtn" type="button" data-featall style="margin-top:8px">${all ? "Show fewer" : "Show all " + L.length}</button>` : ""}</section>`;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-featx],[data-featall]");
  if (!a || !a.closest("#catOut")) return;
  a.dataset.featx ? (k.featX = a.dataset.featx, k.featAll = 0) : k.featAll = !k.featAll, x();
  const b = e("#ftT") && e("#ftT").closest("section");
  b && (b.outerHTML = featBox());
 }));

 const vmRM = () => {
  try {
   return matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {
   return !1;
  }
 };
 const vmPrev = new Map;
 function vmKey(el) {
  if (el.dataset.gtot) return "g:" + el.dataset.gtot;
  const p = el.closest("[id]");
  return p ? p.id + ":" + el.className + ":" + [].indexOf.call(p.querySelectorAll("." + (el.classList[0] || "num")), el) : "";
 }
 function vmRoll(el, from, to, m, d) {
  const txt = el.textContent, t0 = performance.now(), fmt = n => m[1] + o(n) + m[3];
  let last = fmt(from);
  el.dataset.cing = 1, el.textContent = last;
  const step = t => {
   if (!el.isConnected || el.textContent !== last) return void delete el.dataset.cing;
   const p = Math.max(0, Math.min(1, (t - t0) / d)), ez = 1 - Math.pow(1 - p, 3);
   p < 1 ? (last = fmt(Math.round(from + (to - from) * ez)), el.textContent = last, requestAnimationFrame(step)) : (el.textContent = txt, delete el.dataset.cing);
  };
  requestAnimationFrame(step);
 }
 function vmCount() {
  const rm = vmRM();
  document.querySelectorAll(".hm-num, [data-count], [data-gtot], .sp-val .num, #spSum .num, .qk-o .num").forEach((el => {
   // 10 Dec (N1): the setup result counts up once from zero (Cl owns it); rolling it from an older figure showed −₹2,619 first
   if (el.closest("[hidden]") || !el.offsetParent || el.dataset.cing || el.closest("#wizIn")) return;
   const txt = el.textContent, m = /^(\D*)([\d,]+)(.*)$/.exec(txt);
   if (!m || el.dataset.cnt === txt) return;
   const to = +m[2].replace(/,/g, ""), key = vmKey(el), prev = key ? vmPrev.get(key) : void 0;
   if (el.dataset.cnt = txt, key && vmPrev.set(key, to), rm) return;
   if (null != prev && prev !== to && Math.abs(prev - to) < 1e9) return void vmRoll(el, prev, to, m, 260);
  }));
 }
 let vmIO = null;
 const vmSeen = new WeakSet;
 function vmReveal() {
  if (vmRM() || !("IntersectionObserver" in window)) return;
  vmIO || (vmIO = new IntersectionObserver((es => es.forEach((en => {
   const el = en.target;
   if (!vmSeen.has(el)) return vmSeen.add(el), void (en.isIntersecting && vmIO.unobserve(el));
   en.isIntersecting && (el.classList.add("rv"), vmIO.unobserve(el));
  }))), {
   rootMargin: "0px 0px -6% 0px"
  }));
  document.querySelectorAll(".view:not([hidden]) .sheet").forEach((el => {
   el.dataset.rvo || (el.dataset.rvo = 1, vmIO.observe(el));
  }));
 }
 let vmQ = 0, lfSeen = null;
 new MutationObserver((() => {
  vmQ || (vmQ = requestAnimationFrame((() => {
   vmQ = 0, vmCount(), vmReveal();
   const lb = e("#lfBox");
   lb && lb !== lfSeen && (lfSeen = lb, lfApply());
  })));
 })).observe(document.documentElement, {
  childList: !0,
  subtree: !0
 });

 const RIGHTS = [ [ "Closing a card", "Ask through any channel the bank offers. Once your dues are cleared, it must close the card within 7 working days or pay you ₹500 for each day of delay. Use or move your points first." ], [ "Part payments", "If you pay only part of the bill, interest and late fees apply to the unpaid balance, not to the whole bill." ], [ "Your billing date", "You can choose the start or end date of your billing cycle at least once." ], [ "Going over the limit", "The bank can't let you spend over your limit, or charge an over-limit fee, unless you agreed to it. You can switch it on or off in the bank's app." ], [ "Cards you didn't ask for", "Banks can't issue them. If you don't agree to activate one, it must be closed at no cost to you." ], [ "When a complaint goes nowhere", "Complain to the bank first. If it doesn't reply within 30 days, rejects the complaint or you're unhappy with the answer, take it to the RBI Ombudsman at cms.rbi.org.in." ] ], REPORT = [ [ "A free report every year", "Each of the four credit bureaus (TransUnion CIBIL, Experian, Equifax and CRIF High Mark) must give you one free full credit report with your score every calendar year." ], [ "A wrong entry", "If a paid bill shows as late or a closed card still shows open, raise a dispute with the bureau or the bank. If it isn't fixed within 30 days of your first complaint, you are owed ₹100 for every day after that." ], [ "What to keep", "Your payment receipts, the closure confirmation and the bank's complaint reference number. They settle most disputes quickly." ] ];
 function rightsBox() {
  const li = a => a.map((([t, d]) => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(t)}</b><div class="what">${l(d)}</div></div></li>`)).join("");
  return `<details class="sheet pk-more" id="rightsBox"><summary><b>Your rights as a cardholder</b> <span class="small" style="font-weight:400">and your credit report</span></summary>
  <p class="small" style="margin:8px 0 0">From the RBI's credit card rules and its credit-report rules, as of November 2026.</p>
  <ul class="roles" style="margin-top:8px">${li(RIGHTS)}</ul>
  <h3 class="h3" style="margin-top:16px">Your credit report</h3>
  <ul class="roles" style="margin-top:8px">${li(REPORT)}</ul>
  <p class="small" style="margin:12px 0 0"><a href="https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/FAQMDCreditCardandDebitCard.pdf" target="_blank" rel="noopener noreferrer">RBI card rules, questions and answers</a> · <a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13154&Mode=0" target="_blank" rel="noopener noreferrer">RBI credit-report compensation rule</a> · <a href="https://cms.rbi.org.in" target="_blank" rel="noopener noreferrer">RBI complaint portal</a></p></details>`;
 }
 const TAXPG = [ [ .72, "0.72%", "HDFC gateway, with an HDFC card" ], [ .8, "0.80%", "HDFC gateway with other cards, or Kotak" ], [ .85, "0.85%", "ICICI or Federal Bank gateway" ], [ .9, "0.90%", "Canara Bank gateway" ], [ 1, "1%", "Bank of Maharashtra or Bandhan gateway" ] ];
 function taxBox() {
  return `<div class="note" id="oneoffTax" style="margin-top:12px" ${"govt" !== us.cat ? "hidden" : ""}><b>Paying income tax by card?</b> On the income tax portal the card fee depends on the payment gateway you pick, plus 18% GST. UPI, RuPay debit cards and net banking with an authorised bank cost nothing.
  <div class="chips" role="group" aria-label="Portal card fee" style="margin-top:8px">${TAXPG.map((([v, t, d]) => `<button class="chip" type="button" data-taxpg="${v}" title="${l(d)}" aria-pressed="${+us.surcharge === v}">${t}</button>`)).join("")}</div>
  <p class="small" style="margin:8px 0 0">${TAXPG.map((([, t, d]) => t + " " + d)).join("; ")}. <a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/tax-payment-modes-under-e-pay-tax-UM" target="_blank" rel="noopener noreferrer">Fee table on the portal</a></p></div>`;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-taxpg]");
  if (!a) return;
  us.surcharge = +a.dataset.taxpg, us.surchargeGst = !0;
  const f = e("#oneoffFee"), g = e('[data-oneoff-check="surchargeGst"]');
  f && (f.value = String(us.surcharge)), g && (g.checked = !0), e("#oneoffTax").querySelectorAll("[data-taxpg]").forEach((b => b.setAttribute("aria-pressed", String(b === a)))), ms();
 }));
 document.addEventListener("change", (t => {
  t.target && "oneoffCat" === t.target.id && e("#oneoffTax") && (e("#oneoffTax").hidden = "govt" !== t.target.value);
 }));
 function bookBox() {
  const st = [ [ "Names", "Each traveller's name must match the passport. Banks expect the loyalty account to be in the cardholder's own name; book for family through the programme's own rules (Share points with family, under Move points)." ], [ "Link the account early", "Axis needs 5 working days after you link a new loyalty ID before the first transfer. KrisFlyer won't ticket a nominee within 72 hours of adding one, and a nominee then stays for 6 months." ], [ "Land the points, then book", "Transfers are one-way and some take up to 10 working days. Move the exact amount and book as soon as the points arrive." ] ];
  return `<div class="sheet"><h2 class="h3">Account checks before you transfer</h2><ul class="roles" style="margin-top:8px">${st.map((([t, d]) => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(t)}</b><div class="what">${l(d)}</div></div></li>`)).join("")}</ul>
  <div class="chips" style="margin-top:12px"><button class="chip" type="button" data-go="travel" data-gosub="transfer">Points calculator</button><button class="chip" type="button" data-go="travel" data-gosub="cancel">Change or cancel rules</button></div></div>`;
 }

 const NP_CAT = [ [ "abroad", "Spending and travel abroad" ], [ "esim", "Free eSIMs and travel data" ], [ "airport", "At the airport" ], [ "hotels", "Hotel stays" ], [ "dining", "Dining and offers" ], [ "member", "Welcome gifts and memberships" ], [ "help", "Concierge and help" ] ];
 const NP_T = [ [ "all", "All cards" ], [ "vinf", "Visa Infinite" ], [ "vsig", "Visa Signature" ], [ "vplat", "Visa Platinum" ], [ "mwe", "Mastercard World Elite" ], [ "mw", "Mastercard World" ] ];
 function netBox() {
  const t = k.npT || "all", fit = p => "all" === t || p.tiers.includes(t) || p.tiers.includes("vany") && "v" === t[0] || p.tiers.includes("many") && "m" === t[0] || "vsig" === t && p.tiers.includes("vinf") && !1;
  const L = NETPERKS.filter(fit);
  return `<section class="sheet" id="netBox" aria-labelledby="npT"><h2 class="h3" id="npT">Visa and Mastercard perks</h2><p class="small" style="margin-top:4px">These come from the card network, not the bank, so they sit on top of your card's own benefits. Your card's tier is printed on it (Infinite, Signature, World Elite). Checked on Visa's and Mastercard's own sites, 20 Nov 2026; free eSIM offers checked on the providers' pages, 13 Dec 2026.</p>
  <div class="chips scroll" role="group" aria-label="Card tier" style="margin-top:12px">${NP_T.map((([v, n]) => `<button class="chip" type="button" data-npt="${v}" aria-pressed="${t === v}">${l(n)}</button>`)).join("")}</div>
  ${NP_CAT.map((([cv, cn], i) => {
   const it = L.filter((p => p.cat === cv));
   return it.length ? `<details class="acc" data-npc="${cv}"${(k.npC && L.some((p => p.cat === k.npC)) ? k.npC === cv : 0 === i) ? " open" : ""}><summary><span>${l(cn)}</span> <span class="tag">${it.length}</span></summary><div class="body"><ul class="ally-l">${it.map((p => `<li class="ally"><div class="ally-h"><b>${l(p.t)}</b> <span class="tag np-${"Visa" === p.net ? "v" : "m"}">${p.net}</span>${p.till ? `<span class="ally-n small">Till ${l(p.till)}</span>` : ""}</div><div class="small" style="margin-top:2px;color:var(--ink-3)">${l(p.who)}${p.conf ? " · " + p.conf + " confidence" : ""}</div><p class="small" style="margin:8px 0 0">${l(p.d)}</p><p class="small" style="margin:4px 0 0"><b>How:</b> ${l(p.how)} <a href="${l(p.src)}" target="_blank" rel="noopener noreferrer">Source</a></p></li>`)).join("")}</ul></div></details>` : "";
  })).join("")}
  <p class="small" style="margin:12px 0 0">Mastercard benefits depend on your bank taking part, so check with it first. Offers end or change without notice.</p></section>`;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-npcat]");
  a && (k.npC = a.dataset.npcat, setTimeout((() => {
   const b = e("#netBox");
   b && (b.outerHTML = netBox(), (e('#netBox [data-npc="' + k.npC + '"]') || e("#netBox")).scrollIntoView({ block: "start" }));
  }), 60));
 }));
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-npt]");
  if (!a) return;
  k.npT = a.dataset.npt, x();
  const b = e("#netBox");
  b && (b.outerHTML = netBox());
 }));
 const lfD = s => /^Unlimited/.test(s || "") ? "u" : /^(None|Pay-per-use|Paid)/.test(s || "") || !s ? "n" : "y", lfG = s => !s || /^(None|Paid)/.test(s) ? "n" : "y";
 const LF_COV = [ [ "any", "Any" ], [ "dom", "In India" ], [ "intl", "Abroad" ], [ "both", "Both" ], [ "unl", "Unlimited" ] ], LF_FEE = [ [ "any", "Any fee" ], [ "0", "No annual fee" ], [ "1000", "Up to ₹1,000" ], [ "5000", "Up to ₹5,000" ], [ "10000", "Up to ₹10,000" ] ];
 function lfBox(rows) {
  const f = k.lf || {}, banks = [ ...new Set(rows.map((r => r.c.bank))) ].sort();
  return `<div class="lf" id="lfBox"><div class="lf-g"><span class="small">Bank</span><select class="inp" data-lf="bank" aria-label="Bank"><option value="">All banks</option>${banks.map((b => `<option ${f.bank === b ? "selected" : ""}>${l(b)}</option>`)).join("")}</select></div>
  <div class="chips scroll" role="group" aria-label="Where" style="margin-top:8px">${LF_COV.map((([v, t]) => `<button class="chip" type="button" data-lfc="${v}" aria-pressed="${(f.cov || "any") === v}">${t}</button>`)).join("")}</div>
  <div class="chips scroll" role="group" aria-label="Annual fee" style="margin-top:8px">${LF_FEE.map((([v, t]) => `<button class="chip" type="button" data-lff="${v}" aria-pressed="${(f.fee || "any") === v}">${t}</button>`)).join("")}</div>
  <label class="small lf-chk" style="margin-top:8px"><input type="checkbox" data-lf="guest" ${f.guest ? "checked" : ""}> Guests get in free too</label>${k.held.some((e => rows.some((r => r.c.id === e)))) ? `<label class="small lf-chk" style="margin-top:4px"><input type="checkbox" data-lf="mine" ${false !== f.mine ? "checked" : ""}> Only my cards</label>` : ""}
  <p class="small" id="lfN" style="margin:8px 0 0"></p></div>`;
 }
 function lfApply() {
  const f = k.lf || {}, rs = document.querySelectorAll("#lngOut tr[data-lb]");
  let n = 0;
  rs.forEach((r => {
   const d = r.dataset, c = f.cov || "any", fee = +d.lfee, ok = (!f.bank || d.lb === f.bank) && ("any" === c || "dom" === c && "n" !== d.ld || "intl" === c && "n" !== d.li || "both" === c && "n" !== d.ld && "n" !== d.li || "unl" === c && ("u" === d.ld || "u" === d.li)) && (!f.fee || "any" === f.fee || fee <= +f.fee) && (!f.guest || "y" === d.lg) && (false === f.mine || "1" !== d.lhas || "1" === d.lh);
   r.hidden = !ok, ok && n++;
  }));
  const p = e("#lfN");
  p && (p.textContent = n === rs.length ? `${n} cards` : n ? `${n} of ${rs.length} cards match` : "No card matches all of these. Try fewer filters.");
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-lfc],[data-lff]");
  if (!a || !a.closest("#lfBox")) return;
  k.lf = k.lf || {}, a.dataset.lfc ? k.lf.cov = a.dataset.lfc : k.lf.fee = a.dataset.lff, x();
  a.parentElement.querySelectorAll(".chip").forEach((b => b.setAttribute("aria-pressed", String(b === a)))), lfApply();
 }));
 document.addEventListener("change", (t => {
  const a = t.target;
  a.closest && a.closest("#lfBox") && a.dataset.lf && (k.lf = k.lf || {}, k.lf[a.dataset.lf] = "checkbox" === a.type ? a.checked : a.value, x(), lfApply());
 }));

 function awFeeds(prog, curs) {
  const P = AW_PROG[prog], out = {};
  if (!P) return [];
  const pk = "avios" === prog ? "qatar" : prog;
  (PROGS[pk] ? PROGS[pk].feeds : []).forEach((f => {
   curs.includes(f.cur) && CUR[f.cur] && (out[f.cur] = {
    cur: f.cur,
    a: f.a,
    b: f.b,
    how: f.how
   });
  }));
  curs.forEach((c => {
   if (out[c] || !CUR[c]) return;
   if (AW_NATIVE[c] && AW_NATIVE[c].includes(prog)) return void (out[c] = {
    cur: c,
    a: 1,
    b: 1,
    nat: 1
   });
   if (!XFER[c]) return;
   for (let i = 0; i < P[2].length; i++) {
    const n = XFER[c].partners.find((x => x.p === P[2][i] && x.a > 0 && x.b > 0 && "skip" !== x.v));
    if (n) {
     out[c] = {
      cur: c,
      a: n.a,
      b: n.b,
      ba: "qatar" === prog && i > 0,
      pn: P[2][i].replace(/ \(Avios\)$/, "")
     };
     break;
    }
   }
  }));
  return Object.values(out);
 }
 function tpCurs() {
  if (tpCurs.c) return tpCurs.c;
  const ps = Object.keys(AW_PROG);
  return tpCurs.c = Object.keys(CUR).filter((c => ps.some((p => awFeeds(p, [ c ]).length)) || "marriott" === c));
 }
 const tpLab = c => (XFER[c] ? XFER[c].label : CUR[c] ? CUR[c].label : c).replace(/ \(.*\)$/, "");
 const awD = Object.fromEntries(AW_DEST.map((d => [ d[0], d ]))), awCity = c => (awD[c] || AW_FROM.find((x => x[0] === c)) || [ c, AIRPORT_NAMES[c] || c ])[1];
 const awBand = (ch, d) => ch.find((r => d <= r[0]));
 function awOpts(from, to) {
  const D = awD[to];
  if (!D || from === to) return [];
  const reg = D[2], dist = Vo(from, to), out = [], ok = (h, f) => {
   const a = Vo(from, h), b = Vo(h, to);
   return null != a && null != b && a + b <= 1.3 * dist + 350 ? [ a, b ] : null;
  }, add = o => (o.eco || o.biz) && out.push(o);
  if (null == dist) return [];
  // Air India: route chart, nonstop or one change in Delhi or Mumbai
  {
   const r = AI_AWARD[from + to] || AI_AWARD[to + from];
   if (r) add({
    id: "ai",
    prog: "airindia",
    air: "Air India",
    eco: r[0],
    biz: r[3],
    conf: "High",
    tax: "in" === reg ? "aiDom" : "airindia",
    src: AW_SRC.airindia,
    how: "Search Air India's site with Maharaja points. Value seats are the cheapest and go first."
   }); else for (const h of [ "DEL", "BOM" ]) {
    if (h === from || h === to) continue;
    const a = AI_AWARD[from + h] || AI_AWARD[h + from], b = AI_AWARD[h + to] || AI_AWARD[to + h];
    if (a && b && ok(h)) {
     add({
      id: "ai",
      prog: "airindia",
      air: "Air India via " + awCity(h),
      eco: a[0] && b[0] ? a[0] + b[0] : null,
      biz: a[3] && b[3] ? a[3] + b[3] : null,
      conf: "High",
      tax: "in" === reg ? "aiDom" : "airindia",
      src: AW_SRC.airindia,
      how: "Each flight is priced on its own and the two are added."
     });
     break;
    }
   }
  }
  if ("in" === reg) return out;
  // Singapore Airlines: KrisFlyer Saver, zone to zone
  if (nl.includes(from)) {
   const z = Wo(to), via = "SIN" === to ? [ 0, 0 ] : ok("SIN"), p = z && 6 !== z && KF_SAVER[6][z - 1];
   p && via && add({
    id: "kf",
    prog: "krisflyer",
    air: "Singapore Airlines" + ("SIN" === to ? "" : " via Singapore"),
    eco: p[0] ? 1e3 * p[0] : null,
    biz: p[2] ? 1e3 * p[2] : null,
    conf: "High",
    tax: "krisflyer",
    src: KF_SRC,
    how: "Search singaporeair.com, logged in to KrisFlyer, for Saver seats."
   });
  }
  // Qatar Airways via Doha
  if ([ "DEL", "BOM", "BLR", "MAA", "HYD", "CCU", "COK", "AMD", "GOI" ].includes(from) && [ "me", "eu", "af", "saf", "na", "sa", "cau", "naf" ].includes(reg)) {
   const v = "DOH" === to ? [ dist, 0 ] : ok("DOH");
   if (v) {
    const b = awBand(AW_CH.qrOwn, v[0] + v[1]);
    add({
     id: "qr",
     prog: "qatar",
     air: "Qatar Airways" + ("DOH" === to ? "" : " via Doha"),
     eco: b[1],
     biz: b[2],
     conf: "Medium",
     tax: "qatar",
     src: AW_SRC.qatar,
     how: "Search Qatar's site with Avios on off-peak dates. Qatar doesn't publish a chart for its own flights; these are its off-peak prices for trips of this length. Peak dates cost more.",
     note: "Qsuites business seats from India are only on widebody flights."
    });
   }
  }
  // Partner flights on Avios (Qatar or British Airways), priced per flight by distance
  [ ...sl, [ "QF", "SYD", [ "BLR" ] ], [ "AY", "HEL", [ "DEL" ] ] ].forEach((([c, h, fr]) => {
   if (!fr.includes(from)) return;
   const net = {
    UL: [ "sa" ],
    CX: [ "ea", "sea", "oc", "na", "eu" ],
    BA: [ "eu", "na" ],
    MH: [ "sea", "oc" ],
    JL: [ "ea", "na" ],
    QF: [ "oc" ],
    AY: [ "eu", "ea" ]
   }[c] || [], hub = "JL" === c && "HND" === to ? "HND" : h;
   let segs = null;
   if (to === hub || "JL" === c && "NRT" === h && "HND" === to) segs = [ Vo(from, to) ]; else if (net.includes(reg)) {
    const v = ok(hub);
    v && (segs = v);
   }
   if (!segs) return;
   const pr = i => segs.reduce(((s, d) => s + awBand(AVIOS_PARTNER, d)[i]), 0);
   add({
    id: "av" + c,
    prog: "avios",
    air: AVIOS_CARRIERS[c] + (segs.length > 1 ? " via " + awCity(hub) : ""),
    eco: pr(1),
    biz: pr(3),
    conf: "Medium",
    tax: c,
    src: AVIOS_SRC,
    how: `Book on qatarairways.com or ba.com with Avios. Partner flights are priced by distance, each flight on its own; check the price in Qatar's calculator, which can come out lower than shown here.`
   });
  }));
  // Korean Air on Virgin Atlantic points, priced per flight by distance
  if ([ "DEL", "BOM" ].includes(from) && ("ICN" === to || [ "ea", "na" ].includes(reg))) {
   const segs = "ICN" === to ? [ dist ] : ok("ICN");
   if (segs) {
    const pr = i => segs.reduce(((s, d) => s + awBand(AW_CH.vsKE, d)[i]), 0);
    add({
     id: "vs",
     prog: "virgin",
     air: "Korean Air" + ("ICN" === to ? "" : " via Seoul"),
     eco: pr(1),
     biz: pr(2),
     conf: "High",
     tax: "virgin",
     src: AW_SRC.virgin,
     how: "Book on virginatlantic.com: choose Search for Reward Flights. Only Korean Air-operated flights count, and blackout dates apply."
    });
   }
  }
  // Cathay Pacific on Asia Miles
  if ([ "BOM", "DEL", "BLR" ].includes(from) && [ "ea", "sea", "oc", "na", "eu" ].includes(reg)) {
   const v = "HKG" === to ? [ dist, 0 ] : ok("HKG");
   if (v) {
    const b = "HKG" === to ? [ 0, 13e3, 33e3 ] : awBand(AW_CH.cxOwn, v[0] + v[1]);
    add({
     id: "cx",
     prog: "asiamiles",
     air: "Cathay Pacific" + ("HKG" === to ? "" : " via Hong Kong"),
     eco: b[1],
     biz: b[2],
     conf: "Medium",
     tax: "asiamiles",
     src: AW_SRC.asiamiles,
     how: "Book on cathaypacific.com with Asia Miles. The price depends on the total distance flown."
    });
   }
  }
  // Turkish Airlines to Istanbul
  [ "DEL", "BOM" ].includes(from) && "IST" === to && add({
   id: "tk",
   prog: "turkish",
   air: "Turkish Airlines",
   eco: AW_CH.tkOwn[0],
   biz: AW_CH.tkOwn[1],
   conf: "High",
   tax: "turkish",
   src: AW_SRC.turkish,
   how: "Book on turkishairlines.com. Promotional awards can drop to 20,000 in economy and 35,000 in business.",
   note: "Onward flights from Istanbul are priced separately."
  });
  // Star Alliance partners (mostly Air India) on Turkish miles, by region
  {
   const t = "PBH" === to ? null : [ "ATH", "ZAG", "DBV", "BUD" ].includes(to) ? AW_CH.tkPart.eu1 : AW_CH.tkPart[reg];
   t && add({
    id: "tkp",
    prog: "turkish",
    air: "Air India or another Star Alliance airline",
    eco: t[0],
    biz: t[1],
    conf: "High",
    tax: "turkishP",
    src: AW_SRC.turkish,
    how: "Find a Star Alliance saver seat first. Turkish shows only some partner seats online, so many members book these by phone.",
    note: "Turkish prices partner awards by region, so any city in the region costs the same."
   });
  }
  // Star Alliance partners on Aeroplan, by distance
  {
   const ch = "PBH" === to ? null : [ "eu", "me", "af", "saf", "sa", "naf" ].includes(reg) ? AW_CH.acAtl : [ "ea", "sea", "oc" ].includes(reg) ? AW_CH.acPac : null;
   if (ch) {
    const b = awBand(ch, 1.05 * dist);
    add({
     id: "ac",
     prog: "aeroplan",
     air: "Air India or another Star Alliance airline",
     eco: b[1],
     biz: b[2],
     conf: "Medium",
     tax: "aeroplan",
     src: AW_SRC.aeroplan,
     how: "Search aircanada.com with Aeroplan. Prices follow the distance flown, so a nonstop costs least."
    });
   }
  }
  // Air France and KLM to Europe on Flying Blue
  [ "DEL", "BOM", "BLR" ].includes(from) && "eu" === reg && "IST" !== to && add({
   id: "fb",
   prog: "flyingblue",
   air: "Air France or KLM via Paris or Amsterdam",
   eco: AW_CH.fbEu[0],
   biz: AW_CH.fbEu[1],
   conf: "Low",
   tax: "flyingblue",
   src: AW_SRC.flyingblue,
   how: "Flying Blue prices change with demand. These are typical starting prices; monthly Promo Rewards take up to 25% off.",
   note: "Business from Mumbai was reported at 85,000, or 63,750 on a promotion."
  });
  // EVA Air from Delhi (nonstop to Taipei from 1 Dec 2026); own-flight chart, Delhi sits in EVA's Asia zone
  if ("DEL" === from && [ "TPE", "HND", "ICN", "PVG", "HKG", "MNL" ].includes(to) && ("TPE" === to || ok("TPE"))) add({
   id: "eva",
   prog: "eva",
   air: "EVA Air" + ("TPE" === to ? "" : " via Taipei"),
   eco: AW_CH.evaAsia[0],
   biz: AW_CH.evaAsia[1],
   conf: "High",
   tax: "eva",
   src: AW_SRC.eva,
   how: "Book on evaair.com with Infinity MileageLands miles. Delhi–Taipei starts 1 December 2026, five flights a week; both flights need award seats. The ticket is valid a year from issue, and a date change on the same route is allowed.",
   note: "One price for anywhere in EVA's Asia zone, so business to Japan or Seoul costs the same as to Taipei."
  });
  return out;
 }
 function tpInit() {
  if (k.tp && Array.isArray(k.tp.rows) && (k.tp.rows = k.tp.rows.filter((r => r && CUR[r.c])), k.tp.rows.length)) return void (k.tp.from || (k.tp.from = "DEL", k.tp.to = "", k.tp.nts = 0), awD[k.tp.to] || (k.tp.to = ""));
  const cs = tpCurs(), h = gn().filter((c => cs.includes(c))), b = k.bal || {};
  k.tp = {
   rows: (h.length ? h : [ cs[0] ]).slice(0, 4).map((c => ({
    c: c,
    n: +b[c] || 0
   }))),
   pax: 2,
   ret: 1,
   cab: "any",
   mpn: 0,
   from: "DEL",
   to: "",
   nts: 0
  };
 }
 function tpBal() {
  const bal = {};
  return k.tp.rows.forEach((r => {
   r.c && r.n > 0 && (bal[r.c] = (bal[r.c] || 0) + +r.n);
  })), bal;
 }
 function tpAlloc(prog, need, bal) {
  const val = $("simple"), fs = awFeeds(prog, Object.keys(bal)).sort(((a, b) => (val[a.cur] || 0) * a.a / a.b - (val[b.cur] || 0) * b.a / b.b));
  if (!fs.length) return null;
  let left = need;
  const used = [];
  for (const f of fs) {
   if (left <= 0) break;
   const can = Math.floor(bal[f.cur] * f.b / f.a);
   if (can <= 0) continue;
   const take = Math.min(left, can), src = Math.ceil(take * f.a / f.b);
   used.push({
    f: f,
    src: src,
    got: Math.floor(src * f.b / f.a)
   }), left -= take;
  }
  const got = used.reduce(((s, u) => s + u.got), 0), cost = used.reduce(((s, u) => s + u.src * (val[u.f.cur] || 0)), 0);
  let top = null;
  if (got < need) {
   const bf = fs.find((f => AW_BUY[f.cur]));
   if (bf) {
    const srcNeed = Math.ceil((need - got) * bf.a / bf.b), buy = Math.ceil(srcNeed / AW_BUYRULE.step) * AW_BUYRULE.step;
    buy <= AW_BUYRULE.max && (top = {
     f: bf,
     buy: buy,
     rs: buy * AW_BUYRULE.price,
     got: Math.floor(buy * bf.b / bf.a)
    });
   }
  }
  return {
   fs: fs,
   used: used,
   got: got,
   cost: cost,
   top: top
  };
 }
 // Release T3: routes under about 3,500 km carry a narrower tax band (not for programmes with big surcharges)
 const awShort = (f, t, tx) => ![ "BA", "JL", "flyingblue" ].includes(tx) && (Vo(f, t) || 9e9) < 3500;
 function tpPlans() {
  const T = k.tp, bal = tpBal(), mult = T.pax * (T.ret ? 2 : 1), cabs = "any" === T.cab ? [ "eco", "biz" ] : [ T.cab ];
  const dests = T.to ? [ T.to ] : AW_DEST.map((d => d[0])).filter((d => d !== T.from)), out = [];
  dests.forEach((to => awOpts(T.from, to).forEach((op => cabs.forEach((cab => {
   const pp = op[cab];
   if (!pp) return;
   const need = pp * mult, A = tpAlloc(op.prog, need, bal);
   if (!A) return;
   const tx = AW_TAX[op.tax], sh = awShort(T.from, to, op.tax), tr0 = tx ? tx["eco" === cab ? 0 : 1] : [ 0, 0 ], tr = sh ? [ tr0[0], Math.round((tr0[0] + .4 * (tr0[1] - tr0[0])) / 500) * 500 ] : tr0;
   out.push({
    to: to,
    op: op,
    cab: cab,
    pp: pp,
    need: need,
    A: A,
    ok: A.got >= need,
    okTop: A.got < need && !!A.top,
    short: Math.max(0, need - A.got),
    tax: [ tr[0] * mult, tr[1] * mult ],
    taxC: tx ? tx[2] : "Low",
    taxN: tx ? sh ? tx[3].replace(/; Delhi–Paris[^.]*/, "") + (tx[3] ? " Short routes sit at the lower end." : "") : tx[3] : "",
    rs: A.cost + (A.top ? A.top.rs : 0) + (tr[0] + tr[1]) / 2 * mult
   });
  }))))));
  return out;
 }
 function tpHotel(p) {
  const bal = tpBal(), T = k.tp;
  p && p.A.used.forEach((u => bal[u.f.cur] -= u.src));
  const tier = p && awD[p.to] ? awD[p.to][3] : "mid", city = p ? awCity(p.to) : "", res = [];
  AW_HOTEL.forEach((H => {
   let pts = 0;
   const st = [], src = [];
   for (const c in bal) {
    const b = Math.max(0, bal[c]);
    if (!b) continue;
    if ("marriott" === c && "marriott" === H.id) {
     pts += b, st.push(`use the ${o(b)} Marriott points you hold`), src.push({
      c: c,
      b: b,
      g: b,
      nat: 1
     });
     continue;
    }
    const m = XFER[c] && XFER[c].partners.find((x => H.p.test(x.p) && x.a > 0 && x.b > 0 && "skip" !== x.v));
    if (!m) continue;
    const g = Math.floor(b * m.b / m.a);
    g >= 1e3 && (pts += g, st.push(`move ${o(b)} ${tpLab(c)} points to ${H.name} (${m.a}:${m.b}) for ${o(g)}`), src.push({
     c: c,
     b: b,
     g: g,
     a: m.a,
     bb: m.b
    }));
   }
   if (!pts) return;
   let n, per, txt, ppv = 0;
   const en = H.eur ? +T.eurN || H.eur[tier] : 0;
   if (H.eur) {
    const eur = 40 * Math.floor(pts / 2e3);
    if (eur < 40) return;
    n = Math.floor(eur / en), per = `about €${en} a night`, txt = `€${o(eur)} off an Accor bill`;
   } else {
    per = "marriott" === H.id && +T.mpn ? +T.mpn : H.ppn[tier], ppv = per;
    n = H.fifth ? +tpNights(pts, per).split(" ")[0] : Math.floor(pts / per), txt = `${o(pts)} points`, per = `about ${o(per)} points a night`;
   }
   let buy = null;
   if (!H.eur) {
    const pn = "marriott" === H.id && +T.mpn ? +T.mpn : H.ppn[tier], bc = Object.keys(bal).find((c => AW_BUY[c] && XFER[c].partners.some((x => H.p.test(x.p) && x.a > 0 && x.b > 0))));
    if (bc) {
     const m = XFER[bc].partners.find((x => H.p.test(x.p) && x.a > 0 && x.b > 0));
     for (const want of [ ...new Set([ +T.nts || 0, n + 1 ]) ].filter((w => w > n)).sort(((a, b) => b - a))) {
      const extra = pn * (want - (H.fifth ? Math.floor(want / 5) : 0)) - pts, b2 = Math.ceil(Math.ceil(extra * m.a / m.b) / AW_BUYRULE.step) * AW_BUYRULE.step;
      if (extra > 0 && b2 <= AW_BUYRULE.max) {
       buy = {
        n: want,
        pts: b2,
        rs: b2 * AW_BUYRULE.price
       };
       break;
      }
     }
    }
   }
   res.push({
    H: H,
    n: n,
    st: st,
    src: src,
    en: en,
    ppv: ppv,
    per: per,
    txt: txt,
    pts: pts,
    buy: buy
   });
  }));
  res.sort(((a, b) => b.n - a.n || a.H.conf.localeCompare(b.H.conf)));
  const any = res.some((r => r.n > 0)), fin = any ? res.filter((r => r.n > 0 || r.buy)) : res.filter((r => r.buy)).concat(res).slice(0, 1);
  return fin.length ? {
   city: city,
   tier: tier,
   list: fin.slice(0, 3)
  } : null;
 }
 function tpNights(pts, n) {
  let k5 = Math.floor(pts / (4 * n)), r = pts - 4 * n * k5, nights = 5 * k5 + Math.min(4, Math.floor(r / n));
  return nights + (1 === nights ? " night" : " nights");
 }
 let tpConfOff = 0;
 const tpRs = ([a, b]) => a === b ? "₹" + o(a) : `₹${o(a)}–₹${o(b)}`, tpConf = c => {
  // 16 Dec (Ankit): no confidence labels in the trip guide
  if (tpConfOff) return "";
  // 10 Dec (report H): say what the confidence label means, on tap
  const w = { High: "High: the airline or bank publishes this price or rule.", Medium: "Medium: from recent sightings and typical prices; check before you book.", Low: "Low: a rough estimate; real prices vary a lot." }[c] || "";
  return w ? `<button type="button" class="tp-c tp-c-${c.toLowerCase()} tp-cb" data-pop="${l(w)}" aria-expanded="false" aria-label="${l(c)} confidence: what this means">${c}</button>` : `<span class="tp-c tp-c-${c.toLowerCase()}">${c}</span>`;
 };
 function tpHotelNeed(x, want) {
  const H = x.H, need = H.eur ? 2e3 * Math.ceil(want * x.en / 40) : H.fifth ? x.ppv * (want - Math.floor(want / 5)) : x.ppv * want, mv = [];
  let left = need;
  for (const sr of x.src) {
   if (left <= 0) break;
   const take = Math.min(sr.g, left);
   left -= take, mv.push(sr.nat ? `use ${o(take)} of your ${o(sr.b)} Marriott points` : `move ${o(Math.min(sr.b, 100 * Math.ceil(take * sr.a / sr.bb / 100)))} of your ${o(sr.b)} ${tpLab(sr.c)} points (${sr.a}:${sr.bb}) for ${o(take)}`);
  }
  return mv;
 }
 function tpHotelHtml(h) {
  const T = k.tp, want = +T.nts || 0, tl = "a mid-range";
  return `<li>Hotel${h.city ? " in " + l(h.city) : ""} with what's left:<ul class="tp-h">${h.list.map((x => want && x.n > want && x.src.length ? `<li><b>${l(x.H.name)}</b>: <b>your ${want} ${1 === want ? "night" : "nights"}</b>${x.H.eur ? ` (about €${o(want * x.en)} at ${l(x.per)})` : ` (${l(x.per)})`}: ${l(tpHotelNeed(x, want).join("; "))}. Keep the rest for another trip; all your points would cover about ${x.n} nights. ${tpConf(x.H.conf)} <span class="small">${l(x.H.note)}</span></li>` : `<li><b>${l(x.H.name)}</b>: ${x.H.eur ? l(x.txt) + ", " : ""}${x.n ? `about <b>${x.n} ${1 === x.n ? "night" : "nights"}</b>` : "less than one night"} at ${"marriott" === x.H.id && +T.mpn ? "your hotel" : tl + " hotel"} (${l(x.per)}) ${tpConf(x.H.conf)}${want ? x.n >= want ? " · covers your " + want + " nights" : " · " + (want - x.n) + " short of your " + want + " nights" : ""}.${x.buy ? ` Buy <b>${o(x.buy.pts)}</b> Amex points for <b>₹${o(x.buy.rs)}</b> to make it ${x.buy.n} ${1 === x.buy.n ? "night" : "nights"}.` : ""} <span class="small">${l(x.st.join("; ").replace(/^./, (m => m.toUpperCase())))}. ${l(x.H.note)}</span></li>`)).join("")}</ul></li>`;
 }
 function tpFare(to, cab) {
  const i = "eco" === cab ? 0 : 1, d = Vo(k.tp.from, to), fit = at => {
   const g = AW_FARE[at], dd = Vo(AW_FARE_FROM[at] || "DEL", at);
   return g && g[i] && d && dd && d / dd > .7 && d / dd < 1.3 ? g[i] : 0;
  };
  let rs = fit(to);
  if (rs) return {
   rs: rs,
   at: to,
   near: 0
  };
  const r = AW_FARE_REG[awD[to] ? awD[to][2] : ""];
  return r && (rs = fit(r)) ? {
   rs: rs,
   at: r,
   near: 1
  } : null;
 }
 function tpVal(p) {
  const f = tpFare(p.to, p.cab);
  if (!f) return null;
  const T = k.tp, cash = f.rs * (null != T.cw ? T.cw : T.pax) * (T.ret ? 2 : 1), tax = (p.tax[0] + p.tax[1]) / 2, top = p.okTop ? p.A.top : null;
  const src = p.A.used.reduce(((s, u) => s + u.src), 0) + (top ? top.buy : 0);
  if (!src) return null;
  const easy = p.A.used.reduce(((s, u) => s + u.src * ((CUR[u.f.cur] || {}).simple || 0)), 0) + (top ? top.buy * ((CUR[top.f.cur] || {}).simple || 0) : 0), net = cash - tax - (top ? top.rs : 0), per = net / src, ePer = easy / src;
  return {
   f: f,
   cash: cash,
   net: net,
   per: per,
   easy: easy,
   ePer: ePer,
   v: per >= Math.max(1.5, 1.6 * ePer) ? "great" : per >= Math.max(1, 1.15 * ePer) ? "good" : "weak"
  };
 }
 const tpVerdict = {
  great: [ "Great use", "tp-v-great" ],
  good: [ "Good use", "tp-v-good" ],
  weak: [ "Weak use", "tp-v-weak" ]
 }, tpRp = n => "₹" + (n >= 10 ? o(Math.round(n)) : n.toFixed(2).replace(/0$/, ""));
 function tpValHtml(V, T) {
  if (!V) return '<p class="small tp-val" style="color:var(--ink-3)">No sample cash fare for this route, so the planner can\'t say what each point is worth here.</p>';
  const [vt, vc] = tpVerdict[V.v];
  return `<p class="small tp-val"><span class="tp-v ${vc}">${vt}</span> ${V.net >= 0 ? `Saves about <b>₹${o(Math.round(V.net))}</b>` : `Costs about <b>₹${o(Math.round(-V.net))}</b> more`} against the cheapest cash fare, after taxes: about <b>${tpRp(V.per)} a point</b>. Used the easy way (vouchers, the bank's travel portal or statement credit), the same points are worth about ${tpRp(V.ePer)} each, or ₹${o(Math.round(V.easy))} in all.${V.v === "weak" ? " The easy way is about as good here, so keep these points for a better trip." : ""} <span style="color:var(--ink-3)">Fare: ₹${o(V.f.rs)} a person one-way, cheapest on Google Flights for ${l(AW_FARE_DATE)}${V.f.near ? `, using ${l(awCity(V.f.at))} as a similar route` : ""}. Cheapest fares often exclude checked bags, so the real saving is usually higher.</span> ${tpConf(V.f.near ? "Low" : "Medium")}</p>`;
 }
 // 18 Dec (Ankit: "add the features you suggested"): each programme's expiry, family pooling and who you can book for,
 // from PROG_RULES (read on the programme's own site), plus links to check award seats and the route's cash fares.
 const progRule = key => PROG_RULES.find((r => r.k === ("avios" === key ? "qatar" : key))) || null,
  PROG_SITE = { airindia: "https://www.airindia.com/", krisflyer: "https://www.singaporeair.com/", qatar: "https://www.qatarairways.com/", avios: "https://www.qatarairways.com/", virgin: "https://www.virginatlantic.com/", asiamiles: "https://www.cathaypacific.com/", turkish: "https://www.turkishairlines.com/", aeroplan: "https://www.aircanada.com/", flyingblue: "https://www.flyingblue.com/", eva: "https://www.evaair.com/" },
  prList = r => `<ul class="pr-l"><li><b>Expiry</b> ${l(r.e)}</li>${r.p ? `<li><b>Family</b> ${l(r.p)}</li>` : ""}${r.o ? `<li><b>Book for others</b> ${l(r.o)}</li>` : ""}</ul><p class="small pr-s">${r.s.map(((x, i) => `<a href="${l(x)}" target="_blank" rel="noopener noreferrer">${0 === i ? "Programme rules" : "More"}</a>`)).join(" · ")} · checked Dec 2026</p>`,
  xfRules = X => {
   const rs = PROG_RULES.filter((r => (X.partners || []).some((p => String(p.p).indexOf(r.m) >= 0))));
   return rs.length ? `<details class="acc"><summary><span>Before you move: expiry and family rules</span></summary><div class="body"><p class="small" style="margin:0 0 8px">Points in an airline or hotel programme follow that programme's rules, not the bank's.</p>${rs.map((r => `<div class="pr"><p class="pr-n"><b>${l(r.n)}</b></p>${prList(r)}</div>`)).join("")}</div></details>` : "";
  };
 function tpExtra(c, p, T) {
  const r = progRule(c.prog), site = PROG_SITE[c.prog], gf = "https://www.google.com/travel/flights?q=" + encodeURIComponent(`Flights from ${T.from} to ${p.to} ${T.ret ? "return" : "one way"}${"eco" === p.cab ? "" : " business class"}`);
  return `<p class="small tp-chk">Check seats: ${site ? `<a href="${site}" target="_blank" rel="noopener noreferrer">award seats on ${l(site.replace(/^https:\/\/www\.|\/$/g, ""))}</a> · ` : ""}<a href="${gf}" target="_blank" rel="noopener noreferrer">this route on Google Flights</a></p>${r ? `<details class="pr-d"><summary>${l(r.n)}: expiry and family rules</summary>${prList(r)}</details>` : ""}`;
 }
 function tpCard(p, open) {
  const c = p.op, P = AW_PROG[c.prog], T = k.tp, who = `${T.pax} ${1 === T.pax ? "traveller" : "travellers"}, ${T.ret ? "return" : "one-way"}`, h = p.ok || p.okTop ? tpHotel(p) : null, A = p.A, V = p.ok || p.okTop ? tpVal(p) : null;
  const mv = u => u.f.nat ? `<li>Use <b>${o(u.src)}</b> ${l(P[1])} you already hold.</li>` : u.f.how ? `<li>Move <b>${o(u.src)}</b> ${l(tpLab(u.f.cur))} points (${l(u.f.how)}), giving ${o(u.got)} ${l(P[1])}.</li>` : `<li>Move <b>${o(u.src)}</b> ${l(tpLab(u.f.cur))} points to ${l(u.f.pn || P[0])} (${u.f.a}:${u.f.b}), giving ${o(u.got)} ${l(P[1])}${u.f.ba ? ", then combine them into Qatar Privilege Club at avios.com" : ""}.</li>`;
  const vt = V ? tpVerdict[V.v] : null;
  return `<li class="tp-i${p.ok ? "" : " tp-near"}"><details class="tp-d"${open ? " open" : ""}><summary><div class="ally-h"><b>${l(awCity(T.from))} to ${l(awCity(p.to))}</b><span class="tag">${"eco" === p.cab ? "Economy" : "Business"}</span><span class="ally-n num">${o(p.need)} ${l(P[1])}</span></div>
  <div class="small" style="color:var(--ink-3)">${l(c.air)} · ${l(P[0])}${vt ? ` · <span class="tp-v ${vt[1]}">${vt[0]}</span> ${tpRp(V.per)} a point, against ${tpRp(V.ePer)} the easy way` : ""}</div></summary>
  <div class="small" style="color:var(--ink-3);margin-top:8px">${o(p.pp)} ${l(P[1])} a person each way · ${l(who)}</div>
  <p class="small tp-tax">Taxes and fees: about <b>${tpRs(p.tax)}</b> in cash in total ${tpConf(p.taxC)}${p.taxN ? ` <span style="color:var(--ink-3)">${l(p.taxN)}</span>` : ""}</p>
  ${p.ok || p.okTop ? tpValHtml(V, T) : ""}
  ${p.ok || p.okTop ? `<ol class="tp-s">${A.used.map(mv).join("")}${p.okTop ? `<li>Buy <b>${o(A.top.buy)}</b> Amex points for <b>₹${o(A.top.rs)}</b> (₹400 per 1,000), then move them too for ${o(A.top.got)} more ${l(P[1])}. <a href="${AW_BUYRULE.src}" target="_blank" rel="noopener noreferrer">Amex top-up</a></li>` : ""}<li>Book: ${l(c.how)} <a href="${c.src}" target="_blank" rel="noopener noreferrer">Source</a></li>${h ? tpHotelHtml(h) : ""}</ol>${A.used.some((u => u.f.how || u.f.ba)) ? '<p class="note small" style="margin-top:8px">This takes more than one transfer. Allow a few days for the points to arrive, use the same name on every account, and check any yearly transfer limit your bank sets before you start.</p>' : ""}` : `<p class="small" style="margin:8px 0 0">You're <b>${o(p.short)} ${l(P[1])}</b> short. Points from ${A.fs.map((f => l(tpLab(f.cur)))).join(" or ")} can fill the gap.</p>`}
  ${p.ok || p.okTop ? tpExtra(c, p, T) : ""}
  <p class="small" style="margin:4px 0 0;color:var(--ink-3)">Points price ${tpConf(c.conf)}${c.note ? " · " + l(c.note) : ""}</p></details></li>`;
 }
 function tpBest(list, key) {
  const b = {};
  return list.forEach((p => {
   const kk = key(p);
   (!b[kk] || p.rs < b[kk].rs) && (b[kk] = p);
  })), Object.values(b);
 }
 function tpStrat() {
  const bal = tpBal(), cs = Object.keys(bal), ps = Object.keys(AW_PROG).filter((p => "avios" !== p));
  if (!cs.length) return "";
  const reach = cs.map((c => [ c, ps.filter((p => awFeeds(p, [ c ]).length)).map((p => AW_PROG[p][0])) ])), flex = reach.filter((r => r[1].length >= 3)), one = reach.filter((r => 1 === r[1].length));
  const tips = [];
  flex.length && tips.push(`<li><b>Keep ${l(flex.map((r => tpLab(r[0]))).join(" and "))} flexible.</b> ${1 === flex.length ? "They reach" : "Together they reach"} ${o(new Set(flex.flatMap((r => r[1]))).size)} airline programmes. Move them only after you've found the seat and checked the cash part.</li>`);
  one.length && tips.push(`<li><b>Plan around ${l(one.map((r => tpLab(r[0]))).join(" and "))} first.</b> ${1 === one.length ? "These go" : "These each go"} to one airline programme only (${l([ ...new Set(one.map((r => r[1][0]))) ].join(", "))}), so use them on that airline and keep flexible points for the rest.</li>`);
  const fl = cs.map((c => `${tpLab(c)} ${tpRp((CUR[c] || {}).simple || 0)}`)).join(", ");
  tips.push(`<li><b>Know your floor.</b> Used the easy way, each point is worth about: ${l(fl)}. A trip has to beat that clearly to be worth moving points for; the planner marks each idea Great, Good or Weak against it.</li>`);
  return `<details class="acc" id="tpStrat" style="margin-top:12px"><summary><span>Your redemption strategy</span></summary><div class="body small"><ol class="tp-s" style="margin-top:0">${tips.join("")}
  <li><b>Business on long flights gives the most per point.</b> Cash business fares from India are often four to five times economy, while points prices rise far less. Short economy hops rarely beat the easy way unless cash fares are high, as in school holidays.</li>
  <li><b>Pick the programme with the smallest cash part.</b> The same seat can cost very different taxes and fees depending on where you book it; each idea shows an estimate.</li>
  <li><b>Look early, or very late.</b> Qatar opens award seats about 361 days ahead; most airlines release spare seats again close to departure. Flexible dates matter more than anything else.</li>
  <li><b>Split a family across programmes.</b> If one programme has only two seats, book two there and the rest on another, or fly out and back on different programmes.</li>
  <li><b>Put leftovers into hotels.</b> Marriott gives the fifth award night free; Accor takes €40 off per 2,000 points at any hotel and date, which suits expensive cities.</li>
  <li><b>Don't transfer on hope.</b> Transfers can't be reversed. Find the seat on the airline's site, logged in, before you move a single point.</li></ol></div></details>`;
 }
 function tpAlt() {
  const bal = tpBal(), cs = Object.keys(bal);
  if (!cs.length) return "";
  const li = cs.map((c => {
   const C = CUR[c] || {}, how = String(C.how || "").split(/;|\. /)[0];
   return `<li><b>${l(tpLab(c))}</b>: about ₹${o(Math.round(bal[c] * (C.simple || 0)))} the easy way${how ? ` (${l(how)})` : ""}.</li>`;
  })).join(""), h = tpHotel(null);
  return `<details class="acc" style="margin-top:8px"><summary><span>Other ways to use these points</span></summary><div class="body small"><ul class="tp-h" style="margin-top:0">${li}</ul>${h ? `<p style="margin:8px 0 4px">Or hotel nights instead of a flight:</p><ol class="tp-s" style="margin-top:0">${tpHotelHtml(h)}</ol>` : ""}<p style="margin:8px 0 0;color:var(--ink-3)">Easy-way values are the planner's typical values for each currency, not a quote.</p></div></details>`;
 }
 function tpOut() {
  const T = k.tp, tot = T.rows.reduce(((s, r) => s + (+r.n || 0)), 0);
  if (!tot) return '<p class="note" style="margin-top:12px">Enter your points above to see trip ideas.</p>';
  const ps = tpPlans(), dest = T.to ? awCity(T.to) : "";
  ps.forEach((p => {
   p.V = p.ok || p.okTop ? tpVal(p) : null;
  }));
  const vk = p => p.V ? p.V.per : -1, foot = `${tpStrat()}${tpAlt()}
  <details class="acc" style="margin-top:8px"><summary><span>Where these numbers come from</span></summary><div class="body small">
  <p style="margin:0 0 8px">Points are one-way prices per person, doubled for a return. <b>High</b> means the airline publishes the price (Air India's route chart, KrisFlyer Saver, Virgin's Korean Air chart, Turkish's award chart). <b>Medium</b> means a chart we could only read from secondary copies (Aeroplan, Cathay, Qatar's partner chart, which circulates in two versions; the planner uses the higher one), or Qatar's calculator prices for its own flights. <b>Low</b> means a typical price for a programme that changes prices with demand.</p>
  <p style="margin:0 0 8px">"Worth per point" compares the trip with the cheapest one-way cash fare on Google Flights for ${l(AW_FARE_DATE)}, checked ${l(AW_FARE_CHECKED)}, mostly from Delhi. Fares move daily; treat it as a guide to which idea is better, not a quote.</p>
  <p style="margin:0 0 8px">Taxes and fees are estimates for flights from India and move with fuel prices and exchange rates. Hotel nights use typical prices for a mid-range hotel in that city.</p>
  <p style="margin:0 0 8px">Amex India sells Membership Rewards points in blocks of 1,000 at ₹400 each block ${tpConf("High")}. A limit of 10,000 points a year is reported by members ${tpConf("Low")}.</p>
  <p style="margin:0">Not estimated here: ${AW_ALSO.map((([n, d, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${l(n)}</a> (${l(d)})`)).join(" ")}</p></div></details>
  <p class="small" style="margin:12px 0 0">Seats are limited. Find the seat on the airline's site and note the cash part before you move any points; transfers can't be undone.</p>`;
  let ok = ps.filter((p => p.ok)), top = ps.filter((p => p.okTop)), near = ps.filter((p => !p.ok && !p.okTop && p.short <= .35 * p.need && p.A.got > 0));
  if (T.to) {
   const srt = (a, b) => vk(b) - vk(a) || a.rs - b.rs;
   ok.sort(srt), top.sort(srt), near.sort(((a, b) => a.short / a.need - b.short / b.need));
   const none = !ps.length ? `<p class="note" style="margin-top:12px">None of the programmes your points reach has a checked price from ${l(awCity(T.from))} to ${l(dest)}. Try another departure city, or clear the destination to see ideas.</p>` : "";
   return `${none}<p class="small" style="margin:12px 0 0">${ok.length ? `<b>${ok.length} ${1 === ok.length ? "way" : "ways"}</b> to fly to ${l(dest)} with your points, best value first.` : top.length ? "Your points fall just short. A small Amex top-up closes the gap." : `Your points don't cover a flight to ${l(dest)} yet.`}</p>
   ${ok.length ? `<ul class="tp-l">${ok.slice(0, 6).map(((p, i) => tpCard(p, !i))).join("")}</ul>` : ""}${ok.length > 6 ? `<details class="acc"><summary><span>${ok.length - 6} more</span></summary><div class="body"><ul class="tp-l">${ok.slice(6).map((p => tpCard(p))).join("")}</ul></div></details>` : ""}
   ${top.length ? `<h3 class="h3" style="margin-top:16px">With a small Amex top-up</h3><ul class="tp-l">${top.slice(0, 3).map(((p, i) => tpCard(p, !ok.length && !i))).join("")}</ul>` : ""}
   ${near.length ? `<h3 class="h3" style="margin-top:16px">Almost there</h3><ul class="tp-l">${near.slice(0, 3).map((p => tpCard(p))).join("")}</ul>` : ""}${foot}`;
  }
  // No destination: ideas built from the balance
  const best = tpBest(ok, (p => p.to + p.cab)), byV = (a, b) => vk(b) - vk(a) || a.rs - b.rs, short = [ "me", "sa", "sea", "in" ];
  const reg = p => awD[p.to][2], used = new Set, pick = (arr, n) => {
   const out = [];
   for (const p of arr) {
    if (out.length >= n) break;
    const kk = p.to + p.cab;
    used.has(kk) || (used.add(kk), out.push(p));
   }
   return out;
  };
  const top3 = pick(best.filter((p => p.V && "weak" !== p.V.v)).sort(byV), 3);
  const sb = pick(tpBest(best.filter((p => short.includes(reg(p)))), (p => p.to)).sort(byV), 4), lg = pick(tpBest(best.filter((p => !short.includes(reg(p)))), (p => p.to)).sort(byV), 4), bz = pick(best.filter((p => "biz" === p.cab && "in" !== reg(p))).sort(((a, b) => vk(b) - vk(a) || Vo(T.from, b.to) - Vo(T.from, a.to))), 3);
  const tps = pick(tpBest(top, (p => p.to + p.cab)).sort(byV), 2), nr = pick(tpBest(near, (p => p.to + p.cab)).sort(((a, b) => a.short / a.need - b.short / b.need)), 3);
  const sec = (t, d, arr) => arr.length ? `<h3 class="h3" style="margin-top:16px">${t}</h3>${d ? `<p class="small" style="margin:2px 0 0;color:var(--ink-3)">${d}</p>` : ""}<ul class="tp-l">${arr.map((p => tpCard(p))).join("")}</ul>` : "";
  const nd = new Set(best.map((p => p.to))).size, lead = top3[0];
  const head = best.length ? `<p class="small" style="margin:12px 0 0">Your points can take ${T.pax} ${1 === T.pax ? "person" : "people"} ${T.ret ? "return" : "one-way"} to <b>${nd} ${1 === nd ? "place" : "places"}</b>.${lead ? ` The best value: <b>${l(awCity(lead.to))} in ${"eco" === lead.cab ? "economy" : "business"}</b>, worth about ${tpRp(lead.V.per)} a point.` : best.some((p => p.V)) ? " None of them beats using the points the easy way by much, so it may pay to wait for a bigger trip." : " The planner has no sample cash fares for these routes, so compare with the airline's cash price before you move points."} Tap any idea for the steps.</p>` : `<p class="small" style="margin:12px 0 0">${tps.length ? "Your points fall just short of a flight. A small Amex top-up closes the gap." : "No flight fits these points yet. See the nearest ones and other uses below."}</p>`;
  return `${head}${sec("Best value for your points", "Ranked by what each point is worth against the cash fare.", top3)}${sec("Short breaks", "Gulf, South-east Asia, the islands and India: five hours or less from most cities.", sb)}${sec("Long trips", "Europe, East Asia, Australia and the Americas.", lg)}${sec("Fly business", "", bz)}${sec("With a small Amex top-up", "", tps)}${sec("Almost there", "A few more points away.", nr)}${foot}`;
 }
 function tpBox() {
  tpInit();
  const T = k.tp, cs = tpCurs(), grp = {};
  AW_DEST.forEach((d => (grp[d[2]] = grp[d[2]] || []).push(d)));
  return `<div class="sheet" id="tpBox"><h2 class="h3">Plan a trip with your points</h2><p class="small" style="margin-top:4px">Enter the points you hold. Leave the destination as Anywhere and the planner suggests trips your points already cover, best value first, with what to move where, the cash you'll pay in taxes and the hotel nights left over. Pick a city if you have one in mind.</p>
  <div class="tp-rows">${T.rows.map(((r, i) => `<div class="tp-r"><select class="inp" data-tp-c="${i}" aria-label="Points ${i + 1}">${cs.map((c => `<option value="${c}" ${c === r.c ? "selected" : ""}>${l(tpLab(c))}</option>`)).join("")}</select><div class="money"><span aria-hidden="true">#</span><input inputmode="numeric" data-tp-n="${i}" aria-label="Balance ${i + 1}" value="${r.n ? o(r.n) : ""}" placeholder="0"></div>${T.rows.length > 1 ? `<button class="iconbtn" type="button" data-tp-x="${i}" aria-label="Remove">×</button>` : ""}</div>`)).join("")}</div>
  ${T.rows.length < 6 ? '<button class="linkbtn" type="button" data-tp-add style="margin-top:8px">Add more points</button>' : ""}
  <div class="tp-where"><label class="small">From<select class="inp" data-tp-from>${AW_FROM.map((([c, n]) => `<option value="${c}" ${c === T.from ? "selected" : ""}>${l(n)}</option>`)).join("")}</select></label>
  <label class="small">To<select class="inp" data-tp-to><option value="">Anywhere: suggest trips</option>${Object.keys(grp).filter((g => "saf" !== g)).map((g => `<optgroup label="${l(AW_REGION[g])}">${[ ...grp[g], ...("af" === g ? grp.saf || [] : []) ].filter((d => d[0] !== T.from)).map((d => `<option value="${d[0]}" ${d[0] === T.to ? "selected" : ""}>${l(d[1])}</option>`)).join("")}</optgroup>`)).join("")}</select></label></div>
  <div class="chips" role="group" aria-label="Travellers" style="margin-top:12px">${[ 1, 2, 3, 4 ].map((n => `<button class="chip" type="button" data-tp-pax="${n}" aria-pressed="${T.pax === n}">${n} ${1 === n ? "person" : "people"}</button>`)).join("")}</div>
  <div class="chips" role="group" aria-label="Trip" style="margin-top:8px"><button class="chip" type="button" data-tp-ret="1" aria-pressed="${!!T.ret}">Return</button><button class="chip" type="button" data-tp-ret="0" aria-pressed="${!T.ret}">One-way</button><span style="width:8px"></span>${[ [ "any", "Any cabin" ], [ "biz", "Business" ], [ "eco", "Economy" ] ].map((([v, t]) => `<button class="chip" type="button" data-tp-cab="${v}" aria-pressed="${T.cab === v}">${t}</button>`)).join("")}</div>
  <div class="tp-where"><label class="small">Hotel nights (optional)<input class="inp" inputmode="numeric" data-tp-nts value="${T.nts ? o(T.nts) : ""}" placeholder="e.g. 4"></label>
  <label class="small">Marriott points a night, if known<input class="inp" inputmode="numeric" data-tp-mpn value="${T.mpn ? o(T.mpn) : ""}" placeholder="e.g. 20,000"></label></div>
  <div id="tpOut">${tpOut()}</div></div>`;
 }
 function tpRe(all) {
  x();
  const b = e("#tpBox");
  b && (all ? b.outerHTML = tpBox() : e("#tpOut").innerHTML = tpOut());
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-tp-add],[data-tp-x],[data-tp-pax],[data-tp-ret],[data-tp-cab]");
  if (!a || !a.closest("#tpBox")) return;
  const T = k.tp, d = a.dataset;
  if (null != d.tpAdd) {
   const used = T.rows.map((r => r.c)), nx = tpCurs().find((c => !used.includes(c))) || tpCurs()[0];
   T.rows.push({
    c: nx,
    n: 0
   });
  } else null != d.tpX ? T.rows.splice(+d.tpX, 1) : null != d.tpPax ? T.pax = +d.tpPax : null != d.tpRet ? T.ret = +d.tpRet : T.cab = d.tpCab;
  tpRe(1);
 }));
 document.addEventListener("change", (t => {
  const a = t.target;
  if (!a.dataset || !a.closest || !a.closest("#tpBox")) return;
  null != a.dataset.tpC ? (k.tp.rows[+a.dataset.tpC].c = a.value, tpRe(0)) : null != a.dataset.tpFrom ? (k.tp.from = a.value, k.tp.to === a.value && (k.tp.to = ""), tpRe(1)) : null != a.dataset.tpTo && (k.tp.to = a.value, tpRe(0));
 }));
 let tpT = 0;
 document.addEventListener("input", (t => {
  const a = t.target;
  if (!a.dataset || !a.closest || !a.closest("#tpBox")) return;
  null != a.dataset.tpN ? k.tp.rows[+a.dataset.tpN].n = Math.min(1e8, v(a.value)) : null != a.dataset.tpMpn ? k.tp.mpn = Math.min(1e7, v(a.value)) : null != a.dataset.tpNts && (k.tp.nts = Math.min(60, v(a.value))), clearTimeout(tpT), tpT = setTimeout((() => tpRe(0)), 250);
 }));
 const ctyNets = Object.fromEntries(TG_NET), ctyMon = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ];
 function cnetOf(id) {
  const c = u[id];
  return k.cnet && k.cnet[id] || (c ? "Amex" === c.bank ? "amex" : /diners/i.test(c.name) ? "diners" : /rupay/i.test(c.name) ? "rupay" : "" : "");
 }
 function cdBox() {
  const h = k.held.filter((i => u[i] && !u[i].directoryOnly));
  if (!h.length) return '<div id="cdBox"></div>';
  return `<details class="sheet pk-more" id="cdBox"><summary><b>Card network and points</b> <span class="small" style="font-weight:400">optional, used by the trip guide and points tools</span></summary>
  <p class="small" style="margin:8px 0 0">The network decides which Visa or Mastercard travel perks you get and where the card is accepted abroad. Points you enter here are the same balances as on My points.</p>
  <ul class="roles cd-l" style="margin-top:8px">${h.map((i => {
   const c = u[i], cur = c.cur, n = cnetOf(i);
   return `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(c.short)}</b><div class="cd-g"><label class="small">Network and variant<select class="inp sm" data-cnet="${i}"><option value="">Not sure</option>${TG_NET.map((([v, t]) => `<option value="${v}" ${v === n ? "selected" : ""}>${l(t)}</option>`)).join("")}</select></label>${CUR[cur] ? `<label class="small">${l(CUR[cur].label)}<span class="money"><span aria-hidden="true">#</span><input inputmode="numeric" data-cpts="${l(cur)}" value="${+k.bal[cur] ? o(+k.bal[cur]) : ""}" placeholder="0" aria-label="${l(CUR[cur].label)} balance"></span></label>` : ""}</div></div></li>`;
  })).join("")}</ul></details>`;
 }
 document.addEventListener("change", (t => {
  const a = t.target;
  a && a.dataset && null != a.dataset.cnet && (k.cnet = k.cnet || {}, a.value ? k.cnet[a.dataset.cnet] = a.value : delete k.cnet[a.dataset.cnet], x(), K.country = !0, DUAL_NET.includes(a.dataset.cnet) && rpSync(1));
 }));
 // E5 (12 Dec): RuPay or not decides UPI rewards on dual-network cards; ask once on My cards
 function rpSync(re) {
  k.opts = k.opts || {};
  let ch = 0;
  DUAL_NET.forEach((id => { const v = !!(k.cnet && "rupay" === k.cnet[id]); !!k.opts["rupay_" + id] !== v && (k.opts["rupay_" + id] = v, ch = 1); }));
  if (ch && re) { Ae.clear(), Me = "", Ee(); for (const e in K) K[e] = !0; S(), he(); }
 }
 const rpAsk = () => {
  const q = k.held.filter((i => DUAL_NET.includes(i) && u[i] && !(k.cnet && k.cnet[i])));
  return q.length ? `<section class="sheet rp-ask" aria-label="One question about your card">${q.map((i => `<p style="margin:0 0 8px"><b>Is your ${l(u[i].short)} a RuPay card?</b> <span class="small">Only the RuPay version earns on UPI payments, so UPI is not counted until you say.</span></p><div class="chips" style="margin:0 0 6px"><button class="chip" type="button" data-rpset="${i}" data-v="rupay">Yes, RuPay</button><button class="chip" type="button" data-rpset="${i}" data-v="other">No, Visa or Mastercard</button></div>`)).join("")}</section>` : "";
 };
 document.addEventListener("click", (a => {
  const b = a.target.closest("[data-rpset]");
  if (!b) return;
  k.cnet = k.cnet || {}, k.cnet[b.dataset.rpset] = "rupay" === b.dataset.v ? "rupay" : "vplat", rpSync(1), x();
  const s0 = b.closest(".rp-ask");
  s0 && (s0.outerHTML = rpAsk());
 }));
 let cdT = 0;
 document.addEventListener("input", (t => {
  const a = t.target;
  a && a.dataset && null != a.dataset.cpts && (k.bal[a.dataset.cpts] = Math.min(1e9, v(a.value)), clearTimeout(cdT), cdT = setTimeout((() => {
   x(), K.points = !0, K.country = !0;
  }), 300));
 }));
 // Release G2: the country guides (TG) and airports arrive after the first load (window.VM_TRAVEL); until then they are empty
 let trP = null;
 function ensureTravel() {
  if (TG.length || "function" != typeof window.VM_TRAVEL) return Promise.resolve(!1);
  return trP || (trP = window.VM_TRAVEL().then((d => {
   if (!d || !Array.isArray(d.TG)) return trP = null, !1;
   TG.length || TG.push(...d.TG), d.AIRPORTS && Object.assign(AIRPORTS, d.AIRPORTS);
   // re-render the open Travel page (a deep link to the country guide included) without a new search
   return K.travel = !0, K.country = !0, "travel" === tt && (V ? pt() : ue()), !0;
  }), (() => (trP = null, !1)))), trP;
 }
 // S3 (13 Dec): no idle prefetch. The travel data (about 77 KB gz) loads when Travel opens, or a moment earlier when a
 // finger or pointer lands on a link to it, so Home and Pay never pay for it.
 ["pointerdown", "pointerover", "focusin"].forEach((ev => document.addEventListener(ev, (t => {
  const a = t.target && t.target.closest && t.target.closest('[href*="#travel"],[data-go="travel"],[data-tab="travel"],[data-view-btn="travel"]');
  a && ensureTravel();
 }), { passive: !0 })));
 function ctyState() {
  const d = new Date;
  return k.ctry && "object" == typeof k.ctry || (k.ctry = {}), !TG.length || TG.some((c => c.id === k.ctry.c)) || (k.ctry.c = ""), (+k.ctry.m >= 1 && +k.ctry.m <= 12) || (k.ctry.m = (d.getMonth() + 2) % 12 || 12),
  AW_FROM.some((f => f[0] === k.ctry.from)) || (k.ctry.from = "DEL"), [ 1, 2, 3, 4, 5, 6 ].includes(+k.ctry.pax) || (k.ctry.pax = 2), [ 0, 1, 2, 3, 4 ].includes(+k.ctry.kids) || (k.ctry.kids = 0), [ 0, 1, 2 ].includes(+k.ctry.inf) || (k.ctry.inf = 0), +k.ctry.spend > 0 || (k.ctry.spend = 1e5), +k.ctry.nts >= 1 && +k.ctry.nts <= 30 || (k.ctry.nts = 0), CTY_STY[k.ctry.sty] || (k.ctry.sty = "mid"), k.ctry;
 }
 function ctyVerdict(C, m) {
  const b = C.best.includes(m), p = C.peak.includes(m), a = C.avoid.includes(m);
  return a ? [ "Not the best month", "tp-v-weak", "Weather is at its worst this month for most of the country, though prices are often lower." ] : b && p ? [ "Great time, peak prices", "tp-v-good", "One of the best months to go, so it's also among the busiest: book flights and hotels early." ] : b ? [ "Great time to go", "tp-v-great", "Good weather without the very top prices." ] : p ? [ "Peak season", "tp-v-good", "Busy and pricey; book early." ] : [ "In-between month", "tp-v-weak", "Shoulder season: weather is mixed, prices are usually lower." ];
 }
 function ctyBal() {
  const r = Object.keys(k.bal || {}).filter((c => CUR[c] && +k.bal[c] > 0)).map((c => ({
   c: c,
   n: +k.bal[c]
  })));
  return r.length ? r : (k.tp && k.tp.rows || []).filter((x => CUR[x.c] && +x.n > 0));
 }
 // Release T3 (7 Dec 2026): trip guide summary, emoji headings, fixes from the guide audit
 let ctyS = {};
 const rsS = n => (n < 0 ? "−₹" : "₹") + o(Math.abs(Math.round(n)));
 const ctyFlag = id => /^[a-z]{2}$/.test(id || "") ? String.fromCodePoint(...[ ...id.toUpperCase() ].map((c => 127397 + c.charCodeAt(0)))) : "";
 // 14 Dec (Ankit): the trip guide shows colour emoji again (L12 had turned them into grey line icons)
 const ctyNoEm = h => h;
 const ctyH = (em, t, sub) => sub ? `<h3 class="h3" style="margin-top:16px"><span class="cty-em" aria-hidden="true">${em}</span>${t}</h3>` : `<h2 class="h3"><span class="cty-em" aria-hidden="true">${em}</span>${t}</h2>`;
 const ctyPeak = (C, S) => C.peak.includes(+S.m);
 function ctyRoom(C, S, sty) {
  const st = CTY_STY[sty || S.sty] || CTY_STY.mid, fam = (+S.kids || 0) + (+S.inf || 0) > 0 ? 1.1 : 1;
  return ctyR(C.c[0] * st[1] * fam * (ctyPeak(C, S) ? 1.3 : 1));
 }
 const CTY_VS = {
  ae: [ "Via airline, hotel or agent", "agent" ], th: [ "Visa-free 30 days, plus TDAC", "free" ], sg: [ "Visa through an authorised agent", "agent" ], my: [ "Visa-free 30 days, plus MDAC", "free" ], id: [ "e-VOA online before you fly", "online" ], vn: [ "e-visa on the official portal", "online" ], lk: [ "Online ETA before you fly", "online" ], mv: [ "Free visa on arrival", "free" ], np: [ "No visa needed", "free" ], bt: [ "No visa; permit and SDF", "free" ],
  jp: [ "Visa through VFS", "centre" ], kr: [ "Visa through KVAC", "centre" ], hk: [ "Free online PAR", "free" ], tw: [ "Visa, or a free TAC if eligible", "centre" ], ph: [ "Visa-free 14 days", "free" ], kh: [ "e-Visa online, US$30", "online" ], cn: [ "Visa before you fly", "centre" ], kz: [ "Visa-free 14 days", "free" ], az: [ "ASAN e-visa online", "online" ], ge: [ "e-Visa online", "online" ],
  gb: [ "UK visitor visa", "centre" ], us: [ "B1/B2 visa: apply early", "centre" ], ca: [ "Visitor visa: apply early", "centre" ], mx: [ "Visa, unless you hold a US, UK or Schengen visa", "centre" ], au: [ "Visitor visa online", "online" ], nz: [ "Visitor visa and levy", "online" ], qa: [ "Visa-free 30 days, with conditions", "free" ], om: [ "Check eVisa eligibility", "online" ], sa: [ "eVisa only with a US, UK or Schengen visa", "centre" ], eg: [ "e-Visa online, US$30", "online" ],
  jo: [ "Visa on arrival, JOD 40", "arrival" ], ke: [ "eTA online, US$30", "online" ], za: [ "Visa through VFS", "centre" ], mu: [ "Free visa on arrival", "free" ], sc: [ "No visa; online Travel Authorisation", "free" ], tr: [ "Visa, or e-Visa if eligible", "centre" ], tz: [ "e-visa and entry insurance", "online" ]
 };
 function ctyVisa(C, S) {
  return "my" === C.id && +ctyWhen(+S.m).slice(-4) >= 2027 ? [ "Visa or eVisa from 1 Jan 2027", "online" ] : CTY_VS[C.id] || (/Schengen/.test(C.visa) ? [ "Schengen visa", "centre" ] : [ "Visa needed", "centre" ]);
 }
 function ctyVisaStep(C, S) {
  return C.visa.split(". ")[0].replace(/\s*\([^)]*\)/g, "").replace(/\.$/, "") + ". " + {
   free: "Carry your return ticket, hotel booking and proof of funds, and recheck the entry rules on the official site before you fly.",
   arrival: "Keep the fee ready, and recheck the rules on the official site before you fly.",
   agent: "Use your airline, hotel or a licensed agent, and check the current rules on the official site.",
   online: "Apply on the official site only; look-alike sites charge extra.",
   centre: "Apply through the official site or its visa centre, well before you travel."
  }[ctyVisa(C, S)[1]];
 }
 function ctyFly(C, S) {
  const save = k.tp, rows = ctyBal(), kids = +S.kids || 0;
  ctyTop = [], k.tp = {
   rows: rows,
   pax: +S.pax + kids,
   cw: +S.pax + .85 * kids,
   ret: 1,
   cab: "any",
   mpn: 0,
   from: S.from,
   to: "",
   nts: 0
  };
  let html = "";
  try {
   const opts = [];
   C.ap.forEach((ap => awOpts(S.from, ap).forEach((op => opts.push([ ap, op ])))));
   const peak = C.peak.includes(S.m);
   const SH = {
    airindia: "Air India points",
    krisflyer: "KrisFlyer",
    qatar: "Qatar Avios",
    avios: "Avios (Qatar or BA)",
    virgin: "Virgin points",
    asiamiles: "Asia Miles",
    turkish: "Turkish miles",
    aeroplan: "Aeroplan",
    flyingblue: "Flying Blue"
   }, multi = C.ap.length > 1;
   opts.sort(((a, b) => (a[1].eco || 9e9) - (b[1].eco || 9e9)));
   // one row per programme and price: Dubai and Abu Dhabi at the same price share a row
   const grp = [];
   opts.forEach((([ap, op]) => {
    const key = [ op.prog, op.air, op.eco, op.biz, op.tax ].join("|"), g = grp.find((x => x.key === key));
    g ? g.aps.push(ap) : grp.push({
     key: key,
     op: op,
     aps: [ ap ]
    });
   }));
   ctyS.noAw = !grp.length;
   const stop = op => / via /.test(op.air || ""), anyStop = grp.some((g => stop(g.op)));
   const tbl = grp.length ? `<div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Book with</th><th class="r">Economy</th><th class="r">Business</th></tr></thead><tbody>${grp.map((({op: op, aps: aps}) => `<tr><td>${l(SH[op.prog] || AW_PROG[op.prog][0])}${stop(op) ? ' <span class="tag">1 stop</span>' : ""}<div class="small" style="color:var(--ink-3)">${l(op.air)}${multi ? " to " + l(aps.map((a => awCity(a))).join(" / ")) : ""}${AW_TAX[op.tax] ? ` · cash part from ₹${o(AW_TAX[op.tax][0][0])}` : ""} ${tpConf(op.conf)}</div></td><td class="r num">${op.eco ? o(op.eco) : "–"}</td><td class="r num">${op.biz ? o(op.biz) : "–"}</td></tr>`)).join("")}</tbody></table></div><p class="small" style="margin:8px 0 0;color:var(--ink-3)">Points or miles a person, one-way, from ${l(awCity(S.from))}${multi ? "" : " to " + l(awCity(C.ap[0]))}. Double for a return. The cash part is an estimate of taxes and surcharges in economy; business costs more.${anyStop ? " Options marked 1 stop change planes on the way, which adds hours; with children, a nonstop is often worth a little more." : ""}</p>` : `<p class="small" style="margin:8px 0 0">None of the award charts the planner checks reaches ${l(C.n)} from ${l(awCity(S.from))}. Compare cash fares, or fly into a nearby hub on points.</p>`;
   const ek = C.ap.some((a => "DXB" === a || "AUH" === a)) ? '<p class="small" style="margin:8px 0 0">Emirates Skywards and Etihad Guest also fly nonstop from India, but they price awards with demand (Emirates adds high surcharges from India), so the planner doesn\'t estimate them. Check <a href="https://www.emirates.com" target="_blank" rel="noopener noreferrer">emirates.com</a> or <a href="https://www.etihad.com/en-us/etihadguest/miles-calculator" target="_blank" rel="noopener noreferrer">Etihad\'s miles calculator</a> before you move points.</p>' : "";
   let mine = "";
   if (rows.length && opts.length) {
    k.tp.to = C.ap[0];
    const ps = C.ap.flatMap((ap => (k.tp.to = ap, tpPlans()))).filter((p => p.ok || p.okTop));
    ps.forEach((p => p.V = tpVal(p)));
    ps.sort(((a, b) => (b.V ? b.V.per : -1) - (a.V ? a.V.per : -1) || a.rs - b.rs));
    const seen = new Set, top = ps.filter((p => {
     const kk = p.op.id + p.cab;
     return !seen.has(kk) && (seen.add(kk), !0);
    })).slice(0, 3), np = +S.pax + kids;
    ctyTop = ps, ctyS.fly = top[0] || null, mine = top.length ? `${ctyH("🎟️", `With your points, ${np} ${1 === np ? "person" : "people"} return`, 1)}${kids ? '<p class="small" style="margin:2px 0 0;color:var(--ink-3)">Savings price each child at about 85% of an adult cash fare, as in the trip budget. An infant on your lap pays a small cash fare and isn\'t counted here.</p>' : ""}<ul class="tp-l">${top.map(((p, i) => tpCard(p, !i))).join("")}</ul>` : `<p class="small" style="margin:12px 0 0">Your points don't cover a return trip for ${np} yet. Try fewer travellers, or see the Points planner for the nearest options.</p>`;
   } else rows.length || (ctyS.noPts = 1, mine = '<p class="small" style="margin:12px 0 0">Add your points balances (in My cards or My points) to see which of these you can book now. <button class="linkbtn" type="button" data-go="travel" data-gosub="points">Add my points</button></p>');
   html = `<div class="sheet cty-long">${ctyH("✈️", "Flights: points and cash")}${peak ? `<p class="note small" style="margin-top:8px">${l(ctyMon[S.m - 1])} is peak season here. Award seats go first: look as soon as they open (Qatar about 361 days ahead) and expect Qatar's peak-date prices to be higher than shown.</p>` : ""}${C.nonstop ? `<p class="small" style="margin:8px 0 0"><b>Nonstop from India:</b> ${l(C.nonstop)}</p>` : ""}${tbl}${ek}${mine}${ctyCash(C, S)}</div>`;
  } finally {
   k.tp = save;
  }
  return html;
 }
 function ctyHotel(C, S) {
  const save = k.tp;
  k.tp = {
   rows: ctyBal(),
   pax: S.pax,
   ret: 1,
   cab: "any",
   mpn: 0,
   from: S.from,
   to: C.ap[0],
   nts: +S.nts || C.days || 5,
   // Accor nights priced at the same room rate as the trip budget (about ₹100 a euro)
   eurN: C.c ? Math.max(40, 5 * Math.round(ctyRoom(C, S) / 500)) : 0
  };
  let hh = "", acc = !1;
  try {
   const h = k.tp.rows.length ? tpHotel({
    to: C.ap[0],
    A: {
     used: []
    }
   }) : null;
   h && (h.city = C.n, acc = h.list.some((x => x.H.eur)), hh = `<ol class="tp-s" style="margin-top:8px">${tpHotelHtml(h).replace("with what's left:", "with your points, instead of a flight:")}</ol>`);
  } finally {
   k.tp = save;
  }
  const cur = CTY_STY[S.sty] ? S.sty : "mid", fam = (+S.kids || 0) + (+S.inf || 0) > 0, T3 = [ [ "budget", "Budget" ], [ "mid", "Comfort" ], [ "lux", "Luxury" ] ];
  const tiers = C.c ? `<dl class="kv wide mini" style="margin-top:8px"><dt>Room a night</dt><dd>${T3.map((([s2, n2]) => `${s2 === cur ? "<b>" : ""}${n2} about ₹${o(ctyRoom(C, S, s2))}${s2 === cur ? "</b>" : ""}`)).join(" · ")}<div class="small" style="color:var(--ink-3)">${[ ctyPeak(C, S) ? `Includes about 30% for ${l(ctyMon[S.m - 1])}, a peak month` : "Ordinary-season rates", fam ? "about 10% more for a family room or an extra bed" : "" ].filter(Boolean).join("; ")}.</div></dd><dt>Chains</dt><dd>${ctyB(C.hot)}</dd></dl>` : `<p class="small" style="margin-top:8px">${l(C.hot)}</p>`;
  return `<div class="sheet">${ctyH("🏨", "Hotels")}${tiers}${hh}<div class="chips" style="margin-top:12px"><button class="chip" type="button" data-go="travel" data-gosub="stay">Points vs cash for a hotel</button></div></div>`;
 }
 function ctyPay(C, S) {
  const cards = k.held.map((i => u[i])).filter((c => c && !c.directoryOnly)), amt = +S.spend, rows = cards.map((c => {
   const has = !!(c.r && c.r.intl && c.r.intl.length), r = has ? _r("", "intl", amt, null, !1, [ c ])[0] : null, n = has ? Math.max(...c.r.intl.map((t => ENG.trancheVal(k, c, t)))) : 0;
   return {
    c: c,
    has: has,
    net: has ? r.val > .5 ? r.val : n * amt : null,
    nw: cnetOf(c.id)
   };
  })).sort(((a, b) => b.has - a.has || (b.net ?? -1e9) - (a.net ?? -1e9))), warn = rows.filter((r => [ "amex", "diners", "rupay" ].includes(r.nw)));
  const cashAmt = [ 0, 1e4, 25e3, 5e4 ][C.cl] * Math.max(1, (+S.pax + .5 * +S.kids) / 2), cash = so(cashAmt, 2), best = cash[0];
  // network perks only where they apply: an India-only hotel offer or an Asia Pacific offer is left out elsewhere
  const nets = new Set(cards.map((c => cnetOf(c.id))).filter(Boolean)), visa = [ ...nets ].some((n => /^v/.test(n))), mc = [ ...nets ].some((n => /^m/.test(n))), perks = NETPERKS.filter((p => [ "abroad", "airport", "hotels" ].includes(p.cat) && (!p.rg || p.rg.includes(C.id)) && p.tiers.some((t => nets.has(t) || "vany" === t && visa || "many" === t && mc))));
  const fxR = r => null != r.c.fx ? amt * r.c.fx / 100 : null;
  ctyS.cards = rows.length, ctyS.card = rows[0] && rows[0].has ? rows[0] : null, ctyS.cash = best || null, ctyS.cashAmt = cashAmt;
  return `<div class="sheet cty-long">${ctyH("💳", "Paying there")}
  <dl class="kv wide mini" style="margin-top:8px"><dt>Cards</dt><dd>${ctyB(C.pay)}</dd><dt>Cash</dt><dd>${ctyB(C.cash)}</dd><dt>Tipping</dt><dd>${ctyB(C.tip)}</dd><dt>Tax refund</dt><dd>${ctyB(C.tax)}</dd></dl>
  
  ${rows.length ? `${ctyH("🏆", "Your best card for spending there", 1)}<div class="money" style="max-width:200px;margin-top:8px"><span aria-hidden="true">₹</span><input inputmode="numeric" data-ctyspend value="${o(amt)}" aria-label="Card spend on the trip"></div><div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Your card</th><th class="r">Forex markup</th><th class="r">Net return</th></tr></thead><tbody>${rows.map(((r, i) => `${3 === i ? `</tbody></table></div><details class="acc cty-more-cards"><summary><span>All ${rows.length} of your cards</span></summary><div class="tbl-wrap" tabindex="0"><table class="tbl"><tbody>` : ""}<tr><td>${l(r.c.short)}${0 === i && r.has ? ' <span class="tag ink">Use this</span>' : ""}${r.nw ? `<div class="small" style="color:var(--ink-3)">${l(ctyNets[r.nw])}</div>` : ""}${r.has && (r.c.r.intl || []).some((t => /Global Value Programme/.test(t.via || ""))) ? '<div class="small" style="color:var(--ink-3)">Assumes the Global Value Programme is on: activate it before you travel.</div>' : ""}${r.has && null != fxR(r) ? `<div class="small" style="color:var(--ink-3)">Rewards ${rsS(r.net + fxR(r))} − forex ${rsS(fxR(r))}</div>` : ""}</td><td class="r num">${null != r.c.fx ? l(String(+r.c.fx.toFixed(2))) + "%" : "–"}</td><td class="r num">${r.has ? rsS(r.net) : "Not modelled"}</td></tr>`)).join("")}</tbody></table></div>${rows.length > 3 ? "</details>" : ""}<p class="small" style="margin:8px 0 0;color:var(--ink-3)">Rewards at your point values, minus the forex markup with GST.</p>` : '<p class="small" style="margin-top:12px">Add your cards to see which one to use abroad. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p>'}
  ${warn.length ? `<p class="note small" style="margin-top:12px">${l(warn.map((r => r.c.short)).join(", "))} ${1 === warn.length ? "runs" : "run"} on ${l([ ...new Set(warn.map((r => ctyNets[r.nw]))) ].join(" / "))}, which is accepted less widely abroad. Carry a Visa or Mastercard as well.</p>` : ""}
  ${best ? `${ctyH("🏧", "Cash", 1)}<p class="small" style="margin-top:4px">Cheapest for about ₹${o(cashAmt)} over two withdrawals: <b>${l(best.o.name)}</b>, about ₹${o(Math.round(best.total))} in fees.</p>${ctyB(best.o.note, 60).replace("cty-b", "cty-b small")}<div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="pay" data-gosub="abroad">Compare all cash and card options</button></div>` : ""}
  ${perks.length ? `<details class="acc"><summary><span>🎁 Perks on your card networks (${perks.length})</span></summary><div class="body"><ul class="roles" style="margin-top:0">${perks.map((p => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(p.t)}</b>${p.till ? ` <span class="small">until ${l(p.till)}</span>` : ""}<div class="what">${l(p.d)}</div></div></li>`)).join("")}</ul></div></details>` : nets.size ? "" : '<p class="small" style="margin-top:12px">Set each card\'s network (Visa Infinite, Mastercard World Elite and so on) in My cards to see the travel perks you get. <button class="linkbtn" type="button" data-go="cards">Open My cards</button></p>'}
  <details class="acc"><summary><span>📏 Money rules that work everywhere</span></summary><div class="body"><ul class="tp-h" style="margin-top:0">${TG_RULES.map((r => `<li>${l(r)}</li>`)).join("")}</ul></div></details></div>`;
 }
 function ctyIdeas(S) {
  const good = TG.filter((c => c.best.includes(S.m))), grp = {};
  good.forEach((c => (grp[c.r] = grp[c.r] || []).push(c)));
  return `<div class="sheet">${ctyH("🌤️", `Good places to go in ${l(ctyMon[S.m - 1])}`)}<p class="small" style="margin-top:4px">Countries where ${l(ctyMon[S.m - 1])} is one of the best months. Tap one for its full guide.</p>${Object.keys(grp).map((g => `<p class="small" style="margin:12px 0 4px;color:var(--ink-3)">${l(AW_REGION[g] || g)}</p><div class="chips">${grp[g].map((c => `<button class="chip" type="button" data-ctyc="${c.id}"><span aria-hidden="true">${ctyFlag(c.id)}</span> ${l(c.n)}${c.peak.includes(S.m) ? " · busy" : ""}</button>`)).join("")}</div>`)).join("")}
  <div class="chips" style="margin-top:12px"><button class="chip" type="button" data-go="travel" data-gosub="fly">Where can my points take me?</button></div></div>`;
 }
 const CTY_INS = {
  sea: 90, sa: 90, ea: 110, me: 90, cau: 90, naf: 110, eu: 160, na: 260, oc: 170, af: 130, saf: 130
 }, CTY_STY = {
  budget: [ "Budget", .45, .55, "Hostels, guesthouses and 2–3 star hotels; street food and public transport" ],
  mid: [ "Comfort", 1, 1, "4-star hotels, sit-down meals, some taxis and paid tours" ],
  lux: [ "Luxury", 2.6, 1.9, "5-star hotels or resorts, fine dining, private transfers, business class" ]
 };
 let ctyTop = [];
 const ctyR = n => Math.round(n / 500) * 500;
 const CTY_FREG = {
  cau: "DXB", naf: "DXB", af: "DXB", saf: "DXB"
 };
 function ctyFareEst(from, to, reg) {
  const d = Vo(from, to);
  if (!d) return null;
  const sm = (at, x) => {
   const g = AW_FARE[at], dd = g ? Vo(AW_FARE_FROM[at] || "DEL", at) : 0;
   if (!g || !dd) return null;
   const s = x ? 1 : Math.pow(d / dd, .6), eco = Math.max(7e3, g[0] * s);
   return {
    eco: eco,
    biz: x && g[1] ? g[1] : eco * (g[1] ? Math.min(3.5, Math.max(2.5, g[1] / g[0])) : 3.5),
    bs: !!g[1]
   };
  }, g = AW_FARE[to], dd = g ? Vo(AW_FARE_FROM[to] || "DEL", to) : 0;
  if (g && dd && d / dd > .7 && d / dd < 1.3) return Object.assign(sm(to, 1), {
   s: 1
  });
  const r = AW_FARE_REG[reg] || CTY_FREG[reg] || "DXB", e = sm(r, 0);
  return e ? Object.assign(e, {
   s: 0
  }) : null;
 }
 function ctyWhen(m) {
  const d = new Date, y = d.getFullYear() + (m < d.getMonth() + 1 ? 1 : 0);
  return ctyMon[m - 1] + " " + y;
 }
 function ctyGf(from, to, m) {
  return "https://www.google.com/travel/flights?q=" + encodeURIComponent(`Flights from ${from} to ${to} in ${ctyWhen(m)} return`);
 }
 function ctyCash(C, S) {
  const rows = C.ap.map((ap => [ ap, ctyFareEst(S.from, ap, awD[ap] ? awD[ap][2] : C.r) ])).filter((r => r[1]));
  if (!rows.length) return "";
  return `${ctyH("💵", "Cash fares", 1)}<div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>To</th><th class="r">Economy return</th><th class="r">Business return</th></tr></thead><tbody>${rows.map((([ap, f]) => `<tr><td>${l(awCity(ap))} (${ap})<div class="small"><a href="${ctyGf(S.from, ap, S.m)}" target="_blank" rel="noopener noreferrer">Live fares on Google Flights</a></div></td><td class="r num">₹${o(ctyR(2 * f.eco))}</td><td class="r num">₹${o(ctyR(2 * f.biz))}${f.bs ? "" : '<div class="small" style="color:var(--ink-3)">rough</div>'}</td></tr>`)).join("")}</tbody></table></div><p class="small" style="margin:8px 0 0;color:var(--ink-3)">A person, from ${l(awCity(S.from))}. Estimates from a sampled Google Flights fare or the flying distance; fares swing with dates, so check live fares.</p>`;
 }
 function ctyPlan(C, S) {
  const n = +S.nts || C.days || 5, k = Math.max(1, Math.min(C.cities.length, Math.floor(n / 2))), base = Math.floor(n / k), extra = n - base * k;
  return C.cities.slice(0, k).map(((c, i) => [ c[0], base + (i < extra ? 1 : 0) ]));
 }
 function ctyWhere(C, S) {
  if (!C.cities) return "";
  const P = ctyPlan(C, S), n = P.reduce(((s, p) => s + p[1]), 0);
  return `<div class="sheet">${ctyH("🗺️", `Where to go in ${l(C.n)}`)}<ul class="tp-h" style="margin-top:8px">${C.cities.map((([n, w]) => `<li><b>${l(n)}</b>: ${l(w)}</li>`)).join("")}</ul>${ctyH("🗓️", `Your ${n}-night route`, 1)}<ol class="cty-route">${P.map((([c, m]) => `<li><b>${l(c)}</b><span>${m} ${1 === m ? "night" : "nights"}</span></li>`)).join("")}</ol>${C.cities.length > P.length ? `<p class="small" style="margin:4px 0 0;color:var(--ink-3)">More nights add ${l(C.cities.slice(P.length).map((c => c[0])).join(", "))}.</p>` : ""}${ctyH("🚆", "Getting between them", 1)}<div class="small" style="margin-top:4px">${ctyB(C.dom, 90)}</div>${C.act ? `${ctyH("🎡", "Things to do", 1)}<div class="small" style="margin-top:4px">${ctyList(C.act)}</div>` : ""}${C.tips ? `${ctyH("💡", "Local tips", 1)}<div class="small" style="margin-top:4px">${ctyB(C.tips, 60)}</div>` : ""}</div>`;
 }
 // 16 Dec (Ankit): long sentences read as short bullets
 const CTY_ABBR = /(?:\b(?:St|Mt|No|vs|approx|e\.g|i\.e|Rs|Dr|Jr|Sr|U\.S|U\.K))$/;
 function ctyB(t, min) {
  const x = String(t || "").trim();
  if (x.length < (min || 120)) return l(x);
  const out = [];
  let cur = "";
  x.split(/(?<=[.;])\s+(?=[A-Z0-9₹"(])/).forEach((p => {
   cur = cur ? cur + " " + p : p;
   CTY_ABBR.test(cur.replace(/\.$/, "")) || (out.push(cur.replace(/;$/, "")), cur = "");
  })), cur && out.push(cur);
  // a long aside in brackets becomes bullets of its own
  const cap = y => y.charAt(0).toUpperCase() + y.slice(1), fin = [];
  out.forEach((y => {
   const ex = [];
   y = y.replace(/\s*\(([^()]{60,})\)/g, ((m, g) => (ex.push(...g.split(/;\s+/).map((z => cap(z.trim())))), ""))), fin.push(y, ...ex);
  }));
  return fin.length < 2 ? l(x) : `<ul class="tp-h cty-b">${fin.map((y => `<li>${l(y)}</li>`)).join("")}</ul>`;
 }
 // a comma list ("game drives, the crater, beaches") reads as bullets; anything else goes through ctyB
 function ctyList(t) {
  const x = String(t || "").trim().replace(/\.$/, "");
  if (/[.;:]\s/.test(x)) return ctyB(t, 90);
  const parts = [];
  let d = 0, cur = "";
  for (const ch of x) ch === "(" ? d++ : ch === ")" && d--, "," !== ch || d ? cur += ch : (parts.push(cur.trim()), cur = "");
  parts.push(cur.trim());
  return parts.length < 3 ? l(t) : `<ul class="tp-h cty-b">${parts.filter(Boolean).map((y => `<li>${l(y.charAt(0).toUpperCase() + y.slice(1))}</li>`)).join("")}</ul>`;
 }
 function ctyLocal(C) {
  if (!C.lang) return "";
  const vt = [ "", "Hard", "Some effort", "Easy" ][C.vegL] || "", vx = C.veg.replace(/^(Very easy|Easy|Fairly easy|Moderate|Hard)( and expensive| but expensive)?\.\s*/, ((m, a, b) => b ? "Expensive. " : ""));
  return `<div class="sheet">${ctyH("🗣️", "Language and food")}<dl class="kv wide mini" style="margin-top:8px"><dt>Language</dt><dd>${l(C.lang)}</dd><dt>Vegetarian food</dt><dd>${vt ? `<span class="tp-v ${3 === C.vegL ? "tp-v-great" : 2 === C.vegL ? "tp-v-good" : "tp-v-weak"}">${vt}</span> ` : ""}${ctyB(vx)}</dd></dl></div>`;
 }

 // eSIM for this country: free data on the user's card tiers (ESIM in core.b.js), then local SIM and roaming tips
 const ESIM_TN = { vinf: "Visa Infinite", vsig: "Visa Signature", vplat: "Visa Platinum", vany: "other Visa cards", mwe: "World Elite", mw: "World" };
 function ctyEsim(C) {
  const mine = k.held.filter((i => u[i] && !u[i].directoryOnly)).map((i => [ u[i].short, cnetOf(i) ])).filter((r => r[1])), nets = new Set(mine.map((r => r[1]))), visa = [ ...nets ].some((n => /^v/.test(n))), mc = [ ...nets ].some((n => /^m/.test(n)));
  const tierOf = o => {
   const ord = "Visa" === o.net ? [ "vinf", "vsig", "vplat", "vany" ] : [ "mwe", "mw" ], t = ord.find((t => o.get[t] && (nets.has(t) || "vany" === t && visa)));
   return t ? [ t, mine.filter((r => r[1] === t || "vany" === t && /^v/.test(r[1]) && !o.get[r[1]])).map((r => r[0])) ] : null;
  };
  const rows = ESIM.filter((o => o.forex ? o.reg[C.id] : !(o.out || []).includes(C.id) && (!mine.length || ("Visa" === o.net ? visa : mc)))).map((o => {
   if (o.forex) return `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(o.n)}</b> <span class="tag np-v">Visa</span><div class="what">If you carry a Visa forex prepaid card: ${l(o.reg[C.id])} here. ${l(o.how)} Till ${l(o.till)}. <a href="${o.src}" target="_blank" rel="noopener noreferrer">Terms</a></div></div></li>`;
   const t = tierOf(o), ap = o.apac && !o.apac.includes(C.r) ? " The Asia Pacific data does not work here; only the global data and messaging do." : "";
   const what = t ? `<b>Your ${l(t[1].join(", "))} (${l(ESIM_TN[t[0]])}):</b> ${l(o.get[t[0]])}.` : `<ul class="tp-h cty-b">${Object.keys(o.get).map((tt => `<li>${l(ESIM_TN[tt])}: ${l(o.get[tt])}</li>`)).join("")}</ul>`;
   return `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(o.n)}</b> <span class="tag np-${"Visa" === o.net ? "v" : "m"}">${o.net}</span>${o.conf ? ` ${tpConf(o.conf)}` : ""}<div class="what">${what}${l(ap)} ${l(o.more)}</div><p class="small" style="margin:4px 0 0"><b>How:</b> ${l(o.how)}${o.till ? ` Till ${l(o.till)}.` : ""} <a href="${o.src}" target="_blank" rel="noopener noreferrer">Source</a></p></div></li>`;
  }));
  const gs = tierOf(ESIM[0]), pick = !mine.length ? 'Set each card\'s network (Visa Infinite, Signature and so on) in My cards to see exactly what your cards give you here. <button class="linkbtn" type="button" data-go="cards">Open My cards</button>' : gs && "vinf" === gs[0] ? "Your Visa Infinite card covers most trips on its own: claim the GigSky plan first, and add Travelgoogoo if you want messaging that keeps working after the data runs out." : visa ? "Your cards give 1–3 GB free, enough for maps and messaging for a few days. For more, buy a local SIM or a paid eSIM and use the free plan as a backup." : "Your cards' networks have no confirmed free eSIM here. Compare a local SIM or a paid eSIM with your Indian roaming pack.";
  return `<div class="sheet" id="ctyEsim">${ctyH("📶", `eSIM and phone data in ${l(C.n)}`)}<p class="small" style="margin-top:8px">${pick}</p>${rows.length ? `${ctyH("🎁", "Free data on your cards", 1)}<ul class="roles" style="margin-top:8px">${rows.join("")}</ul>` : ""}
  ${ctyH("📍", "Local SIM or paid eSIM", 1)}<ul class="tp-h small" style="margin-top:4px"><li>${l(C.sim || "")}</li><li>Compare with your Indian roaming pack.</li><li>Buy eSIMs only from the operator or a known app.</li></ul>
  <details class="acc"><summary><span>💡 eSIM tips</span></summary><div class="body"><ul class="tp-h" style="margin-top:0"><li>Install the eSIM at home on Wi-Fi and switch it on when you land; most plans start counting days when they first connect.</li><li>Keep your Indian SIM in the phone with data roaming off, so bank OTPs still reach you. Ask your operator what incoming SMS cost while roaming.</li><li>Free plans are small: 1 GB lasts a day or two of maps and messaging, not video. Download offline maps before you go.</li><li>Your phone must be unlocked and support eSIM. Most phones from the last few years do.</li></ul></div></details>
  <p class="small" style="margin:8px 0 0;color:var(--ink-3)">Offers checked 13 Dec 2026; check the app before you travel.</p></div>`;
 }
 // 16 Dec (Ankit: more on money): what the trip's flights, hotel and spending abroad earn back on the cards you hold, each
 // paid with your best card for it, before monthly caps (the forex markup is already a line of its own)
 function ctyEarn(fly, hotel, daily) {
  const cards = k.held.map((i => u[i])).filter((c => c && !c.directoryOnly && CARDS.includes(c)));
  if (!cards.length) return null;
  // value of one trip-sized spend on one card's best rule, with its bonus points capped at the card's monthly pool cap
  // 16 Dec: a card's monthly bonus cap is shared by everything on the trip (flights and the hotel on one portal share it)
  const used = {}, key = (c, q) => c.id + "|" + q;
  const val = (c, r, cat, amt, take) => { const v = ENG.trancheVal(k, c, Object.assign({}, r, { fx: 0 })); if (!(v > 0) || !(+r.r > 0)) return v * amt; const pt = v * 100 / +r.r, P = r.p || {}; let bonusPts = 0, base = +r.r; for (const q in P) { const want = (+P[q] || 0) * amt / 100, cap = c.pools && c.pools[q] && c.pools[q].cap ? +c.pools[q].cap : Infinity, got = Math.max(0, Math.min(want, cap - (used[key(c, q)] || 0))); base -= +P[q] || 0, bonusPts += got, take && (used[key(c, q)] = (used[key(c, q)] || 0) + got); } return (base * amt / 100 + bonusPts) * pt; };
  const best = (cat, amt) => { let b = null; cards.forEach((c => { try { ENG.rulesFor(c, cat).forEach((r => { if (!ENG.ruleEligible(k, r, cat) || r.opt || r.mo) return; const back = val(c, r, cat, amt); back > 0 && (!b || back - (r.pt ? 1 : 0) > b.back - (b.r.pt ? 1 : 0)) && (b = { c: c, r: r, back: back }); })); } catch (x) {} })); b && (b.back = val(b.c, b.r, cat, amt, 1)); return b; };
  const P = [ [ "hotels", hotel ], [ "flights", fly ], [ "intl", daily ] ].map((([cat, amt]) => { const b = amt > 0 ? best(cat, amt) : null; return b ? { cat: cat, c: b.c, pt: !!b.r.pt, v: b.back / amt, amt: amt, back: b.back } : null; })).filter(Boolean);
  return P.length ? { P: P, tot: P.reduce(((s, p) => s + p.back), 0) } : null;
 }
 function ctyBudget(C, S) {
  if (!C.c) return "";
  const st = CTY_STY[S.sty] || CTY_STY.mid, nts = +S.nts || C.days || 5, days = nts + 1, pax = +S.pax, kids = +S.kids || 0, inf = +S.inf || 0, ppl = pax + kids + inf, 
  // Release T1: children share the adults' room (a family room or extra bed, about 10% more), up to 2 children with 2 adults
  rooms = Math.max(Math.ceil(pax / 2), Math.ceil((pax + kids) / 4)), fam = kids + inf > 0 ? 1.1 : 1, sch = 11500 === C.vf, f = ctyFareEst(S.from, C.ap[0], awD[C.ap[0]] ? awD[C.ap[0]][2] : C.r), biz = "lux" === S.sty;
  const fx = Math.min(...k.held.map((i => u[i])).filter((c => c && !c.directoryOnly && null != c.fx)).map((c => +c.fx)), 3.54), fxPct = isFinite(fx) ? fx : 3.54;
  const fare1 = f ? ctyR(2 * (biz ? f.biz : f.eco)) : 0, hotel = ctyRoom(C, S) * rooms * nts, day1 = ctyR(C.c[1] * st[2]), daily = Math.round(day1 * days * (pax + .6 * kids + .2 * inf)), fly = Math.round(fare1 * (pax + .85 * kids + .12 * inf)), visa = Math.round((C.vf || 0) * (pax + (sch ? .5 : 1) * kids + (sch ? 0 : inf))), ins = Math.round((CTY_INS[C.r] || 120) * days * (pax + .6 * (kids + inf))), fxc = Math.round(daily * fxPct / 100), xt = C.xt ? Math.round(C.xt[1][[ "budget", "mid", "lux" ].indexOf(S.sty in CTY_STY ? S.sty : "mid")] * (pax + .5 * kids)) : 0, mi = C.mi ? Math.round(C.mi * (pax + .5 * kids)) : 0, sub = hotel + daily + fly + visa + ins + fxc + xt + mi, buf = ctyR(.1 * sub), tot = ctyR(sub + buf), who = `${pax} ${1 === pax ? "adult" : "adults"}${kids ? `, ${kids} ${1 === kids ? "child" : "children"}` : ""}${inf ? `, ${inf} ${1 === inf ? "infant" : "infants"}` : ""}`;
  const cand = ctyTop.filter((p => p.V && p.V.net > 0)), T = cand.find((p => p.cab === (biz ? "biz" : "eco"))) || cand[0] || null;
  // the same saving as the Flights section shows (children at about 85% of an adult fare there too)
  const pc = !!T && T.cab === (biz ? "biz" : "eco"), save = T ? T.V.net : 0, withPts = pc ? tot - save : 0;
  ctyS.flyT = T, ctyS.bud = {
   ins: ins,
   tot: tot,
   withPts: T && save > 0 && pc ? withPts : 0,
   nts: nts,
   sty: st[0]
  };
  const line = (a, b, c) => `<tr><td>${a}${c ? `<div class="small" style="color:var(--ink-3)">${c}</div>` : ""}</td><td class="r num">₹${o(Math.round(b))}</td></tr>`;
  return `<div class="sheet" id="ctyBud">${ctyH("💰", "Trip budget")}<p class="small" style="margin-top:4px">${who} from ${l(awCity(S.from))} · <b>${nts} nights · ${l(st[0])}</b> <button class="linkbtn no-print" type="button" data-ctylen>Change</button></p>
  <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><tbody>
  ${f ? line(`Flights, ${biz ? "business" : "economy"} return`, fly, `₹${o(fare1)} an adult ${f.s ? "(sampled fare)" : "(distance estimate)"}${kids ? "; a child seat about 85% of that" : ""}${inf ? "; an infant on your lap about 10% plus taxes" : ""}`) : ""}
  ${line(`Hotel, ${nts} ${1 === nts ? "night" : "nights"}`, hotel, `${rooms} ${1 === rooms ? "room" : "rooms"} at about ₹${o(ctyRoom(C, S))} a night${ctyPeak(C, S) ? " (peak season)" : ""}${kids + inf ? "; children share with the adults in a family room or with an extra bed" : ""}`)}
  ${line(`Food, local travel and sights, ${days} days`, daily, `About ₹${o(day1)} an adult a day${kids ? ", about 60% of that a child" : ""}${inf ? ", baby food and diapers for an infant" : ""}; shopping not included`)}
  ${xt ? line(l(C.xt[0]), xt, `About ₹${o(Math.round(xt / (pax + .5 * kids)))} an adult${kids ? ", about half for a child" : ""}`) : ""}
  ${mi ? line(l(C.mn || "Mandatory entry insurance"), mi, `About ₹${o(C.mi)} an adult${kids ? ", half for a child" : ""}; infants free`) : ""}
  ${visa ? line("Visa", visa, `About ₹${o(C.vf)} a person${sch && kids ? "; children 6–11 pay half and under-6s nothing" : ""}`) : ""}
  ${line("Travel insurance", ins, "If your card's cover falls short")}
  ${line("Forex markup on card spends", fxc, `${+fxPct.toFixed(2)}% on local spending, ${k.held.length ? "your lowest-markup card" : "a typical card"}`)}
  ${line("Buffer (10%)", buf, "Fare swings, tips, small extras")}
  <tr><td><b>Total</b><div class="small" style="color:var(--ink-3)">₹${o(ctyR(tot / ppl))} a head${kids + inf ? " (children and infants cost less than adults)" : ""}</div></td><td class="r num"><b>₹${o(tot)}</b></td></tr>
  </tbody></table></div>
  ${(E => E && E.tot >= 100 ? `<div class="note small cty-earn" style="margin-top:12px"><p style="margin:0"><b>Estimated reward value on your cards: about ₹${o(ctyR(E.tot))}</b> · trip cost after rewards about <b>₹${o(ctyR(tot - E.tot))}</b></p><ul>${E.P.map((p => `<li>${{ flights: "Flights", hotels: "Hotel", intl: "Spending there" }[p.cat]}: <b>${l(p.c.short)}</b>${p.pt ? " on its bank's travel portal" : ""} · ${(100 * p.v).toFixed(1).replace(/\.0$/, "")}%</li>`)).join("")}</ul><p style="margin:4px 0 0;color:var(--ink-3)">Points, not cash: valued at your point values (Settings), within one month's bonus caps.</p></div>` : "")(ctyEarn(fly, hotel, daily + xt))}
  ${T && save > 0 ? `<p class="note small" style="margin-top:12px">Your points can book the flights instead (${l(AW_PROG[T.op.prog][0])}, ${"eco" === T.cab ? "economy" : "business"}), saving about <b>₹${o(Math.round(save))}</b> against the cash fare after taxes${pc ? `, which brings this trip to about <b>₹${o(ctyR(withPts))}</b>` : ""}. Details under Flights below.</p>` : ""}
  <p class="small" style="margin:8px 0 0;color:var(--ink-3)">Estimates, not quotes${C.peak.includes(+S.m) ? `; hotels include about 30% for ${l(ctyMon[S.m - 1])}, a peak month` : ""}. Check live prices before you book.</p></div>`;
 }
 document.addEventListener("change", (t => {
  const a = t.target;
  if (!a || !a.dataset || !a.dataset.ctyb) return;
  const S = ctyState();
  S[a.dataset.ctyb] = "sty" === a.dataset.ctyb ? a.value : +a.value, x();
  const y = scrollY;
  ctyRender(), scrollTo(0, y);
 }));
 // Release T1: Indian food and India connections, the main airport, future booking links, PDF and disclaimer
 function ctyIndia(C) {
  if (!C.ind && !C.mand) return "";
  return `<div class="sheet">${ctyH("🍛", "Indian food and India connections")}${C.ind ? `<ul class="tp-h" style="margin-top:8px">${C.ind.map((([n, w]) => `<li><b>${l(n)}</b>: ${l(w)}</li>`)).join("")}</ul>` : ""}${C.mand ? `<p class="small" style="margin:8px 0 0">${l(C.mand)}</p>` : ""}<p class="small" style="margin:8px 0 0;color:var(--ink-3)">Check opening hours on Google Maps. For Jain meals, say so when you order and pre-book a Jain meal (VJML) on your flight.</p></div>`;
 }
 const LNG_PROG = [ [ /priority pass/i, "Priority Pass" ], [ /loungekey/i, "LoungeKey" ], [ /dragonpass/i, "DragonPass" ], [ /dreamfolks/i, "DreamFolks" ], [ /diners/i, "Diners Club" ] ];
 function lngProgOf(t) {
  const m = LNG_PROG.find((([r]) => r.test(t || "")));
  return m ? m[1] : "";
 }
 // 16 Dec (Ankit): short and crisp: one line per card, a one-line key per lounge programme, then the lounges by airport
 const LNG_KEY = {
  "Priority Pass": "Priority Pass: the lounges below; restaurants, pods and spas only if your membership covers them",
  LoungeKey: "LoungeKey: most of the lounges below, not the restaurants",
  DragonPass: "DragonPass: its own list, in the DragonPass app",
  "Diners Club": "Diners Club: its own list, in the Diners Travel Tool app",
  DreamFolks: "DreamFolks: a smaller list abroad, in the DreamFolks app",
  "IDFC FIRST": "IDFC FIRST: its own list, in the IDFC FIRST app"
 };
 const ppH = h => h ? "24h" === h ? "24 hours" : h.replace("-", "–") : "";
 const PP_EM = { L: "🛋️", E: "🍽️", R: "😴", S: "💆", O: "🎮" };
 function ctyPPList(code, o) {
  const it = [ "L", "E", "R", "S", "O" ].flatMap((g => (o[g] || []).map((x => [ g, x ]))));
  if (!it.length) return `<p class="small" style="margin:6px 0 0">No Priority Pass lounge at ${l(awCity(code))} (${code}).</p>`;
  return `<ul class="cty-pp">${it.map((([g, [n, w, h]]) => `<li><span aria-hidden="true">${PP_EM[g]}</span> <b>${l(n)}</b> <span class="small">${l([ w, ppH(h) ].filter(Boolean).join(" · "))}</span></li>`)).join("")}</ul>`;
 }
 function ctyAirport(C) {
  const mine = k.held.map((i => u[i] && ol[i] && !/^none/i.test(ol[i].intl || "none") ? [ u[i].short, ol[i].intl, lngProgOf(ol[i].intl) || LNG_CARD[i] || "" ] : null)).filter(Boolean);
  const pp = C.pp || {}, codes = Object.keys(pp), how = /\s*Open the Priority Pass, LoungeKey or DragonPass app[^]*$/;
  const note = C.apt ? codes.length ? C.apt.replace(how, "").replace(/^[^:]+:\s*$/, "") : C.apt : codes.length ? "" : "Search the airport code in your lounge programme's app (Priority Pass, LoungeKey or DragonPass) for lounges, hours and what a visit includes.";
  const curated = !!C.apt && !how.test(C.apt);
  const lists = codes.map((c => `<p class="small" style="margin:10px 0 2px"><b>${l(awCity(c))} (${c})</b></p>${ctyPPList(c, pp[c])}`)).join("");
  const progs = [ ...new Set(mine.map((x => x[2]))) ], ppMine = progs.includes("Priority Pass");
  const rest = codes.map((c => (pp[c].R || [])[0] && [ c, pp[c].R[0] ])).filter(Boolean)[0], eat = codes.map((c => (pp[c].E || [])[0] && [ c, pp[c].E[0] ])).filter(Boolean)[0];
  const tips = ppMine ? [ rest ? `Long wait: ${rest[1][0]}, ${awCity(rest[0])}` : "", eat ? `Short on time: ${eat[1][0]}, ${awCity(eat[0])}` : "" ].filter(Boolean) : [];
  const vis = t => t.replace(/\s*\([^)]*\)/g, "").trim();
  const cards = mine.length ? `<ul class="cty-lc" data-noclamp>${mine.map((([n, t, p]) => `<li><b>${l(n)}</b><span>${l(vis(t))}</span><span class="tag">${l(p || "Bank's list")}</span></li>`)).join("")}</ul><ul class="tp-h small" style="margin-top:6px" data-noclamp>${progs.map((p => `<li>${l(LNG_KEY[p] || "Bank's list: check the airport in your bank's app")}.</li>`)).join("")}</ul>` : '<p class="small" style="margin:6px 0 0">No free lounge visits abroad on your cards. The Priority Pass app shows walk-in prices.</p>';
  return `<div class="sheet">${ctyH("🛫", "At the airport")}${note ? `<p class="small" style="margin-top:8px">${l(note)}</p>` : ""}${ctyH("💳", "Your cards", 1)}${cards}${C.noPP && ppMine ? '<p class="note small" style="margin-top:8px">Priority Pass visits do not work at this airport now.</p>' : ""}${tips.length ? `<p class="small" style="margin:8px 0 2px"><b>Good picks</b></p><ul class="tp-h small" style="margin-top:0" data-noclamp>${tips.map((t => `<li>${l(t)}</li>`)).join("")}</ul>` : ""}${codes.length ? curated ? `<details class="acc"><summary><span>Priority Pass lounges here</span></summary><div class="body">${lists}</div></details>` : `${ctyH("🛋️", "Priority Pass lounges here", 1)}${lists}` : ""}<ul class="tp-h small" style="margin-top:8px;color:var(--ink-3)">${codes.length ? "<li>From Priority Pass's directory, 16 Dec 2026; check the app before you go.</li>" : ""}<li>Visits work on the way back too.</li></ul><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="travel" data-gosub="lounge">How lounge programmes work</button></div></div>`;
 }
 // Booking links per country (C.ref = { sim, taxi, hotel, visa, act }: each [label, url]). None are set yet; any added later are referral links and say so.
 const CTY_REF_K = [ [ "visa", "Visa" ], [ "sim", "SIM or eSIM" ], [ "taxi", "Airport taxi" ], [ "hotel", "Hotels" ], [ "act", "Tours and tickets" ] ];
 // 17 Dec 2026: booking partners for the trip guides (vCommission). url stays "" until vCommission approves the
 // campaign and gives the tracking link; a partner without a url never shows. g = TG regions ("all" = everywhere).
 // Referral payouts never change any ranking or recommendation; every block that shows them says so.
 // Cuelinks (publisher cid 330288): live now for campaigns open to vybemoney.co.in; CL() wraps the merchant page.
 const CL = u => "https://linksredirect.com/?cid=330288&source=linkkit&url=" + encodeURIComponent(u);
 // 17 Dec (Ankit: "best commission rates"): each partner uses the network that pays most, and each line lists
 // partners from the highest payout down. EarnKaro (bitli.in) on 17 Dec: Expedia and Hotels.com up to 7.7%, Trip.com up
 // to 7%, Agoda up to 6%, Booking.com 4%, MakeMyTrip hotels Rs 140, Air India up to Rs 325. Cuelinks (CL): Pelago 4.8-9.6%,
 // Klook 3.6%, 12Go 24%, DiscoverCars 36.75%, Cleartrip flights Rs 67.50, eSIMs 5-14%, Rail Europe, ItaliaRail.
 const TRIP_PARTNERS = [
  { id: "airindia", n: "Air India", k: [ "fly" ], g: "all", url: "https://bitli.in/87s33jM" },
  { id: "expedia", n: "Expedia", k: [ "hotel" ], g: "all", url: "https://bitli.in/WYy6wy7" },
  { id: "hotelscom", n: "Hotels.com", k: [ "hotel" ], g: "all", url: "https://bitli.in/NvjUgcb" },
  { id: "tripcom", n: "Trip.com", k: [ "hotel", "fly" ], g: "all", url: "https://bitli.in/1zum1IF" },
  { id: "agoda", n: "Agoda", k: [ "hotel" ], g: "all", url: "https://bitli.in/2I1bdUZ" },
  { id: "booking", n: "Booking.com", k: [ "hotel" ], g: "all", url: "https://bitli.in/0t6gobV" },
  { id: "mmt", n: "MakeMyTrip", k: [ "hotel" ], g: "all", url: "https://bitli.in/74e3f3q" },
  { id: "cleartrip", n: "Cleartrip", k: [ "fly" ], g: "all", url: CL("https://www.cleartrip.com/") },
  { id: "goibibo", n: "Goibibo", k: [ "hotel" ], g: "all", url: "" },
  { id: "yatra", n: "Yatra", k: [ "fly", "hotel" ], g: "all", url: "" },
  { id: "kiwi", n: "Kiwi.com", k: [ "fly" ], g: "all", url: "" },
  { id: "pelago", n: "Pelago", k: [ "act" ], g: [ "sea", "ea", "me", "sa", "oc", "eu" ], url: CL("https://www.pelago.com/") },
  { id: "klook", n: "Klook", k: [ "act" ], g: [ "sea", "ea", "me", "sa", "oc", "eu", "na" ], url: CL("https://www.klook.com/en-IN/") },
  { id: "hellotickets", n: "Hellotickets", k: [ "act" ], g: [ "eu", "na", "me", "naf" ], url: "" },
  { id: "sakura", n: "Sakura Mobile", k: [ "sim" ], g: "all", c: [ "jp" ], url: CL("https://www.sakuramobile.jp/") },
  { id: "airzlink", n: "AirZlink", k: [ "sim" ], g: "all", c: [ "au", "ca", "de", "es", "fr", "gb", "hk", "it", "ph", "th", "tw" ], url: CL("https://www.airzlink.com/") },
  { id: "ninjawifi", n: "Ninja WiFi", k: [ "sim" ], g: "all", c: [ "jp" ], url: CL("https://www.ninjawifi.com/") },
  { id: "yesim", n: "Yesim", k: [ "sim" ], g: "all", url: "" },
  { id: "etravelsim", n: "eTravelSim", k: [ "sim" ], g: "all", url: "" },
  { id: "discovercars", n: "DiscoverCars", k: [ "car" ], g: "all", url: CL("https://www.discovercars.com") },
  { id: "12go", n: "12Go", k: [ "move" ], g: "all", c: [ "th", "vn", "kh", "id", "ph", "my" ], url: CL("https://12go.asia/en") },
  { id: "italiarail", n: "ItaliaRail", k: [ "move" ], g: "all", c: [ "it" ], url: CL("https://www.italiarail.com/") },
  { id: "raileurope", n: "Rail Europe", k: [ "move" ], g: [ "eu" ], url: CL("https://www.raileurope.com") },
  { id: "omio", n: "Omio", k: [ "move" ], g: [ "eu" ], url: "" },
  { id: "bookaway", n: "Bookaway", k: [ "move" ], g: [ "sea", "sa", "naf", "eu", "na", "oc" ], url: "" }
 ];
 // vCommission partners (TRIP_PARTNERS above): only those with a tracking link, only where they serve the region
 const CTY_BK = { fly: [ "✈️", "Flights" ], hotel: [ "🏨", "Hotels" ], act: [ "🎟️", "Tours and tickets" ], sim: [ "📶", "eSIM and Wi-Fi" ], car: [ "🚗", "Car hire" ], move: [ "🚆", "Trains and buses" ] };
 const ctyPart = (C, kk) => TRIP_PARTNERS.filter((p => /^https:\/\//.test(p.url || "") && p.k.includes(kk) && ("all" === p.g || p.g.includes(C.r)) && (!p.c || p.c.includes(C.id))));
 const ctyPLinks = ps => ps.map((p => `<a href="${l(p.url)}" target="_blank" rel="sponsored noopener noreferrer">${l(p.n)}</a>`)).join(" · ");
 // one short line inside a section: "Book flights: MakeMyTrip · Cleartrip (referral links)"
 function ctyBook(C, kk, label) {
  const ps = ctyPart(C, kk);
  return ps.length ? `<p class="small cty-bk no-print" style="margin:8px 0 0"><b>${l(label)}:</b> ${ctyPLinks(ps)} <span style="color:var(--ink-3)">· partner links</span></p>` : "";
 }
 function ctyRefs(C) {
  const r = C.ref || {}, items = CTY_REF_K.filter((([kk]) => r[kk] && /^https:\/\//.test(r[kk][1])));
  const rows = Object.keys(CTY_BK).map((kk => [ kk, ctyPart(C, kk) ])).filter((([, ps]) => ps.length));
  if (rows.length) return `<div class="sheet no-print">${ctyH("🎟️", "Book for this trip")}<ul class="tp-h small" style="margin-top:8px">${rows.map((([kk, ps]) => `<li>${CTY_BK[kk][0]} <b>${CTY_BK[kk][1]}:</b> ${ctyPLinks(ps)}</li>`)).join("")}${items.map((([kk, t]) => `<li><b>${l(t)}:</b> <a href="${l(r[kk][1])}" target="_blank" rel="sponsored noopener noreferrer">${l(r[kk][0])}</a></li>`)).join("")}</ul></div>`;
  return items.length ? `<div class="sheet no-print">${ctyH("🎟️", "Book for this trip")}<div class="chips" style="margin-top:8px">${items.map((([kk, t]) => `<a class="chip" href="${l(r[kk][1])}" target="_blank" rel="sponsored noopener noreferrer">${l(t)}: ${l(r[kk][0])}</a>`)).join("")}</div></div>` : "";
 }
 const CTY_DISC = "General information compiled from official and published sources on the dates shown, not travel, visa, legal, medical or financial advice. Visa rules, fees, prices, lounge access, card benefits and restaurant details change often: confirm with the official source, your bank and the provider before you book or pay. Costs are estimates for planning. VybeMoney is not responsible for third-party services.";
 // PDF: the button and the browser's own Print both get the print layout (every section open, controls hidden, white page)
 let ctyPr = null;
 function ctyPrep() {
  const out = e("#ctyOut");
  if (ctyPr || !out || !out.querySelector(".cty-sum") || !out.offsetParent) return !1;
  const marked = [];
  let n = out;
  for (;n && n !== document.body; ) {
   const p = n.parentElement;
   if (!p) break;
   [ ...p.children ].forEach((c => {
    c === n || c.classList.contains("pr-hide") || (c.classList.add("pr-hide"), marked.push(c));
   })), n = p;
  }
  const opened = [ ...out.querySelectorAll(".sheet.shc:not(.open)") ], det = [ ...out.querySelectorAll("details:not([open]):not(.cty-edit)") ];
  opened.forEach((c => c.classList.add("open"))), det.forEach((d => d.open = !0)), document.body.classList.add("print-cty"), document.documentElement.classList.add("print-cty");
  ctyPr = () => {
   ctyPr = null, document.body.classList.remove("print-cty"), document.documentElement.classList.remove("print-cty"), marked.forEach((c => c.classList.remove("pr-hide"))), opened.forEach((c => c.classList.remove("open"))), det.forEach((d => d.open = !1));
  };
  return !0;
 }
 window.addEventListener("beforeprint", (() => {
  ctyPrep() && track("trip_pdf");
 })), window.addEventListener("afterprint", (() => {
  ctyPr && ctyPr();
 }));
 function ctyPrint() {
  if (!ctyPrep() && !ctyPr) return;
  track("trip_pdf");
  try {
   window.print();
  } catch (x) {
   ctyPr && ctyPr();
  }
  setTimeout((() => ctyPr && ctyPr()), 6e4);
 }
 document.addEventListener("click", (t => {
  t.target.closest("[data-ctypdf]") && ctyPrint();
  t.target.closest("[data-ctywa]") && track("trip_share", { surface: "whatsapp" });
  const sv = t.target.closest("[data-ctysave]");
  if (sv) {
   const id = sv.dataset.ctysave, L = (k.trips || []).filter((x => x !== id)), on = L.length === (k.trips || []).length;
   k.trips = on ? [ id ].concat(L).slice(0, 8) : L, S(), sv.setAttribute("aria-pressed", String(on)), sv.textContent = on ? "Saved" : "Save trip", on && track("trip_save");
  }
  t.target.closest("[data-icicinb]") && (k.icicinb = 1, K.merchant = !0, S(), nt("pay", "merchant"), track("icici_nb_on"));
 }));
 document.addEventListener("click", (t => {
  const b = t.target.closest("[data-ctyshare]");
  if (!b) return;
  const S = ctyState(), C = TG.find((c => c.id === S.c));
  if (!C) return;
  const url = location.origin + location.pathname + "#country." + C.id, txt = `${C.n} trip guide for Indian travellers: visa, budget, best card and points`;
  track("trip_share");
  const done = m => {
   const o0 = b.innerHTML;
   b.textContent = m, setTimeout((() => b.innerHTML = o0), 2200);
  };
  navigator.share ? navigator.share({
   title: C.n + " trip guide",
   text: txt,
   url: url
  }).catch((() => {})) : navigator.clipboard ? navigator.clipboard.writeText(url).then((() => done("Link copied")), (() => done(url))) : done(url);
 }));
 function ctyAllLab() {
  const out = e("#ctyOut"), b = out && out.querySelector("[data-ctyall]");
  if (!b) return;
  const open = [ ...out.querySelectorAll(".sheet.shc") ].every((sh => sh.classList.contains("open")));
  b.textContent = open ? "Close all sections" : "Open all sections", b.setAttribute("aria-pressed", String(open));
 }
 document.addEventListener("click", (t => {
  const b = t.target.closest("[data-ctyall]");
  if (!b) return;
  const out = e("#ctyOut"), shs = out ? [ ...out.querySelectorAll(".sheet.shc") ] : [], open = shs.some((sh => !sh.classList.contains("open")));
  shs.forEach((sh => {
   const hd = sh.querySelector(":scope > .shc-h");
   sh.classList.toggle("open", open), hd && hd.setAttribute("aria-expanded", String(open)), open ? shcSet().add(sh.dataset.shk) : shcSet().delete(sh.dataset.shk);
  })), ctyAllLab();
 }));
 document.addEventListener("click", (t => {
  t.target.closest && t.target.closest("#ctyOut .shc-h") && setTimeout(ctyAllLab, 0);
 }));
 function ctyBefore(C, S) {
  const it = [ [ "🛂", l(ctyVisaStep(C, S)) ], [ "💳", "Turn on international use and set limits in your bank's app." ], [ "👛", "Keep a spare card in a separate bag." ], [ "🛡️", "Book the ticket on a card with travel insurance; buy cover if it falls short." ], [ "📶", "Claim your cards' free eSIM, or get an eSIM or roaming pack." ] ];
  +S.inf && it.push([ "👶", "Infant: ask for a bassinet seat; carry diapers and baby food for the first days." ]);
  +S.kids && it.push([ "🧒", "Children: book seats together early; check if taxis need a child seat." ]);
  it.push([ "📲", `Download ${l(C.ride.replace(/\.$/, ""))}${/^none|^few/i.test(C.ride) ? "" : " and add a card"}.` ]);
  return `<div class="sheet">${ctyH("✅", "Before you go")}<ul class="cty-chk">${it.map((([em, t]) => `<li><span aria-hidden="true">${em}</span><span>${t}</span></li>`)).join("")}</ul><div class="chips" style="margin-top:12px"><button class="chip" type="button" data-go="travel" data-gosub="cover">Insurance on your cards</button><button class="chip" type="button" data-go="travel" data-gosub="lounge">Airport lounges</button></div></div>`;
 }
 function ctySrc(C) {
  const all = [ ...new Set(C.src.concat(C.isrc || [])) ], host = x => x.replace(/^https?:\/\/(www\.)?/, "").split("/")[0], hint = x => {
   const seg = x.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0].split("/").filter(Boolean).pop() || "";
   let t = seg;
   try {
    t = decodeURIComponent(seg);
   } catch (z) {}
   return t = t.replace(/\.(html?|aspx?|php|pdf)$/i, "").replace(/[-_+]+/g, " ").trim(), t.length >= 4 && /[a-z]{3}/i.test(t) && !/^(en|en us|en in|en gb|home|index|default)$/i.test(t) ? t.slice(0, 48) : "";
  }, seen = new Set;
  const items = all.map((x => {
   const h = host(x), t = hint(x), lab = t ? h + " · " + t : h;
   return seen.has(lab) ? "" : (seen.add(lab), `<li><a href="${l(x)}" target="_blank" rel="noopener noreferrer">${l(lab)}</a></li>`);
  })).join("");
  const dt = "tz" === C.id ? "December 2026" : "November 2026" + (C.ind || C.apt ? " (Indian food and airport notes: December 2026)" : "");
  return `<details class="acc"><summary><span>📚 Sources for ${l(C.n)}</span></summary><div class="body small"><ul class="tp-h" style="margin-top:0">${items}</ul><p style="margin:8px 0 0;color:var(--ink-3)">Checked ${dt}. Visa rules, fares and fees change; confirm on the official site before you book or pay.</p></div></details>`;
 }
 const CTY_POP = [ [ "ae", "Dubai" ], [ "th", "Thailand" ], [ "sg", "Singapore" ], [ "id", "Bali" ], [ "jp", "Japan" ], [ "vn", "Vietnam" ], [ "gb", "UK" ], [ "fr", "France" ], [ "ch", "Switzerland" ] ];
 // Playbook (13 Dec): the trip summary says whether the cards you hold carry travel insurance (COVER, the same list as
 // Travel insurance on your cards), and that it usually applies only when the trip is paid with that card
 function ctyInsTile(t, b) {
  const held = k.held.filter((i => u[i] && !u[i].directoryOnly));
  if (!held.length) return "";
  const cv = COVER.filter((([id]) => held.includes(id)));
  return cv.length ? t("🛡️", "Travel insurance", l(cv.map((([id]) => u[id].short)).join(", ")), "If the ticket is paid with that card", '<button class="linkbtn" type="button" data-go="travel" data-gosub="cover">See the cover</button>') : t("🛡️", "Travel insurance", "Check your card's cover", b && b.ins > 0 ? `Or buy a policy, about ₹${o(Math.round(b.ins))}` : "Or buy a policy");
 }
 function ctySum(C, S, V, who) {
  const vs = ctyVisa(C, S), b = ctyS.bud, cd = ctyS.card, ch = ctyS.cash, fl = ctyS.flyT || ctyS.fly, lng = k.held.filter((i => u[i] && !u[i].directoryOnly && ol[i] && !/^none/i.test(ol[i].intl || "none"))).map((i => u[i].short));
  const t = (em, lab, val, sub, act) => `<li><span class="cty-ti-e" aria-hidden="true">${em}</span><span class="cty-ti-l">${lab}</span><b class="cty-ti-v">${val}</b>${sub ? `<span class="cty-ti-s">${sub}</span>` : ""}${act || ""}</li>`;
  const addC = '<button class="linkbtn" type="button" data-go="cards">Add my cards</button>';
  const flV = fl ? fl.V ? fl.V.net > 0 ? "Save " + rsS(fl.V.net) : "Pay cash" : "Points cover it" : ctyS.noPts ? "Add your points" : "Pay cash";
  const flS = fl ? `${l(AW_PROG[fl.op.prog][0])}, ${"eco" === fl.cab ? "economy" : "business"}` : ctyS.noPts ? "To see the awards you can book" : ctyS.noAw ? "No award chart reaches here" : "Your points don't cover it yet";
  const tiles = [ t("🛂", "Visa", l(vs[0]), null != C.vf ? (C.vf ? `₹${o(C.vf)} a person` : "No fee usually") + (C.mi ? ` + ₹${o(C.mi)} entry insurance` : "") : ""), b ? t("💰", "Trip budget", "₹" + o(b.tot), `${b.nts} nights, ${l(b.sty.toLowerCase())}${b.withPts ? ` · ₹${o(ctyR(b.withPts))} with points` : ""}`) : "", t("💳", "Card to swipe", cd ? l(cd.c.short) : ctyS.cards ? "None modelled" : "Add your cards", cd ? `${rsS(cd.net)} net on ₹${o(+S.spend)}` : ctyS.cards ? "Your cards don't model foreign spends" : "To see which one wins abroad", cd || ctyS.cards ? "" : addC), ctyInsTile(t, b), ch ? t("🏧", "Cash", l(ch.o.name), `₹${o(Math.round(ch.total))} fees on ₹${o(ctyS.cashAmt)}${{ idfc: !k.held.some((i => u[i] && "IDFC FIRST" === u[i].bank)), scapia: !k.held.includes("scapia"), niyo: !0 }[ch.o.id] ? ". Not one of yours yet" : ""}`) : "", t("✈️", "Flights on points", flV, flS, ctyS.noPts ? '<button class="linkbtn" type="button" data-go="travel" data-gosub="points">Add my points</button>' : ""), t("🛋️", "Lounges abroad", lng.length ? `${lng.length} of your cards` : k.held.length ? "None on your cards" : "Add your cards", lng.length ? l(lng.slice(0, 3).join(", ")) : "") ].join("");
  const today = (new Date).toLocaleDateString("en-IN", {
   day: "numeric",
   month: "short",
   year: "numeric"
  });
  return `<section class="cty-sum" aria-label="Trip at a glance"><div class="cty-sum-h"><h2 class="h3"><span class="cty-iso" aria-hidden="true">${l(String(C.id).toUpperCase())}</span><span>${l(C.n)} in ${l(ctyMon[S.m - 1])}</span></h2><span class="tp-v ${V[1]}">${l(V[0])}</span></div>
  <p class="pr-only small cty-sum-who">${l(who)} · from ${l(awCity(S.from))} · VybeMoney trip guide · vybemoney.co.in/creditcardplanner · ${l(today)}</p>
  <ul class="cty-tiles">${tiles}</ul>${(C.al || []).length ? `<div class="note cty-al" role="note" data-noclamp><b><span aria-hidden="true">⚠️</span> Don't miss</b><ul>${C.al.map((x => `<li>${l(x)}</li>`)).join("")}</ul></div>` : ""}
  <p class="small cty-sum-rule" data-noclamp><span aria-hidden="true">💡</span> Always pay in the local currency. If a card machine or ATM offers rupees, say no: that conversion costs 3–8% extra.</p>
  <div class="cty-act"><a class="btn sm" href="https://wa.me/?text=${encodeURIComponent(C.n + " trip plan for Indian travellers: visa, budget, best card and points " + location.origin + location.pathname + "?utm_source=whatsapp&utm_medium=share&utm_campaign=trip#country." + C.id)}" target="_blank" rel="noopener noreferrer" data-ctywa>Share on WhatsApp</a><button class="btn sm ghost" type="button" data-ctypdf>Save as PDF</button><details class="cty-more"><summary class="btn sm ghost" aria-label="More trip actions">More</summary><div class="cty-more-m"><button class="btn sm ghost" type="button" data-ctysave="${C.id}" aria-pressed="${(k.trips || []).includes(C.id)}">${(k.trips || []).includes(C.id) ? "Saved" : "Save trip"}</button><button class="btn sm ghost" type="button" data-ctyshare>Share link</button><button class="btn sm ghost" type="button" data-ctyall aria-pressed="false">Open all sections</button></div></details></div></section>`;
 }
 // 16 Dec (trip-guide review: "best time to visit"): the whole year at a glance, from the same best, peak and avoid months
 // 16 Dec (Ankit): trip length and style sit at the top; each country starts at its suggested length, which the user can change
 function ctyLen(C, S) {
  const sug = C.days || 5, nts = +S.nts || sug, st = S.sty in CTY_STY ? S.sty : "mid", opts = [ ...new Set([ 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 18, 21, sug, nts ]) ].sort(((a, b) => a - b));
  return `<label class="small">Nights<select class="inp" data-ctyb="nts">${opts.map((n => `<option value="${n}" ${n === nts ? "selected" : ""}>${n}${n === sug ? " (suggested)" : ""}</option>`)).join("")}</select></label><label class="small">Style<select class="inp" data-ctyb="sty">${Object.keys(CTY_STY).map((s => `<option value="${s}" ${s === st ? "selected" : ""}>${CTY_STY[s][0]}</option>`)).join("")}</select></label>`;
 }
 function ctyLenNote(C, S) {
  const sug = C.days || 5, nts = +S.nts || sug, st = S.sty in CTY_STY ? S.sty : "mid";
  return `<p class="small cty-len-n" style="margin:6px 0 0;color:var(--ink-3)">${l(CTY_STY[st][0])}: ${l(CTY_STY[st][3].toLowerCase())}.${nts === sug ? "" : ` Suggested for ${l(C.n)}: ${sug} nights.`}</p>`;
 }
 function ctyMonths(C, cur) {
  const kind = m => (C.avoid || []).includes(m) ? [ "av", "Avoid" ] : (C.peak || []).includes(m) ? [ "pk", "Good but busy and pricier" ] : (C.best || []).includes(m) ? [ "ok", "Best" ] : [ "md", "OK" ];
  return `<div class="cty-yr"><p class="small" style="margin:12px 0 6px"><b>Through the year</b></p><ol class="cty-mon">${ctyMon.map(((n, i) => { const [c, t] = kind(i + 1); return `<li class="${c}${i + 1 === cur ? " cur" : ""}" title="${l(n)}: ${t}"><span>${l(n.slice(0, 3))}</span><span class="vh">: ${t}</span></li>`; })).join("")}</ol><p class="small cty-mon-k" aria-hidden="true"><span class="ok">Best</span><span class="pk">Busy, pricier</span><span class="md">OK</span><span class="av">Avoid</span></p></div>`;
 }
 function ctyRender() {
  tpConfOff = 1;
  try {
   ctyRender0();
  } finally {
   tpConfOff = 0;
  }
 }
 function ctyRender0() {
  const out = e("#ctyOut");
  if (!out) return;
  // 13 Dec issue audit (6): until the guides arrive, say so instead of showing an empty country list
  if (!TG.length && "function" == typeof window.VM_TRAVEL) {
   const id = (location.hash.match(/^#country\.([a-z]+)/) || [])[1];
   out.innerHTML = `<p class="sub" role="status" aria-live="polite" style="padding:12px 2px">Loading the ${id ? "trip" : "country"} guide…</p>`;
   ensureTravel();
   return;
  }
  const S = ctyState(), C = TG.find((c => c.id === S.c)), grp = {};
  TG.forEach((c => { const g = "naf" === c.r || "saf" === c.r ? "af" : c.r; (grp[g] = grp[g] || []).push(c); })), ctyS = {};
  const who = `${+S.pax} ${1 === +S.pax ? "adult" : "adults"}${+S.kids ? ", " + S.kids + " " + (1 === +S.kids ? "child" : "children") : ""}${+S.inf ? ", " + S.inf + " " + (1 === +S.inf ? "infant" : "infants") : ""}`;
  const sel = `<div class="tp-where"><label class="small">Country<select class="inp" data-cty="c"><option value="">Choose a country</option>${Object.keys(grp).map((g => `<optgroup label="${l(AW_REGION[g] || g)}">${grp[g].sort(((a, b) => a.n.localeCompare(b.n))).map((c => `<option value="${c.id}" ${c.id === S.c ? "selected" : ""}>${l(c.n)}</option>`)).join("")}</optgroup>`)).join("")}</select></label>
  <label class="small">Month<select class="inp" data-cty="m">${ctyMon.map(((n, i) => `<option value="${i + 1}" ${i + 1 === +S.m ? "selected" : ""}>${n}</option>`)).join("")}</select></label>
  <label class="small">Flying from<select class="inp" data-cty="from">${AW_FROM.map((([c, n]) => `<option value="${c}" ${c === S.from ? "selected" : ""}>${l(n)}</option>`)).join("")}</select></label>
  <label class="small">Adults<select class="inp" data-cty="pax">${[ 1, 2, 3, 4, 5, 6 ].map((n => `<option value="${n}" ${n === +S.pax ? "selected" : ""}>${n}</option>`)).join("")}</select></label>
  <label class="small">Children (2–11)<select class="inp" data-cty="kids">${[ 0, 1, 2, 3, 4 ].map((n => `<option value="${n}" ${n === +S.kids ? "selected" : ""}>${n}</option>`)).join("")}</select></label>
  <label class="small">Infants (under 2)<select class="inp" data-cty="inf">${[ 0, 1, 2 ].map((n => `<option value="${n}" ${n === +S.inf ? "selected" : ""}>${n}</option>`)).join("")}</select></label></div>`;
  // U6 (13 Dec): saved trips come first, so a trip you are planning is one tap away on every visit
  const svd = (k.trips || []).map((i => TG.find((c => c.id === i)))).filter(Boolean), svH = svd.length ? `<div class="chips cty-saved" role="group" aria-label="Your saved trips" style="margin-top:12px"><span class="small" style="align-self:center">Saved:</span>${svd.map((c => `<button class="chip" type="button" data-ctyc="${c.id}" aria-pressed="${c.id === S.c}">${l(c.n)}</button>`)).join("")}</div>` : "";
  const pop = svH + `<div class="chips cty-pop" role="group" aria-label="Popular destinations" style="margin-top:12px">${CTY_POP.filter((([i]) => TG.some((c => c.id === i)))).map((([i, n]) => `<button class="chip" type="button" data-ctyc="${i}" aria-pressed="${i === S.c}"><span aria-hidden="true">${ctyFlag(i)}</span> ${l(n)}</button>`)).join("")}</div>`;
  const form = C ? `<div class="sheet cty-trip" id="ctyForm">${ctyH("🧳", "Your trip")}${sel.replace('<div class="tp-where">', '<div class="tp-where cty-in">').replace(/<\/div>$/, "")}${ctyLen(C, S)}</div>${ctyLenNote(C, S)}${svH}</div>` : `<div class="sheet" id="ctyForm">${ctyH("🌍", "Trip guide by country")}<p class="small" style="margin-top:4px">Pick a country and month. The guide uses your cards and points to plan flights, hotels and spending, and gives a ready reckoner for visas, money, getting around and things to do.</p>${pop}${sel}</div>`;
  if (!C) return void (out.innerHTML = ctyNoEm(form + ctyIdeas(S)));
  const V = ctyVerdict(C, +S.m);
  // 17 Dec: partner booking links sit in the section they belong to (none show until a tracking link is set)
  const bk = (h, x) => x ? h.replace(/<\/div>\s*$/, x + "</div>") : h;
  const body = `${bk(ctyWhere(C, S), ctyBook(C, "act", "Tours and tickets") + ctyBook(C, "move", "Trains and buses") + ctyBook(C, "car", "Car hire"))}${ctyLocal(C)}${bk(ctyEsim(C), ctyBook(C, "sim", "Paid eSIM"))}${(() => {
   const fl = bk(ctyFly(C, S), ctyBook(C, "fly", "Book flights"));
   return ctyBudget(C, S) + fl;
  })()}${bk(ctyHotel(C, S), ctyBook(C, "hotel", "Book hotels"))}${ctyPay(C, S)}
  ${C.cities ? "" : `<div class="sheet">${ctyH("🎡", "Things to do")}<div class="small" style="margin-top:8px">${ctyList(C.act)}</div>${ctyH("💡", "Local tips", 1)}<div class="small" style="margin-top:4px">${ctyB(C.tips, 60)}</div></div>`}
  ${ctyIndia(C)}${ctyAirport(C)}${ctyRefs(C)}${ctyBefore(C, S)}${ctySrc(C)}
  <p class="cty-disc" data-noclamp>${l(CTY_DISC)}</p>`;
  const over = `<div class="sheet">${ctyH("🧭", "Visa, money and getting around")}<div class="small" style="margin:8px 0 0">${ctyB(V[2] + " " + C.sea, 90)}</div>
  <dl class="kv wide mini" style="margin-top:12px"><dt>Visa</dt><dd>${ctyB(C.visa)} <a href="${C.vurl}" target="_blank" rel="noopener noreferrer">Official site</a></dd>${null != C.vf ? `<dt>Visa cost</dt><dd>${C.vf ? `About ₹${o(C.vf)} a person` : "No fee in the usual case"}${C.vn || 11500 === C.vf ? ". " + l(C.vn || "€90 Schengen fee plus the VFS service charge.") : ""}</dd>` : ""}<dt>Currency</dt><dd>${l(C.cur)}</dd><dt>Getting around</dt><dd>${ctyB(C.go)}</dd><dt>Ride apps</dt><dd>${ctyB(C.ride)}</dd><dt>Best months</dt><dd>${l(C.best.slice().sort(((a, b) => a - b)).map((m => ctyMon[m - 1].slice(0, 3))).join(", "))}</dd></dl>${ctyMonths(C, +S.m)}</div>`;
  // F9: someone landing on a shared guide with no cards set up sees what this is and one next step
  const orient = k.held.length || k.sample ? "" : `<div class="cty-orient"><p class="small"><b>VybeMoney trip guide.</b> Free, no sign-up. Add your credit cards to see what this trip would earn you.</p><button class="btn sm" type="button" data-wizard>Use my cards</button></div>`;
  out.innerHTML = ctyNoEm(`${orient}${form}${ctySum(C, S, V, who)}${over}${body}`), requestAnimationFrame((() => requestAnimationFrame(ctyAllLab)));
 }
 document.addEventListener("change", (t => {
  const a = t.target;
  if (!a || !a.dataset || !a.dataset.cty || !a.closest("#ctyForm")) return;
  const S = ctyState(), f = a.dataset.cty;
  S[f] = "c" === f || "from" === f ? a.value : +a.value, "c" === f && (S.nts = 0), x(), ctyRender(), "c" === f && S.c && e("#ctyOut").scrollIntoView({
   block: "start"
  });
 }));
 document.addEventListener("click", (t => {
  if (!t.target.closest("[data-ctylen]")) return;
  const s = e("#ctyForm [data-ctyb=nts]");
  s && (s.scrollIntoView({ block: "center" }), s.focus());
 }));
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-ctyc]");
  a && (ctyState().c = a.dataset.ctyc, ctyState().nts = 0, x(), ctyRender(), e("#ctyOut").scrollIntoView({
   block: "start"
  }));
 }));
 let ctyT = 0;
 document.addEventListener("input", (t => {
  const a = t.target;
  a && a.dataset && null != a.dataset.ctyspend && (ctyState().spend = Math.max(1e3, Math.min(1e8, v(a.value))), clearTimeout(ctyT), ctyT = setTimeout((() => {
   x();
   const y = scrollY;
   ctyRender(), scrollTo(0, y);
  }), 600));
 }));

 // Card guides: one deck per card, built from the same data the planner scores with
 // R4 (8 Dec): a card's name opens its guide: the in-app guide where one exists, otherwise its card page
 const gHref = c => CG_IDS.includes(c.id) ? "#cguide." + c.id : "/creditcardplanner/card/" + c.id, gLink = (c, txt) => `<a class="glink" href="${gHref(c)}">${l(txt || c.name)}</a>`;
 const CG_IDS = [ "infinia", "dcb", "regalia", "millennia", "tataneu", "marriott", "swiggyblck", "epm", "timesblack", "amazonpay", "travelone", "premier", "liveplus", "atlas", "magnus", "m4b", "horizon", "amexpt", "amexplat", "amexmrcc", "sbicb", "aviosind", "marquee", "scapia", "flipkartaxis" ], CG_MIX = {
  online: 1e4,
  amazon: 5e3,
  flipkart: 2e3,
  dining: 6e3,
  swiggy: 3e3,
  grocery: 8e3,
  utilities: 4e3,
  telecom: 1500,
  insurance: 2e3,
  flights: 6e3,
  hotels: 4e3,
  offline: 8e3,
  fuel: 3e3
 }, CG_ZERO = [ "rent", "fuel", "govt", "upi", "insurance", "utilities", "education", "telecom", "jewel", "rail" ].filter((c => "upi" !== c)), CG_STATUS = {
  open: "Taking applications",
  gated: "Needs a banking relationship or an invite",
  paused: "Not taking new applications right now"
 };
 let cgI = 0;
 const cgIds = () => CG_IDS.filter((i => u[i] && !u[i].directoryOnly)), cgCat = i => (CATS.find((c => c.id === i)) || {}).name || i, cgSt = () => (k.cg && cgIds().includes(k.cg.id) || (k.cg = {
  id: k.held.find((i => cgIds().includes(i))) || "amazonpay",
  m: "mix"
 }), k.cg), cgPct = v => (100 * v).toFixed(v >= .1 ? 0 : 1).replace(/\.0$/, "") + "%";
 function cgEarn(a, all) {
  const d = [];
  return CATS.forEach((c => {
   let b = null;
   ENG.rulesFor(a, c.id).forEach((r => {
    if (!ENG.ruleEligible(k, r, c.id)) return;
    const v = ENG.trancheVal(k, a, r);
    (!b || v > b.v) && (b = {
     v: v,
     t: r
    });
   })), b && (all ? +b.t.r > 0 || b.v > 0 : b.v > 0) && d.push({
    cat: c,
    ...b
   });
  })), d.sort(((x, y) => y.v - x.v)), d;
 }
 function cgYear(a, mine) {
  const sp = {};
  CATS.forEach((c => {
   sp[c.id] = mine ? Math.max(0, +k.spend[c.id] || 0) : CG_MIX[c.id] || 0;
  }));
  const st = Object.assign({}, k, {
   spend: sp
  }), as = {};
  CATS.forEach((c => {
   as[c.id] = a.id;
  }));
  let plan = null, net = null;
  try {
   plan = ENG.spendPlan(st, as).by;
  } catch (e) {}
  try {
   net = ENG.scorer(st)([ a.id ]);
  } catch (e) {}
  const rows = CATS.map((c => {
   const p = plan && plan[c.id], amt = 12 * sp[c.id];
   if (!amt) return null;
   const ls = p ? p.lines.filter((x => x.c.id === a.id)) : [];
   return {
    cat: c,
    amt: amt,
    pts: 12 * ls.reduce(((s, x) => s + x.pts), 0),
    val: 12 * ls.reduce(((s, x) => s + x.val), 0)
   };
  })).filter(Boolean).sort(((x, y) => y.val - x.val));
  return {
   rows: rows,
   tot: rows.reduce(((s, r) => s + r.amt), 0),
   pts: rows.reduce(((s, r) => s + r.pts), 0),
   val: rows.reduce(((s, r) => s + r.val), 0),
   net: net
  };
 }
 const cgSlide = (n, N, kick, head, body) => `<section class="cg-s" role="group" aria-roledescription="slide" aria-label="${n} of ${N}: ${l(kick)}" data-cgs="${n - 1}"><p class="cg-k">${l(kick)}</p><h3 class="cg-h">${head}</h3>${body}</section>`, cgRow = (a, b, c, big) => `<div class="cg-r"><div class="cg-rl"><b>${a}</b>${c ? `<small>${c}</small>` : ""}</div><div class="cg-rv${big ? " big" : ""}">${b}</div></div>`;
 function cgDeck(a) {
  const S = cgSt(), cur = CUR[a.cur] || null, cash = "cash" === a.cur, pv = ENG.pvOf(k, a), E = cgEarn(a), top = E[0], X = Object.values(XFER).find((x => x.cards && x.cards.includes(a.id))) || XFER[a.cur] || null, L = ol[a.id], mine = CATS.some((c => +k.spend[c.id] > 0)), Y = cgYear(a, "mine" === S.m && mine), sl = [];
  const feeT = a.fee ? a.relWaived ? "Waived for the relationship" : `₹${o(a.fee)} + GST${a.waiver ? `, waived at ${i(a.waiver)} a year` : ", no spend waiver"}` : "No annual fee", fxT = null == a.fx ? "Not stated" : a.fx ? a.fx.toFixed(2).replace(/\.?0+$/, "") + "% on spends abroad" : "None", ptT = cash ? "Cashback" : `About ₹${pv.toFixed(2)} a point at your setting`;
  let fit = "";
  if (V && V.M && k.held.length && !k.held.includes(a.id)) try {
   const sc0 = ENG.scorer(k, V.M), sc = sc0.full || sc0, hv = k.held.filter((i => u[i] && !u[i].directoryOnly)), g = sc(hv.concat(a.id)) - sc(hv);
   fit = g > 500 ? `<p class="cg-fit good">On your spending it would add about <b>${s(g)} a year</b> to your wallet.</p>` : `<p class="cg-fit">On your spending it adds little to the cards you hold${g > 0 ? ` (about ${s(g)} a year)` : ""}.</p>`;
  } catch (e) {} else k.held.includes(a.id) && (fit = '<p class="cg-fit good">You hold this card.</p>');
  const N = 10;
  sl.push(cgSlide(1, N, "At a glance", top ? `Up to <em>${cgPct(top.v)}</em> back` : l(a.short), `<div class="cg-art">${D(a)}</div>${cgRow("Annual fee", "", l(feeT))}${cgRow("Points", "", l(ptT) + (cur ? ` (${l(cur.label)})` : ""))}${cgRow("Spending abroad", "", l(fxT))}${cgRow("Status", "", l(CG_STATUS[a.status] || a.status))}${E.length ? `<p class="small cg-n">Best on ${E.slice(0, 3).map((e => l(e.cat.name))).join(", ")}.</p>` : ""}${fit}`));
  sl.push(cgSlide(2, N, "How you earn", top ? `<em>${cgPct(top.v)}</em> on ${l(top.cat.name)}` : "How you earn", `${E.slice(0, 8).map((e => cgRow(l(e.cat.name), cgPct(e.v), l(e.t.via || "") + (cash ? "" : ` · ${+(+e.t.r).toFixed(2)} points per ₹100`), 1))).join("")}<p class="small cg-n">Shown as rupee value back${cash ? "" : ` at about ₹${pv.toFixed(2)} a point (change it in Settings)`}. Caps on the Fine print slide.</p>`));
  sl.push(cgSlide(3, N, "A year on this card", `<em>${s(Y.val)}</em> on ${i(Y.tot)}`, `<div class="chips cg-m" role="group" aria-label="Spending to use"><button class="chip" type="button" data-cgm="mix" aria-pressed="${"mine" !== S.m || !mine}">Sample ₹7.5L year</button><button class="chip" type="button" data-cgm="mine" aria-pressed="${"mine" === S.m && mine}"${mine ? "" : " disabled"}>My spending</button></div>${Y.rows.slice(0, 7).map((r => cgRow(l(r.cat.name), s(r.val), `${i(r.amt)} a year${cash || !r.pts ? "" : ` · ${o(r.pts)} points`}`))).join("")}${null != Y.net ? cgRow("After fee and milestones", s(Y.net), "What the planner scores this card at on this spending", 1) : ""}<p class="small cg-n">Assumes every rupee goes on this card, with its caps applied.${mine ? "" : " Add your spends to see your own year."}</p>`));
  sl.push(cgSlide(4, N, "What a point is worth", cash ? "Cashback, <em>₹1 = ₹1</em>" : `<em>₹${(cur ? cur.simple : pv).toFixed(2)}</em> to <em>₹${(cur ? cur.max : pv).toFixed(2)}</em>`, cur && !cash ? `${cgRow("Simplest use", "₹" + cur.simple.toFixed(2), "Catalogue, statement or portal")}${cgRow("With a little effort", "₹" + cur.savvy.toFixed(2), "")}${cgRow("Best case", "₹" + cur.max.toFixed(2), "Usually a business-class award or a hotel transfer")}<p class="small cg-n">${l(cur.how)}</p>` : `<p class="small cg-n">Cashback is credited to the statement; there is nothing to transfer.</p>`));
  if (X && !cash) {
   const ps = X.partners.filter((p => p.a > 0 && p.b > 0)), grp = {};
   ps.forEach((p => {
    const r = p.a + " : " + p.b;
    (grp[r] = grp[r] || []).push(p);
   }));
   const ord = Object.keys(grp).sort(((x, y) => {
    const f = s => {
     const [a, b] = s.split(" : ").map(Number);
     return b / a;
    };
    return f(y) - f(x);
   }));
   sl.push(cgSlide(5, N, "Transfer partners", `<em>${ps.length}</em> ${1 === ps.length ? "partner" : "partners"}`, `${ord.map((r => `<div class="cg-g"><span class="cg-ratio">${r}</span><div class="cg-tags">${grp[r].map((p => `<span class="cg-tag${"best" === p.v || "good" === p.v ? " pick" : ""}"${p.note ? ` title="${l(p.note)}"` : ""}>${l(p.p)}</span>`)).join("")}</div></div>`)).join("")}<p class="small cg-n">${l(X.how)}. Usually ${l(X.time)}. Highlighted ones are the planner's picks. Transfers can't be reversed: find the seat or room first.</p>`));
  } else sl.push(cgSlide(5, N, "Transfer partners", "No transfers", '<p class="small cg-n">This card pays cashback or a fixed-value point, so there are no airline or hotel partners.</p>'));
  const ms = a.ms || [];
  sl.push(cgSlide(6, N, "Milestones and fee", ms.length ? (msV => msV ? `<em>${s(msV)}</em> in milestones` : `<em>${ms.length}</em> ${1 === ms.length ? "milestone" : "milestones"}`)(ms.reduce(((t, m) => t + (m.cash || 0)), 0)) : "No milestones", `${ms.map((m => cgRow(i(m.at) + " a year", m.cash ? s(m.cash) : m.pts ? o(m.pts) + " pts" : "", l(m.label)))).join("")}${a.fee && a.waiver && !a.relWaived ? cgRow("Fee waiver", i(a.waiver), `₹${o(a.fee)} + GST is waived at this yearly spend`) : ""}${a.renewPts ? cgRow("Renewal benefit", o(a.renewPts), "Credited after the renewal fee posts") : ""}`));
  const pk = (a.perks || "").split(/;\s*/).filter(Boolean);
  sl.push(cgSlide(7, N, "Lounges and perks", L && !/^none/i.test(L.dom || "") ? `<em>${l(L.dom)}</em>` : "Perks", `${L ? "" : cgRow("Airport lounges", "", /lounge/i.test(a.perks || "") ? "See the perks below" : "None on this card")}${L ? cgRow("Lounges in India", "", l(L.dom || "None")) + cgRow("Lounges abroad", "", l(L.intl || "None")) + (L.guest ? cgRow("Guests", "", l(L.guest)) : "") + (L.rule ? cgRow("Rule", "", l(L.rule)) : "") : ""}${pk.length ? `<ul class="cg-ul">${pk.slice(0, 6).map((p => `<li>${l(p)}</li>`)).join("")}</ul>` : ""}`));
  const EA = cgEarn(a, 1), ab = EA.find((e => "intl" === e.cat.id)), net = ab ? 100 * ab.v : null;
  sl.push(cgSlide(8, N, "Spending abroad", null != net ? `<em>${net >= 0 ? "+" : "−"}${Math.abs(net).toFixed(1)}%</em> net` : "Spending abroad", `${cgRow("Forex markup", null == a.fx ? "Not stated" : a.fx + "%", "Charged on every foreign-currency spend")}${ab ? cgRow("What you keep", (net >= 0 ? "+" : "−") + Math.abs(net).toFixed(2) + "%", l(ab.t.via || "") + (net >= 0 ? ". Rewards beat the markup." : ". The markup costs more than you earn; use a low-forex card."))  : cgRow("Rewards abroad", "", "Foreign-currency spends earn nothing in the planner for this card; check the bank's terms if you plan to use it abroad.")}<p class="small cg-n">Always pay in the local currency. Choosing rupees at the shop or ATM adds a conversion markup.</p>`));
  const z = CG_ZERO.filter((c => !EA.some((e => e.cat.id === c)))).map(cgCat), caps = Object.values(a.pools || {}).map((p => p.label)).concat(a.cycleCap ? [ `${o(a.cycleCap)} points per statement cycle across all spends` ] : []);
  sl.push(cgSlide(9, N, "Fine print", z.length ? `<em>${z.length}</em> spends earn nothing` : "Fine print", `${z.length ? `<p class="cg-sub">Earns nothing on</p><div class="cg-tags">${z.map((c => `<span class="cg-tag">${l(c)}</span>`)).join("")}</div>` : ""}${caps.length ? `<p class="cg-sub">Caps</p><ul class="cg-ul">${caps.map((c => `<li>${l(c)}</li>`)).join("")}</ul>` : ""}${(a.notes || []).length ? `<p class="cg-sub">Worth knowing</p><ul class="cg-ul">${a.notes.slice(0, 4).map((n => `<li>${l(n)}</li>`)).join("")}</ul>` : ""}`));
  const gt = a.gate && GATES[a.gate];
  sl.push(cgSlide(10, N, "Eligibility and sources", gt ? l(gt.label) : "Can you get it?", `${ELIG[a.id] ? `<p class="small">${l(ELIG[a.id])}</p>` : ""}${gt ? `<p class="small">Needs ${l(gt.need)}. ${l(gt.d)}.</p>` : ELIG[a.id] ? "" : '<p class="small">Income criteria are on the bank\'s page below; banks also look at your credit score and existing cards.</p>'}${a.source ? `<p class="small cg-n"><a href="${l(a.source)}" target="_blank" rel="noopener noreferrer">${l(a.bank)}'s page for this card</a>. ${a.checked ? `Checked against it on ${l(new Date(a.checked + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }))}; terms` : "Rates, caps and ratios are checked against bank pages and"} change often. <a href="mailto:contact@vybemoney.co.in?subject=${encodeURIComponent("Wrong figure: " + a.name)}">Spotted a wrong figure? Tell us</a>.</p>` : ""}<div class="chips"><button class="chip" type="button" data-cgcmp="${a.id}">Compare with another card</button><button class="chip" type="button" data-cgcard="${a.id}">Card details</button></div>`));
  return {
   n: sl.length,
   html: sl.join("")
  };
 }
 function cgRender() {
  const out = e("#cgOut");
  if (!out) return;
  const S = cgSt(), a = u[S.id], ids = cgIds(), banks = [ ...new Set(ids.map((i => u[i].bank))) ], d = cgDeck(a);
  cgI = Math.min(cgI, d.n - 1);
  const mineC = ids.filter((i => k.held.includes(i)));
  out.innerHTML = `<div class="sheet"><h2 class="h3">Card guides</h2><p class="small" style="margin-top:4px" data-noclamp>One card at a time, from the same rates the planner scores with.</p><label class="small cg-pick">Card<select class="inp" data-cgpick>${mineC.length ? `<optgroup label="Your cards">${mineC.map((i => `<option value="${i}" ${i === a.id ? "selected" : ""}>${l(u[i].name)}</option>`)).join("")}</optgroup>` : ""}${banks.filter((b => ids.some((i => u[i].bank === b && !mineC.includes(i))))).map((b => `<optgroup label="${l(b)}">${ids.filter((i => u[i].bank === b && !mineC.includes(i))).map((i => `<option value="${i}" ${i === a.id ? "selected" : ""}>${l(u[i].name)}</option>`)).join("")}</optgroup>`)).join("")}</select></label></div>
  <div class="cg" role="region" aria-roledescription="carousel" aria-label="${l(a.name)} guide"><div class="cg-top"><span class="cg-t">${l(a.name)}</span><span class="cg-c" aria-live="polite"><span data-cgc>${cgI + 1}</span> / ${d.n}</span></div><div class="cg-bar" aria-hidden="true">${Array.from({
   length: d.n
  }, ((x, j) => `<i${j <= cgI ? ' class="on"' : ""}></i>`)).join("")}</div><div class="cg-track" tabindex="0">${d.html}</div><div class="cg-nav"><button class="btn ghost" type="button" data-cgnav="-1" aria-label="Previous slide">Back</button><div class="cg-dots" role="group" aria-label="Jump to a slide">${Array.from({
   length: d.n
  }, ((x, j) => `<button type="button" data-cgto="${j}" aria-label="Slide ${j + 1}"${j === cgI ? ' aria-current="true"' : ""}></button>`)).join("")}</div><button class="btn ghost" type="button" data-cgnav="1" aria-label="Next slide">Next</button></div></div>`;
  requestAnimationFrame((() => cgSync()));
  const tr = e(".cg-track", out);
  tr && (tr.scrollLeft = cgI * tr.clientWidth, tr.addEventListener("scroll", (() => {
   clearTimeout(tr._t), tr._t = setTimeout((() => {
    const j = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
    j !== cgI && (cgI = j, cgSync());
   }), 90);
  }), {
   passive: !0
  }));
 }
 function cgSync() {
  const out = e("#cgOut");
  if (!out) return;
  const c = e("[data-cgc]", out);
  c && (c.textContent = cgI + 1);
  const tr0 = e(".cg-track", out), sl0 = tr0 && t(".cg-s", tr0)[cgI];
  sl0 && (tr0.style.height = sl0.offsetHeight + "px"), t(".cg-bar i", out).forEach(((x, j) => x.classList.toggle("on", j <= cgI))), t("[data-cgto]", out).forEach(((x, j) => j === cgI ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current")));
 }
 function cgGo(j) {
  const tr = e("#cgOut .cg-track");
  if (!tr) return;
  const n = t(".cg-s", tr).length;
  cgI = Math.max(0, Math.min(n - 1, j)), tr.scrollTo({
   left: cgI * tr.clientWidth,
   behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  }), cgSync();
 }
 document.addEventListener("click", (a => {
  const b = a.target.closest("[data-cgnav],[data-cgto],[data-cgid],[data-cgm],[data-cgcmp],[data-cgcard],[data-cgopen]");
  if (!b) return;
  if (b.dataset.cgnav) return cgGo(cgI + +b.dataset.cgnav);
  if (null != b.dataset.cgto) return cgGo(+b.dataset.cgto);
  if (b.dataset.cgid) return cgSt().id = b.dataset.cgid, cgI = 0, x(), cgRender();
  if (b.dataset.cgm) return cgSt().m = b.dataset.cgm, x(), cgRender();
  if (b.dataset.cgcmp) return void (k.cmp = [ b.dataset.cgcmp ].concat((k.cmp || []).filter((i => i !== b.dataset.cgcmp))).slice(0, 3), K.compare = !0, x(), nt("plan", "compare"));
  if (b.dataset.cgcard) return Es(b.dataset.cgcard);
  if (b.dataset.cgopen) {
   a.preventDefault(), cgSt().id = b.dataset.cgopen, cgI = 0, x();
   const d = b.closest("dialog");
   d && d.close && d.close(), nt("plan", "cguide");
  }
 }));
 document.addEventListener("change", (a => {
  const b = a.target;
  b && b.matches && b.matches("[data-cgpick]") && (cgSt().id = b.value, cgI = 0, x(), cgRender());
 }));
 addEventListener("resize", (() => {
  const tr = e("#cgOut .cg-track");
  tr && tr.offsetParent && (tr.scrollLeft = cgI * tr.clientWidth);
 }));
 document.addEventListener("keydown", (a => {
  a.target && a.target.classList && a.target.classList.contains("cg-track") && ("ArrowRight" === a.key ? (a.preventDefault(), cgGo(cgI + 1)) : "ArrowLeft" === a.key && (a.preventDefault(), cgGo(cgI - 1)));
 }));

 function sweetBox() {
  if ("undefined" == typeof SWEET) return "";
  const e = gn(), t = $("simple"), a = {};
  SWEET.forEach(((n, i) => {
   const r = PROGS[n.prog] ? [ PROGS[n.prog].name, PROGS[n.prog].unit ] : SWEET_U[n.prog], o = sweetFeeds(n.prog, e).map((e => ({
    f: e,
    need: Math.ceil(n.pts * e.a / e.b),
    has: +(k.bal || {})[e.cur] || 0
   }))).sort(((e, a) => (e.has >= e.need ? 0 : 1) - (a.has >= a.need ? 0 : 1) || e.need * (t[e.f.cur] || 0) - a.need * (t[a.f.cur] || 0)))[0], s = {
    sp: n,
    P: r,
    best: o,
    ok: o && o.has >= o.need ? 0 : 1,
    cost: o ? o.need * (t[o.f.cur] || 0) : 1 / 0
   }, c = n.k || "i" + i, p = a[c];
   (!p || (o ? s.ok < p.ok || s.ok === p.ok && s.cost < p.cost : !p.best && n.pts < p.sp.pts)) && (a[c] = s);
  }));
  const any = Object.values(a).some((e => e.best)), n = Object.values(a).sort(((e, t) => e.sp.pts - t.sp.pts)).map((({sp: e, P: a, best: n}) => `<li class="sw-i"><div class="sw-m"><b>${l(e.t)}</b><small>${l(e.how)}</small></div><div class="sw-p"><b class="num">${o(e.pts)}</b><small>${l(a[1])}, ${e.ret ? "return" : "one-way"}</small></div>${n ? `<p class="sw-y">${n.has >= n.need ? '<span class="tag good">You have enough</span> ' : ""}<b class="num">${o(n.need)}</b> ${l(CUR[n.f.cur].label.replace(/ at [0-9:]+$/, ""))}. Worth it when the ticket costs over <b class="num">${s(n.need * (t[n.f.cur] || 0))}</b> in cash.</p>` : any ? `<p class="sw-y">None of your cards feeds ${l(a[0])}.</p>` : ""}${e.note ? `<p class="sw-y sw-n">${l(e.note)}</p>` : ""}</li>`));
  return `<div class="sheet spots"><h2 class="h3">Where your points can take you</h2><p class="sub">Award prices, lowest first. Where two programmes sell the same seat, this shows the one that costs your points less. The cash figure is what the same points buy on your bank's own portal, so only move points when the ticket costs more.</p>${any ? "" : '<p class="note" style="margin:12px 0 0">Add cards whose points move to airlines to see how many of your own points each trip needs.</p>'}<ul class="sw-l">${n.slice(0, 10).join("")}</ul>${n.length > 10 ? `<details class="sw-more"><summary>Show ${n.length - 10} more trips</summary><ul class="sw-l">${n.slice(10).join("")}</ul></details>` : ""}<p class="small" style="margin:12px 0 0">Check award seats before you move points; transfers cannot be undone. Taxes and fees are extra.</p></div>`;
 }
 function ya() {
  const e = k.held.filter((e => u[e] && !u[e].directoryOnly)), t = ls(), a = V && V.current && e.length ? V.current.per.filter((e => e.marg < -100)) : [], n = e.slice(0, e.length > 3 ? 2 : 3);
  return `<section class="sheet hm-wal" aria-labelledby="hmWalT"><div class="between">${ha("cards", "#2563EB", "My cards", "hmWalT")}${e.length ? `<a class="more" href="#cards">View all ${e.length}</a>` : ""}</div>\n    <ul class="hm-wl">${n.map((e => `<li><button type="button" data-card="${e}" aria-label="${l(u[e].name)}">${D(u[e])}</button></li>`)).join("")}${e.length > 3 ? `<li><a class="hm-wm" href="#cards" aria-label="${e.length - 2} more cards"><b>+${e.length - 2}</b><small>more</small></a></li>` : ""}<li><a class="hm-wm add" href="#cards">${M("plus")}<small>${e.length ? "Add a card" : "Add my cards"}</small></a></li></ul>\n    ${a.length && Object.values(k.spend || {}).some((e => +e > 0)) ? `<p class="hm-drag"><span class="tag warn">${a.length} card${a.length > 1 ? "s" : ""} cost${a.length > 1 ? "" : "s"} more in fees than ${a.length > 1 ? "they earn" : "it earns"} for your spending</span> ${l(a.map((e => e.c.short)).join(", "))}. <button class="linkbtn" type="button" data-go="plan" data-gosub="build">See why</button></p>` : ""}\n    <div class="wpan-s"><span>Your spending</span><b class="num">${t > 0 ? s(t) + " a month" : "Not added"}</b><a class="small" href="#spends">${t > 0 ? "Change" : "Add"}</a></div></section>`;
 }
 const ga = () => `<section class="sheet hm-rupi d-only" aria-labelledby="hmRpT"><div class="between">${ha("chat", "#7C3AED", "Ask " + ci, "hmRpT")}<button class="more linkbtn" type="button" data-ask>Open chat</button></div><ul class="hm-rp">${ca.slice((ls(), 
 0), 4).map((e => `<li><button type="button" data-askp="${l(e)}">${l(e)}</button></li>`)).join("")}</ul></section>`, $a = () => `<section class="hm-pts" aria-labelledby="hmPtT"><div class="sec-h"><h2 id="hmPtT">Ways to use points</h2><button class="more" type="button" data-go="travel" data-gosub="guide">See all</button></div>\n  <div class="feat hm-feat">${[ [ "transfer", "Air India Maharaja Club", "Domestic flights", "Pool HSBC, ICICI and Axis points in one account", "One-step transfer", "guide" ], [ "stay", "ALL Accor", "Hotel nights", "HSBC points move 1:1; an Accor point is worth about ₹2", "About ₹2 a point", "stay" ] ].map((([e, t, a, s, n, i]) => `<button class="scene" type="button" data-go="travel" data-gosub="${i}">${q(e)}<span class="shade"></span><span class="badge dark">${l(t)}</span><span class="txt"><b>${l(a)}</b><small>${l(s)}</small><span class="pts">${l(n)}</span></span></button>`)).join("")}</div></section>`, wa = () => '<p class="hm-trust">Rules checked ' + CHKR() + ' · No bank login · No card numbers · Saved on this device · <button class="linkbtn" type="button" data-info="method">How it works</button> · <button class="linkbtn" type="button" data-yourdata>You and your data</button></p>';
 const pvTxt = c => ({ portal: "as vouchers or cashback", accor: "for flights and hotels", both: "for business-class flights", custom: c || "your way" })[Fe()] || "as vouchers or cashback";
 // S2 (8 Dec): "Worth its fee?" per held card, from the engine's own per-card numbers for the cards you hold (V.current)
 // 10 Dec (N3): the verdict is what the card adds over your other cards (its spend moved to them), after its fee: the same
 // figure as "What each of your cards adds" on Get a card, so one card never gets opposite verdicts
 const feeV = p => {
  const m = "number" == typeof p.marg ? p.marg : p.net, ad = m >= 0 ? `Adds ${n(m)} a year over your other cards` : `${s(m)} a year compared with leaving its spend to your other cards`;
  return !(p.fee > 0) ? { k: "", tag: "", t: (p.waived && /^Waived: spend/.test(p.feeNote || "") ? "Fee waived on your spend. " : p.feeNote ? p.feeNote + ". " : "No annual fee. ") + ad } : m >= 300 ? { k: "good", tag: "Worth its fee", t: `${ad}, after its ${s(p.fee)} fee with GST` } : m > -100 ? { k: "", tag: "Adds little", t: `${ad}, after its ${s(p.fee)} fee with GST: your other cards do almost the same job` } : { k: "warn", tag: "Costs more than it adds", t: `${ad}, after its ${s(p.fee)} fee with GST` };
 }, feeCur = () => {
  if (!V || !V.current || ls() <= 0 || k.sample) return null;
  const h = k.held.filter((e => u[e] && !u[e].directoryOnly)), p = V.current.per || [];
  return h.length && p.length === h.length && h.every((e => p.some((t => t.c.id === e)))) ? h.map((e => p.find((t => t.c.id === e)))) : null;
 }, feeWait = () => Date.now() - feeBusyAt < 15e3 && !!(V && ls() > 0 && !k.sample && k.held.some((e => u[e] && !u[e].directoryOnly))), wFee = () => {
  const p = feeCur();
  if (!p) return feeWait() ? '<section class="sheet wfee wfee-wait" id="wFee" aria-busy="true"><h2 class="h3">Is each card worth its fee?</h2><p class="small wfee-s">Working this out for your cards…</p></section>' : '<section class="sheet wfee" id="wFee" hidden></section>';
  // 14 Dec (calmer My cards, Ankit + Gemini): counts first, then one compact row per card, grouped by verdict. Cards
  // with no fee to cover fold away; the method folds under "How this is worked out".
  const mg = e => "number" == typeof e.marg ? e.marg : e.net, G = { warn: [], little: [], good: [], free: [] };
  p.forEach((e => { const v = feeV(e); (e.fee > 0 ? "warn" === v.k ? G.warn : "good" === v.k ? G.good : G.little : G.free).push([ e, v ]); }));
  G.warn.sort(((a, b) => mg(a[0]) - mg(b[0]))), G.good.sort(((a, b) => mg(b[0]) - mg(a[0])));
  const row = ([e, v]) => { const m = mg(e), sh = e.fee > 0 && / short of /.test(e.feeNote || "") ? l(e.feeNote.replace(/ short of the .*waiver.*$/i, " to the waiver")) : ""; return `<li class="wfee-r ${v.k || "flat"}"><button class="wfee-b" type="button" data-card="${e.c.id}">${H(e.c)}<span class="wfee-t"><b class="wfee-n">${l(e.c.short)}</b><small>${e.fee > 0 ? s(e.fee) + " fee" + (sh ? " · " + sh : "") : l((e.feeNote || "No annual fee").replace(/\.$/, ""))}</small></span><b class="num ${m >= 0 ? "pos" : "neg"}">${m >= 0 ? "+" + s(m) : "−" + s(-m)}</b></button></li>`; };
  const grp = (k2, h, L) => L.length ? `<h3 class="wfee-g ${k2}">${h}</h3><ul class="wfee-l">${L.slice(0, 5).map(row).join("")}</ul>${L.length > 5 ? `<details class="vd-f wfee-x"><summary><span>${L.length - 5} more</span></summary><ul class="wfee-l">${L.slice(5).map(row).join("")}</ul></details>` : ""}` : "";
  const cnt = (n2, t2, c2) => `<span class="wfee-c ${c2}"><b class="num">${n2}</b>${t2}</span>`;
  return `<section class="sheet wfee" id="wFee" aria-labelledby="wFeeT"><h2 class="h3" id="wFeeT">Is each card worth its fee?</h2><p class="small wfee-s" data-noclamp>What each card adds over your other cards in a year, after its fee.</p>
   <div class="wfee-cs">${cnt(G.warn.length, "cost more", "warn")}${cnt(G.good.length, "worth it", "good")}${G.little.length ? cnt(G.little.length, "add little", "") : ""}${cnt(G.free.length, "no fee", "")}</div>
   ${grp("warn", "Cost more than they add", G.warn)}${grp("good", "Worth their fee", G.good)}${grp("", "Add little", G.little)}${G.free.length ? `<details class="vd-f wfee-free"><summary><span>No fee to cover</span><small>${G.free.length} ${1 === G.free.length ? "card" : "cards"}</small></summary><ul class="wfee-l">${G.free.map(row).join("")}</ul></details>` : ""}
   <details class="vd-f wfee-how"><summary><span>How this is worked out</span></summary><div class="vd-fb"><p class="small" style="margin:0">On your spending: what you would lose without each card, with its spend moved to your other cards, after its fee with 18% GST. Points valued ${l(pvTxt())}; change that on Home to see hotel and airline points at their travel value.${G.warn.length ? " A card that costs more than it adds can still earn its place through lounges, insurance or a waiver you are close to. Open it to see the full sum." : ""}</p></div></details></section>`;
 }, cdFee = t => {
  const p = feeCur(), e = p && p.find((e => e.c.id === t));
  if (!e) return "";
  const v = feeV(e);
  return `<p class="cd-fee">${v.tag ? `<span class="tag ${v.k}">${v.tag}</span> ` : ""}<span class="num">${l(v.t)}</span><small>On your spending: what you would lose without it, with its spend moved to your other cards.</small></p>`;
 };
 // S1 (8 Dec): card cheat sheet. Built on this device from the plan; it leaves only when the person sends, shares or saves it
 // Card-set link (13 Dec, Ankit approved): only card IDs travel in the link, never spending or results. Opening it
 // puts that set in a new visitor's planner; someone with cards of their own gets a choice, and nothing changes until they tap.
 const vmCsIds = a => [ ...new Set((a || []).map((x => String(x).trim().toLowerCase())).filter((id => u[id] && !u[id].directoryOnly))) ].slice(0, 7),
  vmSetUrl = (src = "cardset") => { const ids = vmCsIds(k.held); return "https://vybemoney.co.in/creditcardplanner/?" + (ids.length ? "cards=" + ids.join(",") + "&" : "") + "utm_source=" + src + "&utm_medium=share"; };
 let vmShared = null;
 try {
  const q = new URLSearchParams(location.search).get("cards"), ids = q ? vmCsIds(q.split(",")) : [];
  if (q) try { const p = new URLSearchParams(location.search); p.delete("cards"); history.replaceState(history.state, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash); } catch (x) {}
  if (ids.length) {
   const mine = vmCsIds(k.held.filter((id => !k.sample || !SAMPLE_HELD.includes(id))));
   mine.length ? mine.join() !== ids.join() && (vmShared = ids) : (k.sample && sampleOff(), k.held = ids, vmShared = ids, vmShared.applied = 1, S());
   window.track && setTimeout((() => track("share_open", { surface: "cardset", mode: mine.length ? "has_cards" : "new" })), 1500);
  }
 } catch (x) {}
 function shSync() {
  let b = document.getElementById("shBar");
  const v = vmShared && document.getElementById("v-" + tt);
  if (b && (!v || b.parentElement !== v)) b.remove(), b = null;
  if (!vmShared || !v || b) return;
  const nm = vmShared.map((id => l(u[id].short))).join(" + "), at = v.querySelector(":scope > .wherebar") || v.querySelector(":scope > .subnav") || v.querySelector(":scope > .vhd");
  const h = vmShared.undo ? `<div class="ex-bar sh-bar" id="shBar" role="status"><span>Switched to the shared set: <b>${nm}</b>.</span><span class="sh-a"><button class="hx-lnk" type="button" data-shundo>Undo</button><button class="hx-lnk" type="button" data-shx aria-label="Dismiss">Close</button></span></div>` : vmShared.applied ? `<div class="ex-bar sh-bar" id="shBar" role="status"><span>Cards from a shared link: <b>${nm}</b>. Add what you spend to see what they earn for you.</span><span class="sh-a"><button class="hx-lnk" type="button" data-go="spends">Add spending</button><button class="hx-lnk" type="button" data-shx aria-label="Dismiss">Close</button></span></div>` : `<div class="ex-bar sh-bar" id="shBar" role="status"><span>Someone shared a card set: <b>${nm}</b>.</span><span class="sh-a"><button class="hx-lnk" type="button" data-shuse>Use it in place of my cards</button><button class="hx-lnk" type="button" data-shx>Keep mine</button></span></div>`;
  at ? at.insertAdjacentHTML("afterend", h) : v.insertAdjacentHTML("afterbegin", h);
 }
 document.addEventListener("click", (t => {
  if (t.target.closest("[data-shx]")) return vmShared = null, void shSync();
  if (t.target.closest("[data-shundo]") && vmShared && vmShared.undo) return k.held = vmShared.undo, vmShared = null, S(), ue(), void shSync();
  if (t.target.closest("[data-shuse]") && vmShared) {
   const prev = k.held.slice(), ids = vmShared.slice();
   k.sample && sampleOff(), k.held = ids, vmShared = Object.assign(ids.slice(), { undo: prev }), S(), window.track && track("share_used", { surface: "cardset_apply" });
   (x => x && x.remove())(document.getElementById("shBar")), ue(), shSync();
  }
 }));
 const CS_URL = "https://vybemoney.co.in/creditcardplanner/?utm_source=cheatsheet&utm_medium=share", csData = () => {
  const d = Di();
  if (!d || !d.useHeld || k.sample) return null;
  const g = {};
  d.rows.forEach((e => {
   const a = fe(e.k.id);
   if (!e.id || !u[e.id] || !(e.v > 0) || !(a > 0)) return;
   const vi = /SmartBuy|BizDeals|iShop|ShopWise|Travel EDGE|Travel with Points|Unbox/.test(e.via || "") ? "via " + Vr(e.via) : "";
   (g[e.id] = g[e.id] || { c: u[e.id], amt: 0, cats: [] }).cats.push({ n: e.k.name, r: e.v / a, vi }), g[e.id].amt += a;
  }));
  const lines = Object.values(g).sort(((e, t) => t.amt - e.amt)).slice(0, 7);
  return lines.length ? { lines, net: V.current ? V.current.net : null } : null;
 }, csText = (d, amt) => {
  const pv = pvTxt("my way");
  return [ "My credit card cheat sheet" ].concat(d.lines.map((e => "• " + e.cats.slice().sort(((e, t) => t.r - e.r)).slice(0, 5).map((e => e.n + " " + r(e.r) + (e.vi ? " (" + e.vi + ")" : ""))).join(", ") + " → " + e.c.short)), amt && null != d.net ? [ "These cards earn me " + s(d.net) + " a year after fees." ] : [], [ "Rates are what each card gives back on my spending, after caps, with points valued " + pv + ".", "Try these cards on your own spending, free: " + vmSetUrl("cheatsheet") ]).join("\n");
 }, csOpen = () => {
  const d = csData();
  if (!d) return;
  const t = csText(d, !1);
  e("#infoIn").innerHTML = gt("infoT", "Your card cheat sheet", "Which card to use for what. Keep it, or send it to a friend.") + `<pre class="cs-pre" id="csTxt">${l(t)}</pre>${null != d.net ? '<label class="cs-amt"><input type="checkbox" id="csAmt"> Include what my cards earn a year</label>' : ""}<div class="cs-acts"><a class="btn" id="csWa" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>${navigator.share ? '<button class="btn ghost" type="button" id="csShare">Share</button>' : ""}<button class="btn ghost" type="button" id="csCopy" data-copy="${l(t)}">Copy</button><button class="btn ghost" type="button" id="csImg">Save as image</button><button class="btn ghost" type="button" id="csLink" data-copy="${l(vmSetUrl())}">Copy link to my cards</button></div><p class="small cs-priv">Made on this device from your plan. It leaves only when you send, share or save it, and it never includes card numbers, your name or what you spend.</p>`, 
  vt("infoDlg");
 }, csNow = () => {
  const d = csData(), a = e("#csAmt");
  return d ? csText(d, !!(a && a.checked)) : "";
 }, csImg = () => {
  const t = csNow();
  if (!t) return;
  const g = getComputedStyle(document.documentElement), C = e => (g.getPropertyValue(e) || "").trim(), F = (getComputedStyle(document.body).fontFamily || "sans-serif"), W = 1080, P = 72, cv = document.createElement("canvas"), x = cv.getContext("2d"), L = t.split("\n"), wrap = (e, a) => {
   x.font = a;
   const n = e.split(" "), i = [];
   let s = "";
   return n.forEach((e => {
    const t = s ? s + " " + e : e;
    x.measureText(t).width > W - 2 * P && s ? (i.push(s), s = e) : s = t;
   })), s && i.push(s), i;
  }, rows = [];
  L.forEach(((e, t) => {
   const a = 0 === t ? `700 56px ${F}` : t >= L.length - 2 ? `400 28px ${F}` : `500 36px ${F}`;
   wrap(e, a).forEach(((n, i) => rows.push({ t: n, f: a, h: 0 === t ? 76 : t >= L.length - 2 ? 40 : 52, gap: 0 === i ? 0 === t ? 0 : t === L.length - 2 ? 28 : 14 : 0, k: 0 === t ? "h" : t >= L.length - 2 ? "s" : "b" })));
  }));
  const H = P + rows.reduce(((e, t) => e + t.h + t.gap), 0) + P;
  cv.width = W, cv.height = H, x.fillStyle = C("--panel") || "#17151D", x.fillRect(0, 0, W, H), x.fillStyle = C("--gold") || "#D8B676", x.fillRect(0, 0, W, 12);
  let y = P;
  rows.forEach((e => {
   y += e.gap, x.font = e.f, x.fillStyle = "h" === e.k ? C("--ink") || "#F4EEE3" : "s" === e.k ? C("--ink-3") || "#9A9184" : C("--ink") || "#F4EEE3", x.textBaseline = "top", x.fillText(e.t, P, y), y += e.h;
  }));
  cv.toBlob((e => {
   if (!e) return;
   try {
    const f = new File([ e ], "my-card-cheat-sheet.png", { type: "image/png" });
    if (navigator.canShare && navigator.share && matchMedia("(pointer:coarse)").matches && navigator.canShare({ files: [ f ] })) return void navigator.share({ files: [ f ], text: "My credit card cheat sheet: " + vmSetUrl() }).catch((() => {}));
   } catch (x) {}
   const t = URL.createObjectURL(e), a = document.createElement("a");
   a.href = t, a.download = "my-card-cheat-sheet.png", document.body.appendChild(a), a.click(), a.remove(), setTimeout((() => URL.revokeObjectURL(t)), 4e3);
  }), "image/png");
 };
 document.addEventListener("click", (t => {
  if (t.target.closest("[data-cheat]")) return window.track && track("cheat_open"), void csOpen();
  (() => { const sb = t.target.closest("#csWa,#csShare,#csCopy,#csImg,#csLink"); sb && window.track && track("share_used", { surface: sb.id.replace(/^cs/, "").toLowerCase() }); })();
  if (t.target.closest("#csImg")) return void csImg();
  if (t.target.closest("#csShare")) {
   const e = csNow();
   e && navigator.share && navigator.share({ text: e }).catch((() => {}));
  }
 }));
 document.addEventListener("change", (t => {
  if ("csAmt" !== t.target.id) return;
  const a = csNow(), n = e("#csTxt"), i = e("#csWa"), r = e("#csCopy");
  n && (n.textContent = a), i && (i.href = "https://wa.me/?text=" + encodeURIComponent(a)), r && (r.dataset.copy = a);
 }));
 // S10 (8 Dec): UPI on RuPay cards: best rate, and how much UPI spend the cap covers (from the card's own pool caps)
 const upiInfo = c => {
  // L18 (12 Dec): only cards whose terms carry a checked date show a UPI line, and points are shown in rupees
  if (!c || !c.upi || c.directoryOnly || !c.checked) return null;
  const rs = (ENG.rulesFor(c, "upi") || []).filter((e => e.r > 0)).sort(((e, t) => t.r - e.r)), b = rs[0], pv = "cash" === c.cur ? 1 : CUR[c.cur] && CUR[c.cur].simple || 1;
  if (!b) return { r: 0, t: "UPI: no rewards" };
  let cap = 1 / 0, sh = !1;
  Object.entries(b.p || {}).forEach((([k, v]) => {
   const P = c.pools && c.pools[k];
   P && P.cap && v > 0 && (cap = Math.min(cap, P.cap / v * 100), sh = sh || CATS.some((e => "upi" !== e.id && (ENG.rulesFor(c, e.id) || []).some((e => e.p && e.p[k])))));
  }));
  const rt = +(b.r * pv).toFixed(2) + "%";
  return { r: b.r * pv, cap: isFinite(cap) && !sh ? cap : 0, t: isFinite(cap) ? sh ? `UPI: ${rt} back; the monthly cap is shared with other spends` : `UPI: ${rt} back on up to ${s(cap)} a month` : `UPI: ${rt} back` };
 }, upiTag = c => {
  const i = upiInfo(c);
  return i ? `<small class="upi-t">${l(i.t)}</small>` : "";
 };
 // S11 (8 Dec): setup progress (plain, not a game) and at most two nudges built from real numbers
 // ON2 (Ankit, 12 Dec): Home setup becomes a ticking checklist ("3 of 5") that disappears once everything is done
 const hmProg = () => {
  if (k.sample) return "";
  // AUD5 (Ankit, 12 Dec): the checklist appears only once a first card is in; before that Home's button is the one prompt
  if (!k.held.some((e => u[e]))) return "";
  const hasC = k.held.some((e => u[e])), none = !hasC && !!k.noCard, bal = Object.values(k.bal || {}).some((e => +e > 0)), dates = Object.keys(k.bills || {}).length > 0 || Object.keys(k.exp || {}).length > 0 || (k.vouch || []).length > 0;
  const it = [ [ none ? "Cards: none yet" : "Add the cards you have", hasC || none, 'data-go="cards"' ], [ "Add your monthly spending", ls() > 0, 'data-go="spends"' ], [ "Choose how you use your points", !!(k.useChosen || k.pvTouched || "portal" !== k.use), "data-ptsopen" ], [ "Check which card to use before you pay", !!k.payChecked, 'data-go="pay"' ] ].concat(none ? [] : [ [ "Add a bill date or your point balances", bal || dates, 'data-go="travel" data-gosub="' + (bal ? "track" : "points") + '"' ] ]);
  const d = it.filter((e => e[1])).length, nx = it.find((e => !e[1]));
  return nx ? `<section class="sheet hm-cl" aria-label="Get set up"><details><summary><span class="hm-cl-h"><b>Get set up · ${d} of ${it.length}</b><small>Next: ${l(nx[0])}</small></span><span class="hm-cl-bar" aria-hidden="true"><i style="width:${Math.round(100 * d / it.length)}%"></i></span></summary><ul class="hm-cl-l">${it.map((([e, t, a]) => `<li${t ? ' class="done"' : ""}><button type="button" ${a}><span class="hm-cl-k" aria-hidden="true">${t ? "✓" : ""}</span>${l(e)}<span class="vh">${t ? ", done" : ", not done yet"}</span></button></li>`)).join("")}</ul></details></section>` : "";
 }, hmMonth = parts => {
  // EX10 (13 Dec): "This month" on Home for returning visitors: card-year countdowns for cards whose year is set
  // (spend left for the fee waiver at the planner's own pace for that card) and rule changes for the banks they hold.
  if (k.sample || !k.held.some((e => u[e]))) return "";
  const pace = V && V.current ? Object.fromEntries(V.current.per.map((e => [ e.c.id, e.cnt / 12 ]))) : {}, now = pn();
  const rows = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && e.fee && e.waiver && !e.relWaived && !k.ltf[e.id] && k.cy[e.id] && k.cy[e.id].m)).map((e => {
   const a = k.cy[e.id], r = hn(a.m), d = Math.round((r - now) / 864e5), left = Math.max(0, e.waiver - (+a.spent || 0)), p = pace[e.id] || 0, reach = (+a.spent || 0) + p * d / 30.4, ok = left <= 0 || reach >= e.waiver;
   // U5 (13 Dec): one suggestion per renewal: keep, ask the bank to waive the fee, or close (by what the card adds after its fee)
   const pp = V && V.current ? V.current.per.find((x => x.c.id === e.id)) : null, mg = pp ? "number" == typeof pp.marg ? pp.marg : pp.net : null;
   const act = ok ? "Keep it: the fee should be waived." : null == mg ? "" : mg >= 300 ? "Keep it: it adds more than its fee." : mg > -100 ? "Ask the bank to waive the fee; if they will not, think about closing it." : "Ask for a fee waiver or a free version; otherwise close it before the fee posts.";
   return { d, h: `<li><b>${l(e.short)}</b> renews ${l(dn(r))} (${d} days). ${left > 0 ? `${s(left)} left to spend for the fee waiver; ${ok ? "on track at your usual spend" : "short at your usual spend by about " + s(e.waiver - reach)}.` : "Fee waiver reached."}${act ? ` <span class="hm-act">${act}</span>` : ""}</li>` };
  })).sort(((e, t) => e.d - t.d)).slice(0, 3);
  // AU10 (13 Dec): yearly spend bonuses (not the quarterly ones) for cards whose card year and spend so far are set
  const msRows = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && (e.ms || []).length && k.cy[e.id] && k.cy[e.id].m && +k.cy[e.id].spent > 0)).map((e => {
   const sp = +k.cy[e.id].spent, nx = e.ms.filter((m => !m.q && m.at > sp)).sort(((a, b) => a.at - b.at))[0];
   return nx ? `<li><b>${l(e.short)}</b>: ${s(nx.at - sp)} more this card year for ${l(nx.label.split(/ at ₹| for each/)[0])}.</li>` : "";
  })).filter(Boolean).slice(0, 2);
  rows.push(...msRows.map((h => ({ d: 9e9, h }))));
  const unset = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && e.fee && e.waiver && !e.relWaived && !k.ltf[e.id] && !(k.cy[e.id] && k.cy[e.id].m)));
  const ch = Zt();
  if (parts) return { n: rows.length + (unset.length ? 1 : 0), b: `${rows.length ? `<ul class="pts-b">${rows.map((e => e.h)).join("")}</ul>` : ""}${unset.length ? `<p class="small" style="margin:6px 0 0">${l(unset.slice(0, 2).map((e => e.short)).join(" and "))}: set the card year to count down to the fee waiver. <button class="linkbtn" type="button" data-go="plan" data-gosub="accelerate">Set it</button></p>` : ""}` };
  if (!rows.length && !ch && !unset.length) return "";
  return `<section class="sheet hm-month" aria-labelledby="hmMoT"><h2 class="h3" id="hmMoT">This month</h2>${rows.length ? `<ul class="pts-b">${rows.map((e => e.h)).join("")}</ul>` : ""}${unset.length ? `<p class="small" style="margin:6px 0 0">${l(unset.slice(0, 2).map((e => e.short)).join(" and "))}: set the card year to count down to the fee waiver. <button class="linkbtn" type="button" data-go="plan" data-gosub="accelerate">Set it</button></p>` : ""}${ch}</section>`;
 }, movieH = e => {
  // P5 (13 Dec): ticket sites show the buy-one-get-one offers from MOVIES (cards you hold first), since a free ticket
  // is usually worth more than the points on it
  const id = e && e[0];
  if (!/^(bookmyshow|pvr|district|cinepolis|ticketnew)$/.test(id || "")) return "";
  const site = "bookmyshow" === id ? /BookMyShow|^BOGO up to|^BOGO on movies|Tickets worth/ : "district" === id ? /District|^BOGO up to|^BOGO on movies/ : /^BOGO up to|^BOGO on movies|Tickets worth/;
  const mine = MOVIES.filter((x => x[3] && k.held.includes(x[3]) && site.test(x[1]))), other = MOVIES.filter((x => x[3] && !k.held.includes(x[3]) && u[x[3]] && "open" === u[x[3]].status && site.test(x[1]))).slice(0, 3);
  if (!mine.length && !other.length) return "";
  return `<div class="sheet"><h2 class="h3">Ticket offers</h2>${mine.length ? `<ul class="pts-b">${mine.map((x => `<li><b>${l(x[0])}</b>: ${l(x[1])}${x[2] ? ". " + l(x[2]) : ""}.</li>`)).join("")}</ul>` : '<p class="small" style="margin:4px 0 0">None of your cards has a ticket offer here.</p>'}${other.length ? `<p class="small" style="margin:8px 0 4px">Cards with the best ticket offers:</p><ul class="pts-b">${other.map((x => `<li><b>${l(x[0])}</b>: ${l(x[1])}${x[2] ? ". " + l(x[2]) : ""}.</li>`)).join("")}</ul>` : ""}<p class="small" style="margin:8px 0 0">Offers apply at checkout on the site and change often; check the offer page before you book.</p></div>`;
 }, hmNudge = () => {
  const p = feeCur();
  if (!p) return "";
  const w = p.filter((e => e.fee > 0 && / short of /.test(e.feeNote || ""))).sort(((e, t) => t.fee - e.fee));
  // IR7 (Ankit, 12 Dec): fee-waiver progress as a bar, from the same plan figures
  const sh = e => { const m = /₹([\d,.]+)\s*(L|lakh|K|k|Cr)?\s+short of/.exec(e.feeNote || ""); return m ? +m[1].replace(/,/g, "") * ({ L: 1e5, lakh: 1e5, K: 1e3, k: 1e3, Cr: 1e7 }[m[2]] || 1) : 0; };
  // 13 Dec (Ankit's phone): "₹8,00,000 of ₹8,00,000" with "₹8L short" came from reading "₹8L" as 8; lakh figures now parse,
  // and a waiver only shows once some of the plan already goes on that card
  const w2 = w.filter((e => { const wv = +e.c.waiver || 0; return wv > 0 && wv - sh(e) > 0; })).slice(0, 2);
  return w2.length ? `<ul class="sheet hm-ndg" aria-label="Fee waivers">${w2.map((e => { const wv = +e.c.waiver || 0, g = sh(e), dn = Math.max(0, wv - g), pc = wv > 0 ? Math.min(100, Math.round(100 * dn / wv)) : 0; return `<li><div class="between"><b>${l(e.c.short)} fee waiver</b><small class="num">${wv > 0 ? s(dn) + " of " + s(wv) + " a year" : ""}</small></div>${wv > 0 ? `<span class="wv-bar" role="img" aria-label="${pc}% of the way"><i style="width:${pc}%"></i></span>` : ""}<small>${l(e.feeNote)} a year on your plan. Reaching it saves the ${s(e.fee)} fee. <button class="linkbtn" type="button" data-card="${e.c.id}">See the card</button></small></li>`; })).join("")}</ul>` : "";
 };
 // 10 Dec (audit): a quiet card on Home offering to add the planner to the home screen once two cards are in.
 // Inline and dismissible, never a pop-up; shown only where the browser can install it, or on an iPhone or iPad.
 const vmStand = () => {
  try {
   return matchMedia("(display-mode: standalone)").matches || !0 === navigator.standalone;
  } catch (x) {
   return !1;
  }
 }, vmIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent || "") || "MacIntel" === navigator.platform && navigator.maxTouchPoints > 1, vmInst = () => {
  if (k.instNo || k.sample || vmStand() || k.held.filter((e => u[e])).length < 2) return "";
  let can = !1;
  try {
   can = !!Ll;
  } catch (x) {}
  const ios = vmIOS();
  return `<aside class="sheet inst-card" data-inst-card aria-label="Add to home screen"${ios || can ? "" : " hidden"}><p><b>Keep the planner on your home screen</b><small>${ios ? "Tap Share, then Add to Home Screen. " : ""}It opens like an app, so you can check which card to use before you pay.</small></p><span class="inst-b">${ios ? "" : '<button class="btn sm" type="button" data-inst>Add to home screen</button>'}<button class="linkbtn" type="button" data-inst-no>Not now</button></span></aside>`;
 };
 // OQ15, AU8 (Ankit, 12 Dec): once two cards are in, one quiet line says signing in keeps the plan on your phone too
 const vmSync = () => (window.VM_ACCOUNT_STATE || {}).signedIn || k.syncNo || k.sample || k.held.filter((e => u[e])).length < 2 ? "" : '<p class="small hm-sync">Use it on your phone too: <button class="linkbtn" type="button" data-vm-acct>sign in</button> to keep your plan in sync. <button class="linkbtn hm-sync-x" type="button" data-sync-no aria-label="Hide this">Hide</button></p>';
 document.addEventListener("click", (a => {
  a.target.closest("[data-sync-no]") && (k.syncNo = 1, S(), (a.target.closest(".hm-sync") || {}).remove && a.target.closest(".hm-sync").remove());
 }));
 let hmNx = "";
 // Calmer Home (Ankit, 14 Dec): four colour-coded tiles to the other tabs, then one panel of folded rows (which card for
 // what, this month, bank changes, next steps, trips). Each row remembers whether it was left open.
 const hmFold = (id, dot, title, cnt, body, open) => body ? `<details class="hmf" data-hmf="${id}"${(k.hmf && id in k.hmf ? k.hmf[id] : open) ? " open" : ""}><summary><span class="hmf-d" style="--d:${dot}" aria-hidden="true"></span><span class="hmf-t">${title}</span>${cnt ? `<span class="hmf-c">${cnt}</span>` : ""}<span class="hmf-x" aria-hidden="true"></span></summary><div class="hmf-b" data-noclamp>${body}</div></details>` : "";
 document.addEventListener("toggle", (t => {
  const d = t.target;
  d && d.matches && d.matches("details.hmf[data-hmf]") && (k.hmf = k.hmf || {}, k.hmf[d.dataset.hmf] = d.open, S());
 }), !0);
 function hmCalm(use) {
  const x = hmNx || {}, n = x.n, held = (x.e || []), p = feeCur(), bad = p ? p.filter((e => e.fee > 0 && ("number" == typeof e.marg ? e.marg : e.net) < -100)).length : 0;
  const tile = (go, sub, ic, tc, t, s2) => `<button type="button" class="hm-tile" data-go="${go}"${sub ? ` data-gosub="${sub}"` : ""} style="--tc:var(${tc})"><span class="ci" aria-hidden="true" style="--ci:var(${tc})">${M(ic)}</span><b>${t}</b><small>${s2}</small></button>`;
  const tiles = `<nav class="hm-tiles" aria-label="Go to">${tile("cards", "", "cards", "--t-cards", "My cards", bad ? `${bad} ${1 === bad ? "costs" : "cost"} more than ${1 === bad ? "it gives" : "they give"}` : held.length ? `${held.length} ${1 === held.length ? "card" : "cards"} and spending` : "Add your cards")}${tile("plan", "build", "star", "--t-plan", "Get a card", n && n.gap > 500 ? `+${s(n.gap)} a year` : "Your best next card")}${tile("travel", "country", "flights", "--t-travel", "Travel", "Trip guides and points")}${tile("pro", "", "search", "--t-pay", "All tools", "Offers, lounges, calculators")}</nav>`;
  const mo = hmMonth(!0), nd = hmNudge(), zp = zParts(), tr = vmTrip().replace(/^<section class="sheet hm-trip"[^>]*>/, "").replace(/<\/section>$/, "");
  const rows = (use ? hmFold("use", "var(--t-pay)", "Which card for what", use.n + (1 === use.n ? " spend type" : " spend types"), use.b, !0) : "") + hmFold("month", "var(--t-cards)", "This month", mo && mo.n ? mo.n + (1 === mo.n ? " thing" : " things") : nd ? "Fee waiver" : "", (mo ? mo.b : "") + nd, !1) + (zp ? hmFold("bank", "var(--t-plan)", "Bank changes", zp.n, zp.b, !1) : "") + hmFold("next", "var(--acc)", "Your next steps", "", x.nx3 || "", !1) + hmFold("trip", "var(--t-travel)", "Planning a trip abroad?", "", tr, !1);
  return tiles + hmProg() + (rows ? `<section class="sheet hm-folds" aria-label="More for you">${rows}</section>` : "") + vmInst() + vmSync() + (x.vbx || "");
 }
 function ka() {
  K.home = !1;
  const t = e("#v-home");
  return !k.held.filter((e => u[e])).length && ls() <= 0 && !k.sample ? (t.innerHTML = `${ta()}
    <section class="hm-intro hp-hero" aria-labelledby="hmIntroT"><div class="hp-hero-t">
    ${/[?&]utm_source=share\b/.test(location.search) ? '<p class="hp-ref">A friend shared their card score. <button class="linkbtn" type="button" data-qsjump>See yours in seconds</button></p>' : ""}<h1 class="sm-h hp-h1" id="hmIntroT">Right card. Every spend.</h1>
    <p class="sm-sub hp-sub" data-noclamp>Which card to use, and which to get, for 100+ Indian credit cards.</p>
    <div class="hero2-art hero2-m hp-fan" aria-hidden="true">${[ "amazonpay", "millennia", "simplyclick" ].filter((e => u[e])).map(((e, t) => `<span class="h2c" style="--i:${t}">${D(u[e])}</span>`)).join("")}</div>
    <div class="hm-cta-row hp-cta"><button class="btn hm-cta" type="button" data-wizard>Set up my cards</button><button class="hm-ex hp-ex" type="button" data-wz-demo>See an example</button></div>
    <p class="hm-cta-s hp-cta-s">Free · About a minute · No bank login</p></div></section>
    <div class="hm-cold2 hp-flow">${vmQS()}
    <section class="hp-s hp-s-pay" aria-labelledby="hpPayT"><h2 class="hp-h2" id="hpPayT">Paying right now?</h2><p class="hp-p">Type the shop and the amount. See the card that pays you most.</p>${ma("Which card to pay with")}</section>
    <section class="hp-s hp-s-next" aria-labelledby="hpNextT"><h2 class="hp-h2" id="hpNextT">Your best next card</h2><p class="hp-p">Every card ranked on your own spending, after fees.</p><div class="hp-trio" aria-hidden="true">${[ "regalia", "infinia", "epm" ].filter((e => u[e])).map(((e, t) => `<span class="hp-tc" style="--i:${t}">${D(u[e])}</span>`)).join("")}</div><button class="btn ghost hp-go" type="button" data-go="plan" data-gosub="build">Find my next card</button></section>
    <section class="hp-s hp-s-trip" aria-labelledby="hpTripT"><h2 class="hp-h2" id="hpTripT">Planning a trip abroad?</h2><p class="hp-p">Visas, Indian food, lounges and the card to swipe, country by country.</p><div class="chips hp-chips">${VM_TRIP.map((([id, n]) => `<button class="chip" type="button" data-go="travel" data-gosub="country" data-hmcty="${id}">${l(n)}</button>`)).join("")}</div><button class="linkbtn hp-all" type="button" data-go="travel" data-gosub="country">All countries</button></section></div>
    <section class="hm-howx hp-s hp-how" aria-labelledby="hmHowT"><h2 class="hp-h2" id="hmHowT">How it works</h2><ol class="hm-how hp-steps"><li><b>Add your cards</b><small>Pick them from a list. No card numbers.</small></li><li><b>Add what you spend</b><small>Rough monthly amounts are enough.</small></li><li><b>See which card to use</b><small>For every spend, after fees and caps.</small></li></ol></section>
    <div class="hm-trust hp-trust"><p class="hm-proof">Rules checked ${CHKR()}, each linked to the bank's own page.</p><p>Built by a Chartered Accountant. <button class="linkbtn" type="button" data-yourdata>You and your data</button></p></div>`, 
  Fa(t), void zt()) : !V || ls() <= 0 ? (t.innerHTML = `<section class="hx" aria-labelledby="hmValT">${ta()}<div class="hx-in"><h2 class="hx-k" id="hmValT">Your cards are in</h2><p class="hx-big hx-big2">Now add your spending</p><p class="hx-ex">What you spend each month decides which card wins.</p></div>${(() => { const h = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)); return h.length ? `<div class="hx-strip" aria-hidden="true">${h.slice(0, 6).map((e => D(e))).join("")}</div>` : ""; })()}</section>\n      <div class="hx-acts"><button class="btn hx-cta" type="button" data-wizard-step="1">Enter my spending</button><button class="btn ghost" type="button" data-ask>Tell ${ci}</button></div><div class="hm"><div class="hm-m">\n      ${ma("Which card should I use?")}${ba()}</div>\n      <aside class="hm-a" aria-label="Your cards and reminders">${ya()}${va("", 3)}${ga()}</aside></div>${wa()}`, 
  Fa(t), void zt()) : (t.innerHTML = `<h1 class="vh">Your card planner</h1>\n  ${function() {
   const e = k.held.filter((e => u[e] && !u[e].directoryOnly)), t = !!(e.length && V && V.current), a = ls(), n = Kt(), i = t ? V.current : V.best, o = i.net, c = 12 * a, d = c > 0 ? o / c : 0, p = `<ul class="brk" aria-label="What each card gives you in a year">${i.per.filter((e => e.yrSpend > 0 || e.fee > 0)).sort(((e, t) => t.net - e.net)).map((e => {
    const t = e.net - e.earn + e.fee, fee = e.fee > 0 ? "fee −" + s(e.fee) : e.waived ? "fee waived" : "no fee";
    return `<li><button class="brk-r" type="button" data-card="${e.c.id}"><span class="brk-n">${l(e.c.short)}</span><b class="brk-v num${e.net < 0 ? " neg" : ""}">${e.net < 0 ? "−" + s(-e.net) : s(e.net)}</b><span class="brk-d"><span>Earns ${s(e.earn)}</span>${Math.abs(t) < 1 ? "" : ` · <span>bonuses ${t < 0 ? "−" : "+"}${s(Math.abs(t))}</span>`} · <span>${fee}</span>${e.fee > 0 ? (m => ` <span class="tag ${m >= 300 ? "good" : m > -100 ? "" : "warn"}">${m >= 300 ? "Worth its fee" : m > -100 ? "Adds little" : "Costs more than it adds"}</span>`)("number" == typeof e.marg ? e.marg : e.net) : ""}</span></button></li>`;
   })).join("")}<li class="brk-t"><span>Total after fees</span><b class="num">${s(o)}</b></li></ul>
    <p class="small brk-note">Bonuses are spend milestones and renewal benefits. Points counted ${l(se())}. Spend past a card's monthly cap moves to your next best card. <button class="linkbtn" type="button" data-info="method">How it's worked out</button></p>`;
   const cta = k.sample || !e.length ? `<button class="btn hx-cta" type="button" data-wizard>Set up my cards</button>` : "", nb = n && n.gap > 500 ? `<button class="sheet hx-next" type="button" data-go="plan" data-gosub="build" data-hmbest><span class="hx-next-t"><span class="hx-next-k">Your next step</span><b>Earn ${s(n.gap)} more a year</b><span class="hx-next-s">with a better set of cards. See which ones</span></span><span class="hx-go" aria-hidden="true">›</span></button>` : "";
   // L22 (13 Dec): "Your next step" and "Your next 3 moves" are one open card. The gain is the Get a card figure (N2),
   // with the first move named when there is one.
   const mv = V && V.opts && V.opts.moves && V.opts.moves[0], mvT = mv && mv.g > 500 ? l("swap" === mv.kind ? "Replace " + mv.h.short + " with " + mv.c.short : "Get the " + mv.c.short + " card") : "", nx3 = k.sample ? "" : `<ol class="wz-tl hx-nx-l">${mvT && !nb ? `<li><b>This month</b><span>${mvT}: about +${s(mv.g)} a year. <button class="linkbtn" type="button" data-go="plan" data-gosub="build">See the plan</button></span></li>` : nb && mvT ? `<li class="hx-nx-gain"><b>This month</b><span>Start here: ${mvT}. <button class="linkbtn" type="button" data-go="plan" data-gosub="build" data-hmbest>See which ones</button></span></li>` : ""}<li><b>Today</b><span>Open Pay before you pay; it names the card for each shop. <button class="linkbtn" type="button" data-go="pay" data-gosub="merchant">Open Pay</button></span></li><li><b>Any time</b><span>Change cards or spending in My cards. <button class="linkbtn" type="button" data-go="cards">Open My cards</button></span></li></ol>`;
  // 10 Dec (report H): one quiet link to the rest of VybeMoney, only once a real plan is in (never in the example)
  const vbx = k.sample || !e.length ? "" : `<p class="small hm-vbx">Cards sorted? <a href="/vybe-score?utm_source=planner&utm_medium=home" data-vbx>Get your free Vybe Score</a> for the rest of your money.</p>`;
  hmNx = { nx3, vbx, n, e };
  k.sample || !e.length || hlSeen(o); // R2 (8 Dec): next step and next moves now sit under "Which card for what"
  return `<section class="hx" aria-labelledby="hmValT">${ta()}<div class="hx-in"><h2 class="hx-k" id="hmValT">${t ? "Your cards earn you" : k.sample ? "Example: the right cards could earn" : "The right cards could earn you"}</h2>\n    <p class="hx-big num" aria-live="polite"><span class="hm-num" data-to="${Math.round(o)}">${s(o)}</span> <small>a year</small></p>\n    <p class="hx-plain">${k.sample ? "These are sample numbers, not yours. <button class=\"hx-lnk\" type=\"button\" data-sample-exit>Clear the example</button> · " : (e.length ? e.length + (1 === e.length ? " card" : " cards") + " · " : "") + (a > 0 ? s(a) + " a month · " : "") + (d > 0 ? "about " + Math.max(1, Math.round(100 * d)) + "% back, " : "") + "after fees. "}<button class="hx-lnk" type="button" data-hxbrk aria-expanded="false" aria-controls="hxBrk">How it adds up</button>${k.sample ? "" : ' · <a class="hx-lnk" href="#spends">Edit spending</a>'}</p>\n    ${k.sample ? '<p class="hx-ex">Example: a young professional spending ₹85,000 a month</p>' : ""}
    <p class="hx-pv">Points counted ${{ portal: "as vouchers or cashback", accor: "for flights and hotels", both: "for business-class flights", custom: "your way" }[Fe()] || "as vouchers or cashback"}. <button class="hx-lnk" type="button" data-ptsopen>Change</button></p>${!k.sample && n && !V.local ? `<div class="hx-gain hx-gs"><span class="hx-ring" style="--p:${n.pct}" aria-hidden="true"><b>${n.pct}</b></span><span class="hx-gs-t"><b>Card score ${n.pct}/100</b>${n.gap > 500 ? `<button class="hx-lnk" type="button" data-go="plan" data-gosub="build" data-hmbest>+${s(n.gap)} a year with a better set of cards ›</button>` : "<small>Your cards are the best set for your spending.</small>"}</span><button class="hx-share" type="button" data-brag="${n.pct}" aria-label="Share your card score"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Share</span></button></div>` : ""}</div>\n    ${i.cards.length ? `<div class="hx-strip" aria-hidden="true">${i.cards.slice(0, 6).map((e => D(e))).join("")}</div>` : ""}</section>\n  ${cta}\n  <div class="hm"><div class="hm-m"><section class="sheet hx-brk" id="hxBrk" hidden><h2 class="h3">What each card gives you</h2>${p}</section>`;
  }()}\n    ${ma("Which card should I use?")}\n    ${hmCalm(function(e) {
   const t = Di();
   if (!t) return "";
   const a = {};
   t.rows.forEach((e => {
    const t = "intl" === e.k.id ? "abroad" : BUCKET_OF[e.k.id] || "other", s = a[t] || (a[t] = {
     b: "abroad" === t ? { id: "abroad", name: "Spends abroad" } : BUCKETS.find((e => e.id === t)),
     amt: 0,
     v: 0,
     by: {}
    });
    s.amt += fe(e.k.id), s.v += e.v, e.id && (e.v > 0 || "abroad" === t) && (s.by[e.id] = (s.by[e.id] || 0) + Math.abs(e.v)), 
    e.id && fe(e.k.id) > 0 && ((s.cc || (s.cc = {}))[e.id] || (s.cc[e.id] = { amt: 0, c: [] }), s.cc[e.id].amt += fe(e.k.id), s.cc[e.id].c.push(e.k.id));
   }));
   const n = Object.values(a).filter((e => e.b && e.amt > 0)).sort(((e, t) => t.amt - e.amt));
   // L2 (Ankit, 12 Dec): small card pictures next to the card names, as on desktop
   const hmThumb = (g, top) => { const ids = Object.entries(g.cc || {}).filter((([id, o]) => u[id] && o.amt >= .12 * g.amt)).sort(((x, y) => y[1].amt - x[1].amt)).map((x => x[0])).slice(0, 2), w = (ids.length > 1 ? ids : [ top ]).filter((id => id && u[id] && CI.has(id))); return w.length ? `<span class="ul-th" aria-hidden="true">${w.map((id => D(u[id]))).join("")}</span>` : ""; };
   // N7, N9 (12 Dec): when two cards share a group, say which spends go on each
   const cn = { flights: "flights", hotels: "hotels", rail: "trains", amazon: "Amazon", flipkart: "Flipkart", online: "other online", electronics: "electronics", swiggy: "Swiggy", zomato: "Zomato, Blinkit", dining: "restaurants", grocery: "supermarkets", utilities: "power and gas", telecom: "mobile", insurance: "insurance", education: "fees", rent: "rent", fuel: "fuel", upi: "UPI", offline: "shops", medical: "medical", transport: "rides", subscriptions: "subscriptions", jewel: "jewellery", govt: "tax" }, spl = g => {
    const z = Object.entries(g.cc || {}).filter((([id, o]) => u[id] && o.amt >= .12 * g.amt)).sort(((x, y) => y[1].amt - x[1].amt));
    return z.length < 2 ? "" : z.slice(0, 3).map((([id, o]) => l(u[id].short) + " for " + l(o.c.map((c => cn[c] || (h[c] ? h[c].name.toLowerCase() : c))).slice(0, 3).join(", ")))).join(" · ");
   };
   if (!n.length) return "";
   const i = {
    shop: "online",
    food: "grocery",
    bills: "utilities",
    travel: "flights",
    fuel: "fuel",
    other: "offline",
    abroad: "intl"
   }, o = n.slice(0, e).map((e => {
    const t = Object.entries(e.by).sort(((e, t) => t[1] - e[1])).map((e => e[0]))[0], a = e.v / e.amt;
    return `<li><span class="ul-c">${N(i[e.b.id] || "offline", F[e.b.id])}<span><b>${l(e.b.name)}</b><small>${hmThumb(e, t)}${spl(e) ? spl(e) : t && u[t] ? "Use " + l(u[t].short) : "No card earns much here"}</small></span></span>\n      <span class="hm-rate"><b class="num">${e.v < -.04 ? r(a) : e.v > 0 ? (a < .01 ? (100 * a < .01 ? "<0.01%" : (100 * a).toFixed(2).replace(/0$/, "") + "%") : r(a)) : "—"}</b><small>${e.v < -.04 ? s(12 * e.v) + " a year, after the markup" : e.v > 0 ? s(12 * e.v) + " a year" : "often excluded"}</small></span></li>`;
   })).join("");
   return { n: n.length, b: `<ul class="hm-ul hm-use">${o}</ul><p class="small hm-use-f" style="margin:8px 2px 0">${n.length > e ? `<button class="linkbtn" type="button" data-go="plan" data-gosub="route">See all ${n.length} spend types</button>` : '<button class="linkbtn" type="button" data-go="plan" data-gosub="route">Card for each spend</button>'}${t.useHeld && !k.sample ? '<button class="linkbtn" type="button" data-cheat>Share as a cheat sheet</button>' : ""}</p>` };
  }(3))}\n  </div></div>\n  `, 
  Fa(t), zt(), void function(t) {
   if (xa || d()) return;
   xa = !0, t.classList.add("stagger"), setTimeout((() => t.classList.remove("stagger")), 1400);
   // speed (6 Dec): the yearly number shows straight away, without counting up from zero
  }(t));
 }
 let xa = !1;
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-askp]");
  if (!t) return;
  const a = t.dataset.askp;
  xr().then((() => $r(a)));
 }));
 const Sa = () => '<ul class="trust" aria-label="Your privacy"><li>No bank login, no card numbers</li><li>Your cards and spends are saved on this device</li><li><button class="linkbtn" type="button" data-info="method">How every answer is worked out</button></li></ul>';
 function Aa() {
  if ("quick" === Mt()) return ia();
  if ("everyday" === Mt()) return ka();
  if ("easy" === Mt()) return function() {
   K.home = !1;
   const t = e("#v-home"), a = k.held.filter((e => u[e])), n = V && V.current && a.length ? V.current.net / 12 : 0, i = Kt();
   t.innerHTML = `${ta()}\n  <h1 class="ez-t">What would you like to do?</h1>\n  <div class="ezbtns">\n    <button class="ezb p" type="button" data-go="pay" data-gosub="merchant"><span aria-hidden="true">₹</span>Which card should I pay with?</button>\n    <button class="ezb" type="button" data-go="plan" data-gosub="build"><span aria-hidden="true">▣</span>Are my cards good for me?</button>\n    <button class="ezb" type="button" data-go="travel" data-gosub="guide">${M("flights")}Use my points</button>\n  </div>\n  ${Sr()}\n  ${ei()}\n  ${a.length ? `<div class="ezans"><b>${i && i.gap > 1e3 ? "Your cards could do better." : "Your cards are doing well."}</b>They give you about ${s(n)} back each month, after their fees.${i && i.gap > 1e3 ? ` Better cards could add about ${s(i.gap / 12)} a month.` : ""}</div>` : '<div class="ezans"><b>First, tell us your cards.</b>Tap the cards you have. It takes a minute. We never ask for card numbers.<a class="btn" href="#cards" style="margin-top:12px">Add my cards</a></div>'}\n  <div class="ezans light"><b>Good to know</b>Pay your card bill in full every month. Interest costs much more than any reward.</div>\n  ${Sa()}`, 
   Fa(t), zt();
  }();
  K.home = !1;
  const t = e("#v-home");
  setTimeout((() => {
   const e = new Date(Date.now() + 198e5).toISOString().slice(0, 10);
   k.seenAt !== e && (k.seenNext = e);
  }), 0);
  const a = k.held.filter((e => u[e])), c = V && ls() > 0 ? V.best : null, p = (k.name || "").trim(), m = new Set(CATS.filter((e => fe(e.id) > 0)).map((e => e.id))), b = CATS.map((e => `<button class="cat-c${m.has(e.id) ? " on" : ""}" type="button" data-gocat="${e.id}" aria-label="${l(e.name)}"><span class="ring">${M(e.id)}${m.has(e.id) ? '<i aria-hidden="true"></i>' : ""}</span><span>${l(E[e.id])}</span></button>`)).join(""), f = a.length ? `<div class="sec-h"><h2>Your wallet</h2><span><button class="linkbtn" type="button" data-wizard style="margin-right:16px">Quick setup</button><a class="more" href="#cards">Edit cards</a></span></div>\n       <div class="wallet-strip" aria-label="Cards you hold">${a.map((e => `<a class="ws-card" href="#cards" aria-label="${l(u[e].name)}">${D(u[e])}</a>`)).join("")}</div>` : `<div class="sheet"><span class="step-pill"><b>1</b> Start here</span><h2 class="h3">${k.sample ? "You are looking at a sample" : "Which cards do you have?"}</h2><ul class="pts-b">${k.sample ? "<li>This uses a young professional spending about ₹85,000 a month, and the best cards anyone can apply for.</li>" : ""}<li>Tap the cards in your wallet, then enter your monthly spends.</li><li>You will see the best card for every spend and what it earns.</li></ul>\n       <div class="setup" style="margin-top:16px"><a href="#cards"><span class="n">1</span><b>Your cards</b><small>None added yet</small></a><a href="#spends"${ls() > 0 ? ' class="done"' : ""}><span class="n">2</span><b>Your spends</b><small>${ls() > 0 ? i(ls()) + " a month" + (k.preset ? ", sample profile" : "") : "Not entered yet"}</small></a></div></div>`;
  let v = "";
  if (c) {
   const e = c.per.slice(0, 4), t = e.length, i = (t - 1) / 2, r = [ ...Array(t).keys() ].map((e => e - i)).sort(((e, t) => Math.abs(e) - Math.abs(t) || t - e)), o = e.map(((e, t) => {
    const a = r[t];
    return `<span class="fanc" style="--rot:${(8 * a).toFixed(1)}deg;--ty:${(7 * Math.abs(a)).toFixed(1)}px;--tx:${(21 * a).toFixed(1)}%;--z:${10 - t}">${D(e.c)}</span>`;
   })).join(""), d = V.current && a.length ? c.net - V.current.net : null, p = V.current && a.length ? d > 500 ? `Your cards today make ${s(V.current.net)}. <b>${n(d)}</b> a year with this stack.` : "Your cards are already the best mix for this spend." : `The best stack you can apply for${Object.values(k.gates).some(Boolean) ? " with the relationships you switched on" : ""}.`, u = Kt();
   v = `<div class="ledger">\n      <div class="guil-slot"></div>\n      <div class="ledger-in">\n        <div class="between"><span class="badge">${a.length ? "Your wallet" : "Best stack to apply for"}</span><span class="small">${l(se())}</span></div>\n        ${u ? `<div class="score"><span class="sc-n num">${u.pct}%</span><span class="sc-t">Your wallet is ${u.pct}% optimised<small>${s(u.cur)} a year from your cards today, after fees</small></span></div>${Jt(u)}<p class="cmp" style="margin:8px 0 0">${Qt(u)}</p>${function() {
    if (!V || !V.current || k.held.length < 2) return "";
    const e = V.current.per.filter((e => e.marg < -100)).sort(((e, t) => e.marg - t.marg));
    if (!e.length) return "";
    const t = e.map((e => `${l(e.c.short)} (${n(e.marg)})`)).join(", ");
    return `<p class="small" style="margin:8px 0 0"><span class="tag warn">${1 === e.length ? "1 card costs more in fees than it earns for your spending" : e.length + " cards cost more in fees than they earn for your spending"}</span> ${t} a year. <a href="#plan">See what each card adds</a></p>`;
   }()}${function(e) {
    const t = `My credit cards earn about ${s(e.cur)} a year in rewards after fees. Check yours, free and private: https://vybemoney.co.in/creditcardplanner`;
    return `<div class="share"><a class="btn ghost sm" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a><button class="btn ghost sm" type="button" data-copy="${l(t)}">Copy</button>${Co() ? '<button class="btn ghost sm" type="button" data-shareimg>Save as image</button>' : ""}</div>`;
   }(u)}` : `<div class="big num" id="homeBig">${s(c.net)}</div><div class="cap">a year from your spend, after card fees</div>`}\n        <div class="fan" aria-label="${l(c.cards.map((e => e.short)).join(", "))}" role="img">${o}</div>\n        <div class="row-b"><div class="cmp">${u ? "Best fit: " + l(u.cards.map((e => e.short)).join(" + ")) : p}</div><a class="btn sm" href="#plan">${u && u.gap > 500 ? "Improve my setup" : "Open the plan"}</a></div>\n      </div>\n    </div>`;
  }
  let y = "";
  if (U) {
   const e = CATS.map((e => U.plan.by[e.id])).filter((e => e.amt > 0 && e.val > 0)).sort(((e, t) => t.val - e.val)).slice(0, 4);
   e.length && (y = `<div class="sec-h"><h2>Best card for each spend</h2><a class="more" href="#spends">All spends</a></div>\n      <div class="sheet"><div class="tops">${e.map((e => {
    const t = u[e.card];
    return `<a href="#spends" data-gocat="${e.cat}"><span class="ic">${M(e.cat)}</span><span style="min-width:0"><b>${l(h[e.cat].name.split(",")[0])}</b><small>${l(t.short)}, ${l(Le(t, e))}</small></span><span class="v">${s(12 * e.val)}<small>${r(e.rate)} back</small></span></a>`;
   })).join("")}</div></div>`);
  }
  const g = [ [ "transfer", "Air India Maharaja Club", "Domestic flights", "Pool HSBC, ICICI and Axis points in one account", "One-step transfer", "guide" ], [ "stay", "ALL Accor", "Hotel nights", "HSBC points move 1:1; an Accor point is worth about ₹2", "About ₹2 a point", "stay" ], [ "europe", "Bank portals", "Flights and hotels on points", "SmartBuy, Travel EDGE, iShop: no transfers needed", "About ₹0.50–₹1 a point", "fly" ], [ "sea", "Cashback and vouchers", "The simplest use", "Statement credit or Amazon and Flipkart vouchers", "About ₹0.25–₹1 a point", "points" ] ].map((([e, t, a, s, n, i]) => `<button class="scene" type="button" data-go="travel" data-gosub="${i}">${q(e)}<span class="shade"></span><span class="badge dark">${l(t)}</span><span class="txt"><b>${l(a)}</b><small>${l(s)}</small><span class="pts">${l(n)}</span></span></button>`)).join(""), $ = (() => {
   // B8: on Home, bank news is limited to the banks of the cards you hold (general offers stay)
   const hb = new Set(k.held.map((e => u[e] && u[e].bank)).filter(Boolean).map((e => "BOBCARD" === e ? "BOB" : e))), bk = /^(HSBC|BOB|HDFC|ICICI|Axis|SBI|Amex|IDFC FIRST|IndusInd|YES|RBL|AU|Kotak|Standard Chartered)$/, L = LIVE.filter(ae);
   return hb.size ? L.filter((e => !bk.test(e.tag) || hb.has(e.tag))) : L;
  })().slice(0, 4).map((e => `<div><b>${l(e.t)}</b><span class="tag">${l(e.tag)}</span><small>${l(e.when)}. ${l(e.d)}</small></div>`)).join(""), w = new Date;
  w.setHours(0, 0, 0, 0);
  const x = Vn().filter((e => e.days >= 0 && e.days <= 60 && "news" !== e.kind)).map((e => ({
   d: {
    t: e.title,
    d: e.detail
   },
   dt: e.when
  }))).concat(DEADLINES.map((e => ({
   d: e,
   dt: new Date(e.date + "T00:00:00")
  }))).filter((e => e.dt >= w))).sort(((e, t) => e.dt - t.dt)).slice(0, 4).map((({d: e, dt: t}) => {
   const a = Math.round((t - w) / 864e5);
   return `<div class="dl"><div class="when">${l(t.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
   }))}<small>${a > 1 ? a + " days left" : 1 === a ? "Tomorrow" : "Today"}</small></div><div><b>${l(e.t)}</b><div class="small">${l(e.d)}</div></div></div>`;
  })).join("");
  t.innerHTML = `\n  <div class="home-top">\n    <div><p class="hello-k">${l(Wt())}</p><h1 class="hello-t">${p ? l(p) : "Your card planner"}</h1></div>\n    <div class="vhd-r"><span class="modeslot"></span><button class="avatar" type="button" data-settings aria-label="Settings: account, settings and shortcuts"></button></div>\n  </div>\n  ${function() {
   const e = k.pay;
   return `<form class="sheet paynow" id="payNow" autocomplete="off">\n    <div class="between"><h2 class="h3">Paying now?</h2><span class="small">Which card to use</span></div>\n    <div class="pn-row">\n      <div class="money pn-amt"><span aria-hidden="true">₹</span><input id="pn-amt" inputmode="numeric" aria-label="Amount" placeholder="Amount" value="${+e.amt > 0 ? o(e.amt) : ""}"></div>\n      <input class="inp pn-q" id="pn-q" list="pn-list" aria-label="Where are you paying?" placeholder="at… Swiggy, Croma, IRCTC" value="${l(e.q || "")}"><datalist id="pn-list">${MERCHANTS.map((e => `<option value="${l(e[1])}"></option>`)).join("")}</datalist>\n      <button class="btn sm" type="submit">Which card?</button>\n    </div>\n  </form>`;
  }()}\n  ${v}\n  ${f}\n  ${function() {
   if (!k.held.length || !V) return "";
   const e = new Date(Date.now() + 198e5).toISOString().slice(0, 7);
   return k.monthSeen === e ? "" : `<div class="sheet tone-sky month"><div class="between"><h2 class="h3">New month, fresh caps</h2><button class="linkbtn" type="button" data-month-ok="${e}">Got it</button></div><ul class="pts-b"><li>Monthly bonus caps have reset on most cards.</li><li>Keep using the same card for each spend; the <button class="linkbtn" type="button" data-go="plan" data-gosub="route">cheat sheet</button> lists them.</li></ul></div>`;
  }()}\n  ${Zt()}\n  ${function(e) {
   if (!V || ls() <= 0) return "";
   const t = V.opts || {
    moves: []
   };
   let a = [];
   return a = k.held.length ? t.moves.slice(0, e).map((e => ({
    c: e.c,
    g: e.g,
    t: "swap" === e.kind ? "Swap " + e.h.short + " for it" : "Add it"
   }))) : V.best.per.map((e => ({
    c: e.c,
    g: e.marg,
    t: "Anchor" === e.role.role ? "Your main card" : e.role.role + " card"
   }))), a.length ? `<div class="sheet"><div class="between"><h2 class="h3">${k.held.length ? "Cards worth getting" : "Best cards for your spend"}</h2><span class="small">After fees, a year</span></div><p class="sub">Judged on your whole spend, after card fees and spending bonuses, ${l(se())}. </p><div class="opts" style="margin-top:12px">${a.map((e => `<button class="opt" type="button" data-card="${e.c.id}"><span>${D(e.c)}</span><span class="ot"><b>${l(e.c.name)}</b><small>${l(e.t)}; ${e.c.fee ? e.c.relWaived ? "fee waived for the relationship" : "fee ₹" + o(e.c.fee) + " + GST" : "no fee"}</small>${be(e.c)}</span><span class="ov"><b class="num">${n(e.g)}</b> <small>a year</small></span></button>`)).join("")}</div></div>` : "";
  }(3)}\n  ${y}\n  ${k.held.length ? "" : `<div class="sheet segs"><h2 class="h3">Start from someone like you</h2><div class="chips" style="margin-top:12px">${Xt.map((([e, t]) => `<button class="chip" type="button" data-seg="${e}">${l(t)}</button>`)).join("")}</div><p class="small" style="margin:8px 0 0">Fills in typical spends you can change.</p></div>`}\n  <div class="search" role="search">${M("search", "s-ic")}<input id="q" type="search" placeholder="Search cards, spends or airlines" autocomplete="off" spellcheck="false" aria-label="Search cards, spends and transfer partners" enterkeyhint="search"><div class="q-res" id="qRes" role="region" aria-label="Search results" aria-live="polite" hidden></div></div>\n  <div class="cats" role="group" aria-label="Spend categories">${b}</div>\n  <div class="sec-h"><h2>Easy ways to use points</h2><button class="more" type="button" data-go="travel" data-gosub="${$t() ? "fly" : "guide"}">See all</button></div>\n  <div class="feat">${g}</div>\n  <div class="sec-h"><h2>Live this month</h2><button class="more" type="button" data-go="pay" data-gosub="deals">All offers</button></div>\n  <div class="sheet"><div class="live">${$}</div></div>\n  ${x ? `<div class="sec-h"><h2>Coming up</h2><button class="more" type="button" data-go="plan" data-gosub="implement">What to do next</button></div><div class="sheet">${x}</div>` : ""}`, 
  t.insertAdjacentHTML("beforeend", `<details class="sheet faq"><summary><b>Common questions</b></summary>${ul.map((([e, t]) => `<div class="faq-q"><b>${l(e)}</b><p>${l(t)}</p></div>`)).join("")}</details>`), 
  Fa(t);
  const S = e(".guil-slot", t);
  S && S.replaceWith(T("home"));
  const A = e("#homeBig");
  A && c && null !== Y && Math.abs(Y - c.net) >= 1 && !d() && _a(A, Y, c.net), c && (Y = c.net);
 }
 function Ma(e) {
  const a = t("[data-mod]", e).filter((e => !e.hidden)), s = a.length ? a : [ e ], n = [];
  return s.forEach((e => t(".sec-h h2, .sheet > h2.h3, .sheet > .between > h2.h3, details.acc > summary", e).forEach((e => {
   e.closest(".sidenav") || e.closest("dialog") || e.closest(".cmp-c") || e.closest(".ben-card") || e.closest(".trk") || e.closest(".wherebar") || null === e.offsetParent || e.closest("details:not([open])") && "SUMMARY" !== e.tagName || (e.id || (e.id = "sx-" + Math.random().toString(36).slice(2, 8)), 
   n.push(e));
  })))), n.slice(0, 16);
 }
 const Ea = (e, n = 40) => [ ...e.childNodes ].filter((e => !(1 === e.nodeType && e.matches("button, .inf-b")))).map((e => e.textContent)).join("").replace(/\s+/g, " ").trim().replace(/^More detail: .*/, "More detail").slice(0, n), Ca = [ "cards", "spends", "pay", "plan", "travel" ], Ta = {
  home: "Home",
  cards: "Cards",
  spends: "Spending",
  pay: "Pay",
  plan: "Best cards",
  travel: "Points",
  pro: "Vybe Pro"
 }, Ia = e => "plan" === e || "pay" === e || "travel" === e ? Bt[Mt()][e][0] : Ta[e];
 function ja() {
  const t = e("#v-" + tt), a = t && e(".wherebar", t);
  if (!a || a.hidden) return;
  const s = Ma(t);
  let n = null;
  s.forEach((e => {
   e.getBoundingClientRect().top < 150 && (n = e);
  }));
  const i = e('.subnav button[aria-pressed="true"]', t), r = i ? i.textContent.trim() : Ia(tt), o = `<button type="button" class="wb" data-secopen aria-label="You are in ${l(r)}${n ? ", " + l(Ea(n)) : ""}. Open the list of sections"><span class="wb-l">${l(r)}</span>${n ? `<span class="wb-s" aria-hidden="true">›</span><b>${l(Ea(n))}</b>` : "<b>Top</b>"}<span class="wb-c" aria-hidden="true">${M("chev")}</span></button>`;
  a.innerHTML !== o && (a.innerHTML = o), a.classList.toggle("idle", !n);
 }
 function La() {
  const a = e("#v-" + tt);
  if (!a) return;
  !function() {
   const t = e("#v-" + tt);
   if (!t) return;
   const a = innerWidth < 1280 && Ca.includes(tt);
   let s = e(".wherebar", t);
   const n = e("#toTop");
   if (!a) return s && (s.hidden = !0), void (n && n.classList.remove("sec"));
   if (!s) {
    s = document.createElement("div"), s.className = "wherebar";
    const a = e(".subnav", t);
    if (a) a.after(s); else {
     const a = e(".vhd", t);
     a ? a.after(s) : t.prepend(s);
    }
   }
   s.hidden = !1;
   const i = e(".subnav", t);
   s.style.top = i ? Math.max(0, i.offsetHeight - 10) + "px" : "0px", n && (n.classList.add("sec"), 
   n.innerHTML = 'Sections', n.setAttribute("aria-label", "Sections on this page")), 
   ja();
  }();
  let s = e(".sidenav", a);
  if (innerWidth < 1280 || "home" === tt) return s && (s.hidden = !0), void a.classList.remove("has-side");
  s || (s = document.createElement("nav"), s.className = "sidenav", s.setAttribute("aria-label", "On this page"), 
  a.appendChild(s)), s.hidden = !1, a.classList.add("has-side");
  const n = a.classList.contains("in-pro") ? [] : t(".subnav button[data-sub]", a).filter((e => !We.has(e.dataset.sub))), i = Ma(a).slice(0, 14).map((e => `<a href="#${tt}" data-jump="${e.id}">${l(((t => t.length > 34 && /^.{8,}?(: | \(| — )/.test(t) ? t.replace(/^(.{8,}?)(: | \(| — ).*$/s, "$1") : t))(Ea(e, 200))).replace(/^(.{0,58}\S)\s.*$/s, (m, a) => m.length > 60 ? a.replace(/[,;:]$/, "") + "…" : m)}</a>`)).join(""), r = n.length ? `<p class="sn-h">Sections</p>${n.map((e => `<button type="button" data-sub="${e.dataset.sub}" aria-pressed="${e.getAttribute("aria-pressed")}">${l(e.textContent)}</button>${"true" === e.getAttribute("aria-pressed") && i ? `<div class="sn-in">${i}</div>` : ""}`)).join("")}` : i ? `<p class="sn-h">On this page</p><div class="sn-in">${i}</div>` : "";
  s.innerHTML !== r && (s.innerHTML = r), s.hidden = !r, a.classList.toggle("has-side", !!r), 
  Ba();
 }
 function Ba() {
  const a = e("#v-" + tt), s = a && e(".sidenav", a);
  if (!s || s.hidden) return;
  const n = t("a[data-jump]", s);
  if (!n.length) return;
  const i = n.map((e => document.getElementById(e.dataset.jump))).filter(Boolean);
  let r = null;
  i.forEach((e => {
   null !== e.offsetParent && e.getBoundingClientRect().top < 140 && (r = e);
  })), i.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && (r = i[i.length - 1]), 
  n.forEach((e => {
   const t = !!r && e.dataset.jump === r.id;
   e.classList.toggle("on", t), t ? e.setAttribute("aria-current", "location") : e.removeAttribute("aria-current");
  }));
  const o = e("a.on", s);
  if (o) {
   const e = o.getBoundingClientRect(), t = s.getBoundingClientRect();
   (e.top < t.top + 8 || e.bottom > t.bottom - 8) && (s.scrollTop += e.top - t.top - t.height / 2 + e.height / 2);
  }
 }
 window.addEventListener("scroll", c((() => ja()), 80), {
  passive: !0
 }), document.addEventListener("click", (a => {
  if (a.target.closest("[data-secopen]") || a.target.closest("#toTop") && e("#toTop").classList.contains("sec")) return a.stopPropagation(), 
  void function() {
   const a = e("#v-" + tt);
   if (!a) return;
   const s = t(".subnav button[data-sub]", a), n = Ma(a);
   let i = null;
   n.forEach((e => {
    e.getBoundingClientRect().top < 150 && (i = e);
   }));
   const r = n.map((e => `<button type="button" class="sec-r sec-h2${e === i ? " here" : ""}" data-jumpclose="${e.id}">${l(Ea(e))}${e === i ? '<span class="here-t">You are here</span>' : ""}</button>`)).join("");
   e("#secIn").innerHTML = gt("secT", Ia(tt), "") + `<div class="sec-list">${s.length ? s.map((e => {
    const t = "true" === e.getAttribute("aria-pressed");
    return `<button type="button" class="sec-r sec-sub${t ? " act" : ""}" data-subclose="${e.dataset.sub}">${l(e.textContent)}</button>${t && r ? `<div class="sec-in">${r}</div>` : ""}`;
   })).join("") : `<div class="sec-in">${r}</div>`}</div><button class="btn ghost block" type="button" data-topclose style="margin-top:16px">↑ Back to top</button>`, 
   vt("secDlg");
  }();
  const s = e("#secDlg"), n = a.target.closest("[data-jumpclose]");
  if (n) {
   yt(s);
   const e = document.getElementById(n.dataset.jumpclose);
   return void (e && setTimeout((() => {
    const t = e.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({
     top: Math.max(0, t),
     behavior: d() ? "auto" : "smooth"
    });
   }), 60));
  }
  const i = a.target.closest("[data-subclose]");
  if (i) return yt(s), lt(tt, i.dataset.subclose), void window.scrollTo(0, 0);
  a.target.closest("[data-topclose]") && (yt(s), window.scrollTo({
   top: 0,
   behavior: d() ? "auto" : "smooth"
  }));
 }), !0);
 let Ra = 0;
 window.addEventListener("scroll", (() => {
  Ra || (Ra = requestAnimationFrame((() => {
   Ra = 0, Ba();
  })));
 }), {
  passive: !0
 }), window.addEventListener("resize", c((() => La()), 200)), window.addEventListener("scroll", c((() => {
  const t = e("#toTop");
  t && (t.hidden = t.classList.contains("sec") || window.scrollY < 1400); // Gemini check (13 Dec): the sticky "where" bar already opens Sections, so no floating pill over text
 }), 120), {
  passive: !0
 }), document.addEventListener("click", (e => {
  const t = e.target.closest("[data-jump]");
  if (t) {
   e.preventDefault();
   const a = document.getElementById(t.dataset.jump);
   if (a) {
    const e = a.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({
     top: Math.max(0, e),
     behavior: d() ? "auto" : "smooth"
    });
   }
   return;
  }
  const a = e.target.closest(".sidenav [data-sub]");
  if (a) {
   lt(a.closest(".view").dataset.view, a.dataset.sub), window.scrollTo(0, 0);
  }
 }));
 const Oa = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
 function Fa(e) {
  t("[data-settings]", e).forEach((e => {
   e.firstChild || (e.innerHTML = Oa, e.classList.add("gear")), e.previousElementSibling && e.previousElementSibling.classList.contains("bell") || e.insertAdjacentHTML("beforebegin", `<button class="bell ask-b" type="button" data-ask aria-label="Ask Rupi">${M("chat")}<span class="ask-l" aria-hidden="true">Ask Rupi</span></button><button class="bell" type="button" data-alerts aria-label="Alerts">${M("bell")}<span class="bell-n" hidden></span></button>`);
  })), V && Wn();
 }
 function _a(e, t, a) {
  // U11 (13 Dec UX audit): no count-up for people who turned on reduced motion
  if (d()) return void (e.textContent = s(a));
  const n = performance.now(), i = r => {
   const o = Math.max(0, Math.min(1, (r - n) / 650)), l = 1 - Math.pow(1 - o, 3);
   e.textContent = s(t + (a - t) * l), o < 1 && requestAnimationFrame(i);
  };
  requestAnimationFrame(i);
 }
 function Pa(t) {
  const a = e("#qRes"), n = e("#q");
  if (!a) return;
  if (!(t = t.trim().toLowerCase())) return a.hidden = !0, void n.removeAttribute("aria-expanded");
  const i = t.split(/\s+/), r = function() {
   const e = [];
   CARDS.forEach((t => (!t.retired || k.held.includes(t.id)) && e.push({
    k: "card",
    id: t.id,
    t: t.name,
    s: t.bank + ("paused" === t.status ? ", closed to new applicants" : k.held.includes(t.id) ? ", in your wallet" : ""),
    f: (t.name + " " + t.short + " " + t.bank).toLowerCase(),
    c: t
   }))), CATS.forEach((t => e.push({
    k: "cat",
    id: t.id,
    t: t.name,
    s: "Spend category" + (fe(t.id) ? ", " + s(fe(t.id)) + " a month" : ""),
    f: (t.name + " " + (t.hint || "") + " " + E[t.id]).toLowerCase()
   })));
   const t = new Set;
   return Object.entries(XFER).forEach((([a, s]) => s.partners.forEach(((n, i) => {
    const r = n.p + a;
    t.has(r) || (t.add(r), e.push({
     k: "xfer",
     id: a,
     i: i,
     t: n.p,
     s: s.label + (n.a ? " at " + n.a + ":" + n.b : ""),
     f: (n.p + " " + s.label + " " + (n.al || "")).toLowerCase()
    }));
   })))), DESTS.forEach((t => e.push({
    k: "dest",
    id: t.id,
    t: t.name,
    s: "Award flights",
    f: (t.name + " " + t.opts.map((e => PROGS[e.prog].name)).join(" ")).toLowerCase()
   }))), e;
  }().filter((e => i.every((t => e.f.includes(t))))).sort(((e, a) => (e.f.startsWith(t) ? 0 : 1) - (a.f.startsWith(t) ? 0 : 1))).slice(0, 8), o = {
   card: "Card",
   cat: "Spend",
   xfer: "Transfer",
   dest: "Flights"
  };
  a.innerHTML = r.length ? r.map((e => `<button type="button" data-qk="${e.k}" data-qid="${l(e.id)}" data-qi="${e.i ?? ""}">${"card" === e.k ? `<span class="q-ic sw${CI.has(e.c.id) ? " img" : ""}" style="--a:${e.c.a};--b:${e.c.b}${CI.has(e.c.id) ? ";--ci:url(" + CIU(e.c.id) + ")" : ""}" aria-hidden="true"></span>` : `<span class="q-ic">${M("cat" === e.k ? e.id : "dest" === e.k ? "flights" : "swap")}</span>`}<span style="min-width:0"><b>${l(e.t)}</b><small>${l(e.s)}</small></span><span class="q-k">${o[e.k]}</span></button>`)).join("") : '<div class="q-none">Nothing matches. Try a bank, a card, a category or an airline.</div>', 
  a.hidden = !1, n.removeAttribute("aria-expanded");
 }
 const Na = [ "HDFC", "ICICI", "Axis", "HSBC", "Amex", "SBI", "IDFC FIRST", "AU", "YES", "IndusInd", "Federal", "RBL", "Kotak", "Standard Chartered", "BOBCARD", "Kiwi" ];
 function Da() {
  const e = [ ...new Set(p.map((e => e.bank))) ];
  return Na.filter((t => e.includes(t))).concat(e.filter((e => !Na.includes(e))));
 }
 const Ha = e => p.filter((t => t.bank === e && (!t.retired || k.held.includes(t.id)))).sort(((e, t) => !!e.directoryOnly - !!t.directoryOnly || ("paused" === e.status) - ("paused" === t.status) || (t.fee || 0) - (e.fee || 0))), za = [ "HDFC", "ICICI", "Axis", "HSBC", "Amex" ];
 // Phase 2 (F-20): the same tile as the bank lists, for the popular row
 const cTile = e => `<div class="ctile" data-find="${l((e.name + " " + e.short + " " + e.bank).toLowerCase())}"><button class="tg" type="button" data-held="${e.id}" aria-pressed="${k.held.includes(e.id)}" aria-label="${l(e.name)}">${D(e, "paused" === e.status ? "Closed" : "")}</button><span class="ck" aria-hidden="true">${M("check")}</span><div class="meta"><div><b>${l(e.short)}</b><small>${l(Va(e))}</small>${upiTag(e)}</div><button class="info" type="button" data-card="${e.id}" aria-label="About ${l(e.name)}">${M("info")}</button></div></div>`;
 const Ga = () => k.held.length ? k.held.length + (1 === k.held.length ? " card in your wallet" : " cards in your wallet") : "No cards yet";
 function qa() {
  const e = k.held.filter((e => u[e]));
  return e.length ? e.map((e => `<div class="ws-card">${D(u[e])}<span class="ws-n">${l(u[e].short)}</span><button class="rm" type="button" data-held="${e}" aria-label="Remove ${l(u[e].name)}">${M("close")}</button></div>`)).join("") : '<div class="ws-empty ws-one"><span class="small">No cards yet. Search below or tap a popular card.</span></div>';
 }
 const Va = e => e.fee ? "₹" + o(e.fee) + (e.relWaived ? " · free with relationship" : e.waiver ? " · free at " + i(e.waiver) : "") : "No annual fee", Ua = [ [ "work", "How do you earn?", [ [ "sal", "Salaried, private company" ], [ "gov", "Salaried, government" ], [ "self", "Self-employed or professional" ], [ "biz", "Own business with GST" ], [ "stu", "Student" ], [ "ret", "Retired or no regular income" ] ] ], [ "inc", "Your income a year", [ [ "0", "Under ₹3 lakh" ], [ "3", "₹3–6 lakh" ], [ "6", "₹6–12 lakh" ], [ "12", "₹12–18 lakh" ], [ "18", "₹18–24 lakh" ], [ "24", "₹24–36 lakh" ], [ "36", "₹36–60 lakh" ], [ "60", "Over ₹60 lakh" ] ], "Take-home pay × 12 if salaried, or the income in your tax return" ], [ "city", "Where do you live?", null, "Some banks issue cards only in certain cities" ], [ "score", "Your credit score (CIBIL)", [ [ "750", "750 or more" ], [ "700", "700–749" ], [ "650", "650–699" ], [ "lt650", "Below 650" ], [ "new", "No credit history yet" ], [ "unk", "I don't know" ] ], "Free to check once a year on cibil.com. We never ask for your PAN" ], [ "rel", "Money you keep with one bank", [ [ "0", "Under ₹10 lakh" ], [ "10", "₹10–30 lakh" ], [ "30", "₹30–50 lakh" ], [ "50", "Over ₹50 lakh" ] ], "Savings, fixed deposits and investments held through that bank" ] ], Wa = {
  0: 3,
  3: 6,
  6: 12,
  12: 18,
  18: 24,
  24: 36,
  36: 60,
  60: 1e9
 }, Ya = (e, t) => e >= t ? "yes" : Wa[e] > t ? "maybe" : "no", Ka = [ {
  id: "infinia",
  bank: "HDFC",
  gate: "hdfc",
  invite: !0,
  inc: {
   sal: 60,
   gov: 42,
   self: 60,
   biz: 60
  },
  need: "Invite only. Reported in 2026: take-home over ₹5 lakh a month (₹3.5 lakh in government jobs) or ₹60 lakh in tax returns"
 }, {
  id: "dcb",
  bank: "HDFC",
  gate: "hdfc",
  inc: {
   sal: 30,
   gov: 21,
   self: 30,
   biz: 30
  },
  need: "Take-home over ₹2.5 lakh a month (₹1.75 lakh in government jobs), or tax-return income over ₹30 lakh a year"
 }, {
  id: "epm",
  bank: "ICICI",
  gate: "icici",
  invite: !0,
  inc: {
   sal: 60,
   gov: 60,
   self: 60,
   biz: 60
  },
  rel: 50,
  need: "Invite only. Reported in 2026: take-home around ₹5 lakh a month (your salary can be with any bank), or ICICI Wealth (₹50 lakh with ICICI). Reported figures vary, so check with ICICI"
 }, {
  id: "premier",
  bank: "HSBC",
  gate: "hsbcPremier",
  rel: 50,
  salM: 36,
  need: "Needs HSBC Premier banking: ₹50 lakh with HSBC, or ₹3 lakh monthly salary credited to HSBC"
 }, {
  id: "m4b",
  bank: "Axis",
  gate: "axisBurgundy",
  rel: 30,
  rel2: 10,
  salM: 36,
  need: "Needs Axis Burgundy banking: ₹30 lakh with Axis, ₹10 lakh average balance, or over ₹3 lakh monthly salary credited to Axis"
 }, {
  id: "burgprivate",
  bank: "Axis",
  gate: "axisBurgPvt",
  rel: 500,
  salM: 120,
  need: "Needs Axis Burgundy Private banking: ₹5 crore relationship value with Axis, or ₹10 lakh monthly salary credited there"
 }, {
  id: "magnus",
  bank: "Axis",
  inc: {
   sal: 24,
   gov: 24,
   self: 24,
   biz: 24
  },
  need: "₹24 lakh a year (take-home salary or tax-return income)"
 }, {
  id: "regalia",
  bank: "HDFC",
  inc: {
   sal: 18,
   gov: 12,
   self: 18,
   biz: 18
  },
  need: "Over ₹1.5 lakh a month (₹1 lakh in government jobs), or tax-return income over ₹18 lakh a year"
 }, {
  id: "atlas",
  bank: "Axis",
  inc: {
   sal: 12,
   gov: 12,
   self: 15,
   biz: 15
  },
  need: "₹12 lakh a year if salaried, ₹15 lakh if self-employed"
 }, {
  id: "pioneerheritage",
  bank: "IndusInd",
  gate: "indusPioneer",
  rel: 30,
  rel2: 10,
  need: "Needs IndusInd Pioneer banking: ₹10 lakh average balance, or ₹30 lakh with IndusInd"
 }, {
  id: "bizblack",
  bank: "HDFC",
  gate: "business",
  biz: !0,
  need: "Needs a GST-registered business"
 } ], Ja = {
  yes: [ "Likely", "good" ],
  maybe: [ "Borderline", "warn" ],
  bank: [ "Possible with", "ink" ],
  invite: [ "Ask for an invite", "ink" ],
  no: [ "Not yet", "" ]
 };
 function Qa(e) {
  const t = k.elig || {}, a = t.work, s = "" === t.inc || null == t.inc ? null : +t.inc, n = "" === t.rel || null == t.rel ? null : +t.rel;
  if (e.biz) return "biz" === a ? "yes" : "no";
  let i = "no";
  const r = {
   no: 0,
   maybe: 1,
   bank: 2,
   invite: 2,
   yes: 3
  }, o = e => {
   r[e] > r[i] && (i = e);
  };
  return e.inc && null != s && a && o(Ya(s, e.inc[a])), null != e.rel && null != n && (n >= e.rel ? o("bank") : null != e.rel2 && n >= e.rel2 && o("maybe")), 
  e.salM && null != s && ("sal" === a || "gov" === a) && s >= e.salM && o("bank"), 
  !e.invite || "yes" !== i && "bank" !== i || (i = "invite"), e.invite && "maybe" === i && (i = "maybe"), 
  u[e.id] && pfNo(u[e.id]) && (i = "no"), i;
 }
 const Za = () => {
  const e = k.elig || {};
  return !(!e.work || "" === e.inc || "" === e.rel);
 };
 function Xa() {
  const e = Ka.filter((e => u[e.id])).map((e => ({
   e: e,
   c: u[e.id],
   st: Qa(e)
  }))), t = {
   yes: 0,
   invite: 1,
   bank: 2,
   maybe: 3,
   no: 4
  };
  return e.sort(((e, a) => t[e.st] - t[a.st])), `<ul class="elig-l">${e.map((({e: e, c: t, st: a}) => {
   const [s, n] = Ja[a];
   return `<li><div class="elig-h"><button type="button" class="linkbtn" data-card="${t.id}">${l(t.name)}</button><span class="tag ${n}">${l("bank" === a ? s + " " + e.bank : s)}</span></div><p class="small" style="margin:2px 0 0">${l(e.need)}.</p>${pfWhy(t, 1)}${e.gate ? `<div class="switch sm"><div class="t">Show in my suggestions</div><button class="tog" type="button" role="switch" data-egate="${e.gate}" aria-checked="${!!k.gates[e.gate]}" aria-label="Show ${l(t.short)} in my suggestions"></button></div>` : ""}</li>`;
  })).join("")}</ul>\n    <p class="small" style="margin:8px 0 0">Cards you are likely to get are switched on from your answers. Cards that need a banking relationship are switched on for the ones that add most: one paid for by the money you keep with one bank, one by your salary credit. Switch any off if you would not move money or salary.</p><p class="small" style="margin:8px 0 0">These are estimates from the banks' published rules (checked November 2026). They are not an approval: the bank decides, and also looks at your credit score, existing cards and other loans.</p>${fitAll()}`;
 }
 function es() {
  k.eligSeen = 1, S(), e("#secIn").innerHTML = gt("secT", "Which cards can I get?", "Five quick questions, all optional. Nothing is shared with any bank.") + `<div id="eligBody">${function() {
   const e = k.elig || {};
   return Ua.map((([t, a, s, n]) => `<fieldset class="eq"><legend>${l(a)}</legend>${n ? `<p class="small" style="margin:0 0 8px">${l(n)}</p>` : ""}${s ? `<div class="chips">${s.map((([a, s]) => `<button class="chip" type="button" data-elig="${t}:${a}" aria-pressed="${String(e[t]) === a}">${l(s)}</button>`)).join("")}</div>` : citySel("eqCity")}</fieldset>`)).join("");
  }()}<div id="eligRes" aria-live="polite">${Za() ? Xa() : '<p class="small">Answer how you earn, your income and the money you keep with one bank to see the premium cards. Every answer also narrows your suggestions.</p>' + fitAll()}</div></div>`, 
  vt("secDlg"), track("elig_open");
 }
 function ts() {
  K.cards = !1;
  const t = e("#v-cards"), a = k.bank || "All", i = [ "All" ].concat(za, [ "Others" ]).map((e => `<button class="chip" type="button" data-bankf="${e}" aria-pressed="${a === e}">${e}</button>`)).join(""), r = k.cSort || "bank";
  let o = null;
  if ("value" === r && V) {
   const e = ENG.scorer(k, V.M);
   o = {}, CARDS.forEach((t => {
    o[t.id] = e([ t.id ]);
   }));
  }
  const c = "bank" === r ? null : p.filter((e => !e.directoryOnly && (!e.retired || k.held.includes(e.id)))).slice().sort("value" === r ? (e, t) => (o[t.id] || 0) - (o[e.id] || 0) : (e, t) => (e.fee || 0) - (t.fee || 0) || e.name.localeCompare(t.name)), d = c ? `<div class="cgroup" data-bank="*"><h2 class="bank-h">${"value" === r ? "Best for your spend first (each card on its own, after fees)" : "Lowest annual fee first"}</h2><div class="ctiles">${c.map((e => `<div class="ctile${e.directoryOnly ? " catalogue-only" : ""}" data-tags="${cl(e)}" data-find="${l((e.name + " " + e.short + " " + e.bank).toLowerCase())}"><button class="tg" type="button" ${e.directoryOnly ? 'disabled aria-disabled="true"' : `data-held="${e.id}" aria-pressed="${k.held.includes(e.id)}"`} aria-label="${l(e.name)}${e.directoryOnly ? ", catalogue listing only, not scored" : ""}">${D(e, e.directoryOnly ? "Not scored" : "paused" === e.status ? "Closed" : "")}</button><span class="ck" aria-hidden="true">${M("check")}</span><div class="meta"><div><b>${l(e.short)}</b>${"paused" === e.status ? '<span class="tag warn">Closed to new applicants</span>' : ""}<small>${l(Va(e))}</small>${upiTag(e)}${o ? `<small class="tv num">${n(o[e.id] || 0)} a year on your spend</small>` : ""}</div><button class="info" type="button" data-card="${e.id}" aria-label="About ${l(e.name)}">${M("info")}</button></div>${e.directoryOnly ? "" : `<button class="cmpk" type="button" data-cmpadd="${e.id}" aria-pressed="${(k.cmp || []).includes(e.id)}">Compare</button>`}</div>`)).join("")}</div></div>` : Da().map((e => `<div class="cgroup" data-bank="${l(e)}"><h2 class="bank-h">${l(e)}</h2><div class="ctiles">${Ha(e).map((e => `<div class="ctile${e.directoryOnly ? " catalogue-only" : ""}" data-tags="${cl(e)}" data-find="${l((e.name + " " + e.short + " " + e.bank).toLowerCase())}"><button class="tg" type="button" ${e.directoryOnly ? 'disabled aria-disabled="true"' : `data-held="${e.id}" aria-pressed="${k.held.includes(e.id)}"`} aria-label="${l(e.name)}${e.directoryOnly ? ", catalogue listing only, not scored" : ""}">${D(e, e.directoryOnly ? "Not scored" : "paused" === e.status ? "Closed" : "")}</button><span class="ck" aria-hidden="true">${M("check")}</span><div class="meta"><div><b>${l(e.short)}</b>${"paused" === e.status ? '<span class="tag warn">Closed to new applicants</span>' : ""}<small>${l(Va(e))}</small>${upiTag(e)}</div><button class="info" type="button" data-card="${e.id}" aria-label="About ${l(e.name)}">${M("info")}</button></div>${e.directoryOnly ? "" : `<button class="cmpk" type="button" data-cmpadd="${e.id}" aria-pressed="${(k.cmp || []).includes(e.id)}">Compare</button>`}</div>`)).join("")}</div></div>`)).join("");
  t.innerHTML = `\n  <div class="vhd">\n    <div class="vhd-t"><h1 class="title" id="t-cards">Which cards do you have?</h1><p class="lede">${k.held.length ? k.held.length + (1 === k.held.length ? " card" : " cards") + " in your wallet. Add or remove below." : "Tap the cards you hold."}</p></div>\n    <div class="vhd-r"><span class="modeslot"></span><button class="avatar" type="button" data-settings aria-label="Settings: account, settings and shortcuts"></button></div>\n  </div>\n  <div class="wallet-strip${k.held.length ? "" : " empty"}" id="wStrip" aria-label="Your wallet">${qa()}</div>${wFee()}\n  ${function() {
   const e = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && e.fee && !e.relWaived));
   return e.length ? `<details class="sheet ltf-s"><summary class="ltf-sum">Any of these lifetime free?</summary><p class="sub" style="margin:8px 0">Tap a card to leave its fee out.</p>\n    <div class="chips">${e.map((e => `<button class="chip ltf-c" type="button" role="switch" data-ltf-card="${e.id}" aria-checked="${!!k.ltf[e.id]}">${M("check")}${l(e.short)}<small>${k.ltf[e.id] ? "free" : s(1.18 * e.fee)}</small></button>`)).join("")}</div></details>` : "";
  }()}\n  <h2 class="h3 add-h">${k.held.length ? "Add a card" : "Find your cards"}</h2>\n  <div class="search">${M("search", "s-ic")}<input id="cardFind" type="search" placeholder="Find a card or bank" aria-label="Find a card or bank" autocomplete="off" spellcheck="false" value="${l(k.find || "")}"></div>\n  ${k.held.length || (k.find || "").trim() ? "" : `<div class="cgroup cpop" data-bank="*pop"><h2 class="bank-h">Popular cards</h2><div class="ctiles">${wzPop().slice(0, 8).map(cTile).join("")}</div></div>`}\n  <details class="cat-all" id="catAll" ${k.held.length && !(k.find || "").trim() ? "" : "open"}><summary>Browse all ${CARDS.length} cards by bank</summary>\n  <div class="chips scroll" role="group" aria-label="Filter by bank">${i}</div>\n  <div class="chips scroll" role="group" aria-label="Filter by what you want">${ll.map((([e, t]) => `<button class="chip" type="button" data-usef="${e}" aria-pressed="${k.useF === e}">${l(t)}</button>`)).join("")}</div>\n  <div class="between" style="flex-wrap:wrap;gap:8px"><label class="small" for="cSort">Sort cards</label><select class="inp sm" id="cSort" data-csort style="max-width:260px"><option value="bank" ${"bank" === r ? "selected" : ""}>By bank</option><option value="value" ${"value" === r ? "selected" : ""}>Best for my spend</option><option value="fee" ${"fee" === r ? "selected" : ""}>Lowest fee</option></select></div>\n  <div id="cardGroups">${d}</div>\n  <p class="empty" id="cardNone" hidden>No card matches that search.</p></details>\n  ${rpAsk()}${cdBox()}\n  ${k.held.some((x => u[x])) ? `<button class="sheet pk-more pk-go" type="button" data-go="travel" data-gosub="benefits"><b>What your cards include</b> <span class="small" style="font-weight:400">lounges, insurance and other benefits</span></button>` : ""}\n  ${ls() > 0 && (k.cmp || []).length >= 2 ? `<p style="margin:0"><button class="btn ghost sm" type="button" data-go="plan" data-gosub="compare" id="cmpGo">Compare ${k.cmp.length} cards</button></p>` : ""}\n  ${ls() <= 0 ? `<div class="dock" id="cDock"${k.held.length ? "" : " hidden"}><div class="dk"><b id="dkN">${l(Ga())}</b>Next, enter what you spend</div>${(k.cmp || []).length >= 2 ? `<button class="btn ghost sm" type="button" data-go="plan" data-gosub="compare" id="cmpGo">Compare ${k.cmp.length}</button>` : ""}${ls() <= 0 ? '<a class="btn sm" href="#spends">Next: spending</a>' : ""}</div>` : ""}\n  ${rightsBox()}`, 
  Fa(t), ss();
 }
 document.addEventListener("click", (a => {
  if (a.target.closest("[data-eligopen]")) return void es();
  const s = a.target.closest("[data-elig]");
  if (s) {
   const [a, n] = s.dataset.elig.split(":");
   k.elig = Object.assign({
    work: "",
    inc: "",
    rel: ""
   }, k.elig, {
    [a]: n
   }), S(), t(`[data-elig^="${a}:"]`).forEach((e => e.setAttribute("aria-pressed", String(e === s))));
   const i = e("#eligRes");
   return i && (i.innerHTML = Za() ? Xa() : '<p class="small">Answer how you earn, your income and the money you keep with one bank to see the premium cards. Every answer also narrows your suggestions.</p>' + fitAll()), 
   void profChanged();
  }
  const n = a.target.closest("[data-egate]");
  if (n) {
   const e = n.dataset.egate;
   k.gates[e] = !k.gates[e], k.gateUser = Object.assign({}, k.gateUser, {
    [e]: k.gates[e]
   }), t(`[data-egate="${e}"],[data-gate="${e}"]`).forEach((t => t.setAttribute("aria-checked", String(!!k.gates[e])))), 
   Ae.clear(), Me = "", Ee(), K.spends = !0, K.cards = !0, S(), rs();
  }
 }));
 let as = null;
 let cgAll = !1;
 document.addEventListener("click", (e => {
  e.target.closest && e.target.closest("[data-cgall]") && (cgAll = !0, ss());
 }));
 function ss() {
  const a = (k.find || "").trim().toLowerCase(), s = k.bank || "All", n = e("#catAll");
  n && a && (n.open = !0);
  const i = a ? Ti(a) : null;
  as = i ? new Set(i.map((e => (e.name + " " + e.short + " " + e.bank).toLowerCase()))) : null;
  let r = !1;
  // Release G2: without a search, a long list shows its first 24 cards and a button for the rest
  const PG = a || cgAll ? 1 / 0 : 24;
  let T = 0, ov = 0;
  t("#cardGroups .cgroup").forEach((e => {
   const n = e.dataset.bank, i = "*" === n || "All" === s || ("Others" === s ? !za.includes(n) : n === s);
   let o = 0;
   t(".ctile", e).forEach((e => {
    "*" === n && e.dataset.find.split(" ").pop();
    const t = ("*" !== n || "All" === s || ("Others" === s ? !za.some((t => e.dataset.find.endsWith(t.toLowerCase()))) : e.dataset.find.endsWith(s.toLowerCase()))) && i && (!a || (as ? as.has(e.dataset.find) : e.dataset.find.includes(a))) && (!k.useF || (" " + e.dataset.tags + " ").includes(" " + k.useF + " "));
    t && T >= PG ? (e.hidden = !0, ov++) : (e.hidden = !t, t && (o++, T++));
   })), e.hidden = !o, o && (r = !0);
  }));
  const cg = e("#cardGroups");
  let mb = cg && cg.parentNode.querySelector(".cg-more");
  cg && (ov ? (mb || (cg.insertAdjacentHTML("afterend", '<button type="button" class="btn ghost sm cg-more" data-cgall style="margin-top:10px"></button>'), mb = cg.parentNode.querySelector(".cg-more")), 
  mb.textContent = "Show all " + (T + ov) + " cards", mb.hidden = !1) : mb && (mb.hidden = !0));
  const o = e("#cardNone");
  o && (o.hidden = r);
 }
 const curNm = c => CUR[c].label.replace(/ at \d+:\d+$/, "").replace(/ \(.*\)$/, "");
 // 14 Dec: two currencies with the same name (HDFC points on Infinia and on Regalia Gold) carry the first card name
 const curNm2 = (c, all) => { const n = curNm(c); return (all || []).some((x => x !== c && curNm(x) === n)) ? n + " · " + String(CUR[c].who || "").split(",")[0].trim() : n; };
 function ptsAddCard(a) {
  if (!k.held.length) return '<div class="sheet act-c"><div><b>Start with your cards</b><small>Add the cards you hold to see your points and the best ways to use them.</small></div><a class="btn" href="#cards">Add my cards</a></div>';
  if (!a.length || a.some((c => +k.bal[c] > 0))) return "";
  const nm = a.slice(0, 3).map((c => curNm2(c, a))).join(", ") + (a.length > 3 ? " and more" : "");
  return `<div class="sheet act-c"><div><b>Add your points</b><small>Enter what you hold on ${l(nm)} to see what it is worth and where it goes furthest.</small></div><button class="btn" type="button" data-ptsadd>Add points</button></div>`;
 }
 function ptsAddSheet() {
  const a = gn();
  e("#uxIn").innerHTML = gt("uxT", "Add your points", "From your card app or statement. A rough number is fine.") + `<div class="pa-l">${a.map((c => `<label class="pa-r" for="pa-${c}"><span><b>${l(curNm(c))}</b><small>${l(CUR[c].who || "")}</small></span><span class="money"><span aria-hidden="true">#</span><input id="pa-${c}" data-balq="${c}" inputmode="numeric" autocomplete="off" placeholder="0" value="${+k.bal[c] ? o(+k.bal[c]) : ""}"></span></label>`)).join("")}</div><button class="btn pa-done" type="button" data-close data-ptsdone>Done</button>`, vt("uxDlg");
  const f = e("#uxIn [data-balq]");
  f && setTimeout((() => f.focus()), 60);
 }
 document.addEventListener("click", (a => {
  if (a.target.closest("[data-ptsadd]")) return ptsAddSheet(), void track("points_add_open");
  if (a.target.closest("[data-ptsdone]")) {
   const n = gn().filter((c => +k.bal[c] > 0)).length;
   S(), e("#ptsOut") && Ln(), n && vbToast(n + (1 === n ? " balance saved" : " balances saved"));
  }
 })), document.addEventListener("input", (a => {
  const c = a.target.closest && a.target.closest("[data-balq]");
  c && (k.bal[c.dataset.balq] = v(c.value), S());
 }));
 /* Overlays: toast (confirm an action, with Undo), centred modal (decisions that matter), popover (short detail pinned to what was tapped) */
 let vtT = null;
 function vbToast(msg, undo) {
  let el = document.getElementById("vbToast");
  el || (el = document.createElement("div"), el.id = "vbToast", el.className = "vtoast", el.setAttribute("role", "status"), el.setAttribute("aria-live", "polite"), document.body.appendChild(el));
  el.innerHTML = `<span class="vtoast-m">${l(msg)}</span>${undo ? '<button type="button" class="vtoast-u">Undo</button>' : ""}`;
  const b = el.querySelector(".vtoast-u");
  b && (b.onclick = () => { el.classList.remove("on"), clearTimeout(vtT); try { undo(); } catch (x) {} });
  el.classList.remove("on"), void el.offsetWidth, el.classList.add("on"), clearTimeout(vtT), navigator.userActivation && navigator.userActivation.isActive && vmBuzz(8);
  const hide = () => { vtT = setTimeout((() => { el.classList.remove("on"), setTimeout((() => { el.classList.contains("on") || (el.innerHTML = ""); }), 600); }), undo ? 6e3 : 3500); };
  el.onmouseenter = () => clearTimeout(vtT), el.onmouseleave = hide, el.onfocusin = () => clearTimeout(vtT), el.onfocusout = hide, hide();
 }
 function vbConfirm(o) {
  const d = document.getElementById("cfmDlg"), b = document.getElementById("cfmIn");
  if (!d || !b) return void (o.onYes && o.onYes());
  b.innerHTML = `<div class="cfm-ic${o.danger ? " neg" : ""}" aria-hidden="true">${o.danger ? "!" : "?"}</div><h2 id="cfmT">${l(o.title)}</h2>${o.body ? `<p class="cfm-b">${l(o.body)}</p>` : ""}<div class="cfm-a"><button type="button" class="btn ghost" data-close data-autofocus>${l(o.no || "Keep")}</button><button type="button" class="btn${o.danger ? " danger" : ""}" data-cfm-yes ${o.attr || ""}>${l(o.yes || "Yes")}</button></div>`;
  b.querySelector("[data-cfm-yes]").onclick = () => { yt(d), o.onYes && o.onYes(); };
  vt("cfmDlg");
 }
 let popA = null;
 function vbPopClose() {
  const p = document.getElementById("vbPop");
  p && (p.hidden = !0), popA && (popA.setAttribute("aria-expanded", "false"), popA = null);
 }
 function vbPop(a) {
  if (popA === a) return void vbPopClose();
  vbPopClose();
  let p = document.getElementById("vbPop");
  p || (p = document.createElement("div"), p.id = "vbPop", p.className = "vpop", p.setAttribute("role", "note"), document.body.appendChild(p));
  p.innerHTML = `<span class="vpop-ar" aria-hidden="true"></span>${l(a.dataset.pop)}`, p.hidden = !1;
  const r = a.getBoundingClientRect(), w = Math.min(280, window.innerWidth - 24);
  p.style.width = w + "px";
  const x = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)), h = p.offsetHeight, up = r.bottom + h + 14 > window.innerHeight && r.top > h + 14;
  p.style.left = x + "px", p.style.top = (up ? r.top - h - 10 : r.bottom + 10) + "px", p.classList.toggle("up", up);
  p.querySelector(".vpop-ar").style.left = Math.max(12, Math.min(w - 12, r.left + r.width / 2 - x)) + "px";
  a.setAttribute("aria-expanded", "true"), popA = a;
 }
 document.addEventListener("click", (e => {
  const a = e.target.closest("[data-pop]");
  if (a) return e.preventDefault(), void vbPop(a);
  popA && !e.target.closest("#vbPop") && vbPopClose();
 })), document.addEventListener("keydown", (e => { "Escape" === e.key && popA && vbPopClose(); })), window.addEventListener("scroll", (() => popA && vbPopClose()), { passive: !0, capture: !0 }), window.addEventListener("resize", (() => popA && vbPopClose()));
 const popI = (t, n) => t ? `<button type="button" class="pop-i2" data-pop="${l(t)}" aria-expanded="false" aria-label="What counts as ${l(n)}">i</button>` : "";
 function ns(a, quiet) {
  if (!u[a] || u[a].directoryOnly) return;
  if (!quiet) {
   const had = k.held.includes(a), pk = Object.assign({}, k.pick);
   setTimeout((() => vbToast((had ? "Removed " : "Added ") + (u[a].short || u[a].name), (() => { ns(a, 1), had && (k.pick = pk), K.home = K.spends = !0, S(), zt && zt(); }))), 0);
  }
  k.sample && (sampleOff(), exSync());
  k.held = k.held.includes(a) ? k.held.filter((e => e !== a)) : k.held.concat(a), 
  k.sample = 0;
  for (const e in k.pick) k.pick[e] !== a || k.held.includes(a) || delete k.pick[e];
  t(`[data-held="${a}"].tg`).forEach((e => e.setAttribute("aria-pressed", String(k.held.includes(a)))));
  const s = e("#wStrip");
  s && (s.innerHTML = qa(), s.classList.toggle("empty", !k.held.length));
  // 10 Dec (outside report): on My cards the plan is not recomputed after each tap, so the header kept the old count and
  // the fee panel vanished. Now the count updates at once, the panel waits, and the plan refreshes after a pause.
  const ld = e("#v-cards .vhd .lede");
  ld && (ld.textContent = k.held.length ? k.held.length + (1 === k.held.length ? " card" : " cards") + " in your wallet. Add or remove below." : "Tap the cards you hold.");
  feeBusyAt = Date.now();
  const wf = e("#wFee"), wh = wFee();
  wf && (wh ? wf.outerHTML = wh : (wf.classList.add("wfee-wait"), wf.setAttribute("aria-busy", "true")));
  clearTimeout(nsT), nsT = setTimeout((() => {
   const go = (n) => "cards" === tt && ue((() => {
    if ("cards" !== tt) return;
    const y = window.scrollY;
    ts(), window.scrollTo(0, y);
    // 10 Dec (report H): if the refresh did not bring numbers for the new set (a slow or refused search), try once more
    n && !feeCur() && feeWait() && setTimeout((() => go(0)), 2500);
    if (!n && !feeCur()) {
     feeBusyAt = 0;
     const w = e("#wFee");
     w && (w.outerHTML = wFee());
    }
   }), !0);
   go(1);
  }), 1200);
  const cb = e("#cdBox");
  cb && (cb.outerHTML = cdBox()), K.country = !0;
  const n = e("#dkN"), cd = e("#cDock");
  n && (n.textContent = Ga()), cd && (cd.hidden = !k.held.length);
  const i = e("#tbN");
  i && (i.hidden = !k.held.length, i.textContent = k.held.length), Ee(), K.spends = !0, 
  K.home = !0, S(), rs();
 }
 let is = !1;
 let nsT = 0, feeBusyAt = 0;
 function rs() {
  const t = e("#wizDlg");
  "cards" === tt || t && t.open ? is = !0 : he();
 }
 function os(e) {
  return CATS.filter((t => t.g === e)).reduce(((e, t) => e + fe(t.id)), 0);
 }
 function ls() {
  return CATS.reduce(((e, t) => e + fe(t.id)), 0);
 }
 const cs = () => !k.preset && ls() > 0;
 let ds = null;
 function ps(t, a) {
  cs() ? (ds = () => {
   const s = {
    spend: Object.assign({}, k.spend),
    preset: k.preset
   };
   a(), function(t, a) {
    let s = e("#undoT");
    s || (s = document.createElement("div"), s.id = "undoT", s.className = "undo-t", 
    s.setAttribute("role", "status"), document.body.appendChild(s));
    s.innerHTML = `<span>${l(t)}</span><button class="linkbtn" type="button">Undo</button>`, 
    s.hidden = !1, clearTimeout(s._h), s._h = setTimeout((() => {
     s.hidden = !0;
    }), 9e3), s.querySelector("button").onclick = () => {
     s.hidden = !0, a();
    };
   }(`${t} applied.`, (() => {
    k.spend = s.spend, k.preset = s.preset, k.acc.v = null, Ee();
    for (const e in K) K[e] = !0;
    S(), ue();
   }));
  }, e("#guardIn").innerHTML = gt("guardT", "Replace your own numbers?", "") + `<p class="p" style="margin:0 0 8px">You have entered your own spends, <b>${s(ls())} a month</b>. The <b>${l(t)}</b> profile would replace all of them with typical figures.</p>\n     <p class="small" style="margin:0 0 16px">Most people keep their own numbers. A profile is only a starting point.</p>\n     <div class="stack" style="gap:12px"><button class="btn" type="button" data-close data-autofocus>Keep my numbers</button><button class="btn ghost" type="button" data-guard-ok>Replace with the profile</button></div>`, 
  vt("guardDlg")) : a();
 }
 document.addEventListener("click", (t => {
  if (!t.target.closest("[data-guard-ok]")) return;
  yt(e("#guardDlg"));
  const a = ds;
  ds = null, a && a();
 }));
 const us = {
  cat: "otherbig",
  amount: 1e5,
  surcharge: 0,
  surchargeGst: !0,
  eligibility: "unknown",
  emi: !1,
  pump: "hpcl",
  jewelBrand: "unknown",
  invalid: !1
 };
 function bpCross(c, amt, earns) {
  const r = { v: 0, t: [], held: !1 };
  if (!earns || !(amt > 0)) return r;
  const p = typeof V !== "undefined" && V && V.current && V.current.per ? V.current.per.find((x => x.c.id === c.id)) : null, y = p ? +p.yrSpend || 0 : 0, pv = "cash" === c.cur ? 1 : +(k.pv && k.pv[c.cur]) || (CUR[c.cur] && CUR[c.cur].simple) || 0;
  r.held = !!p;
  // same rules as the yearly totals: renewal points given up, "more than" waivers, chain-stay milestones
  const x = ENG.crossing(k, c, y, amt);
  return r.v = Math.round(x.v), r.t = x.t, r;
 }
 function hs() {
  if (us.invalid) return '<p class="sp-tip lose" role="alert">That amount or fee was rejected. Enter zero or a positive number within the allowed range.</p>';
  const e = +us.amount || 0;
  if (!(e > 0)) return '<p class="small">Enter a positive purchase amount to compare eligible cards.</p>';
  const t = e * (+us.surcharge || 0) / 100 * (us.surchargeGst ? 1.18 : 1);
  if (us.emi || "excluded" === us.eligibility) return `<p class="sp-tip lose">Estimated reward: ₹0. This view treats EMI or a known-excluded purchase as ineligible. Merchant-specific terms can differ.</p><p class="small">Purchase fee shown separately: ${s(t)}${us.surchargeGst ? " including 18% GST on the entered fee" : ""}.</p>`;
  const a = Object.fromEntries(CATS.map((e => [ e.id, 0 ])));
  a[us.cat] = e;
  const i = Object.assign({}, k, {
   spend: a,
   oneOff: !0,
   pump: us.pump,
   jewelBrand: "jewel" === us.cat ? us.jewelBrand : k.jewelBrand
  }), r = CARDS.filter((e => ENG.eligible(i, e))).map((a => {
   const s = ENG.spendPlan(i, {
    [us.cat]: a.id
   }).by[us.cat];
   const bx = bpCross(a, e, s.val > .01);
   return {
    c: a,
    gross: s.val,
    net: s.val - t + bx.v,
    bonus: bx,
    rewarded: Math.max(0, e - s.rem),
    lines: s.lines
   };
  })).filter((e => e.gross > .01)).sort(((e, t) => t.net - e.net)).slice(0, 5), o = "unknown" === us.eligibility || "jewel" === us.cat && "unknown" === us.jewelBrand, c = r.length ? `<div class="mkt bp">${r.map((e => `<div><span><b>${l(e.c.name)}${k.held.includes(e.c.id) ? ' <span class="tag good">In your wallet</span>' : ' <span class="tag">Card to get</span>'}</b><small class="small">${l("cash" === e.c.cur ? "cashback" : CUR[e.c.cur]?.label || "points or restricted value")}${e.rewarded > 0 && e.rewarded < (+us.amount || 0) - 1 ? " · " + s(e.rewarded) + " of it earns" : ""}</small></span><span class="num">${o ? "Up to " : ""}${s(e.gross)}</span><span class="why">${l(e.lines.map((e => e.t.via)).join("; "))}${t > 0 ? `; ${n(e.net)} after the fee` : ""}.</span>${e.bonus.v > 0 ? `<span class="why bp-ms"><b>Also crosses ${l(e.bonus.t.join(" and "))}: +${s(e.bonus.v)}</b>${e.bonus.held ? " on top of what your plan already puts on this card" : ""}</span>` : ""}</div>`)).join("")}</div>` : '<p class="small">No positive reward route is modeled for this purchase type.</p>', d = Te(us.cat);
  const asm = `<p class="small" style="margin:0">${o ? "Eligibility is not confirmed, so each figure is an upper estimate: the reward can be ₹0 if the bank does not count this purchase." : "Assuming the bank counts this purchase."} Uses a fresh monthly pool. Titan SBI assumes its full conservative quarterly cap is unused; Tata Neu assumes the full ₹6 lakh monthly Tanishq spend cap and ₹18 lakh annual eligible allowance remain. Spend milestones and fee waivers the purchase would cross are added, counting what your plan already puts on each card you hold. Refunds, transaction rounding, portal price differences, other categories sharing the same pool and prior cap use are not included.</p><p class="small" style="margin:8px 0 0">Reward is modeled for ${s(e)}. Fee entered: ${s(t)}${us.surchargeGst ? " (GST included)" : ""}. EMI is treated as earning no rewards. Rewards are not cash unless the row says cashback; check the merchant, channel, current cap and redemption terms.</p>`;
  return `${o ? '<p class="small oo-up" data-noclamp>“Up to”: only if the bank counts this purchase. Set Eligibility to Confirmed for a firm figure.</p>' : ""}${c}<details class="vd-f oo-asm"><summary><span>Assumptions</span></summary><div class="vd-fb">${asm}</div></details>${d.length ? `<div class="h4" style="margin-top:16px">Unscored specialist cards</div><div class="mkt">${d.map((e => `<div><span><b>${l(e.name)}</b> ${be(e)}</span><span class="num">—</span><span class="why">${l(e.focus)} <button class="linkbtn" type="button" data-card="${e.id}">Issuer details</button></span></div>`)).join("")}</div>` : ""}${!Object.values(k.spend || {}).some((e => +e > 0)) ? '<div class="note" style="margin-top:12px"><b>Want this for all your monthly spending?</b> Add your cards and rough monthly spends to see the best card for each spend and what your cards earn in a year. <button class="btn" type="button" data-wizard style="margin-top:8px">Find my best cards</button></div>' : ""}`;
 }
 function ms() {
  const t = e("#oneoffResults");
  t && (t.innerHTML = hs());
  const a = e("#oneoffBrandWrap");
  a && (a.hidden = "jewel" !== us.cat);
  const s = e("#oneoffPumpWrap");
  s && (s.hidden = "fuel" !== us.cat);
 }
 function bs() {
  const e = U ? 12 * U.plan.total : 0, t = k.held.length, a = V && V.current && t ? V.current.net : null;
  const pr = V && V.current && V.current.per || [], g1 = pr.reduce(((e, t) => e + (t.earn || 0)), 0), g2 = pr.reduce(((e, t) => e + (t.ms && t.ms.value || 0) + (t.renew || 0)), 0), g3 = pr.reduce(((e, t) => e + (t.fee || 0)), 0);
  return null !== a ? `<div><div class="v num">${s(a)}</div><div class="k">your cards earn a year, after fees (the same figure as Home)</div><p class="small fee-eq" style="margin:4px 0 0">${s(g1)} rewards${g2 > .5 ? " + " + s(g2) + " bonuses and renewal benefits" : ""} − ${s(g3)} annual fees with GST</p></div><div class="m"><b class="num">${i(ls())}</b>a month, ${t + (1 === t ? " card" : " cards")}</div>` : V && V.best && !t ? `<div><div class="v num">${s(V.best.net)}</div><div class="k">the right cards could give you a year, after fees (the same figure as Home)</div><p class="small fee-eq" style="margin:4px 0 0">With ${l((V.best.per || []).map((e => e.c.short)).join(", "))}. Add the cards you hold to see your own figure. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p></div><div class="m"><b class="num">${i(ls())}</b>a month</div>` : `<div><div class="v num">${s(e)}</div><div class="k">estimated rewards a year, before annual fees, transaction fees and redemption costs</div></div><div class="m"><b class="num">${i(ls())}</b>a month, ${t ? t + (1 === t ? " card" : " cards") : "best stack"}</div>`;
 }
 function fs(e) {
  const t = fe(e), a = `<div class="sp-ctl"><label class="mini" for="jewel-brand">What are you buying?</label><select class="inp" id="jewel-brand" data-jewel-brand aria-label="Jewellery merchant or purchase type">${Object.entries(JEWEL_BRANDS).map((([e, t]) => `<option value="${e}" ${k.jewelBrand === e ? "selected" : ""}>${l(t)}</option>`)).join("")}</select><small class="small">Merchant ID, EMI and scheme eligibility can change the reward.</small></div>`;
  if (!U || !U.ids.length) return {
   idle: !0,
   html: "Add your cards to see what this spend earns." + ("jewel" === e ? a : "")
  };
  if (t <= 0) return {
   idle: !0,
   html: "jewel" === e ? a : ""
  };
  const n = U.plan.by[e], i = U.sel[e], o = u[i];
  if (!o) return {
   idle: !0,
   html: ""
  };
  const c = U.best[e] === i, d = !!U.fixed[e], p = k.held.includes(i), m = 12 * n.val;
  let b = "";
  
  d && !c && (b += '<span class="tag">Your pick</span>'), !p && k.held.length && (b += '<span class="tag warn">Not in your wallet</span>');
  let f = "";
  if (d && !c && U.best[e]) {
   const t = 12 * (ENG.spendPlan(k, Object.assign({}, U.sel, {
    [e]: U.best[e]
   })).total - U.plan.total);
   t > 50 && (f = `<p class="sp-tip lose">${l(u[U.best[e]].short)} earns ${s(t)} more a year here. <button class="linkbtn" type="button" data-usebest="${e}">Use it</button></p>`);
  }
  if (!f && k.held.length) {
   const t = Ce(e, 1)[0];
   if (t) {
    const e = 12 * (t.b.val - n.val);
    e >= Math.max(1200, .25 * m) && (f = `<p class="sp-tip up">${l(t.c.short)} would earn <b class="num">+${s(e)}</b> a year here · <button class="linkbtn" type="button" data-card="${t.id}">See it</button></p>`);
   }
  }
  const v = n.val <= .01, y = v ? void 0 !== n.loss ? "intl" === e ? `Abroad, ${l(o.short)} costs ${r(-n.loss)} after its markup. A card with no markup avoids that.` : `Every card here costs more than it earns; ${l(o.short)} loses ${r(-n.loss)}. Pay another way.` : (k.held.length ? "None of your cards" : "No card in the stack") + " earns on this spend." : `${l(Le(o, n))}, ${r(n.rate)} back`;
  let g = "";
  return "fuel" === e && (g = `<div class="sp-ctl"><div class="seg" role="group" aria-label="Fuel pump you use most">${Object.entries(PUMPS).map((([e, t]) => `<button type="button" data-pump="${e}" aria-pressed="${k.pump === e}">${t}</button>`)).join("")}</div></div>`), 
  "jewel" === e && (g = a), "amazon" === e && (g = `<div class="sp-ctl"><span class="mini"><button class="tog" type="button" role="switch" data-prime aria-checked="${!!k.prime}" aria-label="Amazon Prime member"></button>Amazon Prime member</span></div>`), 
  {
   idle: !1,
   html: `\n    <button class="pick" type="button" data-pick="${e}" aria-haspopup="dialog" aria-label="${l(h[e].name)}: paid with ${l(o.name)}. Compare cards">${H(o)}<span class="pk-t"><b>${l(o.short)}</b><small>${l(Be(n))}</small></span>${M("chev")}</button>\n    <div class="sp-val"><b class="num">${n.val < -.01 ? "−" + s(-m) : v ? "₹0" : s(m)}</b> <small>${v ? "a year" : l(r(n.rate)) + " · a year"}</small></div>\n    ${v || b ? `<p class="sp-pts">${y} ${b}</p>` : `<p class="sp-pts vh">${y}</p>`}\n    ${f}${g}`
  };
 }
 // S7 (8 Dec): one-tap big purchases
 const OOCH = [ [ "electronics", 8e4, "Phone ₹80,000" ], [ "electronics", 12e4, "Laptop ₹1.2L" ], [ "jewel", 2e5, "Gold jewellery ₹2L" ], [ "insurance", 4e4, "Insurance ₹40,000" ], [ "education", 15e4, "School fees ₹1.5L" ], [ "flights", 6e4, "Flight tickets ₹60,000" ], [ "car", 5e5, "Car down payment ₹5L" ] ].filter((([c]) => h[c]));
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-oochip]");
  if (!a) return;
  const [n, i] = a.dataset.oochip.split(":");
  us.cat = n, us.amount = +i, us.invalid = !1;
  const r = e("#oneoffCat"), c = e("#oneoffAmt");
  r && (r.value = n), c && (c.value = o(+i), c.setAttribute("aria-invalid", "false")), t.target.closest(".oo-chips").querySelectorAll("[data-oochip]").forEach((e => e.setAttribute("aria-pressed", String(e === a)))), ms();
 }));
 function vs() {
  e("#oneOut").innerHTML = `\n  <div class="sheet oneoff">\n    <h2 class="h3">Compare one large purchase</h2>\n    <div class="chips oo-chips" role="group" aria-label="Common big purchases">${OOCH.map((([c, a, n]) => `<button class="chip" type="button" data-oochip="${c}:${a}" aria-pressed="${us.cat === c && +us.amount === a}">${l(n)}</button>`)).join("")}</div>\n    <div class="oneoff-grid">\n      <label class="mini" for="oneoffCat">What are you buying?<select class="inp" id="oneoffCat" data-oneoff-select="cat">${CATS.map((e => `<option value="${e.id}" ${us.cat === e.id ? "selected" : ""}>${l(e.name)}</option>`)).join("")}</select></label>\n      <label class="mini" for="oneoffAmt">Purchase amount<input class="inp" id="oneoffAmt" data-oneoff="amount" inputmode="numeric" value="${o(us.amount)}" aria-describedby="oneoffHelp"></label>\n      <label class="mini" for="oneoffEligibility">Eligibility<select class="inp" id="oneoffEligibility" data-oneoff-select="eligibility"><option value="unknown" ${"unknown" === us.eligibility ? "selected" : ""}>Not sure (show a range)</option><option value="eligible" ${"eligible" === us.eligibility ? "selected" : ""}>Confirmed eligible</option><option value="excluded" ${"excluded" === us.eligibility ? "selected" : ""}>Known excluded</option></select></label>\n      <label class="mini" id="oneoffBrandWrap" ${"jewel" !== us.cat ? "hidden" : ""} for="oneoffBrand">Jewellery purchase<select class="inp" id="oneoffBrand" data-oneoff-select="jewelBrand">${Object.entries(JEWEL_BRANDS).map((([e, t]) => `<option value="${e}" ${us.jewelBrand === e ? "selected" : ""}>${l(t)}</option>`)).join("")}</select></label>\n      <label class="mini" id="oneoffPumpWrap" ${"fuel" !== us.cat ? "hidden" : ""} for="oneoffPump">Fuel pump<select class="inp" id="oneoffPump" data-oneoff-select="pump">${Object.entries(PUMPS).map((([e, t]) => `<option value="${e}" ${us.pump === e ? "selected" : ""}>${l(t)}</option>`)).join("")}</select></label>\n    </div>\n    <details class="vd-f oo-fee"${+us.surcharge > 0 || us.emi ? " open" : ""}><summary><span>Fee, GST or EMI</span><small>${+us.surcharge > 0 ? us.surcharge + "% fee" : us.emi ? "EMI" : "optional"}</small></summary><div class="vd-fb"><label class="mini" for="oneoffFee">Merchant or card fee %<input class="inp" id="oneoffFee" data-oneoff="surcharge" inputmode="decimal" value="${us.surcharge}" aria-describedby="oneoffHelp"></label><div class="between" style="flex-wrap:wrap;margin-top:12px"><label class="small"><input type="checkbox" data-oneoff-check="surchargeGst" ${us.surchargeGst ? "checked" : ""}> Include 18% GST on the fee</label><label class="small"><input type="checkbox" data-oneoff-check="emi" ${us.emi ? "checked" : ""}> Converted to EMI</label></div><p class="small" id="oneoffHelp" style="margin:8px 0 0">Enter the fee the merchant quotes. EMI is treated as earning no rewards.</p></div></details>\n    ${taxBox()}\n    <div id="oneoffResults" aria-live="polite">${hs()}</div>\n  </div>\n`;
 }
 const SPG = [ [ "m", [ [ "Food and groceries", [ "grocery", "swiggy", "zomato", "dining" ] ], [ "Shopping", [ "amazon", "flipkart", "online", "subscriptions" ] ], [ "Bills", [ "utilities", "telecom", "rent", "ppUtilities" ] ], [ "Getting around and other", [ "fuel", "transport", "rail", "upi", "phonepe", "offline", "medical" ] ] ] ], [ "y", [ [ "Travel", [ "flights", "hotels", "intl" ] ], [ "Big buys", [ "electronics", "samsung", "samsungStore", "jewel", "car", "otherbig" ] ], [ "Yearly bills", [ "insurance", "ppInsurance", "education", "govt" ] ], [ "Business", [ "business" ] ] ] ] ];
 function ys() {
  K.spends = !1, U || Ee();
  const spRows = (x, g) => x[0].map((r => r.h)).join("") + (x[1].length ? `<details class="sp-add" data-g="${l(g)}"${spOpen().has(g) ? " open" : ""}><summary><b>+ ${x[0].length ? "Add another" : "Add spends"}</b><small>${l(x[1].map((r => r.n.split(",")[0])).slice(0, 4).join(", "))}${x[1].length > 4 ? " and " + (x[1].length - 4) + " more" : ""}</small></summary>${x[1].map((r => r.h)).join("")}</details>` : "");
  const t = e("#v-spends"), a = new Set([ "samsung", "samsungStore", "ppInsurance", "ppUtilities", "phonepe", "business", "car", "otherbig" ]), n = (e, yr) => CATS.filter((t => (Array.isArray(e) ? e.includes(t.id) : t.g === e) && (!a.has(t.id) || fe(t.id) > 0))).map((e => {
   const t = fs(e.id);
   return { id: e.id, n: e.name, h: `<div class="sp" id="row-${e.id}"><div class="sp-top"><span class="sp-ic">${N(e.id, P(e.id))}</span><span class="sp-nmw"><label class="sp-nm" for="sp-${e.id}">${l(e.name)}${e.hint && e.hint.length <= 34 ? `<small>${l(e.hint)}</small>` : ""}</label>${e.hint && e.hint.length > 34 ? popI(e.hint, e.name) : ""}</span><div class="money"><span aria-hidden="true">₹</span><input id="sp-${e.id}" data-sp="${e.id}"${yr ? ' data-yr="1"' : ""} inputmode="numeric" autocomplete="off" value="${o(Math.round(fe(e.id) * (yr ? 12 : ke())))}" aria-invalid="${y.has(e.id)}" aria-describedby="out-${e.id}"></div></div><div class="sp-out${t.idle ? " idle" : ""}" id="out-${e.id}">${t.html}</div></div>` };
  })).reduce(((a, r) => (a[fe(r.id) > 0 ? 0 : 1].push(r), a)), [ [], [] ]);
  t.innerHTML = `\n  <div class="vhd">\n    <div class="vhd-t"><h1 class="title" id="t-spends">What do you spend?</h1><p class="lede">Next to each spend: the best card ${k.held.length ? "you have" : "for it"}, and what it gives you in a year.</p><button class="btn sm ghost" type="button" data-ask style="margin-top:12px">${M("chat")} Tell Rupi your spends</button></div>\n    <div class="vhd-r"><span class="modeslot"></span><button class="avatar" type="button" data-settings aria-label="Settings: account, settings and shortcuts"></button></div>\n  </div>\n  <details class="sp-prof" ${ls() > 0 ? "" : "open"}><summary>Fill in a typical profile</summary>\n    <div class="chips-wrap"><div class="chips scroll" role="group" aria-label="Spend profiles" id="presetChips">${Object.entries(PRESETS).map((([e, t]) => `<button class="chip" type="button" data-preset="${e}" aria-pressed="${k.preset === e}" title="${l(t.label)}">${l(t.short || t.label)}</button>`)).join("")}</div><button class="chips-nav l" type="button" data-chscroll="-1" aria-label="Scroll profiles left">${M("chevR")}</button><button class="chips-nav r" type="button" data-chscroll="1" aria-label="Scroll profiles right">${M("chevR")}</button></div>\n  </details>\n${k.held.length ? "" : '<p class="note">No cards yet, so these use a suggested set of cards. <a href="#cards">Add your cards</a></p>'}\n  <div class="between sp-ctl" style="gap:12px">${Se()}${"quick" === k.spMode ? "" : '<button class="linkbtn" type="button" data-spmode="quick">Quick view</button>'}</div>\n  ${"y" === k.per ? '<p class="note warnish" role="status">You are entering yearly totals. Card caps work month by month, so the planner divides each total by 12. If a spend is lumpy (one big purchase, a yearly premium), keep monthly view and check that spend under <button class="linkbtn" type="button" data-go="pay" data-gosub="oneoff">Large purchase</button> instead. <button class="linkbtn" type="button" data-per="m">Switch back to monthly</button></p>' : ""}\n  ${"quick" === k.spMode ? function() {
   const e = ge(), t = CATS.filter((e => !BUCKET_OF[e.id] && fe(e.id) > 0)).length;
   return `<div class="sheet quick">\n    <div class="between"><h2 class="h3">Roughly what do you spend?</h2><span class="small">${xe()}</span></div>\n    <p class="sub">Six groups are enough. Rough numbers are fine.</p>\n    <div class="qk-h" aria-hidden="true"><span>What you spend on</span><span>${"y" === k.per ? "Each year" : "Each month"}</span></div>\n    <div class="qk">${BUCKETS.map((e => `<label class="qk-r" for="bk-${e.id}"><span class="qk-n">${N(_[e.id], F[e.id])}<span><b>${l(e.name)}</b><small>${l(e.hint)}</small></span></span><span class="money"><span aria-hidden="true">₹</span><input id="bk-${e.id}" data-bk="${e.id}" inputmode="numeric" autocomplete="off" value="${o(Math.round(ve(e) * ke()))}"></span></label><div class="qk-o" id="qo-${e.id}">${we(e)}</div>`)).join("")}</div>\n    ${e > 0 ? `<p class="small" style="margin:12px 0 0">Also counted: ${s(e * ke())} ${xe()} in ${t} more ${1 === t ? "category" : "categories"} (like spends abroad or rent). <button class="linkbtn" type="button" data-spmode="detail">See them</button></p>` : ""}\n    <button class="btn ghost block" type="button" data-spmode="detail" style="margin-top:12px">Make it more accurate: set every category</button>\n  </div>`;
  }() : SPG.map((([g, L]) => `<p class="sgrp-k">${g === "m" ? "Every month" : "Once or a few times a year"}${g === "m" ? "" : "<small>Amounts a year</small>"}</p>` + L.filter((([, e]) => (x => x[0].length + x[1].length)(n(e, "y" === g)))).map((([h, e]) => {
    const tot = e.reduce(((e, t) => e + fe(t)), 0), rows = spRows(n(e, "y" === g), h), head = `<h2>${h}</h2><span class="num" data-gtot="${h}">${i(tot * ("y" === g ? 12 : ke()))} ${"y" === g ? "a year" : xe()}</span>`;
    return "y" === g && "Travel" !== h && tot <= 0 ? `<details class="sgrp sg-more sg-${g}"><summary class="sgrp-h">${head}</summary>${rows}</details>` : `<div class="sgrp sg-${g}"><div class="sgrp-h">${head}</div>${rows}</div>`;
   })).join(""))).join("")}\n  <div class="sum" id="spSum" aria-live="polite">${bs()}</div>\n  <div class="sheet tone-sand"><h2 class="h3">A big one-time payment?</h2><p class="sub">Check it on its own, so it doesn't change your monthly numbers.</p><div class="chips" style="margin-top:12px">${[ [ "car", "Car" ], [ "electronics", "Phone or laptop" ], [ "jewel", "Jewellery" ], [ "insurance", "Insurance premium" ], [ "education", "School fees" ], [ "otherbig", "Furniture or other" ] ].map((([e, t]) => `<button class="chip" type="button" data-bigcat="${e}">${l(t)}</button>`)).join("")}</div></div>\n  <details class="sheet more-set"><summary><b>Hotel and restaurant options</b><small>Marriott stays, restaurant apps</small></summary>${qe()}</details>\n  ${tkSet()}\n  <p class="small" style="margin:0 2px">A typical month, repeated for the year. Fuel surcharge waivers and booking fees are not counted.</p>\n  <p class="small" style="margin:0 2px">Points are valued ${l(se())}. <button class="linkbtn" type="button" data-settings-open>Change point values</button></p>\n  <a class="btn block" href="#plan">See the best cards for you</a>\n  <div class="dock" id="spDock"${ls() > 0 ? "" : " hidden"}><div class="dk"><b id="spDkN">${i(ls())} a month</b>Your plan is ready</div><a class="btn sm" href="#plan">See my best cards</a></div>`, 
  Fa(t);
 }
 function gs(t) {
  CATS.forEach((t => {
   const a = e("#out-" + t.id);
   if (!a) return;
   const s = fs(t.id);
   a.className = "sp-out" + (s.idle ? " idle" : "");
   const n = y.has(t.id) ? '<p class="sp-tip lose" role="alert">We could not read that amount, so it is not counted. Type a number like 15000, 15k or 1.5L (up to ₹10 crore).</p>' : "";
   a.innerHTML !== s.html + n && (a.innerHTML = s.html + n);
  }));
  const a = e("#spSum"), sd = e("#spDock"), sn = e("#spDkN");
  sd && (sd.hidden = ls() <= 0), sn && (sn.textContent = i(ls()) + " a month"), a && (a.innerHTML = bs()), BUCKETS.forEach((t => {
   const a = e("#qo-" + t.id);
   if (a) {
    const e = we(t);
    a.innerHTML !== e && (a.innerHTML = e);
   }
  })), SPG.forEach((([g, L]) => L.forEach((([h, ids]) => {
   const a = e(`[data-gtot="${h}"]`);
   a && (a.textContent = i(ids.reduce(((e, t) => e + fe(t)), 0) * ("y" === g ? 12 : ke())) + " " + ("y" === g ? "a year" : xe()));
  })))), K.home = !0;
 }
 function $s() {
  const a = e("#v-spends");
  a.addEventListener("input", (e => {
   const s = e.target;
   if (s.dataset.bk) {
    const e = BUCKETS.find((e => e.id === s.dataset.bk));
    if (!e) return;
    const n = f(s.value);
    return s.setAttribute("aria-invalid", String(!n.ok)), ye(e, n.ok ? n.value / ke() : 0), 
    k.preset && (k.preset = null, t("[data-preset]", a).forEach((e => e.setAttribute("aria-pressed", "false")))), 
    Ee(), gs(), he(), void S();
   }
   if (!s.dataset.sp) return;
   const n = f(s.value);
   n.ok ? (y.delete(s.dataset.sp), s.setAttribute("aria-invalid", "false")) : (y.add(s.dataset.sp), 
   s.setAttribute("aria-invalid", "true")), k.spend[s.dataset.sp] = n.value / (s.dataset.yr ? 12 : ke()), 
   k.preset && (k.preset = null, t("[data-preset]", a).forEach((e => e.setAttribute("aria-pressed", "false")))), 
   Ee(), gs(), he();
  })), a.addEventListener("focusout", (e => {
   const t = e.target;
   t.dataset.sp && !y.has(t.dataset.sp) && (t.value = o(Math.round(fe(t.dataset.sp) * (t.dataset.yr ? 12 : ke()))));
  })), a.addEventListener("focusout", (e => {
   const t = e.target;
   if (t.dataset.bk) {
    const e = BUCKETS.find((e => e.id === t.dataset.bk));
    e && (t.value = o(Math.round(ve(e) * ke())));
   }
  })), a.addEventListener("click", (e => {
   const t = e.target.closest("[data-spmode]");
   if (!t) return;
   k.spMode = t.dataset.spmode, S();
   const a = window.scrollY;
   ys(), window.scrollTo(0, a);
  })), a.addEventListener("change", (e => {
   const t = e.target;
   t.matches("[data-jewel-brand]") && (k.jewelBrand = JEWEL_BRANDS[t.value] ? t.value : "unknown", 
   Ae.clear(), Ee(), gs(), ue());
  })), a.addEventListener("focusin", (e => {
   const t = e.target;
   t.dataset.sp && t.select && setTimeout((() => t.select()), 0);
  })), a.addEventListener("click", (t => {
   const a = t.target.closest("button");
   if (a) if (a.dataset.pick) !function(t) {
    ks = t;
    const a = fe(t), n = function(e) {
     return U.ids.map((t => {
      const a = ENG.spendPlan(k, Object.assign({}, U.sel, {
       [e]: t
      }));
      return {
       id: t,
       c: u[t],
       b: a.by[e],
       total: a.total
      };
     })).sort(((e, t) => t.total - e.total || t.b.val - e.b.val));
    }(t), i = k.held.length ? Ce(t, 3) : [], r = U.best[t];
    e("#pickIn").innerHTML = gt("pickT", h[t].name, `${s(a)} a month. Rewards a year, ${l(se())}.`) + `<p class="opts-h" style="margin-top:4px">${k.held.length ? "Your cards" : "Recommended stack"}</p><div class="opts" role="radiogroup" aria-label="${k.held.length ? "Your cards" : "Recommended stack"}">${n.map((e => ws(t, e.id, e.b, {
     sel: U.sel[t] === e.id,
     best: e.id === r
    }))).join("")}</div>` + (i.length ? `<p class="opts-h">Cards you could add</p><div class="opts" role="radiogroup" aria-label="Cards you could add">${i.map((e => ws(t, e.id, e.b, {
     sel: U.sel[t] === e.id,
     mkt: !0
    }))).join("")}</div><p class="small" style="margin:8px 2px 0">Each value is this spend alone on that card, before its fee. The plan weighs fees and the rest of your spend.</p>` : "") + (k.pick[t] ? `<button class="btn ghost block" type="button" data-usebest="${t}" style="margin-top:16px">Go back to the best card</button>` : ""), 
    vt("pickDlg");
    const o = e('#pickIn .opt[aria-checked="true"]');
    o && o.focus();
   }(a.dataset.pick); else {
    if (a.dataset.bigcat) return us.cat = a.dataset.bigcat, "car" === a.dataset.bigcat && (us.amount = 8e5), 
    nt("pay", "oneoff", {
     top: !0
    }), K.oneoff = !0, void mt("oneoff");
    if (a.dataset.chscroll) {
     const t = e("#presetChips");
     t && t.scrollBy({
      left: 220 * +a.dataset.chscroll,
      behavior: d() ? "auto" : "smooth"
     });
    } else if (a.dataset.card) Es(a.dataset.card); else {
     if (a.dataset.usebest) return delete k.pick[a.dataset.usebest], Ee(), gs(), void S();
     if (a.hasAttribute("data-settings-open")) Fs(); else {
      if (a.hasAttribute("data-prime")) return k.prime = !k.prime, Ee(), gs(), void ue();
      if (a.dataset.pump) return k.pump = a.dataset.pump, k.pumpSet = 1, Ae.clear(), Ee(), gs(), void ue();
      if (a.dataset.preset) {
       const t = a.dataset.preset;
       ps(PRESETS[t].label.split(",")[0], (() => {
        a.dataset.preset = t, k.preset = a.dataset.preset, k.spend = Object.assign({}, PRESETS[a.dataset.preset].s), 
        k.acc.v = null, Ee();
        const s = window.scrollY;
        ys(), window.scrollTo(0, s);
        const n = e(`[data-preset="${k.preset}"]`);
        n && n.focus({
         preventScroll: !0
        }), ue();
       }));
      } else ;
     }
    }
   }
  }));
 }
 function ws(e, t, a, n) {
  const i = u[t];
  return `<button class="opt" type="button" role="radio" aria-checked="${!!n.sel}" data-opt="${t}" data-cat="${e}"><span>${D(i)}</span><span class="ot"><b>${l(i.name)}</b><small>${l(Be(a))}</small>${n.best ? '<span class="tag ink">Best</span>' : ""}${n.mkt ? be(i) : ""}</span><span class="ov"><b class="num${a.val > .01 ? "" : " z"}">${a.val > .01 ? s(12 * a.val) : "₹0"}</b><small>${a.val > .01 ? l("cash" === i.cur ? s(a.pts) + " a month" : o(a.pts) + " pts a month") : "earns nothing"}</small></span></button>`;
 }
 let ks = null;
 // invite and relationship cards have no public application: say how people usually get them, where Apply would be
 function howGet(e) {
  if (!e || e.directoryOnly || "gated" !== e.status || k.held.includes(e.id)) return "";
  const ka = Ka.find((x => x.id === e.id)), g = GATES[e.gate] || {}, need = ka && ka.need || g.d || "", inv = ka ? !!ka.invite : /invite/i.test(g.need || "");
  const steps = "business" === e.gate ? [ "Apply through " + e.bank + "'s business banking with your GST registration and business tax returns.", "A current account with " + e.bank + " usually helps." ] : inv ? [ "There is no public application form. " + e.bank + " offers it to customers who meet its criteria.", "Ask your relationship manager or branch to put you forward, or call the bank and ask to be considered.", "Meeting the criteria makes an offer likely, not certain." ] : [ "Open or upgrade to " + (g.label || "the bank's premium banking") + ", then ask for the card.", "Your relationship manager can usually issue it once the balance or salary rule is met." ];
  return `<div class="applyBox howGet"><p><b>How to get this card</b></p>${need ? `<p class="small">${l(need)}</p>` : ""}<ul class="small">${steps.map((x => `<li>${l(x)}</li>`)).join("")}</ul><p class="small">Figures change, so check with ${l(e.bank)} before you rely on them.</p></div>`;
 }
 const xs = e => !(!(e && REF[e.id] && /^https:\/\/(bitli\.in\/[A-Za-z0-9]+|linksredirect\.com\/\?cid=330288&source=linkkit&url=https%3A%2F%2F[\w.%-]+)$/.test(REF[e.id]) && "paused" !== e.status) || e.directoryOnly), Ss = e => xs(e) ? `<div class="applyBox"><a class="btn applyBtn" href="${l(REF[e.id])}" target="_blank" rel="sponsored noopener noreferrer">Apply for ${l(e.short || e.name)}</a><p class="small ref-tag">Partner link</p></div>` : howGet(e), As = e => xs(e) && !k.held.includes(e.id) ? ` <a class="applink" href="${l(REF[e.id])}" target="_blank" rel="sponsored noopener noreferrer" aria-label="Apply for ${l(e.name)} (opens ${l(e.bank)} through a partner link)">Apply</a>` : "";
 let Ms = null;
 // first-year facts for the card sheet: joining fee and welcome benefit (Release H2)
 function fyFacts(a) {
  const R = v => "₹" + Math.round(v).toLocaleString("en-IN"), jf = a.relWaived ? 0 : null != a.join ? +a.join : +a.fee || 0, w = a.wel;
  let t = jf ? "Joining fee " + R(jf) + " + GST" + (a.fee && jf !== +a.fee ? " (" + R(a.fee) + " from the second year)" : "") + "." : "No joining fee.";
  if (w) {
   const pv = w.pts ? "cash" === (w.cur || a.cur) ? 1 : +(k.pv && k.pv[w.cur || a.cur]) || (CUR[w.cur || a.cur] && CUR[w.cur || a.cur].simple) || 0 : 0, v = (+w.v || 0) + (w.pts || 0) * pv;
   t += " Welcome: " + w.d + (v > 0 && !w.uc ? ", worth about " + R(v) + (w.pts ? " at your point values" : "") : "") + ".";
  } else jf && (t += " No welcome benefit is counted here; check the bank's current offer.");
  return `<p class="small fy-facts"><b>First year</b> ${l(t)}</p>`;
 }
 function Es(t) {
  const a = u[t];
  if (!a) return;
  const s = a.source || m[a.bank] || "", n = a.source ? "Issuer product page / terms (" + (a.checked ? "checked " + new Date(a.checked + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "reviewed Nov 2026") + ")" : "Official issuer card catalogue (find this card and confirm its latest terms)";
  if (Ms = t, a.directoryOnly) {
   const t = a.feeUnknown || null == a.fee ? "Check current issuer offer" : a.fee ? "₹" + o(a.fee) + " + GST" : "No annual fee shown by issuer";
   return e("#cardIn").innerHTML = gt("cardT", a.name, l(a.bank) + " " + be(a)) + `<div class="cd-art">${D(a, "Not scored")}</div>\n      <div class="facts"><div><small>Annual fee</small><b>${l(t)}</b></div><div><small>Fee waiver</small><b>${a.waiver ? l(i(a.waiver) + " annual eligible spend") : "Check issuer terms"}</b></div><div><small>Reward value</small><b>Not modeled</b></div><div><small>Comparison focus</small><b>Issuer terms required</b></div></div>\n      <p class="opts-h">Why compare it</p><p class="p" style="margin-top:0">${l(a.focus || "Potential specialist card; check current issuer terms.")}</p>\n      ${(a.notes || []).length ? `<ul class="srcs">${a.notes.map((e => `<li>${l(e)}</li>`)).join("")}</ul>` : ""}\n      <p class="note">This card does not affect the recommended stack, per-spend rankings or one-off estimates until its current reward rates, exclusions, caps and usable redemption value are verified and modeled.</p>\n      ${s ? `<p class="small" style="margin-top:16px"><a href="${l(s)}" target="_blank" rel="noopener noreferrer">${l(n)}</a></p>` : ""}`, 
   void vt("cardDlg");
  }
  const c = ENG.pvOf(k, a), d = [];
  CATS.forEach((e => {
   let t = null;
   ENG.rulesFor(a, e.id).forEach((s => {
    if (!ENG.ruleEligible(k, s, e.id)) return;
    const n = ENG.trancheVal(k, a, s) + (s.tier && a.tier, 0);
    (!t || n > t.v) && (t = {
     v: n,
     t: s
    });
   })), t && t.v > 0 && d.push({
    cat: e,
    ...t
   });
  })), d.sort(((e, t) => t.v - e.v));
  const p = a.fee ? a.relWaived ? "Waived" : "₹" + o(a.fee) + " + GST" : "None", h = a.relWaived ? "For the relationship" : a.waiver ? i(a.waiver) + " a year" : a.fee ? "No spend waiver" : "Not needed", b = "cash" === a.cur ? "Cashback" : "₹" + c.toFixed(2) + " a point", f = null != a.fx ? a.fx ? a.fx.toFixed(2).replace(/\.?0+$/, "") + "%" : "None" : "Not stated";
  e("#cardIn").innerHTML = gt("cardT", a.name, l(a.bank) + " " + be(a)) + `<div class="cd-art">${D(a)}</div>${CG_IDS.includes(t) ? `<p style="margin:8px 0 0"><button class="btn ghost" type="button" data-cgopen="${t}">Read the full guide</button></p>` : ""}\n    <div class="switch" style="border-top:0"><div class="t">In my wallet<small>${"paused" === a.status ? "Closed to new applicants; counts only if you already hold it." : "Counts it in every answer."}</small></div><button class="tog" type="button" role="switch" data-holdtog="${t}" aria-checked="${k.held.includes(t)}" aria-label="In my wallet"></button></div>\n    <div class="facts"><div><small>Annual fee</small><b>${l(p)}</b></div><div><small>Fee waiver</small><b>${l(h)}</b></div><div><small>Value</small><b>${l(b)}</b></div><div><small>Extra charge abroad</small><b>${l(f)}</b></div></div>${a.upi ? `<p class="cd-upi">${l((upiInfo(a) || {}).t || "")}</p>` : ""}${cdFee(t)}${fyFacts(a)}\n    ${k.held.includes(t) && a.fee && !a.relWaived ? `<div class="switch"><div class="t">I pay no annual fee on this card<small>Tick if your bank made it lifetime free, so its fee is not counted.</small></div><button class="tog" type="button" role="switch" aria-checked="${!!k.ltf[t]}" data-ltf-card="${t}" aria-label="Lifetime free for me"></button></div>` : ""}\n    ${a.optSwitch ? `<div class="switch"><div class="t">${l(a.optSwitch.t)}<small>${l(a.optSwitch.d)}</small></div><button class="tog" type="button" role="switch" aria-checked="${!(!k.opts || !k.opts[a.optSwitch.k])}" data-optcard="${a.optSwitch.k}" aria-label="${l(a.optSwitch.t)}"></button></div>` : ""}\n    <p class="opts-h">Where it pays most</p>\n    <ul class="bests">${d.slice(0, 6).map((e => `<li><span class="ic">${M(e.cat.id)}</span><span style="min-width:0"><b style="font-weight:600;font-size:16px">${l(e.cat.name)}</b><small>${l(e.t.via)}</small></span><span class="v">${r(e.v)}</span></li>`)).join("") || '<li><span></span><span class="small">No category stands out at your point values.</span><span></span></li>'}</ul>\n    ${a.perks ? `<p class="opts-h">Good to know</p><p class="p" style="margin-top:0">${l(a.perks)}</p>` : ""}\n     ${(a.notes || []).length ? `<ul class="srcs">${a.notes.map((e => `<li>${l(e)}</li>`)).join("")}</ul>` : ""}\n     ${Ls(a)}${V && k.held.includes(t) && !a.directoryOnly ? js(k.held.filter((e => e !== t)), k.held, t, null, "Show the math", 1) : ""}\n     <p style="margin:12px 0 0"><button class="btn ghost sm" type="button" data-cmpdlg="${t}">${(k.cmp || []).includes(t) ? "In comparison: open it" : "Compare with other cards"}</button></p>\n     ${k.held.includes(t) || Ls(a).includes("applyBtn") ? "" : Ss(a)}\n     ${s ? `<p class="small" style="margin-top:16px"><a href="${l(s)}" target="_blank" rel="noopener noreferrer">${l(n)}</a></p>` : ""}`, 
  vt("cardDlg");
 }
 const Cs = new Map;
 let Ts = 0;
 function Is(e, t, a, n, hd) {
  if (!V) return "";
  let o, c;
  try {
   o = ENG.stack(k, t, V.M), c = e.length ? ENG.stack(k, e, V.M) : null;
  } catch (e) {
   return "";
  }
  if (!o) return "";
  const d = o.per.find((e => e.c.id === a));
  if (!d) return "";
  const p = [];
  o.cats.forEach((e => {
   const t = e.list.filter((e => e.c.id === a));
   if (!t.length) return;
   const s = t.reduce(((e, t) => e + t.amt), 0), n = 12 * t.reduce(((e, t) => e + t.amt * t.val), 0);
   if (s < 1) return;
   let i = "", o = 0;
   if (c) {
    const t = c.cats.find((t => t.id === e.id));
    if (t && t.spend > 0) {
     o = t.rate * s * 12;
     const e = {};
     t.list.forEach((t => {
      e[t.c.short] = (e[t.c.short] || 0) + t.amt;
     }));
     const a = Object.keys(e).sort(((t, a) => e[a] - e[t]))[0];
     i = a ? `${hd ? "without it, " : ""}${a} ${hd ? "would pay" : "paid"} ${r(t.rate)}` : hd ? "without it, nothing" : "earned nothing";
    }
   }
   const l = (t[0].t.via || "").replace(/;.*$/, "");
   p.push({
    cat: e.id,
    amt: s,
    val: n,
    rate: n / (12 * s),
    was: i,
    wasV: o,
    via: l
   });
  })), p.sort(((e, t) => t.val - t.wasV - (e.val - e.wasV)));
  const m = d.ms.value + d.renew, b = d.c.fee ? d.waived ? `Annual fee waived: ${l(d.feeNote)}.` : `Annual fee ${s(d.fee)} with GST (${l(d.feeNote)}).` : "No annual fee.", f = d.ms.hit.length ? `Bonuses you reach: ${l(d.ms.hit.map(vmMsLbl).join("; "))} (about ${s(d.ms.value)} a year).` : "";
  return `<div class="why-b"><p class="why-h">${hd ? "What " + l(d.c.short) + " earns for you" : "Move these spends to " + l(d.c.short)}</p>\n    <ul class="why-l">${p.slice(0, hd ? 12 : 6).map((e => `<li><span><b>${l(h[e.cat].name.split(",")[0])}</b><small>${s(e.amt)} a month · ${l(e.via)}${e.was ? (hd ? " · " : " · before: ") + l(e.was) : ""}</small></span><span class="num">${s(e.val)}<small>${l(r(e.rate))} a year</small></span></li>`)).join("")}</ul>\n    <ul class="pts-b">${m > 1 ? `<li>${f || "Renewal benefit counted: " + s(d.renew) + "."}</li>` : ""}<li>${b}</li>${n && u[n] ? (() => {
   const e = c && c.per.find((e => e.c.id === n));
   return `<li>${l(u[n].short)} drops out${e && e.fee ? ", saving its " + s(e.fee) + " fee" : ""}${e && e.yrSpend > 0 ? "; its " + i(e.yrSpend) + " of spend moves to your other cards" : ""}.</li>`;
  })() : ""}<li>Total on ${l(d.c.short)}: ${s(d.earn + m - d.fee)} a year on ${i(d.yrSpend)} of spend.</li>${!hd && ENG.firstYear ? (() => {
   const f = ENG.firstYear(k, d.c, d);
   return `<li>First year: ${s(f.fy)}, after the ${f.jf ? s(f.join) + " joining fee with GST" : "free joining"}${f.wv > 0 ? f.ok ? " and counting the " + s(f.wv) + " welcome benefit" : "; welcome benefit not counted (" + l(f.why) + ")" : "; no welcome benefit counted"}.</li>`;
  })() : ""}</ul></div>`;
 }
 document.addEventListener("toggle", (e => {
  const t = e.target;
  if (!t.matches || !t.matches("details[data-why]") || !t.open) return;
  const a = t.querySelector(".why-in");
  if (!a || a.dataset.done) return;
  const s = Cs.get(t.dataset.why);
  s && (a.innerHTML = Is(s.base, s.next, s.id, s.drop, s.held) || '<p class="small">Could not work this out.</p>', 
  a.dataset.done = "1");
 }), !0);
 const js = (e, t, a, s, n, hd) => {
  const i = "w" + ++Ts;
  return Cs.set(i, {
   base: e,
   next: t,
   id: a,
   drop: s,
   held: hd
  }), `<details class="why" data-why="${i}"><summary>${l(n || "Why, and which spends to move")}</summary><div class="why-in"><p class="small">Working it out…</p></div></details>`;
 };
 function Ls(e) {
  if (!V || k.held.includes(e.id) || e.directoryOnly) return "";
  const t = k.held.filter((e => u[e] && !u[e].directoryOnly));
  if (!t.length) return '<div class="sheet sg"><p class="opts-h" style="margin:0">Should I get it?</p><p class="small" style="margin:4px 0 0">Add the cards you hold first, so we can tell you what this one adds. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p></div>';
  const a0 = ENG.scorer(k, V.M), a = a0.full || a0, s = a(t), i = a(t.concat(e.id)) - s, r = e.relWaived ? 0 : 1.18 * (null != e.join ? +e.join : +e.fee || 0), o = U ? CATS.filter((e => fe(e.id) > 0)).map((t => {
   let a = 0;
   ENG.rulesFor(e, t.id).forEach((s => {
    ENG.ruleEligible(k, s, t.id) && (a = Math.max(a, ENG.trancheVal(k, e, s)));
   }));
   const s = U.plan.by[t.id] ? U.plan.by[t.id].rate : 0;
   return {
    k: t,
    d: a - s
   };
  })).filter((e => e.d > .004)).sort(((e, t) => t.d - e.d)).slice(0, 3) : [], c = i > 1500 ? [ "good", "Worth getting" ] : i > 300 ? [ "", "Small gain" ] : [ "warn", "Not worth it for your spend" ], d = r > 0 && i > 0 ? Math.max(1, Math.round(r / ((i + r) / 12))) : 0;
  return `<div class="sheet sg"><div class="between"><p class="opts-h" style="margin:0">Should I get it?</p><span class="tag ${c[0]}">${c[1]}</span></div>\n    <ul class="pts-b"><li>Adds <b class="num ${i >= 0 ? "pos" : "neg"}">${n(i)}</b> a year to your cards, after its fee.</li>${d ? `<li>The first-year fee pays back in about ${d} month${1 === d ? "" : "s"}.</li>` : ""}${o.length ? "" : "<li>None of your spends earns more on it than on your cards today.</li>"}</ul>${o.length && i > 0 ? Is(t, t.concat(e.id), e.id, null) : ""}\n    ${!ENG.eligible(k, e) && e.gate ? `<p class="small" style="margin:8px 0 0">Needs ${l((GATES[e.gate] || {}).need || (GATES[e.gate] || {}).label || "a relationship")}.</p>` : ""}\n    ${i > 1500 && xs(e) ? `<a class="btn block applyBtn" href="${l(REF[e.id])}" target="_blank" rel="sponsored noopener noreferrer" style="margin-top:12px">Apply: ${l(n(i))} a year for you</a><p class="small ref-tag">Partner link</p>` : ""}</div>`;
 }
 const Bs = [ "hsbc", "hdfc", "hdfcBB", "icici", "axisRP", "axisM" ], Rs = [ "axisOL", "axisHZ", "axisEM", "amex", "amexMRCC", "amexPT", "amexPC", "axisBP", "avios", "marriott", "hdfcRG", "rblFuel", "bpcl", "axisFuel", "idfcFuel", "titanVoucher", "phonepeRP" ], pvBase = () => "both" === k.use || "air" === k.use ? $("savvy") : "accor" === k.use ? $("accor") : $("easy"), pvDef = (e, D) => {
  const d = +(D || pvBase())[e] || 0, v = +k.pv[e] || 0;
  return `Default ₹${d.toFixed(2)}` + (Math.abs(v - d) > .004 ? ' · <b class="pv-chg">changed</b>' : "");
 }, Os = e => `<div class="pvrow" data-pvrow="${e}"><div class="pvrow-t"><b>${l(CUR[e].label)}</b><small>${l(CUR[e].who)}</small></div><div class="pvstep" role="group" aria-label="${l(CUR[e].label)} value"><button type="button" class="pvb" data-pvstep="${e}" data-d="-1" aria-label="Lower ${l(CUR[e].label)} value">−</button><span class="v num" id="pvv-${e}" aria-live="polite">₹${(+k.pv[e]).toFixed(2)}</span><button type="button" class="pvb" data-pvstep="${e}" data-d="1" aria-label="Raise ${l(CUR[e].label)} value">+</button></div><small class="pvdef" id="pvd-${e}">${pvDef(e)}</small></div>`;
 function Fs() {
  e("#setIn").innerHTML = gt("setT", "Menu and settings", "Your account, settings and shortcuts. Saved in this browser, and in your VybeMoney account if you sign in.") + `\n  <div class="stack">\n    <div class="mn-go"><button type="button" data-mgo="data-alltools">${M("search")}All tools</button><button type="button" data-mgo="data-alerts">${M("bell")}Alerts</button><button type="button" data-mgo="data-ask">${M("chat")}Ask Rupi</button><button type="button" data-mgo="data-info=method">${M("shield")}How it works</button><button type="button" data-mdev>${M("cards")}Use on another device</button></div><p class="small mn-dev" id="mnDev" hidden>Two ways: sign in under Your account and your plan follows you to any device, or use Copy my data here and Paste data on the other device (no account needed). Both are under Your data below.</p>\n    <details class="acc mn-s" id="mnAcct"><summary>Your account<small>${(window.VM_ACCOUNT_STATE || {}).signedIn ? "Signed in" : "Guest"}</small></summary><div class="body"><div id="vmAcctSet"><p class="small">Loading…</p></div><label class="lbl" for="nm" style="margin-top:14px">Your first name, for the greeting</label><input class="inp" id="nm" data-name autocomplete="given-name" maxlength="24" placeholder="Optional" value="${l(k.name || "")}"></div></details>\n    <details class="acc mn-s" id="mnData"><summary>Your data<small>What leaves this device; copy, paste or clear</small></summary><div class="body">\n      <ul class="pts-b"><li>Your cards, spends and settings are saved in this browser, and in your VybeMoney account only if you sign in.</li><li>Flight searches send the route, dates, cabin and number of travellers to our server, which asks Ignav and Travelpayouts for fares.</li><li>Ask Rupi sends your question, monthly spends, card names and point setting to our server and an AI service (Google Gemini, Groq as backup). Card numbers, card endings, OTPs, CVVs and PINs are removed first.</li><li>Working out your best cards sends your spends, the cards you hold and your plan settings to VybeMoney's server, which does not save them.</li><li>We count which features get used, such as "setup finished", once per visit. No amounts, card names or personal details go with it.</li><li>Google Analytics counts visits to this page (page address, the site you came from, device type). Your cards, spends and amounts never go to it.</li><li>Nothing else from your plan is sent anywhere. You never need a card number, bank login or OTP here.</li></ul>\n      <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn ghost sm" type="button" data-export>Copy my data</button><button class="btn ghost sm" type="button" data-import>Paste data from another device</button><button class="btn ghost sm danger" type="button" data-clear>Clear everything</button></div>\n      <div id="dataBox"></div>\n    </div></details>\n    <details class="acc mn-s" id="mnPts"><summary>How you use your points<small>${l(_e[Fe()] || "")}</small></summary><div class="body">\n      <p class="sub">Sets what a point is worth everywhere, and can change which card wins. Not sure? Pick Cashback.</p>\n      <div style="margin-top:12px" id="ptsSet">${De()}</div>\n      <p class="small" style="margin:12px 0 0"><button class="linkbtn" type="button" data-pvpage>Set your own value for each points type</button></p>\n    </div></details>\n    <details class="acc mn-s"><summary>Plan rules<small>${"scratch" === k.mode ? "If I were starting today" : "With the cards I have"} · up to ${k.max} cards</small></summary><div class="body">\n      <p class="lbl" style="margin-top:12px">Approach</p>\n      <div class="seg" role="group" aria-label="Approach"><button type="button" data-mode="around" aria-pressed="${"around" === k.mode}">With the cards I have</button><button type="button" data-mode="scratch" aria-pressed="${"scratch" === k.mode}">If I were starting today</button></div>\n      <p class="lbl" style="margin-top:12px">Most cards in the plan</p>\n      <div class="max-row"><span class="small">Up to</span><div class="seg" role="group" aria-label="Maximum cards in the set">${vmMaxOpts().map((e => `<button type="button" data-max="${e}" aria-pressed="${k.max === e}">${e}</button>`)).join("")}</div><span class="small">cards</span></div><p class="small" style="margin:6px 0 0">Each new card is a credit enquiry and one more bill to track. Two or three cards cover most people.</p>\n    </div></details>\n    <details class="acc mn-s"><summary>Look and feel<small>Appearance, colour, text size</small></summary><div class="body"><p class="lbl" style="margin:0 0 8px">Appearance</p><div class="chips" role="group" aria-label="Appearance">${[ [ "system", "Match my phone" ], [ "light", "Light" ], [ "dark", "Dark" ] ].map((e => `<button class="chip" type="button" data-theme-set="${e[0]}" aria-pressed="${k.theme === e[0]}">${e[1]}</button>`)).join("")}</div>\n    <p class="lbl" style="margin:14px 0 8px">Colour theme</p><div class="chips" role="group" aria-label="Colour theme">${[ [ "", "Gold", "#B8860B" ], [ "emerald", "Emerald", "#1F7A5C" ], [ "plum", "Plum", "#8A3B76" ], [ "ocean", "Ocean", "#1F5F99" ] ].map((([e, t, a]) => `<button class="chip" type="button" data-accent-set="${e}" aria-pressed="${(k.accent || "") === e}"><span class="sw-dot" style="background:${a}" aria-hidden="true"></span>${t}</button>`)).join("")}</div>\n    <p class="lbl" style="margin:14px 0 8px">Text size</p><div class="chips" role="group" aria-label="Text size">${[ [ 0, "Normal" ], [ 1, "Larger" ], [ 2, "Largest" ] ].map((([e, t]) => `<button class="chip" type="button" data-ts="${e}" aria-pressed="${(k.ts || 0) === e}">${t}</button>`)).join("")}</div>\n    <p style="margin:14px 0 0"><button class="btn ghost sm" type="button" data-coach data-close>Show me around again</button></p></div></details>\n    <details class="acc mn-s"><summary>Sources and limits<small>Where the rates come from</small></summary><div class="body">\n      <ul class="pts-b"><li>Rates, caps and partner ratios change often; confirm on the bank's own page before a large payment.</li><li>Where sources disagree, the planner uses the more conservative figure and says so.</li><li>Method designed by a Chartered Accountant. A planning tool, not financial advice.</li></ul>\n      <ul class="srcs">${SOURCES.map((([e, t]) => t ? `<li><a href="${l(t)}" target="_blank" rel="noopener">${l(e)}</a></li>` : `<li>${l(e)}</li>`)).join("")}</ul>\n    </div></details>\n  </div>`, 
  vt("setDlg"), window.VM_ACCOUNT_RENDER && window.VM_ACCOUNT_RENDER(e("#vmAcctSet"));
 }
 const _s = () => {
  Ae.clear(), Me = "", Ee(), K.spends = !0, K.home = !0, "spends" === tt && gs(), 
  he();
 };
 function Ps() {
  document.documentElement.classList.remove("ts-1", "ts-2"), k.ts && document.documentElement.classList.add("ts-" + k.ts);
 }
 // L20 (13 Dec): the top three picks also say their biggest catch (the card's first note, first sentence) and when its
 // terms were last checked
 const catchOf = c => { const ss = (c.notes || []).flatMap((x => String(x).split(/(?<=\.)\s/))), t = ss.find((x => /\b(cap|capped|caps|exclud|earn(s)? nothing|no (reward|points|cashback)|charges?|minimum|not count|lost|dropped|devalu|stops at|only on|ends on|limit)/i.test(x))) || ""; return t.length > 170 ? t.slice(0, 167).replace(/\s+\S*$/, "") + "…" : t; },
  chkOf = c => { if (!c.checked) return CHKR(); const t = new Date(c.checked + "T00:00:00"); return isNaN(t) ? CHKR() : t.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); };
 const Ns = e => `<li><div><b>${l(e.c.name)}</b>${fitTag(e.c)}<div class="what">${l(e.why)}${e.c.fee ? e.c.relWaived ? "; fee waived for the relationship" : "; fee " + s(1.18 * e.c.fee) : "; no fee"}</div>${e.top && catchOf(e.c) ? `<div class="what ap-catch"><b>Catch:</b> ${l(catchOf(e.c))}${chkOf(e.c) ? ` <span class="ap-chk">Terms checked ${l(chkOf(e.c))}</span>` : ""}</div>` : ""}${e.base ? js(e.base, e.base.concat(e.c.id), e.c.id, null) : ""}</div><div class="ap-r"><span class="num pos">${n(e.g)}<small> a year</small></span>${xs(e.c) ? `<a class="btn sm ghost applyBtn2" href="${l(REF[e.c.id])}" target="_blank" rel="sponsored noopener noreferrer" aria-label="Apply for ${l(e.c.name)} (partner link)">Apply</a>` : `<a class="btn sm ghost" href="${l(e.c.source || m[e.c.bank] || "#")}" target="_blank" rel="noopener noreferrer" aria-label="See ${l(e.c.name)} on the bank's site">Bank site</a>`}</div></li>`;
 const PF_SEL = [ [ "work", "How you earn" ], [ "inc", "Income a year" ], [ "city", "City" ], [ "score", "Credit score" ] ];
 function citySel(id, cls) {
  const v = (k.elig || {}).city || "";
  return `<select class="inp${cls ? " " + cls : ""}" id="${id}" data-psel="city" aria-label="City"><option value="">Choose your city</option>${ENG.CITY_OPTS.map((e => `<option value="${l(e)}"${v === e ? " selected" : ""}>${l(e)}</option>`)).join("")}<option value="other"${"other" === v ? " selected" : ""}>Another city or town</option></select>`;
 }
 function profSelects() {
  const p = k.elig || {}, q = Object.fromEntries(Ua.map((e => [ e[0], e ])));
  return `<div class="pf-g">${PF_SEL.map((([t, a]) => `<label class="pf-f"><span class="small">${l(a)}</span>${"city" === t ? citySel("wzCity") : `<select class="inp" data-psel="${t}" aria-label="${l(a)}"><option value="">Choose</option>${q[t][2].map((([e, a]) => `<option value="${e}"${String(p[t]) === e ? " selected" : ""}>${l(a)}</option>`)).join("")}</select>`}</label>`)).join("")}</div>`;
 }
 function profSum() {
  const p = k.elig || {}, q = Object.fromEntries(Ua.map((e => [ e[0], e ]))), lab = (t, v) => {
   const o = (q[t][2] || []).find((e => e[0] === String(v)));
   return o ? o[1] : "";
  }, b = [];
  p.work && b.push(lab("work", p.work)), "" !== p.inc && null != p.inc && b.push(lab("inc", p.inc) + " a year"), p.city && b.push("other" === p.city ? "another city" : p.city), 
  p.score && "unk" !== p.score && b.push("new" === p.score ? "no credit history" : "credit score " + lab("score", p.score).replace("750 or more", "750+"));
  return b.join(" · ");
 }
 const pfNoInc = () => Object.assign({}, k.elig, {
  inc: ""
 }), pfNo = c => ENG.hasProf(k.elig) && "no" === ENG.fit(pfNoInc(), c).st;
 function pfWhy(c, x) {
  if (!ENG.hasProf(k.elig)) return "";
  const f = ENG.fit(x ? pfNoInc() : k.elig, c).why.filter((e => "ok" !== e.s));
  return f.length ? `<p class="small pf-w ${f.some((e => "no" === e.s)) ? "no" : "maybe"}">${l(f.map((e => e.w)).join(". "))}.</p>` : "";
 }
 function fitTag(c) {
  if (!ENG.hasProf(k.elig)) return "";
  const f = ENG.fit(k.elig, c);
  return "maybe" === f.st ? ` <span class="tag warn" title="${l(f.why.map((e => e.w)).join(". "))}">Borderline</span>` : "";
 }
 function fitAll() {
  if (!ENG.hasProf(k.elig)) return "";
  const c = CARDS.filter((e => "paused" !== e.status && !e.directoryOnly && ("gated" !== e.status || k.gates[e.gate]))), r = {
   ok: [],
   maybe: [],
   no: []
  };
  c.forEach((e => r[ENG.fit(k.elig, e).st].push(e)));
  const li = e => `<li><button type="button" class="linkbtn" data-card="${e.id}">${l(e.name)}</button>${pfWhy(e)}${ENG.ELIG[e.id] ? `<p class="small" style="margin:2px 0 0">Bank's rule: ${l(ENG.ELIG[e.id].n)}.</p>` : ""}</li>`;
  return `<div class="pf-sum"><h3 class="h3" style="margin:16px 0 4px">All cards for you</h3><p class="small" style="margin:0 0 8px">${l(profSum())}</p><ul class="pf-cnt"><li><b class="num">${r.ok.length}</b><span>likely</span></li><li><b class="num">${r.maybe.length}</b><span>borderline</span></li><li><b class="num">${r.no.length}</b><span>not yet</span></li></ul>${r.maybe.length ? `<details class="acc"><summary>Borderline (${r.maybe.length})</summary><div class="body"><ul class="elig-l">${r.maybe.map(li).join("")}</ul></div></details>` : ""}${r.no.length ? `<details class="acc"><summary>Not yet (${r.no.length})</summary><div class="body"><ul class="elig-l">${r.no.map(li).join("")}</ul></div></details>` : ""}<p class="small" style="margin:8px 0 0">Income rules come from each bank's own page. Credit-score bands are the planner's rule of thumb: banks don't publish score cut-offs, and CIBIL says 750 or more is a good score.</p></div>`;
 }
 function profLine() {
  return ENG.hasProf(k.elig) ? `<p class="note pf-n">Showing cards that fit: ${l(profSum())}. <button class="linkbtn" type="button" data-eligopen>Change</button></p>` : `<button class="pf-btn" type="button" data-eligopen><span class="pf-i" aria-hidden="true">${M("shield")}</span><span><b>Hide cards you can't get</b><small>Add your income, city and credit score. About 30 seconds.</small></span><span class="pf-go" aria-hidden="true">›</span></button>`;
 }
 function profChanged() {
  k.gateSig = "", vmAutoGates(), t("[data-egate]").forEach((x => x.setAttribute("aria-checked", String(!!k.gates[x.dataset.egate])))), 
  Ae.clear(), Me = "", Ee(), K.spends = !0, K.cards = !0, K.plan = !0, K.build = !0, K.home = !0, S(), rs();
 }
 document.addEventListener("change", (e => {
  const t = e.target.closest && e.target.closest("[data-psel]");
  if (!t) return;
  k.elig = Object.assign({
   work: "",
   inc: "",
   rel: "",
   city: "",
   score: ""
  }, k.elig, {
   [t.dataset.psel]: t.value
  }), document.querySelectorAll(`[data-psel="${t.dataset.psel}"]`).forEach((e => e !== t && (e.value = t.value))), 
  t.closest("#secIn") && document.querySelectorAll('[data-elig^="' + t.dataset.psel + ':"]').forEach((e => e.setAttribute("aria-pressed", String(e.dataset.elig === t.dataset.psel + ":" + t.value))));
  const a = document.querySelector("#eligRes");
  a && (a.innerHTML = Za() ? Xa() : '<p class="small">Answer how you earn, your income and the money you keep with one bank to see the premium cards. Every answer also narrows your suggestions.</p>' + fitAll()), 
  profChanged();
 }));
 function Ds(force) {
  const t = e("#applyOut");
  if (!t || !V) return;
  if (!force && !/apply/.test(location.hash)) {
   // speed (6 Dec): the full list is inside a closed panel, so it is scored only when someone opens it
   const o = k.held.filter((e => u[e] && !u[e].directoryOnly)), b = o.length ? o : V.best.cards.map((e => e.id)), n = CARDS.filter((e => "open" === e.status && !e.directoryOnly && !b.includes(e.id) && !k.held.includes(e.id) && ENG.eligible(k, e))).length;
   t.innerHTML = `<details class="acc apl-d"><summary>Every card you can apply for (${n})</summary><div class="body"><p class="small">Loading…</p></div></details>`;
   const d = t.querySelector("details");
   d.addEventListener("toggle", (() => {
    d.open && requestAnimationFrame((() => Ds(!0)));
   }), {
    once: !0
   });
   return;
  }
  const a = ENG.scorer(k, V.M), i = k.held.filter((e => u[e] && !u[e].directoryOnly)), o = i.length ? i : V.best.cards.map((e => e.id)), c = a(o), d = CARDS.filter((e => "open" === e.status && !e.directoryOnly && !o.includes(e.id) && !k.held.includes(e.id) && ENG.eligible(k, e))).map((e => {
   const t = me(e);
   return {
    c: e,
    g: a(o.concat(e.id)) - c,
    why: t ? "Best on " + t.cat.name + " at " + r(t.v) : "No category stands out for your spend"
   };
  })).sort(((e, t) => t.g - e.g)), p = d.filter((e => e.g > 300)), h = d.filter((e => e.g <= 300)), m = V.best.cards.filter((e => xs(e) && !k.held.includes(e.id)));
  const nf = ENG.hasProf(k.elig) ? CARDS.filter((e => "open" === e.status && !e.directoryOnly && !o.includes(e.id) && !k.held.includes(e.id) && !ENG.eligible(k, e) && ENG.eligible(Object.assign({}, k, {
   elig: {}
  }), e))) : [];
  t.innerHTML = `<details class="acc apl-d"${force || /apply/.test(location.hash) ? " open" : ""}><summary>Every card you can apply for (${p.length + h.length})</summary><div class="body"><div class="sheet">\n    <h2 class="h3">Apply for a card</h2>\n    <p class="sub">Every open card you can get, ranked by what it would add a year to ${i.length ? "the cards you hold" : "the best stack for your spend"}, after its fee, ${l(se())}. Apply buttons are partner links.</p>\n    ${m.length ? `<p class="note" style="margin-top:12px">In your best stack: ${l(m.map((e => e.short)).join(", "))}.</p>` : ""}\n    ${p.length ? `<ul class="roles aplist" style="margin-top:8px">${p.map(((e, ix) => Ns({
   c: e.c,
   g: e.g,
   why: e.why,
   base: o,
   top: ix < 3
  }))).join("")}</ul>` : `<p class="empty">No card with an Apply link adds more than ₹300 a year to ${i.length ? "your cards" : "this stack"} for your spend.</p>`}\n  </div>\n  ${h.length ? `<details class="acc"><summary>Other cards with Apply links (${h.length})</summary><div class="body"><ul class="roles aplist">${h.map((e => `<li><div><b>${l(e.c.name)}</b>${fitTag(e.c)}<div class="what">${l(e.why)}${e.c.fee ? "; fee " + s(1.18 * e.c.fee) : "; no fee"}</div></div><div class="ap-r"><span class="num">${e.g > 0 ? n(e.g) : "Adds little"}</span><a class="btn ghost sm" href="${l(REF[e.c.id])}" target="_blank" rel="sponsored noopener noreferrer" aria-label="Apply for ${l(e.c.name)}">Apply</a></div></li>`)).join("")}</ul></div></details>` : ""}\n  ${nf.length ? `<details class="acc"><summary>Not suggested for you yet (${nf.length})</summary><div class="body"><ul class="elig-l">${nf.map((e => `<li><button type="button" class="linkbtn" data-card="${e.id}">${l(e.name)}</button>${pfWhy(e)}</li>`)).join("")}</ul></div></details>` : ""}
  <p class="small" style="margin:4px 4px 0">${l(REF_NOTE)} Approval is the bank's decision; check eligibility and fees on the bank's page.</p></div></details>`;
 }
 const pvCur = () => {
  const S = $("simple"), V = $("savvy"), A = $("accor"), vary = c => !(S[c] === V[c] && V[c] === A[c]), held = (k.held || []).map((e => u[e])).filter((e => e && e.cur && "cash" !== e.cur && CUR[e.cur])).map((e => e.cur));
  const sp = c => Math.max(S[c], V[c], A[c]) - Math.min(S[c], V[c], A[c]), best = held.filter(vary).sort(((x, y) => sp(y) - sp(x)))[0];
  return best || (held.length ? "" : "hdfc");
 }, pvFmt = v => "₹" + (Math.abs(v - Math.round(v)) < .005 ? String(Math.round(v)) : (+v).toFixed(2)), pvEg = e => {
  try {
   const c = pvCur();
   if (!c || !CUR[c]) return "";
   const P = "portal" === e ? $("simple") : "both" === e ? $("savvy") : $("accor", Object.assign({}, k, { stays: Object.assign({}, k.stays, { accor: "accorstay" === e }) })), v = P[c];
   return v > 0 ? `<span class="pts3-eg">1 ${l(CUR[c].label.replace(/s$/, ""))} = ${pvFmt(v)}</span>` : "";
  } catch (x) {
   return "";
  }
 }, pvAt = c => {
  if (!c || "cash" === c.cur || !CUR[c.cur]) return "";
  const v = ENG.pvOf(k, c);
  return v > 0 ? `<span class="pv-at">Each point counted at ${pvFmt(v)} (${l((x => /^Accor/.test(x) ? x : x.toLowerCase())(_e[Fe()] || ""))}). <button class="linkbtn" type="button" data-ptsopen>Change</button></span>` : "";
 };
 // U3 (13 Dec): how much the answer leans on point values: the best set's total with every point worth 20% less and 20%
 // more, and whether the runner-up would then win (runner-up = the best single swap the planner found)
 const sensH = () => {
  try {
   if (!V || !V.best || !V.best.cards || !V.best.cards.length || k.sample) return "";
   const ids = V.best.cards.map((e => e.id)), sc = f => { const pv = {}; for (const c in k.pv) pv[c] = (+k.pv[c] || 0) * f; return ENG.scorer(Object.assign({}, k, { pv: pv })); };
   const lo = sc(.8), hi = sc(1.2), a = lo(ids), b = hi(ids);
   if (!(b - a > 500)) return "";
   const alt = (V.opts && V.opts.moves || []).find((m => "swap" === m.kind && m.h && m.c && ids.includes(m.h.id))), altIds = alt ? ids.map((x => x === alt.h.id ? alt.c.id : x)) : null, flip = altIds && lo(altIds) > a + 300 ? alt : null;
   return `<p class="small sens">If points are worth 20% less or more: ${s(a)} to ${s(b)} a year.${flip ? ` At 20% less, swapping ${l(flip.h.short)} for ${l(flip.c.short)} would edge ahead.` : ""}</p>`;
  } catch (x) { return ""; }
 };
 const Hs = () => `<p class="small valsw-x">Points counted ${{ portal: "as vouchers or cashback", accor: "for flights and hotels", both: "for business-class flights", custom: "at your own values" }[Fe()] || "as vouchers or cashback"}. <button class="linkbtn" type="button" data-ptsopen>Change</button></p>${sensH()}`;
 document.addEventListener("click", (e => {
  if (!e.target.closest("[data-scen-save]") || !V) return;
  const t = V.best, a = (k.held.length ? "With " + k.held.length + " card" + (1 === k.held.length ? "" : "s") : "Best stack") + " · " + i(ls()) + " a month";
  k.scen = (k.scen || []).concat({
   n: a,
   cards: t.cards.map((e => e.short)).join(" + "),
   net: Math.round(t.net),
   d: (new Date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
   })
  }).slice(-6), S(), K.build = !0, mt("build");
 }));
 function Vs(e) {
  return "function" == typeof window.VM_SEARCH ? Promise.race([ window.VM_SEARCH(e).catch((() => null)), new Promise((r => setTimeout((() => r(null)), 21e3))) ]) : Promise.resolve(null);
 }
 function Us(e) {
  const t = JSON.parse(JSON.stringify(k));
  if (t.mode = "around", "basic" === e) return t.val = "easy", t.pv = $("easy"), 
  t;
  const a = k.duo && k.duo.accor, s = k.duo && k.duo.biz;
  return a && s ? t.pv = $("savvy") : a ? t.pv = $("accor") : s ? (t.pv = $("savvy"), t.pv.hsbc = 1.8) : t.pv = $("simple"), 
  t.val = "custom", t;
 }
 const Ws = e => JSON.stringify([ e.held, e.spend, e.gates, e.max, e.ltf, e.opts, e.pv, e.feeCap, e.pump, e.stays ]), Ys = {
  basic: null,
  opt: null,
  kb: "",
  ko: "",
  run: 0
 };
 async function Ks() {
  const t = ++Ys.run;
  for (const a of [ "basic", "opt" ]) {
   const s = Us(a), n = Ws(s);
   if (("basic" === a ? Ys.kb : Ys.ko) === n) continue;
   let i = null;
   if (V && Ws(Object.assign(JSON.parse(JSON.stringify(k)), {
    mode: "around"
   })) === n && "around" === k.mode) i = V; else {
    const e = await Vs(s);
    if (t !== Ys.run) return;
    if (e) try {
     i = ENG.assemble(s, e);
    } catch (e) {
     i = null;
    }
   }
   if (t !== Ys.run) return;
   "basic" === a ? (Ys.basic = i, Ys.kb = n) : (Ys.opt = i, Ys.ko = n);
   const r = e("#duo");
   r && (r.innerHTML = Zs());
  }
 }
 function Js(e, t, a, n) {
  return t && t.length ? `<div class="stk"><p class="stk-t">${l(e)}</p><ul class="stk-l">${t.map((e => `<li><button type="button" data-card="${e.id}"><span class="stk-sw${CI.has(e.id) ? " img" : ""}" style="--a:${e.a};--b:${e.b}${CI.has(e.id) ? ";--ci:url(" + CIU(e.id) + ")" : ""}" aria-hidden="true"></span><span class="stk-n">${l(e.short)}</span>${k.held.includes(e.id) ? '<span class="tag good">Yours</span>' : '<span class="tag ink">New</span>'}</button></li>`)).join("")}</ul><p class="stk-v num">${s(a)}<small> a year</small></p>${n ? `<p class="stk-x">${n}</p>` : ""}</div>` : "";
 }
 function Qs(e, t) {
  if (!e) return '<p class="small" role="status">Working it out…</p>';
  const a = k.held.filter((e => u[e] && !u[e].directoryOnly)), i = a.length && e.current ? e.current.net : null, r = a.length ? Js("Best with the cards you have", e.best.cards, e.best.net, null !== i ? "" + (e.best.net - i > 500 ? n(e.best.net - i) + " a year more than your cards today" : "Your cards already do this") : "") : "", o = Js(a.length ? "Best brand-new set" : "Best set to get", e.scratchBest.cards, e.scratchBest.net, a.length && e.scratchBest.net - e.best.net > 500 ? n(e.scratchBest.net - e.best.net) + " more than building around yours" : a.length ? "No better than building around yours" : "");
  return `${null !== i ? `<p class="stk-today">Your cards today: <b class="num">${s(i)}</b> a year</p>` : ""}${r}${o}`;
 }
 function Zs() {
  const e = k.duo && k.duo.accor, t = k.duo && k.duo.biz, a = !e && !t;
  return `<div class="duo2">\n    <div class="duo-c"><div class="duo-h"><b>Basic</b><small>Each card at its best easy redemption: bank portal, catalogue or vouchers, no transfers</small></div>${Qs(Ys.basic)}</div>\n    <div class="duo-c alt"><div class="duo-h"><b>Travel value</b><small>Points moved to hotels or airlines, where they are often worth more</small></div>\n      <div class="duo-tg" role="group" aria-label="How you would use points"><button type="button" class="chip" data-duo="accor" aria-pressed="${!!e}">Accor hotels</button><button type="button" class="chip" data-duo="biz" aria-pressed="${!!t}">Business-class flights and hotels</button></div>\n      ${a ? '<p class="small">Both off: this is the same as Basic. Switch one on to compare.</p>' : Qs(Ys.opt)}\n      ${a ? "" : '<button class="linkbtn" type="button" data-duo-use style="margin-top:8px">Use this way of valuing points everywhere</button>'}</div>\n  </div>\n  <p class="small" style="margin:12px 0 0">Every figure is an estimate after card fees, for your spending. Accor counts HSBC points at about ₹2 each; business class counts transfer values for airline miles. Tap a card for details.</p>`;
 }
 function Xs() {
  const t = V.best, a = e("#buildOut");
  if (V.local) return void (a.innerHTML = lastOk ? '<div class="sheet gc-wait" role="status"><h2 class="h3">Working out the best cards for you…</h2><p class="sub">This takes a few seconds. Your own cards are already on Home, Pay and My cards.</p></div>' : '<div class="sheet gc-wait" role="status"><h2 class="h3">The best cards could not be worked out just now</h2><p class="sub">Your own cards still work everywhere else. <button class="linkbtn" type="button" data-vm-retry>Try again</button></p><p class="small" style="margin:6px 0 0;color:var(--ink-3)">Reference ' + vmRef() + ' (quote it if you contact us)</p></div>');
  if (!CATS.some((e => fe(e.id) > 0))) return void (a.innerHTML = `<div class="sheet gc-cold"><h2 class="h3">See the best cards for your spending</h2><p class="sub">Three quick questions: your cards, rough spending and how you use points. Rough numbers are fine.</p><button class="btn gc-cta" type="button" data-wizard>Find my best cards (about a minute)</button><details class="gc-quick"><summary>Or just pick a monthly spend</summary><p class="small" style="margin:8px 0 0">See the best cards for a typical mix at that level. Open-to-apply cards only.</p>${tierChips()}</details></div>`);
  t.per.forEach((e => {
   e.label = e.yrSpend < 1 ? "Not needed" : "Anchor" === e.role.role ? "Your main card" : e.role.role + " card";
  }));
  const o = t.per.slice().reverse().map(((e, t) => {
   const a = e.c, s = e.yrSpend > 0 ? i(e.yrSpend / 12) + " a month goes on this card" : "Not needed for your spending";
   // P3 (8 Dec): a bank's own card image keeps its logos clear: the card's role, name and monthly amount sit in a strip above it
   if (CI.has(a.id)) return `<div class="cc-slot img" role="listitem" style="--z:${t + 1};--i:${t}"><button class="cc cc-i" type="button" data-front style="--ci:url(${CIU(a.id)});--slot:var(--s${e.slot})" aria-label="${l(e.label)} · ${l(a.short)}: ${l(a.name)}, ${l(s)}"><span class="cc-strip"><span class="sd" aria-hidden="true"></span><span class="cc-st-n">${l(e.label)} · ${l(a.short)}</span><span class="cc-st-v num">${e.yrSpend > 0 ? l(i(e.yrSpend / 12)) + " a month" : ""}</span></span><span class="cc-art" aria-hidden="true"></span></button></div>`;
   return `<div class="cc-slot" role="listitem" style="--z:${t + 1};--i:${t}"><button class="cc${CI.has(a.id) ? " has-img" : ""}" type="button" data-front style="--a:${a.a};--b:${a.b};${CI.has(a.id) ? "--ci:url(" + CIU(a.id) + ");" : ""}--slot:var(--s${e.slot})" aria-label="${l(e.label)} · ${l(a.short)}: ${l(a.name)}, ${l(s)}"><span class="cc-top"><span class="cc-bank">${l(a.bank)}</span><span class="cc-role"><span class="sd" aria-hidden="true"></span>${l(e.label)}</span></span><span class="cc-name">${l(a.short)}</span>${I}<span class="cc-val num">${l(s)}</span></button></div>`;
  })).join("");
  let c = "", gcBest = 0, gcScratch = "";
  const p = Kt();
  if (V.current && k.held.length) {
   const e = t.net - V.current.net;
   // 10 Dec (OQ25): "Build around my cards" keeps every card you hold; when dropping or swapping one beats the whole set, say so first
   const bo = "around" === k.mode && V.opts ? (V.opts.moves || []).filter((m => "swap" === m.kind)).concat(V.opts.drops || []).sort(((a, b) => b.g - a.g))[0] : null, bx = bo && bo.g > Math.max(e, 0) + 500 && ("swap" === bo.kind || "drop" === bo.kind) ? `<div class="pill up better">Better still: ${"swap" === bo.kind ? "swap " + l(bo.h.short) + " for " + l(bo.c.short) : "drop " + l(bo.c.short)}, ${n(bo.g)} a year</div><p class="small better-n">That beats this set${e > 500 ? ` (${n(e)})` : ""}: building around your cards keeps every card you hold, and ${(x => x.fee > 0 && !x.relWaived ? `${l(x.short)} costs more in fees than it adds once ${"swap" === bo.kind ? l(bo.c.short) + " takes" : "your other cards take"} its spend` : `${l(x.short)} takes one of your ${k.max} card places without adding much`)("swap" === bo.kind ? bo.h : bo.c)}.</p>` : "";
   // 11 Dec (N2, Ankit): lead with the higher figure everywhere, the same one Home shows; say which approach gives it
   // U2 (13 Dec UX audit): one headline, the single best move for the cards you hold (adding the set below, or a swap or
   // drop), with its yearly gain after fees. "If I were starting today" moves to its own panel lower down.
   const cand = [];
   e > 500 && cand.push({ g: e, h: `<div class="pill up">${n(e)} a year more than your cards make today</div>` });
   bx && cand.push({ g: bo.g, h: bx.replace("Better still:", "Best move:") });
   cand.sort(((a, b) => b.g - a.g)), gcBest = cand.length ? cand[0].g : 0;
   const hi = p && "around" === k.mode && p.fromScratch && p.gap > Math.max(gcBest, 0) + 500;
   gcScratch = hi ? `<div class="sheet gc-scratch"><h2 class="h3">Starting from scratch?</h2><p class="sub">With ${l(p.cards.map((x => x.short)).join(" + "))} you would make <b class="num pos">${n(p.gap)}</b> a year more than your cards today, ${n(p.gap - Math.max(gcBest, 0))} more than the best move above. It means closing or no longer using cards you hold.</p><button class="btn ghost sm" type="button" data-mode="scratch">See that set</button></div>` : "";
   c = (cand.length ? cand[0].h : p && p.gap > 500 ? '<div class="pill flat">Best you can do with the cards you hold</div>' : '<div class="pill flat">You don\'t need another card for this spend</div>') + (p ? `<div class="hero-bars">${Jt(p)}${p.fromScratch && "around" === k.mode ? `<p class="small" style="margin:8px 0 0;text-align:center">Best if starting today: ${l(p.cards.map((e => e.short)).join(" + "))}, which replaces more of your cards. See “Starting from scratch?” below.</p>` : ""}</div>` : "");
  }
  let m = "";
  const b = k.held.filter((e => u[e] && !u[e].directoryOnly));
  if (b.length) {
   // 10 Dec (N3): one number per card everywhere: the engine's own "what you lose without it" (V.current.per.marg), the same
   // figure My cards and Home use, measured against your cards' full yearly total
   const a = V.current ? Object.fromEntries(V.current.per.map((e => [ e.c.id, e ]))) : {}, full = b.every((e => a[e] && "number" == typeof a[e].marg)), e = full ? null : ENG.scorer(k, V.M), t = full ? V.current.net : e(b), i = b.map((s => ({
    c: u[s],
    m: full ? a[s].marg : t - e(b.filter((e => e !== s))),
    p: a[s]
   }))).sort(((e, t) => t.m - e.m));
   // audit 13 Dec (#4): one verdict per card. When swapping a card you hold for another beats keeping it by more than
   // ₹500 a year, the card says "Swap", not "Keep", so it never contradicts the swap suggestion above
   const SWP = {};
   ((V.opts && V.opts.moves) || []).forEach((mv => { "swap" === mv.kind && mv.h && mv.g > 500 && (!SWP[mv.h.id] || mv.g > SWP[mv.h.id].g) && (SWP[mv.h.id] = mv); }));
   m = `<div class="sheet"><div class="between"><h2 class="h3">What each of your cards adds</h2><span class="small">A year, after its fee</span></div>\n      <p class="sub">Your cards together make ${s(t)} a year. This is what you would lose without each one, with its spend moved to your other cards.</p>\n      <ul class="roles aplist" style="margin-top:8px">${i.map((e => `<li><div><b>${l(e.c.name)}</b> ${function(e) {
    return SWP[e.c.id] ? `<span class="tag warn">Swap for ${l(SWP[e.c.id].c.short)}</span>` : e.m < -100 ? Yt(e) ? '<span class="tag warn">Not used: close or go free</span>' : '<span class="tag warn">Fee outweighs it</span>' : e.m < 300 ? '<span class="tag">Adds little</span>' : '<span class="tag good">Keep</span>';
   }(e)}<div class="what">${l(function(e) {
    const t = e.p && e.p.fee > 0 ? s(e.p.fee) + " fee" : "fee";
    if (SWP[e.c.id]) return `${e.m < 0 ? "It costs " + s(-e.m) + " more in fees than it earns" : "It adds " + s(e.m) + " a year today"}, and swapping it for ${SWP[e.c.id].c.short} would add ${s(SWP[e.c.id].g)} a year across your cards.`; // U2: never "adds ₹0" beside a negative figure
    return e.m < -100 ? Yt(e) ? `Your other cards take all its spend, so its ${t} is pure cost. Before renewal, ask for a lifetime-free version or close it, after using or moving its points.` : `Its ${t} is more than it adds over your other cards. At renewal, ask for a waiver or a lifetime-free switch; otherwise use its points and close it.` : e.m < 300 ? "Your other cards do almost the same job." : "Worth keeping for this spend.";
   }(e))}</div></div><div class="num ${e.m >= 0 ? "pos" : "neg"}">${n(e.m)}</div></li>`)).join("")}</ul></div>`;
  }
  const f = t.per.reduce(((e, t) => e + t.yrSpend), 0), v = t.per.reduce(((e, t) => e + t.earn), 0), y = t.per.reduce(((e, t) => e + t.ms.value + t.renew), 0), g = t.per.reduce(((e, t) => e + t.fee), 0), $ = 12 * t.cats.reduce(((e, t) => e + (t.rem > 1 && t.list.length ? t.rem : 0)), 0), w = t.net - (v + y - g), x = `<details class="acc how"><summary>How we calculate ${s(t.net)}</summary><div class="body">\n    <ol class="calc">\n      <li><span>Your spend a year</span><b class="num">${s(f)}</b></li>\n      <li><span>Rewards earned on it, card by card, at the best rate each spend can get, after every monthly and yearly cap${$ > 1 ? ` (${s($)} a year of spend is past its caps and earns nothing)` : ""}; points valued ${l(se())}</span><b class="num pos">+${s(v)}</b></li>\n      <li><span>Milestone bonuses you reach and renewal benefits</span><b class="num pos">+${s(y)}</b></li>\n      <li><span>Annual fees, with GST, unless your spend clears the waiver</span><b class="num neg">−${s(g)}</b></li>\n      ${Math.abs(w) > 1 ? `<li><span>Cards with almost no spend are counted at zero, not at their renewal benefit</span><b class="num">${w > 0 ? "+" : "−"}${s(Math.abs(w))}</b></li>` : ""}\n      <li class="tot"><span>A year, after fees</span><b class="num">${s(t.net)}</b></li>\n    </ol>\n    <p class="small" style="margin:8px 0 0">The planner checks every mix of up to 3 cards, then a guided search up to ${k.max} cards; it routes each spend to the card that pays most until its cap is used, then moves the rest to the next best. Change point values in Settings.</p>\n  </div></details>`;
  let S = "";
  !1 && (S = `<p class="note">Starting from scratch, ${l(V.scratchBest.cards.map((e => e.short)).join(" + "))} would make ${s(V.scratchBest.net)}, ${n(V.scratchBest.net - t.net)} more. Switch the approach to "Start from scratch" to see it.</p>`);
  const ord = (() => {
   if (!k.noCard || k.held.length || !V.M) return "";
   const sc = ENG.scorer(k, V.M), ids = t.per.filter((x => x.yrSpend > 0)).map((x => x.c.id)), o = [];
   for (;o.length < ids.length; ) {
    let b = null, bv = -1 / 0;
    ids.filter((x => !o.includes(x))).forEach((x => {
     const v = sc(o.concat(x));
     v > bv && (bv = v, b = x);
    })), o.push(b);
   }
   if (o.length < 2) return "";
   const when = [ "Apply now", "After 6–12 months of paying on time", "After another 6–12 months" ];
   return `<div class="sheet ord-s"><h2 class="h3">Apply in this order</h2><p class="sub">New to credit? Start with one card and pay it in full on time. Each new card is easier to get once you have a record, and too many applications at once can hurt your score.</p><ol class="roles aplist ord-l" style="margin-top:8px">${o.map(((x, i) => `<li><div><b>${l(u[x].short)}</b><div class="small">${when[i] || "Later"}</div></div><div class="num">${s(sc(o.slice(0, i + 1)))}<span class="small"> a year ${i ? "with the cards above" : "on its own"}</span></div></li>`)).join("")}</ol></div>`;
  })(), A = se(), M = ord + (k.held.length ? "" : `<p class="note">No cards picked yet, so this is the best stack you can apply for${Object.values(k.gates).some(Boolean) ? " with the relationships you switched on" : " without a relationship or invite"}. <a href="#cards">Pick the cards you hold</a> to build around them.</p>`), C = V.opts || {
   moves: [],
   gated: [],
   drops: [],
   tops: [],
   held: 0
  }, j = e => {
   const t = me(e);
   return (t ? r(t.v) + " back on " + t.cat.name : "Helps across your spends") + (e.relWaived ? "; no fee with the bank relationship" : "");
  }, L = e => {
   const t = e.c;
   let a, r, o = "";
   "add" === e.kind ? (a = "Add " + t.name, r = j(t), o = be(t)) : "swap" === e.kind ? (a = "Swap " + e.h.short + " for " + t.name, 
   r = j(t), o = be(t)) : "drop" === e.kind ? (a = "Drop " + t.name, r = vmDropFee(t) + "its spend moves to your other cards. Move its points out first.") : (a = "Push " + t.short + " to " + i(e.at), 
   r = e.label + ". Move " + ee(e.moves.map(((e, t) => X(e.cat) + " (" + s(e.amt) + (t ? "" : " a month") + ")"))) + " to it."), 
   "drop" !== e.kind && "top" !== e.kind && !ENG.eligible(k, t) && t.gate && (o = `<span class="tag warn">Needs ${l(GATES[t.gate].need || GATES[t.gate].label)}</span>`);
   "add" !== e.kind && "swap" !== e.kind || !ENG.eligible(k, t) || As(t);
   let c = "";
   if ("add" === e.kind || "swap" === e.kind) {
    const a = "best" !== e.ref && k.held.length ? k.held.filter((e => u[e] && !u[e].directoryOnly)) : V.best.cards.map((e => e.id)), s = "swap" === e.kind ? a.filter((t => t !== e.h.id)).concat(t.id) : a.concat(t.id);
    c = js(a, s, t.id, "swap" === e.kind ? e.h.id : null);
   }
   const d = "drop" === e.kind || "top" === e.kind ? "" : t.fee && !t.relWaived ? s(1.18 * t.fee) : "Free", p = "add" !== e.kind && "swap" !== e.kind || !ENG.eligible(k, t) || !xs(t) || k.held.includes(t.id) ? "add" === e.kind || "swap" === e.kind ? `<button class="btn ghost sm" type="button" data-card="${t.id}">Details</button>` : "" : `<a class="btn sm ghost" href="${l(REF[t.id])}" target="_blank" rel="sponsored noopener noreferrer" aria-label="Apply for ${l(t.name)}">Apply</a>`;
   return `<tr><td><b>${l(a)}</b> ${o}${c ? `<details class="why-d"><summary>Why?</summary>${c}</details>` : ""}</td><td>${l(r)}</td><td class="r num">${d}</td><td class="r num pos"><b>${n(e.g)}</b></td><td class="r">${p}</td></tr>`;
  }, B = e => `<div class="tbl-wrap" tabindex="0"><table class="tbl opt-t"><thead><tr><th>What to do</th><th>What you get</th><th class="r">Fee a year</th><th class="r">You gain a year</th><th class="r"><span class="vh">Action</span></th></tr></thead><tbody>${e.map(L).join("")}</tbody></table></div>`, R = `<div class="sheet" id="optSheet">\n    <h2 class="h3">Your options</h2>\n    <p class="sub">${C.held ? "Each change compared with the cards you have today, after fees." : "Compared with the cards above, after fees. Add the cards you have to see what to add, swap or drop."}</p>\n    ${C.moves.length ? B(C.moves) : C.held ? '<p class="empty">You don\'t need another card: no single add or swap gains more than ₹500 a year.</p>' : ""}\n    ${C.tops.length ? '<div class="h4 sp">Spend a little more to unlock a bonus</div>' + B(C.tops) : ""}\n    ${C.drops.length ? '<div class="h4 sp">Cards that cost more than they give</div>' + B(C.drops) : ""}\n    ${C.gated.length ? '<div class="h4 sp">Premium cards, if you qualify</div><p class="sub">These need a bank relationship or an invite. <button class="linkbtn" type="button" data-eligopen>Check if you may qualify</button></p>' + B(C.gated) : ""}\n  </div>`;
  let O = "";
  if (V.ret) {
   const e = V.ret.p, t = `<div class="switch"><div class="t">I keep about ₹1 crore on average with HDFC<small>Savings, current and fixed deposits together, averaged over the year (HDFC calls this Retail Liability Value).</small></div><button class="tog" type="button" role="switch" data-hdfcrel aria-checked="${!!k.hdfcRel}" aria-label="I keep about ₹1 crore on average with HDFC"></button></div>`;
   let a;
   if (k.hdfcRel) a = '<p class="p">You said you keep about ₹1 crore on average with HDFC, which HDFC accepts in place of the spend test (Oct 2025 FAQ). Check with HDFC that this still applies to you.</p>'; else {
    const t = e.moves.slice(0, 5).map(((e, t) => `${X(e.cat)} (${s(e.amt)}${t ? "" : " a month"})`));
    e.moves.length > 5 && t.push(`${e.moves.length - 5} smaller ${e.moves.length - 5 == 1 ? "category" : "categories"}`), 
    a = `<p class="p">To keep Infinia, HDFC’s Oct 2025 FAQ asks for ₹18 lakh a year of spend on it (add-on cards count), or about ₹1 crore kept with HDFC on average, counted January to December. The routing above estimates ${i(e.have)} a year through Infinia, ${i(e.target - e.have)} short. Check the bank’s current communication for your card.</p>` + (e.feasible ? `<p class="p">Cheapest fix: move ${l(ee(t))} to Infinia. That costs ${s(e.cost)} a year ${A}, so this stack makes ${s(e.net)} with the card kept.${V.ret.win ? ` On that basis ${l(V.ret.win.a.cards.map((e => e.short)).join(" + "))} edges ahead at ${s(V.ret.win.pnet)}.` : ""}</p>` : `<p class="p">Even with every eligible rupee it reaches ${i(e.newHave)} a year. Keeping it needs more eligible Infinia spend or the ₹1 crore average annual Retail Liability Value test; otherwise weigh a downgrade against what Infinia adds.</p>`) + '<p class="small" style="margin:8px 0 0">Spend since 1 April counts; your HDFC statement shows the year-to-date total.</p>';
   }
   // L24 (13 Dec): the renewal check folds away; its summary keeps the one fact that matters (covered or short by how much)
   O = `<details class="sheet ren-d"><summary class="between"><h2 class="h3">Infinia renewal check</h2>${k.hdfcRel ? '<span class="tag good">Marked covered</span>' : `<span class="tag warn">${i(e.target - e.have)} short</span>`}</summary>${a}<div style="margin-top:8px">${t}</div></details>`;
  }
  const F = t.per.map((e => {
   const a = k.held.includes(e.c.id);
   let r;
   if (e.yrSpend < 1) r = `Not needed for your spending: no category pays more here than on your other cards ${A}.` + ("hsbc" === e.c.cur ? " If you redeem HSBC points at Accor or Qatar, set HSBC to ₹2 in settings and it earns its place." : ""); else {
    const a = t.cats.map((t => ({
     id: t.id,
     amt: t.list.filter((t => t.c.id === e.c.id)).reduce(((e, t) => e + t.amt), 0)
    }))).filter((e => e.amt >= 1)).sort(((e, t) => t.amt - e.amt)).slice(0, 4);
    r = `${"Anchor" === e.role.role ? "Your main card" : e.role.role + " card"}. Carries ${a.map((e => X(e.id) + " " + s(e.amt))).join(", ")}${a.length ? " a month" : ""}. Earns ${s(e.earn)}${e.ms.value > 1 ? " plus " + s(e.ms.value) + " in bonuses (" + e.ms.hit.map(vmMsLbl).join("; ") + ")" : ""} on ${i(e.yrSpend)}${e.fee ? ", fee " + s(e.fee) : ""}.${!k.held.includes(e.c.id) && e.yrSpend < 6e3 && e.earn > 0 ? " Gets under ₹6,000 a year of your spend here, so it is counted at ₹0: not worth a new card for that." : ""}`;
   }
   return `<li><span class="dot s${e.slot}" aria-hidden="true"></span><div><b>${gLink(e.c)}</b> ${a ? '<span class="tag good">You hold it</span>' : '<span class="tag ink">New</span>' + As(e.c)}<div class="what">${l(r)}</div></div><div class="num ${e.marg >= 0 ? "pos" : "neg"}" title="Net value with the card minus without it">${n(e.marg)}</div></li>`;
  })).join(""), _ = Object.fromEntries(t.per.map((e => [ e.c.id, e.slot ]))), P = t.cats.filter((e => e.spend > 0)).sort(((e, t) => t.value - e.value)).map((e => {
   const t = {};
   e.list.forEach((e => {
    t[e.c.id] = (t[e.c.id] || 0) + e.amt;
   }));
   const a = Object.entries(t).sort(((e, t) => t[1] - e[1])).map((([e]) => `<span class="row" style="gap:8px;display:inline-flex"><span class="dot s${_[e]}" aria-hidden="true" style="margin:0"></span>${l(u[e].short)}</span>`)).join(" ");
   return `<tr class="click" data-goto="${e.id}"><td><button class="linkbtn rowbtn" type="button" data-goto="${e.id}">${l(h[e.id].name)}</button><div class="small num">${s(e.spend)} a month</div></td><td>${a || '<span class="small">Nothing earns here</span>'}${e.rem > 1 && e.list.length ? `<div class="small">${s(e.rem)} a month earns nothing</div>` : ""}</td><td class="r num"><span class="rate">${r(e.rate)}</span><div class="small">${s(e.value)}</div></td></tr>`;
  })).join(""), N = t.per.map((e => {
   const t = e.ms.hit.map(vmMsLbl).join("; ");
   return `<tr><td><span class="dot s${e.slot}" aria-hidden="true" style="margin:0 8px 0 0"></span>${l(e.c.short)}<div class="small">${l(e.feeNote)}${t ? ". Milestones: " + l(t) : ""}</div></td><td class="r num">${e.fee ? s(e.fee) : "₹0"}</td><td class="r num">${e.renew + e.ms.value ? s(e.renew + e.ms.value) : "₹0"}</td></tr>`;
  })).join(""), D = t.per.reduce(((e, t) => e + t.fee - t.renew - t.ms.value), 0), H = V.alts.map((e => `<li><div><b>${l(e.cards.map((e => e.short)).join(" + "))}</b>${t.net - e.net < 1e3 ? ' <span class="tag">About the same</span>' : ""}</div><div class="num" style="text-align:right">${s(e.net)}<div class="small neg">${n(e.net - t.net)}</div></div></li>`)).join(""), z = V.adds.slice(0, 4).map((e => `<li><div><b>${l(e.c.name)}</b> ${be(e.c)}${As(e.c)}<div class="what">${e.fills ? "Best on " + l(e.fills.cat.name) + " at " + r(e.fills.v) : ""}${e.c.fee ? "; fee " + s(1.18 * e.c.fee) : "; no fee"}</div></div><div class="num pos">${n(e.n)}</div></li>`)).join("");
  {
   // U7 (13 Dec UX audit): the band shows the key number: the best move's yearly gain after fees, or the set's yearly value
   const bn = document.getElementById("planBandN");
   if (bn) {
    // 15 Dec (Ankit): the band shows the highest gain on offer, the same figure as Home's Get a card tile and "next step"
    // (the best move with the cards you hold, or the best set if you started today, whichever is more)
    const kp = k.held.length && V.current ? Kt() : null, g = Math.max(k.held.length && V.current ? gcBest : 0, kp ? kp.gap : 0), txt = g > 500 ? `<small>Up to</small> +${s(g)} <small>a year more, after fees</small>` : k.held.length ? "" : `${s(t.net)} <small>a year after fees, from the best set</small>`;
    bn.innerHTML = txt, bn.hidden = !txt || !!k.sample && !k.held.length;
   }
  }
  a.innerHTML = `\n  ${k.held.length ? `<div class="gc-pick" role="radiogroup" aria-label="How to build your plan"><button type="button" class="gc-o" role="radio" data-mode="around" aria-checked="${"around" === k.mode}"><b>Add to my cards</b><small>Keep the ${k.held.length} you hold and see what to add</small>${"scratch" !== k.mode && gcBest > 500 ? `<em class="gc-g num">+${s(gcBest)} a year</em>` : ""}</button><button type="button" class="gc-o" role="radio" data-mode="scratch" aria-checked="${"scratch" === k.mode}"><b>If I were starting today</b><small>The best set from any cards, as if you had none</small>${(() => { const b = "scratch" === k.mode ? null : V.scratchBest, g = b && V.current ? b.net - V.current.net : null; return null != g && g >= 500 ? `<em class="gc-g num">+${s(g)} a year</em>` : ""; })()}</button></div>` : ""}${profLine()}\n  <div class="hero">\n    <div class="guil-slot"></div>\n    <div class="hero-ctrl top">\n      <div class="max-row"><span class="small">Up to</span><div class="seg" role="group" aria-label="Maximum cards in the set">${vmMaxOpts().map((e => `<button type="button" data-max="${e}" aria-pressed="${k.max === e}">${e}</button>`)).join("")}</div><span class="small">cards</span></div>\n    </div>\n    <div class="total">\n      ${k.held.length && V.current && "scratch" !== k.mode ? (() => {
       // R1 (8 Dec): the verdict first: what your cards earn today, then what this set adds
       const N = k.held.filter((e => u[e] && !u[e].directoryOnly)).length, g = t.net - V.current.net;
       return `<p class="verdict-l">Your ${N} ${1 === N ? "card today earns" : "cards today earn"} <b class="num">${s(V.current.net)}</b> a year after fees.${g >= 500 ? " With this set:" : ""}</p>`;
      })() : ""}<div class="big num" id="bigNum" aria-live="polite">${s(t.net)}</div>\n      <div class="cap">${"scratch" === k.mode || !k.held.length ? "If you were starting today" : "Best with the cards you have"}: what up to ${k.max} cards would earn you each year after the first, once fees are paid${V.current && k.held.length && "scratch" === k.mode ? `<br>Your cards today: <b class="num">${s(V.current.net)}</b> a year` : ""}</div>\n      ${Hs()}\n      ${c}\n    </div>\n    <div class="wallet" id="fan" role="list" aria-label="Recommended cards, main card in front">${o}</div><p class="small fan-note" style="text-align:center;margin:6px 0 0">Each card shows what it adds on top of the others, so these do not add up to the total.</p>${(() => {
      // R1 (8 Dec, owner note): Apply and More details next to each suggested card
      const nw = t.per.filter((e => !k.held.includes(e.c.id) && (e.yrSpend > 0 || e.marg > 0)));
      return nw.length ? `<div class="sugg" role="list" aria-label="Cards to get">${nw.map((e => {
       const c = e.c, ok = ENG.eligible(k, c), ap = ok && xs(c) ? `<a class="btn sm ghost" href="${l(REF[c.id])}" target="_blank" rel="sponsored noopener noreferrer" aria-label="Apply for ${l(c.name)}">Apply</a>` : ok && "open" === c.status && /^https:\/\//.test(c.source || "") ? `<a class="btn sm ghost" href="${l(c.source)}" target="_blank" rel="noopener noreferrer" aria-label="${l(c.name)} on the bank's site">Bank's page</a>` : !ok && c.gate && GATES[c.gate] ? `<span class="tag warn">Needs ${l(GATES[c.gate].need || GATES[c.gate].label)}</span>` : "";
       return `<div class="sugg-i" role="listitem"><div class="sugg-t"><b>${gLink(c)}</b><span class="small num">${e.marg > 0 ? n(e.marg) + " a year" : ""}${c.fee && !c.relWaived ? " · fee " + s(1.18 * c.fee) : " · no fee"}</span>${ok && c.gate && GATES[c.gate] ? `<span class="small sugg-g">${l(((Ka.find((x => x.id === c.id)) || {}).need || GATES[c.gate].label + ": " + GATES[c.gate].d).replace(/\.?$/, "."))}</span>` : ""}</div><div class="sugg-b">${ap}<button class="btn ghost sm" type="button" data-card="${c.id}">More details</button></div></div>`;
      })).join("")}</div>` : "";
     })()}\n    <div class="hero-ctrl">${k.held.length ? '<a class="btn ghost sm" href="#cards">Edit cards</a>' : '<a class="btn sm" href="#cards">Add the cards I have</a>'}<a class="btn ghost sm" href="#spends">${ls() > 0 ? `Edit spending (₹${Math.round(ls()).toLocaleString("en-IN")} a month)` : "Add your spending"}</a></div>\n  </div>\n  ${(() => {
    // F-53 (8 Dec): one "Watch out" strip: spends nothing in the set earns on, and fees the card's own rewards do not cover
    const z = t.cats.filter((e => e.spend > 0 && e.value < 1)).map((e => h[e.id].name)), f = t.per.filter((e => e.fee > 0 && e.earn + e.ms.value + e.renew < e.fee)).map((e => e.c.short));
    // 10 Dec (report H, OQ1): HDFC usually issues a second main card as a floater on your existing limit; say so instead of hiding the set
    const hm = t.cards.filter((c => [ "infinia", "dcb", "bizblack", "regalia", "millennia", "pixelplay", "pixelgo", "hdfcfreedom", "bizpower", "bizgrow" ].includes(c.id))), hn = hm.filter((c => !k.held.includes(c.id)));
    const fl = hm.length >= 2 && hn.length ? `<li>${l(ee(hm.map((c => c.short))))}: HDFC usually gives a second main card as a floater on your existing credit limit, and decides case by case. Ask HDFC (or your relationship manager) before you apply.</li>` : "";
    return z.length || f.length || fl ? `<div class="watch" role="note"><b>Watch out</b><ul>${fl}${z.length ? `<li>${l(ee(z))} ${z.length > 1 ? "earn" : "earns"} nothing on these cards.</li>` : ""}${f.length ? `<li>${l(ee(f))}: in this set, the other cards take most of your spends, so ${f.length > 1 ? "they earn" : "it earns"} less than ${f.length > 1 ? "their fees" : "its fee"} here (and may miss ${f.length > 1 ? "their" : "its"} spend waiver). ${f.length > 1 ? "They stay" : "It stays"} because the set does better with ${f.length > 1 ? "them" : "it"} than without.</li>` : ""}</ul></div>` : "";
   })()}
  ${gcScratch}
  ${k.feeCap ? `<p class="note">Showing cards with an annual fee up to ${s(k.feeCap)} a year with GST, so suggestions stay realistic. <button class="linkbtn" type="button" data-feecap="0">Show all cards</button></p>` : ""}\n  ${M}\n  ${R}\n  ${m}\n  ${S}\n  ${O}\n  <details class="acc more-d" id="fullBreak"><summary>See the full breakdown: charts, caps, fees and alternatives</summary><div class="body stack">\n  ${function(e) {
   const t = e.per.filter((e => e.yrSpend > 0 || e.fee > 0));
   if (!t.length) return "";
   const a = Math.max(1, ...t.map((e => e.earn + e.ms.value + e.renew)), ...t.map((e => e.fee))), i = e => (Math.max(0, e) / a * 100).toFixed(1);
   return `<div class="sheet"><div class="between"><h2 class="h3">Where the value comes from</h2><span class="small">A year</span></div>\n    <div class="nchart" role="table" aria-label="Rewards, bonuses and fees by card">${t.map((e => `<div class="nrow" role="row"><span class="nlab" role="cell">${l(e.c.short)}</span><span class="nbar" role="cell" aria-label="Rewards ${l(s(e.earn))}, bonuses ${l(s(e.ms.value + e.renew))}, fee ${l(s(e.fee))}"><i class="e" style="width:${i(e.earn)}%"></i><i class="m" style="width:${i(e.ms.value + e.renew)}%"></i>${e.fee > 0 ? `<i class="f" style="width:${i(e.fee)}%"></i>` : ""}</span><b class="num ${e.net >= 0 ? "pos" : "neg"}" role="cell">${n(e.net)}</b></div>`)).join("")}</div>\n    <p class="nleg small"><span><i class="e"></i>Rewards</span><span><i class="m"></i>Milestones and renewal</span><span><i class="f"></i>Fee with GST</span></p></div>`;
  }(t)}\n  ${function(e) {
   const t = e.cats.filter((e => e.spend > 0)).sort(((e, t) => t.spend - e.spend));
   if (!t.length) return "";
   const a = t.slice(0, 7), n = t.slice(7), r = (Object.fromEntries(e.per.map((e => [ e.c.id, e.slot ]))), 
   a.map((e => ({
    id: e.id,
    name: E[e.id] || h[e.id].name,
    amt: e.spend,
    list: e.list,
    rem: e.list.length ? Math.max(0, e.rem) : e.spend
   }))));
   if (n.length) {
    const e = {};
    let t = 0, a = 0;
    n.forEach((s => {
     a += s.spend, s.list.length ? (t += Math.max(0, s.rem), s.list.forEach((t => {
      e[t.c.id] = (e[t.c.id] || 0) + t.amt;
     }))) : t += s.spend;
    })), r.push({
     id: "more",
     name: n.length + " more",
     amt: a,
     list: Object.entries(e).map((([e, t]) => ({
      c: u[e],
      amt: t
     }))),
     rem: t
    });
   }
   const o = e.per.filter((e => e.yrSpend > 0)).map((e => ({
    id: e.c.id,
    name: e.c.short,
    slot: e.slot,
    amt: 0
   }))), c = {
    id: "none",
    name: "Earns nothing",
    slot: 0,
    amt: 0
   }, d = [];
   r.forEach((e => {
    e.list.forEach((t => {
     const a = o.find((e => e.id === t.c.id));
     a && t.amt > .5 && (d.push({
      l: e,
      r: a,
      amt: t.amt
     }), a.amt += t.amt);
    })), e.rem > .5 && (d.push({
     l: e,
     r: c,
     amt: e.rem
    }), c.amt += e.rem);
   }));
   const p = o.concat(c.amt > .5 ? [ c ] : []), m = r.reduce(((e, t) => e + t.amt), 0), b = (Math.max(300, 46 * Math.max(r.length, p.length) + 40) - 12 * (Math.max(r.length, p.length) - 1)) / m, f = e => {
    let t = 4;
    return e.forEach((e => {
     e.h = Math.max(2, e.amt * b), e.y = t, e.off = 0, t += Math.max(e.h, 34) + 12;
    })), t;
   }, v = Math.max(f(r), f(p)), y = (e, t) => {
    const a = (v - t) / 2;
    e.forEach((e => {
     e.y += a;
    }));
   };
   y(r, f(r)), y(p, f(p));
   const g = e => e ? `var(--s${e})` : "var(--ink-3, #888)", $ = d.map(((e, t) => {
    const a = Math.max(1, e.amt * b), n = e.l.y + e.l.off, i = e.r.y + e.r.off;
    e.l.off += a, e.r.off += a;
    const r = 279.5;
    return `<path class="fl-b" style="--d:${(.04 * t).toFixed(2)}s" d="M179,${n.toFixed(1)} C${r},${n.toFixed(1)} ${r},${i.toFixed(1)} 380,${i.toFixed(1)} L380,${(i + a).toFixed(1)} C${r},${(i + a).toFixed(1)} ${r},${(n + a).toFixed(1)} 179,${(n + a).toFixed(1)} Z" fill="${g(e.r.slot)}" fill-opacity="${e.r.slot ? .42 : .22}"><title>${l(e.l.name)} → ${l(e.r.name)}: ${l(s(e.amt))} a month</title></path>`;
   })).join(""), w = r.map((e => `<rect x="170" y="${e.y.toFixed(1)}" width="9" height="${e.h.toFixed(1)}" rx="2" fill="var(--ink-2)"/><text x="160" y="${(e.y + e.h / 2 - 9).toFixed(1)}" text-anchor="end" dominant-baseline="middle" class="fl-t">${l(e.name)}<tspan class="fl-s" x="160" dy="19">${l(i(e.amt))}</tspan></text>`)).join(""), k = p.map((e => `<rect x="380" y="${e.y.toFixed(1)}" width="9" height="${e.h.toFixed(1)}" rx="2" fill="${g(e.slot)}"/><text x="399" y="${(e.y + e.h / 2 - 9).toFixed(1)}" dominant-baseline="middle" class="fl-t">${l(e.name)}<tspan class="fl-s" x="399" dy="19">${l(i(e.amt))}</tspan></text>`)).join("");
   return `<div class="sheet"><div class="between"><h2 class="h3">Where your money goes</h2><span class="small">A month</span></div>\n    <p class="sub">Each spend flows to the card that pays most on it until that card's cap is used, then on to the next.${c.amt > .5 ? ` ${s(c.amt)} a month goes past every cap and earns nothing.` : ""}</p>\n    <div class="fl-wrap"><svg class="flow" viewBox="0 0 600 ${Math.ceil(v + 4)}" role="img" aria-label="Spends flowing to cards">${$}${w}${k}</svg></div></div>`;
  }(t)}\n  ${function(e) {
   const t = {};
   let a;
   e.cats.forEach((e => {
    const a = {};
    e.list.forEach((e => {
     a[e.c.id] = (a[e.c.id] || 0) + e.amt;
    }));
    const s = Object.keys(a).sort(((e, t) => a[t] - a[e]))[0];
    s && (t[e.id] = s);
   }));
   try {
    a = ENG.spendPlan(k, t);
   } catch (e) {
    return "";
   }
   const s = {};
   CATS.forEach((e => (a.by[e.id] ? a.by[e.id].lines : []).forEach((e => {
    if (e.t.p) for (const t in e.t.p) {
     const a = e.c.id + ":" + t;
     s[a] = (s[a] || 0) + e.amt * e.t.p[t] / 100;
    }
   }))));
   const n = Object.entries(s).map((([e, t]) => {
    const [a, s] = e.split(":"), n = u[a], i = n && n.pools && n.pools[s];
    return i && i.cap ? {
     c: n,
     label: i.label,
     u: t,
     cap: i.cap,
     f: Math.min(1, t / i.cap)
    } : null;
   })).filter(Boolean).sort(((e, t) => t.f - e.f)).slice(0, 8);
   return n.length ? `<div class="sheet"><div class="between"><h2 class="h3">Monthly caps used</h2><span class="small">A typical month</span></div><ul class="caps">${n.map((e => `<li><div class="between"><span><b>${l(e.c.short)}</b> <span class="small">${l(e.label)}</span></span><span class="num small">${Math.round(100 * e.f)}%</span></div><span class="cbar"><i style="width:${(100 * e.f).toFixed(1)}%" class="${e.f > .98 ? "full" : ""}"></i></span></li>`)).join("")}</ul><p class="small" style="margin:8px 0 0">A full bar means extra spend there earns the lower rate; the planner already moves it to your next best card.</p></div>` : "";
  }(t)}\n  ${function(e) {
   const t = (k.scen || []).slice(-4);
   return `<div class="sheet"><div class="between"><h2 class="h3">Saved what-ifs</h2><button class="btn ghost sm" type="button" data-scen-save>Save this plan</button></div>\n    ${t.length ? `<ul class="roles duo" style="margin-top:8px">${t.map(((t, a) => `<li><div><b>${l(t.n)}</b><div class="what">${l(t.cards)} · saved ${l(t.d)}</div></div><div class="num ${t.net - e.net >= 0 ? "pos" : "neg"}" style="text-align:right">${s(t.net)}<div class="small">${n(t.net - e.net)} vs now</div></div></li>`)).join("")}</ul>` : '<p class="small" style="margin:8px 0 0">Save today\'s plan, change your cards or spends, and compare the two here.</p>'}</div>`;
  }(t)}\n  ${x}\n  <div class="sheet">\n    <div class="between"><h2 class="h3">What each card does</h2><span class="small">Adds a year</span></div>\n    <ul class="roles" style="margin-top:8px">${F}</ul>\n    <p class="small" style="margin:8px 0 0">"Adds" is the stack's net value with the card minus the stack without it, fees included.</p>\n  </div>\n  <div class="sheet">\n    <div class="between"><h2 class="h3">Where each rupee goes</h2><span class="small">Tap a row for its fill order</span></div>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Category</th><th>Paid with</th><th class="r">Return, a year</th></tr></thead><tbody>${P}</tbody></table></div>\n  </div>\n  <div class="sheet">\n    <div class="between"><h2 class="h3">Fees, waivers and milestones</h2><span class="small num">Net ${D >= 0 ? "cost" : "gain"} ${s(Math.abs(D))}</span></div>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Card</th><th class="r">Fee with GST</th><th class="r">Comes back</th></tr></thead><tbody>${N}</tbody></table></div>\n  </div>\n  <div class="two">\n    <div class="sheet"><h2 class="h3">Close alternatives</h2><p class="sub">The next best stacks under the same rules.</p><ul class="roles duo" style="margin-top:8px">${H || '<li class="empty">No close alternative.</li>'}</ul></div>\n    <div class="sheet"><h2 class="h3">Worth adding beyond ${t.per.length}</h2><p class="sub">Each card's gain if added to this stack, after its fee.</p><ul class="roles duo" style="margin-top:8px">${z || '<li class="empty">Nothing adds more than ₹300 a year.</li>'}</ul></div>\n  </div></div></details>`;
  const G = e(".guil-slot", a);
  G && G.replaceWith(T("plan"));
  {
   // B8: cards worth considering now sit with Best cards, not in Pro
   const pp = vmPop(6);
   pp && a.insertAdjacentHTML("beforeend", `<div class="pro-pop">${pp}</div>`);
  }
  const q = W !== t.key, U = e("#fan");
  q && null !== W && !d() && (U.classList.add("deal"), setTimeout((() => U.classList.remove("deal")), 1100)), 
  W = t.key;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-duo]");
  if (a) {
   k.duo = k.duo || {
    accor: !0,
    biz: !0
   }, k.duo[a.dataset.duo] = !k.duo[a.dataset.duo], Ys.ko = "", Ys.opt = null, S();
   const t = e("#duo");
   return t && (t.innerHTML = Zs()), void Ks();
  }
  if (t.target.closest("[data-duo-use]")) {
   const e = k.duo.accor, a = k.duo.biz;
   Re(e && a ? "both" : e ? "accor" : "air");
   t.target.closest("[data-duo-use]").textContent = "Done: points now valued this way across the planner";
  }
 }));
 let en = null;
 function tn(e) {
  k.route.open = e, k.route.g = "All", K.route = !0, en = e, lt("plan", "route");
  const t = document.querySelector(`[data-cat="${en}"]`);
  if (en = null, t) {
   const e = t.getBoundingClientRect().top + window.scrollY - 140;
   window.scrollTo({
    top: e,
    behavior: "auto"
   }), t.focus({
    preventScroll: !0
   });
  }
 }
 function an(e, t) {
  const a = [];
  if (t.cap && isFinite(t.cap) && a.push("up to " + s(t.cap) + " a month"), t.p) for (const s in t.p) a.push(e.pools[s].label);
  return a.join("; ");
 }
 function sn(e) {
  const t = e => {
   const t = String(e || "").split(/[;(]/)[0].trim();
   return t.length <= 48 ? t : "";
  }, a = e.cats.filter((e => e.spend > 0 && e.list.length)).sort(((e, t) => t.spend - e.spend)).slice(0, 12).map((e => {
   const a = [];
   e.list.forEach((e => {
    const t = a[a.length - 1];
    t && t.c === e.c ? t.amt += e.amt : a.push({
     c: e.c,
     t: e.t,
     amt: e.amt
    });
   }));
   const n = a.filter((e => e.amt >= 1)).slice(0, 3);
   if (!n.length) return "";
   const i = e => s(Math.max(100, 100 * Math.round(e / 100))), r = (e, a) => a && t(e.t.via) === t(n[a - 1].t.via) && e.c !== n[a - 1].c ? e.c.short : (e => e.c.short + (/SmartBuy|iShop|voucher|Hopper|Travel EDGE|Travel with Points|Unbox|Tata Neu|PayZapp|SmartPay|PhonePe|app/i.test(e.t.via || "") && t(e.t.via) ? " (" + t(e.t.via) + ")" : ""))(e), o = n.map(((e, t) => 0 === t ? n.length > 1 ? `${r(e, t)} for the first ${i(e.amt)} a month` : r(e, t) : t < n.length - 1 ? `then ${r(e, t)} for the next ${i(e.amt)}` : `then ${r(e, t)}`)).join(", ");
   // audit 13 Dec (#11): the whole category name ("Zomato, Blinkit, Zepto"), so a Zepto voucher route never reads as a way to pay Zomato
   return `• ${h[e.id].name}: ${o}`;
  })).filter(Boolean);
  return a.length ? `Which card to use\n${a.join("\n")}\nMade with vybemoney.co.in/creditcardplanner` : "";
 }
 function nn() {
  const t = V.best, a = e("#routeOut"), n = t.cards.map((e => e.id)), i = Object.fromEntries(t.per.map((e => [ e.c.id, e.slot ]))), o = k.route.g || "All", c = t.per.map((e => `<span><span class="dot s${e.slot}"></span>${l(e.c.short)}</span>`)).join("") + '<span><span class="dot" style="background:repeating-linear-gradient(45deg,rgba(255,255,255,.3) 0 3px,transparent 3px 6px)"></span>Earns nothing</span>', d = t.cats.some((e => e.spend > 0)), p = t.cats.filter((e => ("All" === o || h[e.id].g === o) && (!d || e.spend > 0 || k.route.open === e.id))).map((e => {
   const t = k.route.open === e.id, a = {};
   e.list.forEach((e => {
    a[e.c.id] = (a[e.c.id] || 0) + e.amt;
   }));
   const o = Object.entries(a).sort(((e, t) => t[1] - e[1])), c = e.spend > 0 ? o.map((([t, a]) => `<i class="s${i[t]}" style="width:${(a / e.spend * 100).toFixed(2)}%"></i>`)).join("") + (e.rem > 1 ? `<i class="none" style="width:${(e.rem / e.spend * 100).toFixed(2)}%"></i>` : "") : "";
   o[0] ? u[o[0][0]].short : e.spend;
   // 10 Dec (N6): say why a rate looks odd: an average across cards and caps, a spend kept on a card for its milestone, or points at travel value
   const top0 = o[0] && u[o[0][0]], why = [ o.length > 1 || e.rem > 1 ? "This rate is an average: the spend moves to the next card as monthly caps fill" + (e.rem > 1 ? ", and " + s(e.rem) + " a month past every cap earns nothing" : "") + "." : "", e.spend > 0 && e.rate < 1 && top0 && ((top0.ms || []).length || top0.waiver) ? `${l(top0.short)} earns little here, but this spend helps it reach a milestone or fee waiver that pays more overall.` : "", /both|accor/.test(Fe()) ? "Points are counted at their travel value; taken as vouchers they are worth less." : "" ].filter(Boolean);
   let d = "";
   if (t) {
    const t = ENG.ladder(k, e.id, n), a = t.slice(0, 4), o = (t, a) => e.list.filter((e => e.c === t && e.t === a)).reduce(((e, t) => e + t.amt), 0), c = a.length ? a.map((e => {
     const t = o(e.c, e.t), a = e.hi ? `${r(e.val)}–${r(e.hi)}` : r(e.val), n = an(e.c, e.t);
     return `<li class="${t > 0 ? "used" : ""}"><div><span class="dot s${i[e.c.id]}" aria-hidden="true" style="margin:0 8px 0 0"></span><b>${l(e.c.short)}</b><div class="small">${l(e.t.via)}</div></div><div class="v num">${a}</div><div class="d">${n ? l(n) + ". " : ""}${t > 0 ? "Routes " + s(t) + " of yours." : "Not needed for your spend."}</div></li>`;
    })).join("") : '<li><div class="small" style="grid-column:1/-1">No card in your stack earns here. See the market list below.</div></li>', p = ENG.market(k, e.id, 3).map((e => `<div><span><b>${l(e.c.name)}</b> ${be(e.c)}</span><span class="num">${r(e.val)}</span><span class="why">${l(e.t.via)}${an(e.c, e.t) ? ". " + l(an(e.c, e.t)) : ""}</span></div>`)).join("");
    d = `<div class="cat-body" id="cb-${e.id}">${why.length ? `<p class="small cat-why">${why.join(" ")}</p>` : ""}\n        <div class="h4" style="margin-top:2px">Your fill order</div>\n        <ol class="ladder">${c}</ol>${t.length > 4 ? `<p class="small" style="margin:4px 0 0">${t.length - 4} lower-paying option${t.length - 4 > 1 ? "s" : ""} not shown.</p>` : ""}\n        <div class="h4" style="margin-top:16px">Best in the scored market (${CARDS.length} cards)</div>\n        <div class="mkt">${p || '<div class="small">No card earns here.</div>'}</div>\n        ${Te(e.id).length ? `<div class="h4" style="margin-top:16px">More cards to compare</div><div class="mkt">${Te(e.id).map((e => `<div><span><b>${l(e.name)}</b> ${be(e)}</span><span class="num">—</span><span class="why">${l(e.focus)} <button class="linkbtn" type="button" data-card="${e.id}">Issuer details</button></span></div>`)).join("")}</div><p class="small">These are catalogue leads, not recommendations. Their reward rates are not included in this ranking.</p>` : ""}\n        <p class="note">${l(TIPS[e.id] || "")}</p>\n      </div>`;
   }
   const p = o[0] && o[0][0], m = p && u[p];
   return `<div class="ctl${t ? " open" : ""}" style="--ci:${P(e.id)}"><button class="ctl-b" type="button" data-cat="${e.id}" aria-expanded="${t}" aria-controls="cb-${e.id}"><span class="ctl-h">${N(e.id, P(e.id))}<span><b>${l(h[e.id].name)}</b><small>${e.spend > 0 ? s(e.spend) + " a month" : "No spend entered"}</small></span></span><span class="ctl-k">${m ? `${H(m)}<span><small>Use</small><b>${l(m.short)}</b>${o.length > 1 ? `<small>then ${l(o.slice(1, 3).map((e => u[e[0]].short)).join(", "))}</small>` : ""}${e.value < -.5 ? `<small class="warn-t">Costs ${r(-e.rate)}, about ${s(-e.value)} a year after the markup. A card with no markup avoids that.</small>` : ""}</span>` : `<span><small>Use</small><b>${e.spend > 0 ? "No card earns much" : "–"}</b>${e.spend > 0 ? vmLoss(e.id, e.spend, n) : ""}</span>`}</span><span class="ctl-v"><b class="num">${e.spend > 0 ? r(e.rate) : "–"}</b><small>${e.spend > 0 ? s(e.value) + " a year" : ""}</small></span><span class="sbar" aria-hidden="true">${c}</span></button>${d}</div>`;
  })).join("");
  a.innerHTML = `\n  <div class="sheet">\n    <div class="between" style="flex-wrap:wrap"><h2 class="h3">Which card for each spend</h2><span class="small num">${l(t.cards.map((e => e.short)).join(" + "))}</span></div>\n    <p class="sub">Tap a spend to see the next card to use once a monthly limit is reached, and the best cards on the market for it.</p>\n    <div class="legend">${c}</div>\n    <div class="chips" style="margin-top:16px" role="group" aria-label="Filter categories">${[ "All" ].concat(GROUPS).map((e => `<button class="chip" type="button" data-g="${e}" aria-pressed="${o === e}">${e}</button>`)).join("")}</div>\n    <div class="ctls">${p}</div>\n  </div>\n  ${function(e) {
   const t = sn(e);
   return t ? `<div class="sheet"><div class="between"><h2 class="h3">Cheat sheet for the family</h2><span class="small">Card names and switch points only</span></div>\n    <p class="sub">Send this to whoever else swipes your cards, so they pick the right one at the counter.</p>\n    <pre class="small" style="white-space:pre-wrap;margin:8px 0 0;font:inherit;line-height:1.55">${l(t)}</pre>\n    <div class="share"><a class="btn ghost sm" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer">Send on WhatsApp</a><button class="btn ghost sm" type="button" data-copy="${l(t)}">Copy</button></div></div>` : "";
  }(t)}\n  <div class="sheet">\n    <h2 class="h3">Rent needs a separate fee check</h2>\n    <p class="p">Most rent routes lose value after the platform fee, GST and any card-specific issuer fee. A few exceptions earn points on eligible rent: HSBC Premier uses its shared ₹1 lakh monthly special-category limit; Axis Magnus for Burgundy earns on rent only up to ₹50,000/month and charges 1% + GST; Axis Burgundy Private – The One Card lists rent eligibility up to ₹1 lakh/month, but is not scored here because its ₹5 crore relationship test and ₹1 lakh conditional fee can dominate the value. HDFC Infinia, Diners Club Black and Biz Black do not earn rent rewards. SBI and select ICICI cards also exclude rent. Confirm merchant classification, the current platform fee and the amount of shared cap already used before paying.</p>\n  </div>`;
 }
 function rn() {
  return PORTALS.find((e => e.id === k.acc.portal)) || PORTALS[0];
 }
 function on(e) {
  const t = ENG.pvOf(k, u[e.card]), a = function(e, t) {
   let a = e.pool ?? Infinity, s = e.poolSpend ?? Infinity;
   return e.lines.map((n => {
    const i = +t[n.k] || 0;
    let r = i;
    if (null != n.bonus && isFinite(a)) {
     let e = a / (n.bonus / 100);
     n.sub && (e = Math.min(e, n.sub / (n.bonus / 100))), r = Math.min(i, e), a -= r * n.bonus / 100;
    }
    isFinite(s) && (r = Math.min(r, s), s -= r);
    const o = i - r;
    return {
     L: n,
     s: i,
     full: r,
     over: o,
     pts: r * n.total / 100 + o * e.base / 100,
     bonusUsed: null != n.bonus ? r * n.bonus / 100 : 0
    };
   }));
  }(e, k.acc.v), n = a.reduce(((e, t) => e + t.pts), 0), i = a.reduce(((e, t) => e + t.s), 0), c = a.reduce(((e, t) => e + t.over), 0);
  let d, p;
  if (e.pool) {
   const t = a.reduce(((e, t) => e + t.bonusUsed), 0);
   d = a.map(((t, a) => `<i class="s${a + 1}" style="width:${(t.bonusUsed / e.pool * 100).toFixed(2)}%"></i>`)).join(""), 
   p = `${o(t)} of ${o(e.pool)} bonus points used (${Math.round(t / e.pool * 100)}%)${e.daily ? "; no more than " + o(e.daily) + " a day" : ""}.`;
  } else {
   const t = a.reduce(((e, t) => e + t.full), 0);
   d = a.map(((t, a) => `<i class="s${a + 1}" style="width:${(t.full / e.poolSpend * 100).toFixed(2)}%"></i>`)).join(""), 
   p = `${s(t)} of ${s(e.poolSpend)} of 5X bookings used.`;
  }
  const h = a.map(((e, t) => `<tr><td><span class="dot s${t + 1}" aria-hidden="true" style="margin:0 8px 0 0"></span>${l(e.L.label)}</td><td class="r num">${s(e.full)}</td><td class="r num">${e.over > 0 ? `<span class="neg">${s(e.over)}</span>` : "₹0"}</td><td class="r num">${o(e.pts)}</td></tr>`)).join("");
  return `<div class="meter" role="img" aria-label="${l(p)}">${d}</div>\n        <p class="small" style="margin:8px 0 0">${l(p)}</p>\n        <div class="tbl-wrap" tabindex="0" style="margin-top:12px"><table class="tbl"><thead><tr><th>Line</th><th class="r">Full rate</th><th class="r">Base only</th><th class="r">Points</th></tr></thead><tbody>${h}</tbody></table></div>\n        <dl class="kv" style="margin-top:12px"><dt>Points this month</dt><dd>${o(n)}</dd><dt>Worth at ₹${t.toFixed(2)} a point</dt><dd>${s(n * t)}</dd><dt>Effective return</dt><dd>${i ? r(n * t / i) : "–"}</dd></dl>\n        ${c > 0 ? `<p class="note warn">${s(c)} of bookings sit beyond the pool and earn only the base rate. Move them to your next portal or into next month.</p>` : ""}`;
 }
 const ln = [ "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December" ], cn = e => e.getFullYear() + String(e.getMonth() + 1).padStart(2, "0") + String(e.getDate()).padStart(2, "0"), dn = e => e.toLocaleDateString("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric"
 }), pn = () => {
  const e = new Date;
  return e.setHours(0, 0, 0, 0), e;
 };
 function un(e, t, a) {
  const s = new Date(t), n = new Date(s);
  n.setDate(n.getDate() + 1);
  const i = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e) + "&dates=" + cn(s) + "/" + cn(n) + "&details=" + encodeURIComponent(a);
  return `<span class="cal"><a class="linkbtn" href="${l(i)}" target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>${Co() ? `<button class="linkbtn" type="button" data-ics="${l(JSON.stringify([ e, cn(s), cn(n), a ]))}">Apple / Outlook (.ics)</button>` : ""}</span>`;
 }
 function hn(e) {
  const t = pn();
  let a = new Date(t.getFullYear(), e - 1, 0);
  for (;a < t; ) a = new Date(a.getFullYear() + 1, e - 1, 0);
  return a;
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-ics]");
  t && function(e) {
   const [t, a, s, n] = JSON.parse(e.dataset.ics), i = e => String(e).replace(/[\\,;]/g, (e => "\\" + e)).replace(/\n/g, "\\n"), r = [ "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VybeMoney//Card planner//EN", "BEGIN:VEVENT", "UID:" + a + "-" + Math.random().toString(36).slice(2) + "@vybemoney.co.in", "DTSTAMP:" + (new Date).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", "DTSTART;VALUE=DATE:" + a, "DTEND;VALUE=DATE:" + s, "SUMMARY:" + i(t), "DESCRIPTION:" + i(n), "BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY", "DESCRIPTION:" + i(t), "END:VALARM", "END:VEVENT", "END:VCALENDAR" ].join("\r\n");
   try {
    const t = URL.createObjectURL(new Blob([ r ], {
     type: "text/calendar"
    })), a = document.createElement("a");
    a.href = t, a.download = "vybemoney-reminder.ics", document.body.appendChild(a), 
    a.click(), a.remove(), setTimeout((() => URL.revokeObjectURL(t)), 4e3), e.textContent = "Saved", 
    setTimeout((() => {
     e.textContent = "Apple / Outlook (.ics)";
    }), 1800);
   } catch (t) {
    e.textContent = "Not available here";
   }
  }(t);
 }));
 const mn = e => (e.ms || []).filter((e => !/quarter|calendar/i.test(e.label)));
 function bn(e) {
  const t = k.acc.pd || {}, a = e.lines.find((e => e.k === t.k)) || e.lines[0], n = +t.p || 0, i = +t.d || 0;
  if (!(n > 0 && i > 0)) return '<p class="small" style="margin:8px 0 0">Enter both prices to compare.</p>';
  const r = ENG.pvOf(k, u[e.card]), o = n * a.total / 100 * r, l = i * e.base / 100 * r, c = n - o, d = i - l, p = Math.abs(c - d);
  return `<p class="small" style="margin:8px 0 0">${c < d - 1 ? `<b class="pos">Book on the portal</b>: it costs ${s(p)} less after points, even at ${s(n - i)} more in cash.` : d < c - 1 ? `<b>Book direct</b>: ${s(p)} cheaper even after the portal's ${a.mult} points.` : "About the same either way."}</p><p class="small" style="margin:4px 0 0;color:var(--ink-2)">Portal ${s(n)} − ${s(o)} points = ${s(c)}. Direct ${s(i)} − ${s(l)} base points = ${s(d)}. Points at ₹${r.toFixed(2)}; assumes the bonus pool above still has room.</p>`;
 }
 function fn() {
  k.acc.v || (k.acc.v = {
   hotels: +k.spend.hotels || 0,
   flights: +k.spend.flights || 0,
   vouchers: (+k.spend.amazon || 0) + (+k.spend.flipkart || 0) + (+k.spend.online || 0)
  });
  const t = rn(), a = u[t.card], n = ENG.pvOf(k, a), c = t.lines.map(((e, t) => {
   const a = +k.acc.v[e.k] || 0;
   return `<div class="slider"><label for="ac-${e.k}"><span class="dot s${t + 1}" aria-hidden="true" style="margin:0 8px 0 0"></span>${l(e.label)} <span class="tag">${e.mult}, ${r(e.total * n / 100)}</span></label><span class="v num" id="acv-${e.k}">${s(a)}</span><input type="range" id="ac-${e.k}" data-acc="${e.k}" min="0" max="300000" step="1000" value="${a}"></div>`;
  })).join(""), d = PORTALS.map((e => `<button class="chip" type="button" data-portal="${e.id}" aria-pressed="${e.id === t.id}">${l(e.name)}</button>`)).join(""), p = V.best, h = [];
  p.per.forEach((e => {
   const t = e.c;
   t.id === Q && h.push({
    c: t,
    slot: e.slot,
    label: "Infinia retention, calendar year",
    at: Z,
    have: e.yrSpend,
    done: !!k.hdfcRel,
    d: k.hdfcRel ? "Marked as meeting the ₹1 crore average annual Retail Liability Value test." : "₹18 lakh on Infinia including add-ons, or ₹1 crore average annual Retail Liability Value, by 31 December." + (V.ret && V.ret.p.feasible ? " Strategy shows the cheapest way to close the spend gap." : "")
   }), t.waiver && h.push({
    c: t,
    slot: e.slot,
    label: t.short + " fee waiver",
    at: t.waiver,
    have: e.cnt,
    d: e.waived ? "Cleared: the " + s(1.18 * t.fee) + " fee is reversed." : "Clearing it saves " + s(1.18 * t.fee - e.renew) + (e.renew ? " after the renewal points." : ".")
   }), (t.ms || []).forEach((a => h.push({
    c: t,
    slot: e.slot,
    label: t.short + ": " + a.label,
    at: a.at,
    have: e.cnt,
    d: "Worth " + s(a.pts ? a.pts * ENG.pvOf(k, t) : a.cash) + "."
   })));
  }));
  const m = h.map((e => {
   const t = e.done || e.have >= e.at, a = t ? 1 : Math.min(1, e.have / e.at), s = function(e) {
    const t = String(e || "");
    return /calendar year|by 31 December/i.test(t) ? "Calendar year" : /calendar quarter|each quarter|a quarter|quarterly/i.test(t) ? "Each quarter" : /statement cycle|a cycle|each cycle/i.test(t) ? "Each statement cycle" : /calendar month/i.test(t) ? "Each calendar month" : /fee waiver/i.test(t) ? "Card year" : "";
   }(e.label), n = s && !e.label.toLowerCase().includes(s.toLowerCase()) ? s : "";
   return `<div class="prog"><span><span class="dot s${e.slot}" aria-hidden="true" style="margin:0 8px 0 0"></span>${l(e.label)}${n ? ` <span class="tag">${n}</span>` : ""}</span><span class="num small">${i(e.have)} of ${i(e.at)}</span><span class="track"><i class="${t ? "" : a < .6 ? "warn" : ""}" style="width:${(100 * a).toFixed(1)}%"></i></span><span class="d">${t ? "" : i(e.at - e.have) + " to go at today's routing. "}${l(e.d)}</span></div>`;
  })).join("");
  e("#accOut").innerHTML = `\n  ${function() {
   const e = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && (e.fee && e.waiver && !e.relWaived && !k.ltf[e.id] || mn(e).length)));
   if (!e.length) return '<div class="sheet"><h2 class="h3">Your card year</h2><p class="sub">Add cards that have a fee waiver or yearly milestone to track them here. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p></div>';
   const t = V.current ? Object.fromEntries(V.current.per.map((e => [ e.c.id, e.cnt / 12 ]))) : {};
   return `<div class="sheet"><h2 class="h3">Your card year</h2><p class="sub">Enter what you have spent on each card since its card year started (your statements show it). We show what is left to spend, by when, and whether your usual spend gets you there. Pick the month your annual fee is charged (it is on the statement) to see each deadline. Yearly milestones only; quarterly ones reset sooner.</p>${e.map((e => {
    const a = k.cy[e.id] || {
     m: 0,
     spent: 0
    }, n = `<div class="cy-h"><b>${l(e.name)}</b><span class="cy-in"><label class="small" for="cym-${e.id}">Card year starts</label><select class="inp sm" id="cym-${e.id}" data-cym="${e.id}"><option value="0">Month…</option>${ln.map(((e, t) => `<option value="${t + 1}" ${a.m === t + 1 ? "selected" : ""}>${e}</option>`)).join("")}</select>\n      <label class="small" for="cys-${e.id}">Spent so far</label><span class="money"><span aria-hidden="true">₹</span><input id="cys-${e.id}" data-cys="${e.id}" inputmode="numeric" autocomplete="off" value="${o(a.spent)}"></span></span></div>`;
    if (!a.m) return `<details class="cy cy-new"><summary><b>${l(e.name)}</b><span class="small">Set card year</span></summary>${n}</details>`;
    const r = hn(a.m), c = Math.round((r - pn()) / 864e5), d = Math.max(0, c / 30.4), p = t[e.id] || 0, u = a.spent + p * d, h = [];
    e.fee && e.waiver && !e.relWaived && !k.ltf[e.id] && h.push({
     at: e.waiver,
     gt: !!e.waiverGt,
     what: "fee waiver",
     worth: Math.max(0, 1.18 * e.fee - (ENG.feeCalc(k, e, 0).renew || 0))
    }), mn(e).forEach((t => h.push({
     at: t.at,
     what: t.label,
     worth: t.pts ? t.pts * ENG.pvOf(k, e) : t.cash || 0
    })));
    const m = h.sort(((e, t) => e.at - t.at)).map((t => {
     const n = Math.min(1, a.spent / t.at), o = t.gt ? a.spent > t.at : a.spent >= t.at, c = t.at - a.spent, d = o ? '<span class="tag good">Done</span>' : (t.gt ? u > t.at : u >= t.at) ? '<span class="tag good">On track</span>' : `<span class="tag warn">${s(t.at - u)} short at your usual spend</span>`, p = new Date(r);
     return p.setDate(p.getDate() - 30), `<div class="prog"><span>${l("fee waiver" === t.what ? "Fee waiver at " + i(t.at) : t.what)}</span><span class="num small">${i(a.spent)} of ${i(t.at)}</span><span class="track"><i class="${o ? "" : n < .6 ? "warn" : ""}" style="width:${(100 * n).toFixed(1)}%"></i></span>\n        <span class="d">${o ? "Reached for this card year." : `<b>${s(c)} more by ${l(dn(r))}</b> ${t.worth ? "fee waiver" === t.what ? "saves the " + s(t.worth) + " fee" : "earns about " + s(t.worth) : ""}. `}${d}${!o && p > pn() ? " " + un(`${e.short}: ${s(c)} more spend by ${dn(r)}`, p, `${e.name}: spend ${s(c)} more by ${dn(r)} for the ${t.what}. Check your statement for the exact figure. Reminder from VybeMoney.`) : ""}</span></div>`;
    })).join("");
    return `<div class="cy">${n}<p class="small" style="margin:8px 0 4px">Card year ends ${l(dn(r))}, ${c} days away${p ? `; at your usual ${s(p)} a month on this card you reach ${i(u)}` : ""}. Annual fee is charged in ${ln[a.m - 1]}.</p>${m}</div>`;
   })).join("")}</div>`;
  }()}\n  <div class="sheet">\n    <h2 class="h3">Portal planner</h2>\n    <p class="sub">Every portal pays its multiplier from a monthly bonus pool. Slide in a month's bookings to see where the pool runs out.</p>\n    <div class="chips" style="margin-top:12px" role="group" aria-label="Portal">${d}</div>\n    <div class="two" style="margin-top:12px">\n      <div>\n        <div class="small">${l(a.name)}${k.held.includes(a.id) ? "" : " (you do not hold this card)"}; points valued at ₹${n.toFixed(2)}</div>\n        <div style="margin-top:8px">${c}</div>\n      </div>\n      <div id="accRes" aria-live="polite">${on(t)}</div>\n    </div>\n    ${function(e) {
   const t = k.acc.pd || {}, a = (e.lines.find((e => e.k === t.k)) || e.lines[0]).k;
   return `<div style="margin-top:16px"><div class="h4">Portal price or direct price?</div>\n    <div class="chips" role="group" aria-label="Booking type" style="margin-top:8px">${e.lines.filter((e => "vouchers" !== e.k)).map((e => `<button class="chip" type="button" data-pdk="${e.k}" aria-pressed="${e.k === a}">${l(e.label)}</button>`)).join("")}</div>\n    <div class="pn-row" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">\n      <div class="money"><span aria-hidden="true">₹</span><input id="pd-p" data-pd="p" inputmode="numeric" aria-label="Price on ${l(e.name)}" placeholder="On ${l(e.name)}" value="${+t.p > 0 ? o(t.p) : ""}"></div>\n      <div class="money"><span aria-hidden="true">₹</span><input id="pd-d" data-pd="d" inputmode="numeric" aria-label="Price direct or on another site" placeholder="Direct or other site" value="${+t.d > 0 ? o(t.d) : ""}"></div>\n    </div><div id="pdRes" aria-live="polite">${bn(e)}</div></div>`;
  }(t)}\n    <ul class="small" style="margin:12px 0 0;padding-left:20px">${t.notes.map((e => `<li>${l(e)}</li>`)).join("")}</ul>\n  </div>\n  ${(() => {
   const e = k.held.map((e => u[e])).filter((e => (e.ms || []).length || e.waiver));
   return e.length ? `<div class="sheet"><h2 class="h3">Milestone benefits on your cards</h2><ul class="roles" style="margin-top:8px">${e.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.name)}</b><div class="what">${l((e.ms || []).map((e => e.label)).concat(e.waiver ? [ "Fee waived at " + i(e.waiver) + " a year" ] : []).join(". "))}.</div></div></li>`)).join("")}</ul></div>` : "";
  })()}\n  <div class="sheet">\n    <h2 class="h3">Milestones, waivers and retention</h2>\n    <p class="sub">Progress at the annual spend the optimiser routes to each card. Pull real spend forward (insurance, school fees) when you are close; never buy things to hit a target.</p>\n    <div style="margin-top:8px">${m || '<p class="empty">No milestones in this stack.</p>'}</div>\n  </div>\n  <div class="two">\n    <div class="sheet">\n      <h2 class="h3">Category accelerators and their caps</h2>\n      <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Card</th><th>Pays</th><th class="r">Full rate stops at</th></tr></thead><tbody>\n        <tr><td>HSBC Live+</td><td>10% food, groceries, utilities</td><td class="r num">₹12,000 a month</td></tr>\n        <tr><td>Swiggy HDFC (existing holders)</td><td>10% Swiggy, 5% online</td><td class="r num">₹15,000 and ₹30,000</td></tr>\n        <tr><td>HSBC RuPay Cashback</td><td>10% food, 1% UPI</td><td class="r num">₹4,000 a month</td></tr>\n        <tr><td>SBI Cashback</td><td>5% online</td><td class="r num">₹40,000 a cycle</td></tr>\n        <tr><td>Flipkart Axis</td><td>5% Flipkart, Cleartrip</td><td class="r num">₹80,000 a quarter</td></tr>\n        <tr><td>Amazon Pay ICICI</td><td>5% Amazon with Prime</td><td class="r num">No cap</td></tr>\n        <tr><td>RBL IndianOil XTRA</td><td>7.5% Fuel Point value at eligible IOCL redemption; surcharge waiver separate</td><td class="r num">2,000 points/month (about ₹13,333 fuel)</td></tr>\n        <tr><td>SBI BPCL Octane</td><td>6.25% BPCL fuel points; surcharge waiver separate</td><td class="r num">2,500 points/cycle (about ₹10,000 fuel)</td></tr>\n        <tr><td>Axis IndianOil Premium</td><td>6 EDGE Miles per ₹150 at registered IOCL pumps</td><td class="r num">600 miles/month (₹15,000 fuel)</td></tr>\n        <tr><td>ICICI HPCL Super Saver</td><td>4% HPCL cashback; coins and surcharge waiver separate</td><td class="r num">₹200/month (₹5,000 fuel)</td></tr>\n        <tr><td>IDFC FIRST Power+</td><td>5% HPCL Reward Points; Happy Coins separate</td><td class="r num">2,400 points/month (₹12,000 fuel); possible 1% fee above ₹30,000/cycle</td></tr>\n        <tr><td>HDFC Millennia</td><td>5% on four modeled named merchants; other eligible spend 1%</td><td class="r num">₹1,000 per reward bucket/month</td></tr>\n        <tr><td>Axis Cashback</td><td>2% first ₹5k, 5% next ₹35k, then 7% online</td><td class="r num">₹4,000 / statement; eligible online categories combined</td></tr>\n        <tr><td>PhonePe SBI Select Black</td><td>10% PhonePe app, 5% online, 1% other eligible</td><td class="r num">Separate monthly caps: 2,000 / 2,000 / 1,500 points</td></tr>\n        <tr><td>Samsung Axis Signature</td><td>10% eligible Samsung channels</td><td class="r num">₹2,500 / statement; ₹10,000 / card year</td></tr>\n        <tr><td>Titan SBI</td><td>3% Tanishq voucher; 5% Mia/Caratlane/Zoya value</td><td class="r num">Quarterly caps; modeled as a monthly average</td></tr>\n        <tr><td>Kiwi</td><td>1.5% UPI in its app</td><td class="r num">1% of your limit</td></tr>\n      </tbody></table></div>\n    </div>\n    <div class="sheet">\n      <h2 class="h3">When each clock resets</h2>\n      <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>What</th><th>Resets</th></tr></thead><tbody>\n        <tr><td>SmartBuy bonus and voucher caps</td><td>Calendar month</td></tr>\n        <tr><td>HDFC milestones, Biz Black 5X bucket</td><td>Statement cycle</td></tr>\n        <tr><td>Biz Black ₹5L voucher milestones</td><td>Calendar year</td></tr>\n        <tr><td>iShop bonus pool</td><td>Monthly, plus 10,000 a day</td></tr>\n        <tr><td>ICICI category caps</td><td>Statement cycle</td></tr>\n        <tr><td>HSBC Travel with Points cap shared across cards</td><td>Calendar month, per cardholder</td></tr>\n        <tr><td>Axis ₹1.5L tier, Travel EDGE cap</td><td>Calendar month</td></tr>\n        <tr><td>Axis transfer caps</td><td>1 January</td></tr>\n        <tr><td>Fee waivers</td><td>Card anniversary year</td></tr>\n      </tbody></table></div>\n      <p class="note">Set a reminder for day 25 of each statement cycle to check milestone progress while there is still time to act.</p>\n    </div>\n  </div>`;
 }
 function vn() {
  const t = k.off, a = CARDS.map((e => `<option value="${e.id}" ${e.id === t.card ? "selected" : ""}>${l(e.short)}</option>`)).join("");
  e("#offOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">Offer evaluator</h2>\n    <p class="sub">Pick an example or type any offer. Fees include GST where switched on.</p>\n    <div class="chips" style="margin-top:12px" role="group" aria-label="Examples">${OFFER_PRESETS.map((e => `<button class="chip" type="button" data-op="${e.id}" aria-pressed="${t.id === e.id}">${l(e.label)}</button>`)).join("")}</div>\n    <div class="grid-inp" style="margin-top:16px">\n      <div><label class="lbl" for="of-spend">Spend</label><div class="money"><span aria-hidden="true">₹</span><input id="of-spend" data-of="spend" inputmode="numeric" value="${o(t.spend)}"></div></div>\n      <div><label class="lbl" for="of-card">Card</label><select class="inp" id="of-card" data-of="card">${a}</select></div>\n      <div><label class="lbl" for="of-pts">Points per ₹100</label><input class="inp num" id="of-pts" data-of="pts" inputmode="decimal" value="${t.pts}"></div>\n      <div><label class="lbl" for="of-pv">₹ per point</label><input class="inp num" id="of-pv" data-of="pv" inputmode="decimal" value="${t.pv}"></div>\n      <div><label class="lbl" for="of-cap">Bonus points left in the pool</label><input class="inp num" id="of-cap" data-of="cap" inputmode="numeric" placeholder="No cap" value="${t.cap || ""}"></div>\n      <div><label class="lbl" for="of-fee">Fee, % of spend</label><input class="inp num" id="of-fee" data-of="fee" inputmode="decimal" value="${t.fee}"></div>\n      <div><label class="lbl" for="of-fixed">Fixed fee, ₹</label><input class="inp num" id="of-fixed" data-of="fixed" inputmode="numeric" value="${t.fixed}"></div>\n      <div><label class="lbl" for="of-disc">Instant discount, %</label><input class="inp num" id="of-disc" data-of="disc" inputmode="decimal" value="${t.disc}"></div>\n      <div><label class="lbl" for="of-fb">Your default card earns, %</label><input class="inp num" id="of-fb" data-of="fb" inputmode="decimal" value="${t.fb}"></div>\n    </div>\n    <div class="switch" style="margin-top:12px"><div class="t">Add 18% GST to the % fee</div><button class="tog" type="button" role="switch" data-ofgst aria-checked="${!!t.gst}" aria-label="Add GST to the fee"></button></div>\n    <div id="evalOut" aria-live="polite" style="margin-top:12px"></div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Live in ${l((new Date).toLocaleString("en-IN", {
   month: "long",
   year: "numeric"
  }))}</h2>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>When</th><th>Opportunity</th></tr></thead><tbody>${LIVE.filter(ae).map((e => `<tr><td class="small" style="white-space:nowrap">${l(e.when)}<div><span class="tag" style="margin-top:8px">${l(e.tag)}</span></div></td><td><b>${l(e.t)}</b><div class="small" style="color:var(--ink-2)">${l(e.d)}</div></td></tr>`)).join("")}</tbody></table></div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Movies and events: BookMyShow and District</h2>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Card</th><th>Offer</th></tr></thead><tbody>${MOVIES.slice().sort(((e, t) => k.held.includes(t[3]) - k.held.includes(e[3]))).map((e => `<tr><td><b>${l(e[0])}</b> ${e[3] && k.held.includes(e[3]) ? '<span class="tag good">Yours</span>' : ""}</td><td>${l(e[1])}${e[2] ? `<div class="small">${l(e[2])}</div>` : ""}</td></tr>`)).join("")}</tbody></table></div>\n    <p class="note">Two BOGO tickets a month at ₹500–750 is ₹12,000–18,000 a year, often more than the card's points on the same spend.</p>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">How to research an offer</h2>\n    <ol class="steps" style="margin-top:8px">${[ [ "Start from your next three months of spend", "Note big, plannable items: a hotel stay, flights, an appliance, insurance renewals, school fees." ], [ "Check your portals before paying anywhere", "SmartBuy offers page, iShop inside iMobile, HSBC Travel with Points, Travel EDGE. Note the multiplier, the cap and the date it ends." ], [ "Check the receiving programme", "Transfer bonuses show on the airline or hotel side: Accor and Marriott promotions, KrisFlyer Spontaneous Escapes, Flying Blue Promo Rewards, JAL award sales." ], [ "Read the terms that bite", "Cap per month or per day, calendar or statement cycle, excluded merchant codes, processing fees and GST, and whether the spend counts for milestones." ], [ "Price it in the evaluator", "Compare the net return with what your default card earns on the same spend. Act only if the gap is worth the effort." ], [ "Verify after the statement", "Accelerated points can post late or not at all. Raise a ticket the same week with the booking reference." ] ].map((e => `<li><div><b>${l(e[0])}</b><p>${l(e[1])}</p></div></li>`)).join("")}</ol>\n  </div>\n  <div class="two">\n    <div class="sheet"><h2 class="h3">Stopped working in 2026</h2><ul class="roles" style="margin-top:8px">${DEAD.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.t)}</b><div class="what">${l(e.d)}</div></div></li>`)).join("")}</ul></div>\n    <div class="sheet"><h2 class="h3">One-time welcome plays</h2><p class="sub">Outside the four-card core: apply, collect, then judge year two on its own merits.</p><ul class="roles" style="margin-top:8px">${WELCOME.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.t)}</b><div class="what">${l(e.d)}</div></div></li>`)).join("")}</ul></div>\n  </div>`, 
  document.querySelectorAll("#offOut .sheet").forEach((x => {
   const g = x.querySelector("h2");
   g && /^(Live in |Movies and events|Stopped working)/.test(g.textContent) && x.remove();
  })), yn();
 }
 function yn() {
  const t = function(e) {
   const t = u[e.card], a = BASE_R[e.card] ?? 1, s = +e.spend || 0, n = +e.pts || 0, i = +e.pv || 0;
   let r = s * n / 100;
   if (+e.cap > 0) {
    const t = Math.max(0, n - a), i = Math.min(s * t / 100, +e.cap);
    r = s * Math.min(a, n) / 100 + i;
   }
   const o = r * i, l = s * (+e.fee || 0) / 100 * (e.gst ? 1.18 : 1) + (+e.fixed || 0), c = s * (+e.disc || 0) / 100, d = o + c - l, p = s * (+e.fb || 0) / 100;
   return {
    c: t,
    pts: r,
    value: o,
    fee: l,
    disc: c,
    net: d,
    netPct: s ? d / s : 0,
    fb: p,
    edge: d - p,
    spend: s
   };
  }(k.off), a = t.edge >= 0;
  e("#evalOut").innerHTML = `\n    <div class="between" style="align-items:end;flex-wrap:wrap">\n      <div><div class="total" style="text-align:left;margin:0"><div class="big num" style="font-size:44px">${r(t.netPct)}</div></div><div class="small">net return on ${s(t.spend)}</div></div>\n      <div style="text-align:right"><div class="num" style="font-family:var(--display);font-size:30px;color:var(--gold-2)">${s(t.net)}</div><div class="small">net value</div></div>\n    </div>\n    <dl class="kv" style="margin-top:12px"><dt>Points earned</dt><dd>${o(t.pts)}</dd><dt>Worth</dt><dd>${s(t.value)}</dd><dt>Instant discount</dt><dd>${s(t.disc)}</dd><dt>Fees</dt><dd class="neg">${t.fee ? "−" + s(t.fee) : "₹0"}</dd><dt>Your default card would earn</dt><dd>${s(t.fb)}</dd></dl>\n    <p class="note ${a ? "" : "warn"}">${a ? `Worth it: ${s(t.edge)} more than paying with your default card.` : `Skip it: ${s(-t.edge)} worse than paying with your default card.`}</p>\n    ${"rent" === k.off.id ? '<p class="small">Illustration assumes HSBC Premier, an eligible rent transaction, the full ₹1 lakh shared monthly special-category allowance still available, and a 2% platform fee plus GST. Verify the actual merchant classification and fee. Annual card fees, point redemption restrictions and cap already used are not included.</p>' : ""}`;
 }
 function gn() {
  return [ ...new Set(k.held.map((e => u[e] && u[e].cur)).filter((e => e && "cash" !== e))) ];
 }
 const $n = {
  best: [ "Best", "good" ],
  good: [ "Good", "good" ],
  ok: [ "Situational", "" ],
  skip: [ "Avoid", "warn" ],
  check: [ "Check ratio", "" ],
  gone: [ "Removed", "warn" ]
 }, wn = e => e.a ? `${e.a} : ${e.b}` : "?", kn = (e, t, a) => {
  let s = t.a ? `${o(a)} points become <b>${o(Math.floor(a * t.b / t.a))}</b> ${l(t.p.replace(/\s*\(Avios\)/, ""))} ${/Avios/.test(t.p) ? "Avios" : /Hotel/.test(t.al) ? "points" : "miles"}.` : "Ratio not confirmed: check the live transfer page before moving points.";
  return "hdfc" === k.xf.src && /Qatar|British/.test(t.p) && (s += ` Via Finnair at 1:1 the same points become <b>${o(a)}</b> Avios, twice as many.`), 
  s;
 }, xn = "Avios (Qatar or British Airways)";
 function Sn() {
  const e = function() {
   const e = new Set;
   return Object.values(XFER).forEach((t => t.partners.forEach((t => {
    t.a > 0 && "gone" !== t.v && e.add(t.p);
   })))), [ xn ].concat([ ...e ].filter((e => !/\(Avios\)/.test(e))).sort());
  }();
  k.want && e.includes(k.want) || (k.want = xn);
  const t = Math.max(0, +k.xf.need || 0), a = function(e) {
   const t = [], a = gn();
   Object.entries(XFER).forEach((([s, n]) => n.partners.forEach((i => {
    if (!(i.a > 0) || "gone" === i.v) return;
    let r = !1, o = "";
    e === xn ? /Qatar|British Airways/.test(i.p) ? r = !0 : /Finnair/.test(i.p) && (r = !0, 
    o = "Lands in Finnair Plus; then combine 1:1 into Qatar or BA at avios.com. Finnair Avios expire after 18 months without activity.") : r = i.p === e, 
    r && t.push({
     k: s,
     X: n,
     p: i,
     via: o,
     held: a.includes(s),
     rate: i.b / i.a
    });
   }))));
   const s = {};
   return t.forEach((e => {
    (!s[e.k] || e.rate > s[e.k].rate) && (s[e.k] = e);
   })), Object.values(s).sort(((e, t) => t.held - e.held || t.rate - e.rate));
  }(k.want), s = a.map((e => {
   const a = t > 0 ? 100 * Math.ceil(t / e.rate / 100) : 0, s = [ ...new Set((e.via || e.p.note || "").split(/(?<=\.)\s+/).filter(Boolean)) ].join(" ");
   return `<li><div><b>${l(e.X.label)}</b> ${e.held ? '<span class="tag good">You hold</span>' : ""} ${(() => {
    const [t, a] = $n[e.p.v] || [ "", "" ];
    return t ? `<span class="tag ${a}">${t}</span>` : "";
   })()}\n      <div class="what">To ${l(e.p.p)} at ${l(wn(e.p))}; lands in ${l(e.X.time.split(/[;,]/)[0].toLowerCase())}.${s ? " " + l(s) : ""}</div></div>\n      <div class="num" style="text-align:right">${o(t > 0 ? a : Math.round(1e4 * e.rate))}<small style="display:block;font-weight:400" class="small">${t > 0 ? "points to move" : "per 10,000 points"}</small></div></li>`;
  })), sv = Math.max(3, a.filter((e => e.held)).length);
  return `<div class="sheet"><h2 class="h3">Find a path to a programme</h2>\n    <p class="sub">Pick where you want to end up. Your cards come first, then the best other routes.</p>\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="want-p">I want</label><select class="inp" id="want-p" data-want>${e.map((e => `<option ${e === k.want ? "selected" : ""}>${l(e)}</option>`)).join("")}</select></div>\n      <div><label class="lbl" for="want-n">Miles or points needed (optional)</label><div class="money"><span aria-hidden="true">#</span><input id="want-n" data-wantn inputmode="numeric" autocomplete="off" value="${t ? o(t) : ""}" placeholder="e.g. 70,000"></div></div>\n    </div>\n    ${a.length ? `<ul class="roles aplist" style="margin-top:8px">${s.slice(0, sv).join("")}</ul>${s.length > sv ? `<details class="acc"><summary><span>Show all ${s.length} routes</span></summary><div class="body"><ul class="roles aplist">${s.slice(sv).join("")}</ul></div></details>` : ""}` : '<p class="empty">No bank currency in the planner transfers there.</p>'}\n    <p class="small" style="margin:8px 0 0">Ratios as listed by each bank; check the live transfer page and any yearly caps before moving points. Transfers cannot be undone.</p></div>`;
 }
 function An() {
  const t = e("#bn-transfer");
  t && (t.hidden = !0);
  const a = gn();
  k.xf.src && XFER[k.xf.src] || (k.xf.src = a.find((e => XFER[e])) || "hdfc");
  const s = XFER[k.xf.src], n = Object.entries(XFER).filter((([e]) => a.includes(e))).map((([e, t]) => `<button class="chip" type="button" data-src="${e}" aria-pressed="${e === k.xf.src}">${l(t.label)}</button>`)).join("") + `<select class="inp" data-src-sel aria-label="Other points" style="margin-top:8px">${a.includes(k.xf.src) ? '<option value="" selected>Other points…</option>' : ""}${Object.entries(XFER).filter((([e]) => !a.includes(e))).map((([e, t]) => `<option value="${e}"${e === k.xf.src ? " selected" : ""}>${l(t.label)}</option>`)).join("")}</select>`, i = $t(), r = s.partners.filter((e => i || xt(e))), c = s.partners.length - r.length, d = r.map((e => {
   const [t, a] = $n[e.v] || [ "", "" ], s = e.a ? o(1e4 * e.b / e.a) : "–";
   return `<tr><td><b>${l(e.p)}</b> <span class="tag ${a}">${t}</span><div class="small">${l(e.al)}${e.g ? ", Group " + e.g : ""}</div>${e.note ? `<div class="small" style="color:var(--ink-2)">${l(e.note)}</div>` : ""}</td><td class="r"><span class="ratio">${wn(e)}</span></td><td class="r num">${s}</td></tr>`;
  })).join(""), p = Math.min(k.xf.partner || 0, s.partners.length - 1), u = s.partners[p], h = +k.xf.amt || 0, m = [ {
   t: "Qatar Qsuites",
   r: [ [ "hsbc", "HSBC → Qatar 1:1, direct" ], [ "hdfc", "HDFC → Finnair 1:1 → avios.com → Qatar" ], [ "avios", "IndusInd Avios card: Avios land in Qatar directly" ], [ "axisOL", "Olympus → Qatar 1:2" ], [ "amex", "Amex → Qatar 2:1" ] ],
   avoid: "HDFC → Qatar direct at 2:1, and Axis → Qatar at half ratio"
  }, {
   t: "Star Alliance business: Singapore, Lufthansa, ANA",
   r: [ [ "hdfc", "HDFC → KrisFlyer 1:1 (NetBanking route)" ], [ "hsbc", "HSBC → KrisFlyer 1:1" ], [ "axisOL", "Olympus → KrisFlyer 1:4" ], [ "axisRP", "Magnus for Burgundy → KrisFlyer 5:2 from 1 Jan 2027 (5:4 until then), inside the Group A cap" ], [ "icici", "ICICI → Air India 1:1, then book partners" ], [ "axisM", "Magnus → KrisFlyer 5:2" ] ]
  }, {
   t: "Japan",
   r: [ [ "hsbc", "HSBC → JAL 1:1" ], [ "axisOL", "Olympus → JAL 1:4" ], [ "axisRP", "Magnus for Burgundy → JAL 5:2 from 1 Jan 2027" ], [ "axisEM", "Atlas → JAL 2:1 from 1 Jan 2027 (1:2 until then)" ] ],
   avoid: "Opening the JAL account late: it must be 60 days old"
  }, {
   t: "Accor hotels",
   r: [ [ "hsbc", "HSBC → Accor 1:1" ], [ "hdfc", "HDFC → Accor 2:1, only if nothing else" ] ],
   avoid: "Axis → Accor at half ratio"
  }, {
   t: "Marriott hotels",
   r: [ [ "hsbc", "HSBC → Marriott 1:1" ], [ "amex", "Amex → Marriott 1:1" ], [ "amexMRCC", "Amex → Marriott 1:1" ], [ "amexPT", "Amex → Marriott 1:1" ], [ "amexPC", "Amex → Marriott 1:1" ], [ "marriott", "Marriott Bonvoy card: points and free nights land directly" ] ],
   avoid: "HDFC → Marriott at 2:1"
  }, {
   t: "Air India, domestic and short-haul",
   r: [ [ "icici", "EPM or Times Black → Air India 1:1" ], [ "hsbc", "HSBC → Air India 1:1" ], [ "axisRP", "Magnus for Burgundy → Air India 5:2 from 1 Jan 2027 (5:4 until then)" ], [ "axisHZ", "Horizon → Air India 1:1" ] ]
  } ];
  m.unshift({
   t: "Air India from two or more cards (simple)",
   easy: 1,
   r: [ [ "hsbc", "HSBC → Air India Maharaja Club 1:1" ], [ "icici", "ICICI EPM or Times Black → Air India 1:1" ], [ "axisHZ", "Axis Horizon → Air India 1:1" ], [ "axisRP", "Magnus for Burgundy → Air India 5:2 from 1 Jan 2027" ] ],
   avoid: "Moving points before you have seen the award seat. Transfers into one Air India account from different banks add up, so two small balances can pay for one domestic ticket."
  }), m.forEach((e => {
   /Accor|Marriott|Air India/.test(e.t) && (e.easy = 1);
  }));
  const b = m.filter((e => i || e.easy)), f = b.map((e => {
   const y = e.r.filter((([e]) => a.includes(e))).length;
   return `<details class="acc"><summary><span style="min-width:0">${l(e.t)}</span>${y ? `<span class="tag good" style="margin-left:auto">${y} for you</span>` : ""}</summary><div class="body"><ol class="small" style="margin:0;padding-left:20px;color:var(--ink-2)">${e.r.map((([e, t]) => `<li style="margin:4px 0">${l(t)} ${a.includes(e) ? '<span class="tag good">You can</span>' : ""}</li>`)).join("")}</ol>${e.avoid ? `<p class="small" style="margin:8px 0 0"><span class="neg">Avoid:</span> ${l(e.avoid)}</p>` : ""}</div></details>`;
  })).join("");
  e("#xfOut").innerHTML = `\n  <div id="wantBox">${Sn()}</div>\n  ${pcBox()}\n  <div class="sheet">\n    <h2 class="h3">Best routes by goal</h2>\n    <p class="sub">Open a goal to see the routes, yours first marked.</p>\n    <div style="margin-top:8px">${f}</div>${qt(m.length - b.length, "goals (Qatar, Star Alliance business, Japan)")}\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Transfer partners and ratios</h2>\n    <div class="chips" style="margin-top:12px" role="group" aria-label="Bank currency">${n}</div>\n    <dl class="kv wide" style="margin-top:16px"><dt>How to transfer</dt><dd>${l(s.how)}</dd><dt>Time to land</dt><dd>${l(s.time)}</dd><dt>Caps</dt><dd>${l(s.cap)}</dd><dt>Bank points expire</dt><dd>${l(s.expiry)}</dd></dl>\n    <details class="acc"><summary><span>All ${r.length} partners and ratios</span></summary><div class="body"><div class="tbl-wrap" tabindex="0"><table class="tbl"><thead><tr><th>Partner</th><th class="r">Ratio</th><th class="r">10,000 become</th></tr></thead><tbody>${d}</tbody></table></div>${qt(c, 1 === c ? "partner (airline transfers abroad)" : "partners (airline transfers abroad)")}</div></details>${xfRules(s)}\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="xf-amt">Points to move</label><div class="money"><span aria-hidden="true">#</span><input id="xf-amt" data-xf="amt" inputmode="numeric" value="${o(h)}"></div></div>\n      <div><label class="lbl" for="xf-p">Partner</label><select class="inp" id="xf-p" data-xf="partner">${s.partners.map(((e, t) => `<option value="${t}" ${t === p ? "selected" : ""}>${l(e.p)} (${wn(e)})</option>`)).join("")}</select></div>\n    </div>\n    <p class="note" id="xfRes">${kn(s, u, h)}</p>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Before you transfer</h2>\n    <ol class="small" style="margin:8px 0 0;padding-left:20px;color:var(--ink-2)">\n      <li style="margin:4px 0"><b>Find the seat or room first.</b> Transfers are one-way.</li>\n      <li style="margin:4px 0"><b>Look for a transfer bonus</b> on the airline or hotel's promotions page.</li>\n      <li style="margin:4px 0"><b>Use points that expire soonest.</b> Don't park Avios in Finnair: they expire after 18 months idle.</li>\n      <li style="margin:4px 0"><b>Check the caps.</b> Infinia moves up to 1.5 lakh points a month; Axis Group A is 1 lakh a year on Magnus, 2 lakh on Burgundy.</li>\n      <li style="margin:4px 0"><b>Move the exact amount, then book.</b> Most land in 1–3 days; Axis to KrisFlyer or JAL can take up to 10.</li>\n    </ol>\n    <details class="acc"><summary><span>When points expire</span></summary><div class="body"><div class="tbl-wrap" tabindex="0"><table class="tbl"><tbody>${EXPIRY.map((e => `<tr><td>${l(e[0])}</td><td class="small" style="color:var(--ink-2)">${l(e[1])}</td></tr>`)).join("")}</tbody></table></div><h3 class="h3" style="margin-top:12px">Miles about to expire?</h3><p class="small" style="margin:4px 0 0">Booking an award keeps the value even if your dates aren't fixed. Turkish lets you change the date or route of an award ticket within a year of issue for US$70 a change on international flights, far less than extending (US$20 per 1,000 miles, so US$600 for 30,000). EVA allows date changes on the same route, and its award tickets are valid a year from issue. Check the airline's current rules before you book.</p></div></details>\n  </div>\n  <div class="sheet"><h2 class="h3">Family and alliances</h2>${famBox()}${allyBox()}</div>`;
 }
 function Mn(e) {
  const t = (REDEEM[e] || []).map((e => ({
   t: e[0],
   r: e[1],
   v: +e[2],
   n: e[3],
   e: e[4] ? +e[4] : 0
  })));
  return !t.length && CUR[e] && t.push({
   t: CUR[e].how,
   r: "",
   v: CUR[e].simple,
   n: ""
  }), t.sort(((e, t) => t.v - e.v));
 }
 const En = e => {
  const t = CUR[e];
  if (!t) return "";
  const a = e => "₹" + (+e).toFixed(2);
  // 10 Dec (report H): the "up to" figure is the best way to use these points listed below it, so the two always agree
  const top = (Mn(e)[0] || {}).v || 0, E = $("easy")[e] ?? t.simple, A = Math.max(E, $("accor")[e] ?? t.simple, t.simple), X = Math.max(A, $("savvy")[e] ?? t.savvy, top);
  // N5 (12 Dec): lead with the one value the plan uses (your points setting); the best case is "up to … at <route>"
  const mine = +(k.pv || {})[e] || E, tn = ((Mn(e)[0] || {}).t || "").replace(/\s*\(.*$/, "");
  return X > mine + .01 ? `Your plan counts ${a(mine)} a point (your points setting) · up to ${a(X)}${tn ? " with " + tn : ""}${X > A + .01 && !/hotel|night|accor|marriott|bonvoy|ihg|hilton|taj|itc|hyatt|wyndham|radisson|neucoin/i.test(tn + " " + (t.label || "") + " " + e) ? " on business class" : ""}` : `Your plan counts ${a(mine)} a point (your points setting)`;
 };
 function Cn() {
  e("#coverOut").innerHTML = `  <div class="sec-h"><h2>Travel insurance already on your cards</h2></div>\n  <div class="sheet"><p class="sub" style="margin:0 0 12px">Most of this only applies when the ticket or stay is paid with that card. Check the policy with your bank before relying on it, especially for medical cover abroad.</p>${COVER.filter((([e]) => u[e])).sort(((e, t) => k.held.includes(t[0]) - k.held.includes(e[0]))).map((([e, t]) => `<div class="prog"><span>${B(u[e].bank)}<b style="font-weight:600">${l(u[e].short)}</b>${k.held.includes(e) ? ' <span class="tag good">Yours</span>' : ""}<span class="small" style="display:block">${l(t)}</span></span></div>`)).join("")}</div>\n  <div class="sec-h"><h2>Before you close a card</h2></div>\n  <div class="sheet"><ul class="roles" style="margin:0">${CLOSE_TIPS.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div class="what">${l(e)}</div></li>`)).join("")}</ul></div>`;
 }
 const Tn = {
  air: [ "Flight transfers", "flights", "#2F7ED8", "Move points to an airline programme and book a flight with them" ],
  hotel: [ "Hotel transfers", "hotels", "#8E5AC8", "Move points to a hotel programme and book nights with them" ],
  portal: [ "Book on the bank's site", "portal", "#14A38B", "Book flights or hotels on the bank's own travel site using points" ],
  pay: [ "Pay with points", "coin", "#E07B39", "Use points like money at a brand or fuel station" ],
  catalogue: [ "Products and vouchers", "gift", "#D14D8A", "Gadgets, jewellery and gift vouchers from the rewards catalogue" ],
  cash: [ "Cashback", "cash", "#5E9E4F", "Turn points into money off your card bill, usually the lowest value" ]
 };
 function In(e) {
  const t = (e.t || "").toLowerCase();
  return /cashback|statement credit|^cash|cash or|or cash/.test(t) ? "cash" : /fuel|tata brands|phonepe|edge miles redemption/.test(t) ? "pay" : /smartbuy flights|ishop|travel edge|rewardz|rbl rewards|idfc app|portal|bookings/.test(t) ? "portal" : /apple|tanishq|samsung|voucher|catalogue|grabdeals/.test(t) ? "catalogue" : /accor|marriott|ihg|itc|taj|hilton|wyndham|shangri|free night/.test(t) ? "hotel" : /avios|krisflyer|air india|jal|qatar|finnair|cathay|flying blue|flights|airline|asia miles|miles|lufthansa|turkish|united|etihad|emirates|virgin|qantas|aeroplan|alaska|klm|air france|indigo|vistara|aadvantage|thai|vietnam|ethiopian|skywards|maharaja|group [ab]\b/.test(t) || e.e > 0 ? "air" : "catalogue";
 }
 const jn = e => `<span class="rk" style="--ci:${Tn[e][2]}">${M(Tn[e][1])}${l(Tn[e][0])}</span>`;
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-ptsel],[data-ptkind]");
  if (!a || !a.closest("#ptsOut")) return;
  a.dataset.ptsel ? (k.ptsSel = a.dataset.ptsel, k.ptsKind = null) : k.ptsKind = a.dataset.ptkind, S(), Ln();
 }));
 function Ln() {
  const t = gn(), a = [ ...new Set(t.concat(Object.keys(k.bal).filter((e => +k.bal[e] > 0)))) ].filter((e => CUR[e]));
  let n = 0;
  const i = a.map((e => {
   const t = +k.bal[e] || 0, a = Mn(e), i = a[0];
   n += t * (k.pv && +k.pv[e] > 0 ? +k.pv[e] : i ? i.v : 0);
   const r = k.held.filter((t => u[t].cur === e)).map((e => u[e].short)).join(", ") || CUR[e].who;
   return `<div class="sheet"><div class="between" style="align-items:flex-start"><div><h2 class="h3">${B((CARDS.find((t => t.cur === e)) || {}).bank)}${l(CUR[e].label)}</h2><p class="small" style="margin:2px 0 0">${l(r)}</p><p class="small rng" style="margin:4px 0 0">${En(e)}</p></div><div class="money" style="max-width:150px"><span aria-hidden="true">#</span><input data-bal="${e}" inputmode="numeric" aria-label="${l(CUR[e].label)} balance" value="${o(t)}"></div></div>\n      ${function(e, t, a) {
    const n = k.exp[e] || "";
    let i = "";
    if (n) {
     const e = new Date(n + "T00:00:00"), r = Math.round((e - pn()) / 864e5), o = new Date(e);
     o.setDate(o.getDate() - 30), o < pn() && o.setTime(pn().getTime() + 864e5), i = r < 0 ? '<span class="tag warn">Date has passed</span>' : `${r <= 60 ? `<span class="tag warn">Expires in ${r} day${1 === r ? "" : "s"}</span> ` : `<span class="small">${r} days left. </span>`}${un(`${t} expire on ${dn(e)}`, o, `Your ${t}${a > 0 ? " (about " + s(a) + ")" : ""} expire on ${dn(e)}. Use or transfer them before then. Reminder from VybeMoney.`)}`;
    }
    return `<div class="exp"><label class="small" for="exp-${e}">Points expire on</label><input class="inp sm" type="date" id="exp-${e}" data-exp="${e}" value="${l(n)}"><span class="exp-n">${i || '<span class="small">Optional: add the earliest expiry date from your statement.</span>'}</span></div>`;
   }(e, CUR[e].label.replace(/ at \d+:\d+$/, ""), t * (i ? i.v : 0))}\n      ${(() => {
    const kinds = Object.keys(Tn).filter((x => a.some((o => In(o) === x)))), best = a[0] ? In(a[0]) : kinds[0], ksel = kinds.includes(k.ptsKind) ? k.ptsKind : best, rng = x => {
     const v = a.filter((o => In(o) === x)).map((o => o.v)), lo = Math.min(...v), hi = Math.max(...v);
     return t ? s(t * lo) + (hi > lo + .001 ? "–" + s(t * hi) : "") : "₹" + hi.toFixed(2) + " a point";
    };
    return `<div class="pk-kinds" role="tablist" aria-label="Ways to use these points">${kinds.map((x => `<button type="button" role="tab" class="pk-k" data-ptkind="${x}" aria-selected="${x === ksel}" style="--ci:${Tn[x][2]}">${l(Tn[x][0])}${x === best ? " (best)" : ""}<small>${rng(x)}</small>${(m => `<span class="pv-bar${m >= .8 ? " hi" : m >= .4 ? " mid" : " lo"}" style="--w:${Math.max(4, Math.round(100 * m / Math.max(.01, a[0] ? a[0].v : m)))}%" aria-hidden="true"></span>`)(Math.max(...a.filter((o => In(o) === x)).map((o => o.v))))}</button>`)).join("")}</div>
      <ul class="bests" style="margin-top:8px">${a.filter((o => In(o) === ksel)).map(((e, n) => `<li><span class="ic">${N(Tn[In(e)][1], Tn[In(e)][2])}</span><span style="min-width:0"><b style="font-weight:600;font-size:16px;display:block">${l(e.t)}${e === a[0] ? ' <span class="tag ink">Best value</span>' : ""}</b><span class="pv-bar${e.v >= .8 ? " hi" : e.v >= .4 ? " mid" : " lo"}" style="--w:${Math.max(4, Math.round(100 * e.v / Math.max(.01, (a[0] || e).v)))}%" aria-hidden="true"></span><small>${e.r ? "Ratio " + l(e.r) + ". " : ""}${e.e ? "Business ₹" + e.v.toFixed(2) + ", economy ₹" + e.e.toFixed(2) + " a point" : "₹" + e.v.toFixed(2) + " a point"}${e.n ? ". " + l(e.n) : ""}</small></span><span class="v">${t ? s(t * e.v) : "–"}${e.e && t ? `<small style="display:block;font-weight:400">economy ${s(t * e.e)}</small>` : ""}</span></li>`)).join("")}</ul>
      <p class="small" style="margin:8px 0 0">Steps for each in <button class="linkbtn" type="button" data-go="travel" data-gosub="guide">Ways to use points</button> in Travel. Transfers usually cannot be undone.</p>`;
   })()}</div>`;
  })), r = PROGRAMS.map((e => {
   const t = +k.prog[e.id] || 0;
   return n += t * pgV(e), `<div class="prog"><span><b style="font-weight:600">${l(e.name)}</b><span class="small" style="display:block">${l(e.how)}</span></span><span style="text-align:right"><span class="money" style="max-width:140px;margin-left:auto"><input data-prog="${e.id}" inputmode="numeric" aria-label="${l(e.name)} balance" value="${o(t)}"></span><span class="small">${t ? "about " + s(t * e.v) : "₹" + e.v.toFixed(2) + " each"}</span></span></div>`;
  })).join("");
  e("#ptsOut").innerHTML = ptsAddCard(a) + function() {
   const e = Vn().filter((e => [ "points", "bill", "ms", "voucher", "fee" ].includes(e.kind) && e.days <= 60)).slice(0, 3);
   if (!e.some((e => "bill" === e.kind))) {
    const t = On().map((e => ({
     c: e,
     i: Gn(e.id)
    }))).filter((e => e.i.due && !e.i.paid)).sort(((e, t) => e.i.due - t.i.due))[0];
    if (t) {
     const a = Nn(t.i.due);
     a >= 0 && e.push({
      title: `${t.c.short} bill due ${Dn(t.i.due)}`,
      days: a
     });
    }
   }
   return e.sort(((e, t) => e.days - t.days)), e.splice(3), e.length ? `<div class="sheet rem-sum"><div class="between"><h2 class="h3" style="margin:0">Coming up</h2><button type="button" class="linkbtn" data-go="travel" data-gosub="track">Manage reminders</button></div>${e.length ? `<ul>${e.map((e => `<li><span>${l(e.title)}</span><b>${e.days <= 0 ? "Today" : 1 === e.days ? "Tomorrow" : "In " + e.days + " days"}</b></li>`)).join("")}</ul>` : '<p class="small" style="margin:0">Nothing coming up. Add bill dates, point expiry dates or vouchers and they show here.</p>'}</div>` : "";
  }() + `\n  <div class="sum" style="position:relative;top:auto"${n > 0 ? "" : " hidden"}><div><div class="v num" id="ptsTot">${s(n)}</div><div class="k">what everything you hold is worth at your points setting (${l(_e[Fe()])}). <button class="linkbtn" type="button" data-ptsopen>Change</button></div></div><div class="m"><b>${a.length + PROGRAMS.filter((e => +k.prog[e.id] > 0)).length}</b>${1 === a.length + PROGRAMS.filter((e => +k.prog[e.id] > 0)).length ? "balance" : "balances"}</div></div>\n  ${(() => {
   const e = function(e) {
    const t = [];
    return e.forEach((e => Mn(e).forEach((a => t.push({
     k: e,
     o: a,
     kind: In(a)
    }))))), t.sort(((e, t) => t.o.v - e.o.v)).slice(0, 5);
   }(a.length ? a : [ "hdfc", "hsbc", "axisRP", "icici" ]);
   return e.length && !a.length ? `<div class="sheet top5"><h2 class="h3">${a.length ? "Top 5 ways to use your points" : "Top ways to use card points (examples)"}</h2><p class="sub" style="margin:2px 0 8px">Value of one point in rupees. Higher is better.</p><ol class="t5">${e.map((e => `<li><span class="t5-v num"><b>₹${e.o.v.toFixed(2)}</b><small>a point</small></span><span class="t5-t">${jn(e.kind)}<b>${l(e.o.t)}</b><small>${l(CUR[e.k].label)}${e.o.r ? " · ratio " + l(e.o.r) : ""}${e.o.n ? " · " + l(e.o.n) : ""}</small></span></li>`)).join("")}</ol>\n    <details class="rk-d"><summary>What these mean</summary><ul class="rk-l">${Object.keys(Tn).map((e => `<li>${jn(e)}<span>${l(Tn[e][3])}.</span></li>`)).join("")}</ul><p class="small" style="margin:8px 0 0">Transfers usually cannot be undone. Find the seat or room first, then move the points.</p></details></div>` : "";
  })()}\n  ${a.length ? (() => {
   const sel = a.includes(k.ptsSel) ? k.ptsSel : a[0];
   return `<div class="pk-sel" role="tablist" aria-label="Pick a points balance">${a.map((e => `<button type="button" role="tab" class="pk-c" data-ptsel="${e}" aria-selected="${e === sel}">${B((CARDS.find((t => t.cur === e)) || {}).bank)}<span><b>${l(curNm2(e, a))}</b><small>${+k.bal[e] ? o(+k.bal[e]) + " points" : "Add balance"}</small></span></button>`)).join("")}</div>` + i[a.indexOf(sel)];
  })() : '<p class="empty">Add your cards to track their points here. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p>'}\n  <details class="sheet pk-more"><summary><b>More: airline and hotel balances, pooling</b></summary>\n  <div class="sec-h"><h2>Hotel and airline programmes</h2></div>\n  <div>${r}</div>\n  <div class="sec-h"><h2>Pool your points</h2></div>\n  <div>${function() {
   const e = function() {
    const e = new Map, t = t => (e.has(t) || e.set(t, {
     name: t,
     feeds: [],
     total: 0
    }), e.get(t));
    for (const e in XFER) {
     const a = +k.bal[e] || 0;
     a > 0 && (XFER[e].partners || []).forEach((s => {
      if (!("skip" !== s.v && s.a > 0 && s.b > 0)) return;
      const n = /Avios/i.test(s.p) ? xo : s.p, i = t(n), r = Math.floor(a * s.b / s.a), o = i.feeds.find((t => t.k === e));
      o ? r > o.units && (i.total += r - o.units, Object.assign(o, {
       units: r,
       r: s.a + ":" + s.b,
       via: s.p
      })) : (i.feeds.push({
       k: e,
       units: r,
       bal: a,
       r: s.a + ":" + s.b,
       via: s.p
      }), i.total += r);
     }));
    }
    return PROGRAMS.forEach((e => {
     const a = +k.prog[e.id] || 0;
     if (!(a > 0)) return;
     const s = "avios" === e.id ? xo : Object.keys(ko).find((t => ko[t] === e.id)) || e.name, n = t(s);
     n.own = a, n.total += a;
    })), [ ...e.values() ].filter((e => e.feeds.length && (e.feeds.length > 1 || e.own))).map((e => {
     const t = e.name === xo ? "avios" : ko[e.name], a = PROGRAMS.find((e => e.id === t));
     return Object.assign(e, {
      unit: a ? a.unit : /Accor|Bonvoy|ITC|IHG|Hilton|Wyndham|Shangri/i.test(e.name) ? "points" : "miles",
      v: "accor" === t && a ? a.v : null
     });
    })).sort(((e, t) => t.feeds.length - e.feeds.length || t.total - e.total)).slice(0, 6);
   }();
   return e.length ? '<p class="sub" style="margin:0 0 12px">Programmes that two or more of your balances can reach. Each bank balance can only go one way, so these are alternatives, not a combined total.</p>' + e.map((e => `<div class="prog"><span style="min-width:0"><b style="font-weight:600">${l(e.name)}</b><span class="small" style="display:block">${e.feeds.map((e => `${o(e.bal)} ${l((CUR[e.k] && CUR[e.k].label || e.k).replace(/ at \d+:\d+$/, ""))} → ${o(e.units)} (${e.r})`)).join("; ")}${e.own ? `; already in the account ${o(e.own)}` : ""}</span></span><span style="text-align:right"><b class="num">${o(e.total)}</b><span class="small" style="display:block">${l(e.unit)}${e.v ? " · about " + s(e.total * e.v) : ""}</span></span></div>`)).join("") + '<p class="small" style="margin:8px 0 0">Transfers cannot be reversed and some have yearly caps (see Transfers). Find the seat or room first.</p>' : '<p class="sub" style="margin:0">Enter at least two balances above (or one bank balance plus a hotel or airline balance) to see where they can be combined.</p>';
  }()}</div></details>\n  <p class="small">Values are typical for India in 2026 and assume you find award space.</p>\n`;
 }
 const Bn = [ "Voucher", "Free night", "Points", "Buy one get one", "Other" ], Rn = [ "Taj", "Marriott", "Accor", "ITC", "Hyatt", "EaseMyTrip", "MakeMyTrip", "Amazon", "Flipkart", "Tata CLiQ", "Apple", "Croma", "Visa", "Puma", "BookMyShow", "Air India", "Anywhere" ], On = () => k.held.filter((e => u[e] && !u[e].directoryOnly)).map((e => ({
  id: e,
  name: u[e].name,
  short: u[e].short,
  c: u[e]
 }))).concat((k.xcards || []).map((e => ({
  id: e.id,
  name: e.name,
  short: e.name,
  c: null
 })))), Fn = e => u[e] ? u[e].short : ((k.xcards || []).find((t => t.id === e)) || {}).name || e || "", _n = (e, t, a) => new Date(e, t, Math.min(a, new Date(e, t + 1, 0).getDate()));
 function Pn(e, t) {
  const a = t || pn();
  let s = _n(a.getFullYear(), a.getMonth(), e);
  return s < a && (s = _n(a.getFullYear(), a.getMonth() + 1, e)), s;
 }
 const Nn = e => Math.round((e - pn()) / 864e5), Dn = e => e.toLocaleDateString("en-IN", {
  day: "numeric",
  month: "short"
 }), Hn = e => e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0"), zn = e => (u[e] ? (k.cy[e] || {}).m : (k.bills[e] || {}).fm) || 0;
 function Gn(e) {
  const t = k.bills[e] || {}, a = {
   st: null,
   due: null,
   fee: null
  };
  t.st && (a.st = Pn(t.st)), t.due && (a.due = Pn(t.due), a.paid = t.paid === Hn(a.due));
  const s = zn(e);
  if (s) {
   const e = hn(s);
   a.fee = new Date(e.getFullYear(), e.getMonth() + 1, 1), a.feeEnd = e;
  }
  return a;
 }
 function qn(e) {
  if (+e.val > 0) return +e.val;
  const t = u[e.card];
  return +e.pts > 0 && t ? +e.pts * ENG.pvOf(k, t) : 0;
 }
 function Vn() {
  const e = [];
  pn();
  On().forEach((t => {
   const a = k.bills[t.id] || {}, n = Gn(t.id), r = t.short + (a.l4 ? " ••" + a.l4 : "");
   if (n.due && !n.paid) {
    const s = Nn(n.due);
    s <= 10 && e.push({
     key: "due|" + t.id + "|" + Hn(n.due),
     when: n.due,
     days: s,
     sev: s <= 3 ? "due" : "warn",
     kind: "bill",
     id: t.id,
     title: `${r} bill due ${0 === s ? "today" : 1 === s ? "tomorrow" : "on " + Dn(n.due)}`,
     detail: a.auto ? "Autopay is on; keep enough balance in the linked account." : "Pay the full statement amount to avoid interest and a late fee."
    });
   }
   if (a.st) {
    const s = function(e) {
     const t = pn();
     let a = _n(t.getFullYear(), t.getMonth(), e);
     return a > t && (a = _n(t.getFullYear(), t.getMonth() - 1, e)), a;
    }(a.st), n = Nn(s);
    n >= -2 && n <= 0 && e.push({
     key: "st|" + t.id + "|" + Hn(s),
     when: s,
     days: n,
     sev: "info",
     kind: "st",
     id: t.id,
     title: `${r} statement is out`,
     detail: "Check the amount, the reward points credited and any fee charged."
    });
   }
   if (n.fee && t.c && t.c.fee && !t.c.relWaived && !k.ltf[t.id]) {
    const a = Nn(n.fee), r = k.cy[t.id] || {
     spent: 0
    }, o = t.c.waiver ? t.c.waiver - (+r.spent || 0) : 0;
    a <= 45 && e.push({
     key: "fee|" + t.id + "|" + Hn(n.fee),
     when: n.fee,
     days: a,
     sev: a <= 14 ? "warn" : "info",
     kind: "fee",
     id: t.id,
     title: `${t.short} annual fee around ${Dn(n.fee)}`,
     detail: t.c.waiver ? +r.spent > 0 ? o > 0 ? `${s(o)} more spend by ${Dn(n.feeEnd)} waives the ${s(1.18 * t.c.fee)} fee (going by the spend you entered).` : "Your entered spend clears the fee waiver; check the statement." : `The ${s(1.18 * t.c.fee)} fee is waived at ${i(t.c.waiver)} of spend in the card year ending ${Dn(n.feeEnd)}. Enter your spend so far under More, Spending bonuses and fee waivers to see how close you are.` : `${s(1.18 * t.c.fee)} is charged; there is no spend waiver. Ask for a waiver or downgrade if the card no longer pays its way.`
    });
   }
  })), (k.vouch || []).forEach((t => {
   if (t.used || !t.exp) return;
   const a = new Date(t.exp + "T00:00:00"), n = Nn(a);
   n >= -7 && n <= 60 && e.push({
    key: "v|" + t.id,
    when: a,
    days: n,
    sev: n < 0 || n <= 14 ? "due" : "warn",
    kind: "voucher",
    vid: t.id,
    title: `${t.item || t.type}${t.partner ? " (" + t.partner + ")" : ""} ${n < 0 ? "expired" : "expires"} ${0 === n ? "today" : Dn(a)}`,
    detail: `${qn(t) ? "Worth about " + s(qn(t)) + ". " : ""}${Fn(t.card) ? "From " + Fn(t.card) + ". " : ""}${n < 0 ? "Mark it used or delete it." : "Use or book it before then."}`
   });
  }));
  for (const t in k.exp) {
   const a = new Date(k.exp[t] + "T00:00:00"), s = Nn(a);
   CUR[t] && s >= 0 && s <= 60 && e.push({
    key: "px|" + t + "|" + k.exp[t],
    when: a,
    days: s,
    sev: s <= 14 ? "due" : "warn",
    kind: "points",
    title: `${CUR[t].label.replace(/ at \d+:\d+$/, "")} expire ${Dn(a)}`,
    detail: "Use or transfer them before this date."
   });
  }
  for (const t in k.cy) {
   const a = k.cy[t], n = u[t];
   if (!n || !a.m || !k.held.includes(t)) continue;
   const i = hn(a.m), r = Nn(i);
   mn(n).forEach((o => {
    a.spent < o.at && r <= 45 && a.spent > 0 && e.push({
     key: "ms|" + t + "|" + o.at + "|" + Hn(i),
     when: i,
     days: r,
     sev: "info",
     kind: "ms",
     id: t,
     title: `${n.short}: ${s(o.at - a.spent)} more for a milestone`,
     detail: `${o.label}. Card year ends ${Dn(i)}.`
    });
   }));
  }
  return DEADLINES.forEach((t => {
   const a = new Date(t.date + "T00:00:00"), s = Nn(a);
   (function(e) {
    if (!k.held.length) return !1;
    const t = e.t + " " + (e.d || ""), a = Xn.filter((e => new RegExp("\\b" + e + "\\b").test(t)));
    if (!a.length) return !0;
    const s = new Set(k.held.map((e => u[e] && u[e].bank)).filter(Boolean));
    return a.some((e => s.has(e) || [ "Marriott", "Accor", "Air India", "KrisFlyer", "Qatar" ].includes(e)));
   })(t) && s >= 0 && s <= 14 && e.push({
    key: "dl|" + t.date + "|" + t.t,
    when: a,
    days: s,
    sev: "info",
    kind: "news",
    title: t.t,
    detail: t.d
   });
  })), e.sort(((e, t) => e.when - t.when));
 }
 const Un = e => e.filter((e => "due" === e.sev || "warn" === e.sev && e.days <= 7)).length;
 // NV9: once Alerts has been opened, the count becomes a dot until a new alert comes in (screen readers still hear the count)
 const alSig = a => a.filter((e => "due" === e.sev || "warn" === e.sev && e.days <= 7)).map((e => e.title + "@" + e.when)).sort().join("|");
 function Wn() {
  const a = Vn(), s = Un(a), seen = !!s && k.alSeen === alSig(a);
  return t(".bell[data-alerts], .tb-al").forEach((t => {
   const a = e(".bell-n", t);
   a && (a.hidden = !s, a.textContent = s > 9 ? "9+" : s, a.classList.toggle("seen", seen)), t.setAttribute("aria-label", s ? `Alerts, ${s} need attention` : "Alerts");
  })), a;
 }
 const Yn = e => `<li class="al al-${e.sev}"><span class="al-d"><b>${e.days < 0 ? "Past" : 0 === e.days ? "Today" : 1 === e.days ? "Tmrw" : l(Dn(e.when))}</b><small>${e.days > 1 ? e.days + " days" : ""}</small></span><span class="al-t"><b>${l(e.title)}</b><small>${l(e.detail)}</small>\n  <span class="al-a">${"bill" === e.kind ? `<button class="linkbtn" type="button" data-bill-paid="${l(e.id)}">Mark paid</button>` : ""}${"voucher" === e.kind ? `<button class="linkbtn" type="button" data-v-used="${l(e.vid)}">Mark used</button>` : ""}${"bill" === e.kind || "st" === e.kind || "fee" === e.kind || "voucher" === e.kind ? '<button class="linkbtn" type="button" data-go="travel" data-gosub="track" data-close>Open reminders</button>' : "points" === e.kind ? '<button class="linkbtn" type="button" data-go="travel" data-gosub="points" data-close>My points</button>' : "ms" === e.kind ? '<button class="linkbtn" type="button" data-go="plan" data-gosub="accelerate" data-close>Spending bonuses</button>' : ""}</span></span></li>`;
 function Kn(e, t) {
  if (!e.length) return '<p class="empty">Nothing due. Add your bill dates and vouchers in the tracker to get reminders here.</p><p style="margin:8px 0 0"><button class="btn sm ghost" type="button" data-go="travel" data-gosub="track" data-close>Open the tracker</button></p>';
  const a = e.filter((e => e.days <= 7)), s = e.filter((e => e.days > 7));
  return `${a.length ? `<p class="mer-h">This week</p><ul class="alerts">${a.slice(0, t || 99).map(Yn).join("")}</ul>` : ""}${s.length ? `<p class="mer-h">Coming up</p><ul class="alerts">${s.slice(0, t ? Math.max(0, t - a.length) : 99).map(Yn).join("")}</ul>` : ""}`;
 }
 const Jn = () => "undefined" != typeof Notification;
 function Qn() {
  const t = Wn(), a = k.al || {}, s = Jn() ? "denied" === Notification.permission ? "Notifications are blocked for this site in your browser settings." : a.notif && "granted" === Notification.permission ? "On: when you open this site, you get a notification for anything due in the next two days." : "" : "This browser cannot show notifications.";
  e("#alertIn").innerHTML = gt("alertT", "Alerts", "Bill due dates, annual fees, vouchers and points expiring. Worked out on this device from what you entered.") + Kn(t) + `<div class="sheet" style="margin-top:16px"><h3 class="h4">Get reminded</h3>\n      <ul class="pts-b"><li>This site cannot message you while it is closed. For reminders that always arrive, add the dates to your calendar.</li><li>Bill due dates repeat every month; voucher and points dates are one-off.</li></ul>\n      <div class="chips" style="margin-top:12px">${Co() ? t.length ? '<button class="btn sm" type="button" data-ics-all>Add all dates to my calendar (.ics)</button>' : '<span class="small">Add dates in the tracker first; then you can put them all in your calendar.</span>' : '<span class="small">Calendar download works on vybemoney.co.in.</span>'}${!Jn() || "denied" === Notification.permission || a.notif && "granted" === Notification.permission ? "" : '<button class="btn sm ghost" type="button" data-notif-on>Turn on notifications</button>'}${a.notif ? '<button class="btn sm ghost" type="button" data-notif-off>Turn off notifications</button>' : ""}</div>\n      ${s ? `<p class="small" style="margin:8px 0 0">${l(s)}</p>` : ""}</div>`, 
  vt("alertDlg");
 }
 function Zn() {
  try {
   const e = k.al || {};
   if (!e.notif || !Jn() || "granted" !== Notification.permission) return;
   const t = Hn(pn());
   if (e.last === t) return;
   const a = Vn().filter((e => e.days <= 2 && "info" !== e.sev));
   if (!a.length) return;
   new Notification(1 === a.length ? a[0].title : `${a.length} card reminders`, {
    body: a.slice(0, 3).map((e => e.title)).join("\n"),
    tag: "vybemoney-" + t
   }), k.al.last = t, S();
  } catch (e) {}
 }
 const Xn = [ "Amex", "HDFC", "Axis", "ICICI", "HSBC", "SBI", "IDFC", "IndusInd", "Kotak", "YES", "RBL", "AU", "BOBCARD", "Standard Chartered", "Federal", "Equitas", "Jupiter", "Tata Neu", "Marriott", "Accor", "Air India", "KrisFlyer", "Qatar" ];
 function ei() {
  const e = Vn().filter((e => e.days <= 30));
  return e.length ? `<div class="sheet"><div class="between"><h2 class="h3">Coming up</h2><button class="more linkbtn" type="button" data-alerts>All alerts</button></div>${Kn(e, 4)}</div>` : !On().length || Object.keys(k.bills || {}).length || (k.vouch || []).length ? "" : '<div class="sheet"><h2 class="h3">Never miss a due date</h2><p class="sub">Add your bill dates and vouchers once; we remind you here and in the bell at the top.</p><button class="btn sm" type="button" data-go="travel" data-gosub="track" style="margin-top:12px">Open the tracker</button></div>';
 }
 const ti = () => [ "Card\tVoucher\tPartner\tType\tPoints\tValue\tValidity\tFees\tUsed" ].concat((k.vouch || []).map((e => [ Fn(e.card), e.item, e.partner, e.type, e.pts || "", Math.round(qn(e)) || "", e.exp ? new Date(e.exp + "T00:00:00").toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "2-digit"
 }).replace(/ /g, "-") : "No date", e.fee || "", e.used ? "Yes" : "" ].join("\t")))).join("\n");
 const ai = {
  f: "active",
  edit: ""
 };
 // 18 Dec (Ankit chose Gmail, read in the browser): amount due, minimum due and due date come from the person's own card
 // statement emails, read here with read-only access that is handed back to Google as soon as the read ends. The result is
 // kept in this browser only (vm_gbills), outside the planner data a signed-in account saves, and is never sent to VybeMoney.
 // Hidden until the Google client ID is set (GCID); on the local dev server ?gtest=1 shows it for tests.
 // Google project "VybeMoney Gmail" (created 18 Dec, testing mode): until Google verifies the app, only invited test accounts
 // can sign in, so the box shows only after opening the planner once with ?gmail=1 (?gmail=0 hides it again). GM_PUBLIC = 1 after verification.
 const GCID = "1095078797990-ijrthbg08u7dgevtounj8ugi4tva9j0f.apps.googleusercontent.com", GM_PUBLIC = 0, GM_KEY = "vm_gbills",
  gmTest = () => /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && /[?&]gtest=1/.test(location.search),
  gmB = (() => { try { const q = new URLSearchParams(location.search).get("gmail"); "1" === q ? localStorage.setItem("vm_gbeta", "1") : "0" === q && localStorage.removeItem("vm_gbeta"); return "1" === localStorage.getItem("vm_gbeta"); } catch (x) { return !1; } })(),
  gmOn = () => gmTest() || !!GCID && (!!GM_PUBLIC || gmB),
  gmGet = () => { try { const v = JSON.parse(localStorage.getItem(GM_KEY) || "null"); return v && Array.isArray(v.items) ? v : null; } catch (x) { return null; } },
  gmPut = v => { try { v ? localStorage.setItem(GM_KEY, JSON.stringify(v)) : localStorage.removeItem(GM_KEY); } catch (x) {} },
  gmLoad = () => window.VMG ? Promise.resolve(window.VMG) : new Promise(((res, rej) => {
   const sc = document.createElement("script");
   sc.src = "/creditcardplanner/gmail.js?v=" + encodeURIComponent((document.querySelector('meta[name="vm-build"]') || {}).content || "1");
   sc.onload = () => window.VMG ? res(window.VMG) : rej(new Error("load")); sc.onerror = () => rej(new Error("load"));
   document.head.appendChild(sc);
  })),
  gmDate = d => { const x = d ? new Date(d + "T00:00:00") : null; return x && !isNaN(x) ? x : null; },
  gmCard = (it, cs) => {
   const byL4 = it.l4 && cs.find((c => (k.bills[c.id] || {}).l4 === it.l4));
   if (byL4) return byL4;
   // Only one card from this bank, and not linked to other digits: it must be that one. Otherwise the person picks.
   const same = cs.filter((c => c.c && c.c.bank === it.bank)), o = same[0], ol = o && (k.bills[o.id] || {}).l4;
   return 1 === same.length && !(ol && it.l4 && ol !== it.l4) ? o : null;
  };
 let gmBusy = 0, gmErr = "", gmProg = null;
 function gmRe(all) {
  try {
   if (all && "travel" === tt && "track" === k.sub.travel) { const y = window.scrollY; return si(), void window.scrollTo(0, y); }
   const el = document.getElementById("gmBox");
   if (el) { const w = document.createElement("div"); w.innerHTML = gmBox(); el.replaceWith(...w.childNodes); }
  } catch (x) {}
 }
 // 18 Dec (.8, Ankit: "ok if it takes time… but it should be accurate"): every matching email is read, however long that
 // takes. Progress is saved every few emails (message ids and the figures read, never email text), so if the app is closed or
 // the phone sleeps, "Continue reading" picks up where it stopped. A read stops only when Gmail has not answered for 3 minutes.
 const GM_PROG = "vm_gprog",
  gmProgGet = () => { try { const v = JSON.parse(localStorage.getItem(GM_PROG) || "null"); if (v && Array.isArray(v.ids) && Date.now() - (v.at || 0) < 2 * 864e5) return v; v && localStorage.removeItem(GM_PROG); } catch (x) {} return null; },
  gmProgPut = v => { try { v ? localStorage.setItem(GM_PROG, JSON.stringify(Object.assign({}, v, { at: Date.now() }))) : localStorage.removeItem(GM_PROG); } catch (x) {} };
 function gmRead(tok) {
  gmBusy = 1, gmErr = "", gmProg = null, gmRe();
  let G = null, done = 0, lastMove = Date.now(), stallT = null;
  const stall = new Promise(((res, rej) => { stallT = setInterval((() => { Date.now() - lastMove > 18e4 && rej(Object.assign(new Error("slow"), { slow: 1 })); }), 15e3); }));
  const resume = gmProgGet();
  Promise.race([ gmLoad().then((g => (G = g).read(tok, {
   resume: resume,
   prog: (a, b) => {
    lastMove = Date.now(), gmProg = [ a, b ];
    const el = document.getElementById("gmProg");
    el && b && (el.textContent = `Checked ${a} of ${b} emails from card issuers…`);
   },
   save: st => gmProgPut(st)
  }))), stall ]).then((r => {
   gmPut({ at: (new Date).toISOString(), items: r.items || [], n: r.n || 0, miss: r.miss || 0, errs: r.errs || 0 }), gmProgPut(null), track("gmail_read");
  })).catch((x => {
   const p = gmProgGet();
   gmErr = x && x.auth ? "Google did not let the planner read your emails. Try again, and tick the box that allows reading." : (x && x.slow ? "Gmail stopped answering, so the read paused." : "The connection dropped, so the read paused.") + (p ? ` ${p.done} of ${p.ids.length} emails are done; Continue picks up from there.` : " Try again.");
   track(x && x.auth ? "gmail_fail_auth" : x && x.slow ? "gmail_fail_slow" : "gmail_fail_read");
  })).finally((() => { clearInterval(stallT), done || (done = 1, G && G.revoke(tok), gmBusy = 0, gmRe()); }));
 }
 function gmBoot() {
  if (!gmOn() || gmBusy) return;
  // The token and any error come from gauth.html through localStorage (an installed app on a phone opens Google in a
  // separate in-app tab), and are removed the moment they are read.
  let t = null, er = null;
  try {
   t = JSON.parse(localStorage.getItem("vm_gtok") || "null"), er = JSON.parse(localStorage.getItem("vm_gerr") || "null");
   localStorage.removeItem("vm_gtok"), localStorage.removeItem("vm_gerr");
  } catch (x) {}
  if (er && !(Date.now() - (er.t || 0) < 6e5)) er = null;
  if (er) {
   const c = String(er.c || "failed");
   gmErr = "denied" === c ? "You chose not to give access, so nothing was read." : `Google sign-in did not finish, so nothing was read. Try again. (code: ${c})`, track("gmail_fail_" + c.replace(/[^a-z]/g, "").slice(0, 20));
  }
  t && t.t && t.x > Date.now() ? gmRead(t.t) : er && setTimeout(gmRe, 600);
 }
 window.addEventListener("storage", (e => { e.key === GM_KEY ? gmRe() : "vm_gtok" === e.key && e.newValue && setTimeout(gmBoot, 1500); }));
 document.addEventListener("visibilitychange", (() => { document.hidden || (gmBoot(), gmRe()); }));
 function gmBox() {
  if (!gmOn()) return "";
  const g = gmGet(), cs = On(), pr = gmProgGet(), err = gmErr ? `<p class="small gm-err" role="alert">${l(gmErr)}</p>` : "";
  if (gmBusy) return `<div class="gm" id="gmBox" aria-live="polite"><p class="gm-h"><b>Reading your Gmail…</b></p><p class="small" id="gmProg">${gmProg && gmProg[1] ? `Checked ${gmProg[0]} of ${gmProg[1]} emails from card issuers…` : "Finding card statement and payment emails from the last 4 months…"}</p><p class="small gm-beta">Every email is read, so this can take a few minutes. You can use the rest of the planner meanwhile. If you leave the app, tap Continue when you're back and it picks up where it stopped.</p></div>`;
  const cont = pr ? `<p class="small gm-cont"><b>Read paused at ${pr.done} of ${pr.ids.length} emails.</b> <button class="btn sm ghost" type="button" data-gm-go>Continue reading</button></p>` : "";
  if (!g) return `<div class="gm" id="gmBox"><p class="gm-h"><b>Fill in amounts and due dates from Gmail</b></p><p class="small">Reads your card statement and payment emails, then shows what each card owes and when.</p><ul class="small gm-why"><li>Read-only. Access goes back to Google as soon as the read ends</li><li>Read in this browser: the emails and amounts are not sent to VybeMoney</li><li>Only emails from card issuers, last 4 months</li></ul>${cont || '<button class="btn sm ghost" type="button" data-gm-go>Read from Gmail</button>'}${GM_PUBLIC ? "" : '<p class="small gm-beta">Early access: works for invited Google accounts while Google reviews the app.</p>'}${err}</div>`;
  let setDue = 0;
  const lab = { total: "Amount due", min: "Minimum", due: "Due date" };
  const rows = g.items.map((it => {
   const c = gmCard(it, cs), dd = gmDate(it.due), n = dd ? Nn(dd) : null, same = cs.filter((x => x.c && x.c.bank === it.bank && !(k.bills[x.id] || {}).l4));
   c && dd && (k.bills[c.id] || {}).due !== dd.getDate() && (setDue = 1);
   const st = it.paid ? `<span class="tag good">Paid ${s(it.paid)}</span>` : it.part ? `<span class="tag warn">Paid ${s(it.part)} so far</span>` : 0 === it.total ? '<span class="tag good">Nothing due</span>' : "";
   const amt = [ null != it.total && it.total > 0 ? "Amount due <b class=\"num\">" + s(it.total) + "</b>" : "", null != it.min && it.total !== 0 ? "minimum " + s(it.min) : "" ].filter(Boolean).join(" · ");
   const pick = !c && it.l4 && same.length ? `<label class="gm-pick small">Which card is ••${l(it.l4)}? <select data-gm-l4="${l(it.l4)}"><option value="">Choose</option>${same.map((x => `<option value="${l(x.id)}">${l(x.name)}</option>`)).join("")}</select></label>` : "";
   const sd = gmDate(it.sd), ev = it.ev || {};
   const evl = Object.keys(lab).filter((x => ev[x])).map((x => `<li>${l(ev[x])}</li>`)).join("");
   const evh = `<details class="gm-ev small"><summary>What was read</summary><p>From the ${l(it.bank)} email of ${sd ? l(Dn(sd)) : "recently"}${it.subj ? `: “${l(it.subj)}”` : ""}</p>${evl ? `<ul>${evl}</ul>` : ""}${it.chk ? `<p class="gm-err">Left out because it could not be right: ${it.chk.map((x => "min" === x ? "a minimum above the amount due" : "a due date far from the statement date")).join(", ")}. Check the bank's statement.</p>` : ""}</details>`;
   return `<li class="gm-i"><div class="gm-n"><b>${l(c ? c.name : it.bank + " card")}</b>${it.l4 ? ` <span class="tag">••${l(it.l4)}</span>` : ""}${it.chk ? ' <span class="tag warn">Check this</span>' : ""}<small>${amt || "No amount in the email"}</small>${pick}${evh}</div><div class="gm-d">${dd ? `<b>${l(Dn(dd))}</b><small>${it.paid || 0 === it.total ? "due date" : n < 0 ? "was due" : 0 === n ? "due today" : "due in " + n + " day" + (1 === n ? "" : "s")}</small>` : "<small>No due date found</small>"}${st}</div></li>`;
  })).join("");
  const at = gmDate((g.at || "").slice(0, 10));
  return `<div class="gm" id="gmBox"><div class="between"><p class="gm-h"><b>From your Gmail</b></p><span class="small">${at ? "Read " + l(Dn(at)) : ""}${g.n ? ` · ${g.n} emails` : ""}</span></div>${cont}${rows ? `<ul class="gm-l">${rows}</ul>` : `<p class="small">No card statements found in the last 4 months${g.n ? ` (${g.n} emails checked)` : ""}.</p>`}${g.miss ? `<p class="small">${g.miss} statement email${1 === g.miss ? " has" : "s have"} the amounts only in the PDF, which the planner does not open.</p>` : ""}${g.errs ? `<p class="small">${g.errs} email${1 === g.errs ? "" : "s"} could not be opened after three tries. Read again to include ${1 === g.errs ? "it" : "them"}.</p>` : ""}<p class="small gm-acts">${setDue ? '<button class="linkbtn" type="button" data-gm-due>Use these due dates for reminders</button> · ' : ""}<button class="linkbtn" type="button" data-gm-go>Read again</button> · <button class="linkbtn" type="button" data-gm-forget>Remove from this browser</button></p>${err}</div>`;
 }
 document.addEventListener("change", (ev => {
  const sel = ev.target.closest && ev.target.closest("select[data-gm-l4]");
  if (!sel || !sel.value) return;
  // Linking a statement's last 4 digits to one of the person's cards (a fact about the card, not an amount).
  (k.bills[sel.value] = k.bills[sel.value] || {}).l4 = sel.getAttribute("data-gm-l4"), S(), gmRe(1), vbToast("Linked. This card's bills will match from now on");
 }));
 document.addEventListener("click", (ev => {
  const b = ev.target.closest && ev.target.closest("[data-gm-go],[data-gm-forget],[data-gm-due]");
  if (!b) return;
  if (b.hasAttribute("data-gm-go")) return gmErr = "", track("gmail_connect"), void gmLoad().then((G => G.auth(GCID))).catch((() => { gmErr = "Could not start. Check your connection and try again.", gmRe(); }));
  if (b.hasAttribute("data-gm-forget")) return gmPut(null), gmProgPut(null), void gmRe();
  const g = gmGet(), cs = On();
  g && g.items.forEach((it => { const c = gmCard(it, cs), dd = gmDate(it.due); c && dd && ((k.bills[c.id] = k.bills[c.id] || {}).due = dd.getDate()); })), S(), Wn(), K.home = !0, gmRe(1), vbToast("Due dates set. Reminders will use them");
 }));
 setTimeout(gmBoot, 0);
 function si() {
  const t = e("#trkrOut");
  if (!t) return;
  const a = On(), n = Vn(), r = (k.vouch || []).slice().sort(((e, t) => (e.exp || "9999") < (t.exp || "9999") ? -1 : 1)), c = e => !e.used && (!e.exp || Nn(new Date(e.exp + "T00:00:00")) >= 0), d = r.filter(c), p = d.filter((e => e.exp && Nn(new Date(e.exp + "T00:00:00")) <= 60)), h = d.reduce(((e, t) => e + qn(t)), 0), m = p.reduce(((e, t) => e + qn(t)), 0), b = a.map((e => ({
   k: e,
   I: Gn(e.id)
  }))).filter((e => e.I.due && !e.I.paid)).sort(((e, t) => e.I.due - t.I.due))[0], f = `<div class="trk-sum"><div><small>Next bill due</small><b>${b ? l(b.k.short) + ", " + l(Dn(b.I.due)) : "—"}</b><span class="small">${b ? 0 === Nn(b.I.due) ? "today" : Nn(b.I.due) + " days" : "add due dates below"}</span></div><div><small>Vouchers and stays</small><b class="num">${s(h)}</b><span class="small">${d.length} active</span></div><div><small>Expiring in 60 days</small><b class="num${m ? " neg" : ""}">${s(m)}</b><span class="small">${p.length} item${1 === p.length ? "" : "s"}</span></div><div><small>Alerts</small><b>${Un(n)}</b><span class="small"><button class="linkbtn" type="button" data-alerts>Open</button></span></div></div>`, v = e => `<option value="0">Day…</option>${Array.from({
   length: 31
  }, ((t, a) => `<option value="${a + 1}" ${e === a + 1 ? "selected" : ""}>${a + 1}</option>`)).join("")}`, y = a.map((e => {
   const t = k.bills[e.id] || {}, a = Gn(e.id), n = zn(e.id), r = l(e.id), o = [];
   if (a.st && o.push(`Next statement ${l(Dn(a.st))}`), a.due && o.push(a.paid ? `<span class="tag good">Paid for ${l(Dn(a.due))}</span> <button class="linkbtn" type="button" data-bill-unpaid="${r}">Undo</button>` : `<b>Due ${l(Dn(a.due))}</b> (${0 === Nn(a.due) ? "today" : Nn(a.due) + " days"}) <button class="linkbtn" type="button" data-bill-paid="${r}">Mark paid</button>`), 
   a.fee && e.c && e.c.fee && !e.c.relWaived && !k.ltf[e.id]) {
    const t = k.cy[e.id] || {
     spent: 0
    }, r = e.c.waiver ? e.c.waiver - (+t.spent || 0) : 0;
    o.push(`Fee ${l(ln[n - 1].slice(0, 3))}: ${e.c.waiver ? +t.spent > 0 ? r > 0 ? s(r) + " more spend by " + l(Dn(a.feeEnd)) + " waives it" : "waiver reached" : "waived at " + i(e.c.waiver) + " a card year" : s(1.18 * e.c.fee) + ", no waiver"}`);
   }
   return `<div class="bill">\n      <div class="bill-h">${e.c ? H(e.c) : '<span class="sw" style="--a:#555;--b:#222"></span>'}<b>${l(e.name)}</b>${t.l4 ? `<span class="tag">••${l(t.l4)}</span>` : ""}${e.c ? "" : `<button class="linkbtn" type="button" data-xcard-del="${r}">Remove</button>`}</div>\n      ${o.length ? `<p class="small bill-st">${o.join(" · ")}</p>` : ""}<details class="bill-d"><summary>${t.st || t.due || t.fm ? "Edit dates" : "Add dates"}</summary><div class="bill-in">\n        <label>Last 4 digits<input class="inp sm" data-bill="${r}" data-f="l4" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="Optional" value="${l(t.l4 || "")}"></label>\n        <label>Statement day<select class="inp sm" data-bill="${r}" data-f="st">${v(t.st)}</select></label>\n        <label>Due day<select class="inp sm" data-bill="${r}" data-f="due">${v(t.due)}</select></label>\n        <label>Fee month<select class="inp sm" data-bill="${r}" data-f="fm"><option value="0">Month…</option>${ln.map(((e, t) => `<option value="${t + 1}" ${n === t + 1 ? "selected" : ""}>${e.slice(0, 3)}</option>`)).join("")}</select></label>\n        <label class="bill-auto"><input type="checkbox" data-bill="${r}" data-f="auto" ${t.auto ? "checked" : ""}> Autopay on</label>\n      </div></details>\n    </div>`;
  })).join(""), g = ai.f, $ = r.filter((e => "all" === g || ("used" === g ? e.used : "soon" === g ? c(e) && e.exp && Nn(new Date(e.exp + "T00:00:00")) <= 60 : !e.used))).map((e => {
   const t = e.exp ? Nn(new Date(e.exp + "T00:00:00")) : null, a = qn(e);
   return `<li class="vrow${e.used ? " used" : ""}"><span class="vr-m"><b>${l(e.item || e.type)}</b><small>${[ Fn(e.card), e.partner, "Voucher" !== e.type ? e.type : "", e.pts ? o(e.pts) + " points" : "", e.fee ? "fee " + s(e.fee) : "" ].filter(Boolean).map(l).join(" · ")}</small></span>\n      <span class="vr-v"><b class="num">${a ? s(a) : "–"}</b>${e.used ? '<span class="tag">Used</span>' : null === t ? "<small>No expiry</small>" : `<span class="tag ${t < 0 || t <= 30 ? "warn" : t <= 60 ? "ink" : ""}">${t < 0 ? "Expired" : l(Dn(new Date(e.exp + "T00:00:00"))) + (t <= 60 ? ", " + t + "d" : "")}</span>`}</span>\n      <span class="vr-a"><button class="linkbtn" type="button" data-v-used="${l(e.id)}">${e.used ? "Not used" : "Used"}</button><button class="linkbtn" type="button" data-v-edit="${l(e.id)}">Edit</button><button class="linkbtn" type="button" data-v-del="${l(e.id)}">Delete</button></span></li>`;
  })).join(""), w = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)).flatMap((e => (e.ms || []).filter((e => /voucher|night|stay/i.test(e.label))).map((t => ({
   c: e,
   x: t
  }))))).slice(0, 6), x = ai.edit ? (k.vouch || []).find((e => e.id === ai.edit)) : null;
  t.innerHTML = `${f}\n  ${moBox()}\n  <div class="sheet"><h2 class="h3">Card bills and dates</h2><p class="sub">Pick the statement and due day for each card (both are on your statement). Add the month the annual fee is charged to get a fee reminder; enter spend so far under <button class="linkbtn" type="button" data-go="pro" data-gosub="accelerate">More, Spending bonuses and fee waivers</button> to see how far you are from the waiver.</p>${gmBox()}\n    ${y || '<p class="empty">Add your cards on the Cards page, or add one below.</p>'}\n    <form class="xcard" id="xcardF" autocomplete="off"><label class="lbl" for="xcard-n">A card not in our list</label><div class="row"><input class="inp" id="xcard-n" maxlength="40" placeholder="e.g. Federal Scapia"><button class="btn sm ghost" type="submit">Add</button></div></form>\n    <p class="small" style="margin:12px 0 0">Only the last 4 digits, and only if you want them. Never the full card number. Bill dates and vouchers are saved only in this browser.</p>\n  </div>\n  <div class="sheet"><div class="between"><h2 class="h3">Vouchers, free nights and points</h2><span class="small">${(k.vouch || []).length} tracked</span></div>\n    <p class="sub">Track what you have and when it expires. No codes or PINs; keep those in the bank's app or email.</p>\n    <div class="seg" role="group" aria-label="Show" style="margin-top:12px">${[ [ "active", "Active" ], [ "soon", "Expiring soon" ], [ "used", "Used" ], [ "all", "All" ] ].map((([e, t]) => `<button type="button" data-v-f="${e}" aria-pressed="${g === e}">${t}</button>`)).join("")}</div>\n    ${$ ? `<ul class="vlist">${$}</ul>` : `<p class="empty">${(k.vouch || []).length ? "Nothing here." : "Nothing tracked yet. Add an item below, or paste your Excel sheet."}</p>`}\n    <details class="acc" ${x || !(k.vouch || []).length ? "open" : ""}><summary>${x ? "Edit item" : "Add an item"}</summary><div class="body">${function(e) {
   e = e || {
    card: "",
    item: "",
    type: "Voucher",
    partner: "",
    pts: "",
    val: "",
    exp: "",
    fee: ""
   };
   const t = On();
   return `<form class="vform" id="vForm" data-vid="${l(e.id || "")}" autocomplete="off">\n    <label>Card<select class="inp" name="card"><option value="">None</option>${t.map((t => `<option value="${l(t.id)}" ${e.card === t.id ? "selected" : ""}>${l(t.short)}</option>`)).join("")}${e.card && !t.some((t => t.id === e.card)) ? `<option value="${l(e.card)}" selected>${l(Fn(e.card))}</option>` : ""}</select></label>\n    <label>What is it<input class="inp" name="item" maxlength="80" required placeholder="e.g. Taj stay voucher" value="${l(e.item)}"></label>\n    <label>Type<select class="inp" name="type">${Bn.map((t => `<option ${e.type === t ? "selected" : ""}>${t}</option>`)).join("")}</select></label>\n    <label>Partner<input class="inp" name="partner" maxlength="40" list="vpartners" placeholder="Taj, Accor, EaseMyTrip…" value="${l(e.partner)}"><datalist id="vpartners">${Rn.map((e => `<option value="${l(e)}"></option>`)).join("")}</datalist></label>\n    <label>Points (optional)<input class="inp" name="pts" inputmode="numeric" value="${e.pts ? o(e.pts) : ""}"></label>\n    <label>Value in ₹<input class="inp" name="val" inputmode="numeric" placeholder="Blank = points × point value" value="${e.val ? o(e.val) : ""}"></label>\n    <label>Valid until<input class="inp" type="date" name="exp" value="${l(e.exp || "")}"><small class="small">Leave blank if there is no expiry</small></label>\n    <label>Fee paid for it (optional)<input class="inp" name="fee" inputmode="numeric" value="${e.fee ? o(e.fee) : ""}"></label>\n    <div class="vform-b"><button class="btn sm" type="submit">${e.id ? "Save changes" : "Add to tracker"}</button>${e.id ? '<button class="btn sm ghost" type="button" data-v-cancel>Cancel</button>' : ""}</div>\n  </form>`;
  }(x)}\n      ${w.length && !x ? `<p class="small" style="margin:12px 0 8px">From your cards' milestones:</p><div class="chips">${w.map((({c: e, x: t}, a) => `<button class="chip" type="button" data-v-sugg="${l(e.id)}|${l(t.label.slice(0, 70))}">${l(e.short)}: ${l(t.label.replace(/\s*\(valued.*\)/, "").slice(0, 48))}</button>`)).join("")}</div>` : ""}</div></details>\n    <details class="acc"><summary>Paste from Excel or Google Sheets</summary><div class="body">\n      <p class="small" style="margin:0 0 8px">Copy your rows including the header row (Card, Voucher, Partner, Points, Value, Validity, Fees, in any order) and paste here. Dates like 01-May-26 work; "No date" means no expiry. Blank card cells take the card from the row above.</p>\n      <textarea class="inp" id="vPaste" rows="5" aria-label="Paste rows"></textarea>\n      <div class="chips" style="margin-top:8px"><button class="btn sm" type="button" data-v-import>Add these rows</button><span class="small" id="vPasteMsg" role="status"></span></div>\n    </div></details>\n    <details class="acc"><summary>Copy back to Excel</summary><div class="body"><p class="small" style="margin:0 0 8px">Copies every item as a table you can paste into a sheet.</p><button class="btn sm ghost" type="button" data-copy="${l(ti())}">Copy</button></div></details>\n  </div>\n  <div class="sheet"><h2 class="h3">Points balances</h2><p class="sub">Balances and expiry dates for bank points and hotel or airline programmes are under Use my points, My points; expiry dates there feed the same alerts.</p><button class="btn sm ghost" type="button" data-go="travel" data-gosub="points" style="margin-top:8px">Open My points</button></div>`;
 }
 function ni() {
  const t = e("#trkrOut");
  if (!t) return;
  const a = () => {
   S();
   const e = window.scrollY;
   si(), window.scrollTo(0, e), Wn(), K.home = !0;
  };
  t.addEventListener("change", (e => {
   const t = e.target, s = t.dataset.bill;
   if (!s) return;
   const n = t.dataset.f;
   if (k.bills[s] = k.bills[s] || {}, "l4" === n) {
    const e = t.value.replace(/\D/g, "").slice(0, 4);
    if (t.value = e, 4 === e.length) k.bills[s].l4 = e; else if (delete k.bills[s].l4, 
    e) return void t.setAttribute("aria-invalid", "true");
   } else if ("auto" === n) k.bills[s].auto = t.checked; else if ("fm" === n) {
    const e = +t.value || 0;
    u[s] ? (k.cy[s] = k.cy[s] || {
     m: 0,
     spent: 0
    }, k.cy[s].m = e, K.accelerate = !0) : k.bills[s].fm = e;
   } else k.bills[s][n] = +t.value || 0;
   a();
  })), t.addEventListener("submit", (t => {
   if (t.preventDefault(), "xcardF" === t.target.id) {
    const t = e("#xcard-n").value.trim().slice(0, 40);
    if (!t) return;
    return k.xcards = (k.xcards || []).concat({
     id: "x" + Math.random().toString(36).slice(2, 8),
     name: t
    }).slice(0, 20), void a();
   }
   if ("vForm" !== t.target.id) return;
   const s = new FormData(t.target), n = e => String(s.get(e) || "").trim(), i = e => v(n(e)) || 0, r = n("item").slice(0, 80);
   if (!r) return;
   const o = /^\d{4}-\d{2}-\d{2}$/.test(n("exp")) ? n("exp") : "", l = {
    card: n("card").slice(0, 40),
    item: r,
    type: Bn.includes(n("type")) ? n("type") : "Voucher",
    partner: n("partner").slice(0, 40),
    pts: i("pts"),
    val: i("val"),
    exp: o,
    fee: i("fee")
   }, c = t.target.dataset.vid;
   if (c) {
    const e = k.vouch.find((e => e.id === c));
    e && Object.assign(e, l), ai.edit = "";
   } else k.vouch = (k.vouch || []).concat(Object.assign({
    id: "v" + Math.random().toString(36).slice(2, 9),
    used: !1
   }, l)).slice(0, 300);
   track("voucher_add"), a();
  })), t.addEventListener("click", (t => {
   const s = t.target.closest("button");
   if (s) {
    if (s.dataset.vF) return ai.f = s.dataset.vF, void a();
    if (s.dataset.vEdit) {
     ai.edit = s.dataset.vEdit, a();
     const t = e("#vForm");
     t && t.scrollIntoView({
      block: "center"
     });
    } else {
     if (s.hasAttribute("data-v-cancel")) return ai.edit = "", void a();
     if (s.dataset.vDel) return "1" !== s.dataset.armed ? (s.dataset.armed = "1", s.textContent = "Tap again to delete", 
     void setTimeout((() => {
      s.isConnected && (s.dataset.armed = "", s.textContent = "Delete");
     }), 3e3)) : (k.vouch = k.vouch.filter((e => e.id !== s.dataset.vDel)), void a());
     if (s.dataset.vSugg) {
      const [t, a] = s.dataset.vSugg.split("|"), n = s.closest("details"), i = e("#vForm");
      if (!i) return;
      return i.card.value = t, i.item.value = a.replace(/\s*\(valued.*\)/, ""), i.partner.value = Rn.find((e => new RegExp(e, "i").test(a))) || "", 
      i.item.focus(), void (n && (n.open = !0));
     }
     if (s.xcardDel || s.dataset.xcardDel) {
      const e = s.dataset.xcardDel;
      return k.xcards = (k.xcards || []).filter((t => t.id !== e)), delete k.bills[e], 
      void a();
     }
     if (s.hasAttribute("data-v-import")) {
      const t = function(e) {
       const t = String(e).replace(/\r/g, "").split("\n").map((e => e.split(e.includes("\t") ? "\t" : ",").map((e => e.trim())))).filter((e => e.some((e => e))));
       if (!t.length) return [];
       const a = {
        card: /^card/i,
        item: /voucher|item|benefit|description/i,
        partner: /partner|brand|where/i,
        pts: /^points?$/i,
        val: /value|worth|amount/i,
        exp: /valid|expir|date/i,
        fee: /fee|cost/i,
        type: /^type/i
       };
       let s = {
        card: 0,
        item: 1,
        partner: 2,
        pts: 3,
        val: 4,
        exp: 5,
        fee: 6
       }, n = 0;
       t[0].some((e => /card|voucher|validity|value/i.test(e))) && (s = {}, t[0].forEach(((e, t) => {
        for (const n in a) if (void 0 === s[n] && a[n].test(e)) {
         s[n] = t;
         break;
        }
       })), n = 1, void 0 === s.partner && t[0].length);
       const i = e => {
        const t = parseFloat(String(e || "").replace(/[₹,\s]/g, ""));
        return isFinite(t) ? t : 0;
       }, r = {
        jan: 0,
        feb: 1,
        mar: 2,
        apr: 3,
        may: 4,
        jun: 5,
        jul: 6,
        aug: 7,
        sep: 8,
        oct: 9,
        nov: 10,
        dec: 11
       }, o = e => {
        let t;
        return !(e = String(e || "").trim()) || /no ?date|none|n\/a|^-$/i.test(e) ? "" : (t = e.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)) ? Hn(new Date(+t[1], +t[2] - 1, +t[3])) : (t = e.match(/^(\d{1,2})[-\s/]([A-Za-z]{3})[A-Za-z]*[-\s/,]*(\d{2,4})$/)) && void 0 !== r[t[2].toLowerCase()] ? Hn(new Date((+t[3] < 100 ? 2e3 : 0) + +t[3], r[t[2].toLowerCase()], +t[1])) : (t = e.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/)) ? Hn(new Date((+t[3] < 100 ? 2e3 : 0) + +t[3], +t[2] - 1, +t[1])) : "";
       }, l = e => {
        const t = Br(e);
        if (!t) return "";
        const a = t.split(" "), s = e => {
         const s = [ e.short, e.name, e.id ].map(Br);
         return s.some((e => e === t)) || a.every((e => s.some((t => t.split(" ").some((t => t.startsWith(e)))))));
        }, n = k.held.map((e => u[e])).filter(Boolean).find(s) || CARDS.find(s);
        return n ? n.id : e.trim().slice(0, 40);
       };
       let c = "";
       return t.slice(n).map((e => {
        const t = t => void 0 !== s[t] ? e[s[t]] : "", a = t("card") || c;
        t("card") && (c = t("card"));
        const n = (t("item") || "").slice(0, 80);
        if (!n && !i(t("val")) && !i(t("pts"))) return null;
        const r = /voucher/i.test(n) ? "Voucher" : /night|stay/i.test(n) ? "Free night" : /point/i.test(n) ? "Points" : /buy 1|bogo|buy one/i.test(n) ? "Buy one get one" : "Voucher";
        return {
         id: "v" + Math.random().toString(36).slice(2, 9),
         card: l(a),
         item: n,
         type: r,
         partner: (t("partner") || "").slice(0, 40),
         pts: i(t("pts")),
         val: i(t("val")),
         exp: o(t("exp")),
         fee: i(t("fee")),
         used: !1
        };
       })).filter(Boolean).slice(0, 300);
      }(e("#vPaste").value), s = e("#vPasteMsg");
      if (!t.length) return void (s.textContent = "No rows found. Include a header row, or columns in the order Card, Voucher, Partner, Points, Value, Validity, Fees.");
      k.vouch = (k.vouch || []).concat(t).slice(0, 300), ai.f = "all", track("voucher_import"), 
      a();
      const n = e("#vPasteMsg");
      n && (n.textContent = "");
      const i = e(".vlist");
      i && i.insertAdjacentHTML("beforebegin", `<p class="note">Added ${t.length} item${1 === t.length ? "" : "s"}. Check the card and dates on each.</p>`);
     } else ;
    }
   }
  }));
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-alerts],[data-bill-paid],[data-bill-unpaid],[data-v-used],[data-ics-all],[data-notif-on],[data-notif-off]");
  if (!a) return;
  if (a.hasAttribute("data-alerts")) return Qn(), k.alSeen = alSig(Vn()), S(), void Wn();
  const n = () => {
   if (S(), Wn(), K.home = !0, e("#alertDlg").open && Qn(), "travel" === tt && "track" === k.sub.travel) {
    const e = window.scrollY;
    si(), window.scrollTo(0, e);
   }
   "home" === tt && Aa();
  };
  if (a.dataset.billPaid) {
   const e = a.dataset.billPaid, t = Gn(e);
   return t.due && (k.bills[e] = k.bills[e] || {}, k.bills[e].paid = Hn(t.due)), void n();
  }
  if (a.dataset.billUnpaid) {
   const e = a.dataset.billUnpaid;
   return k.bills[e] && delete k.bills[e].paid, void n();
  }
  if (a.dataset.vUsed) {
   const e = (k.vouch || []).find((e => e.id === a.dataset.vUsed));
   return e && (e.used = !e.used), void n();
  }
  if (a.hasAttribute("data-ics-all")) {
   const e = function() {
    const e = e => String(e).replace(/[\\,;]/g, (e => "\\" + e)).replace(/\n/g, "\\n"), t = (new Date).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", a = [], n = (s, n, i, r, o) => {
     const l = new Date(s);
     l.setDate(l.getDate() + 1), a.push([ "BEGIN:VEVENT", "UID:" + cn(s) + "-" + Math.random().toString(36).slice(2) + "@vybemoney.co.in", "DTSTAMP:" + t, "DTSTART;VALUE=DATE:" + cn(s), "DTEND;VALUE=DATE:" + cn(l) ].concat(r ? [ "RRULE:" + r ] : [], [ "SUMMARY:" + e(n), "DESCRIPTION:" + e(i), "BEGIN:VALARM", "TRIGGER:-P" + o + "D", "ACTION:DISPLAY", "DESCRIPTION:" + e(n), "END:VALARM", "END:VEVENT" ]).join("\r\n"));
    };
    On().forEach((e => {
     const t = k.bills[e.id] || {}, a = Gn(e.id), s = e.short + (t.l4 ? " ••" + t.l4 : "");
     a.due && n(a.due, s + " credit card bill due", "Pay the full statement amount. Reminder from VybeMoney.", "FREQ=MONTHLY;BYMONTHDAY=" + Math.min(28, t.due), 2), 
     a.fee && e.c && e.c.fee && !e.c.relWaived && !k.ltf[e.id] && n(a.fee, e.short + " annual fee month", (e.c.waiver ? "Fee waived at " + i(e.c.waiver) + " of spend in the card year. " : "") + "Reminder from VybeMoney.", "FREQ=YEARLY", 30);
    })), (k.vouch || []).forEach((e => {
     !e.used && e.exp && n(new Date(e.exp + "T00:00:00"), (e.item || e.type) + (e.partner ? " (" + e.partner + ")" : "") + " expires", (qn(e) ? "Worth about " + s(qn(e)) + ". " : "") + "Reminder from VybeMoney.", "", 7);
    }));
    for (const e in k.exp) CUR[e] && n(new Date(k.exp[e] + "T00:00:00"), CUR[e].label.replace(/ at \d+:\d+$/, "") + " expire", "Use or transfer them before this date. Reminder from VybeMoney.", "", 14);
    if (!a.length) return !1;
    const r = [ "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VybeMoney//Card planner//EN" ].concat(a, [ "END:VCALENDAR" ]).join("\r\n");
    try {
     const e = URL.createObjectURL(new Blob([ r ], {
      type: "text/calendar"
     })), t = document.createElement("a");
     t.href = e, t.download = "vybemoney-dates.ics", document.body.appendChild(t), t.click(), 
     t.remove(), setTimeout((() => URL.revokeObjectURL(e)), 4e3);
    } catch (e) {
     return !1;
    }
    return !0;
   }();
   a.textContent = e ? "Saved" : "Nothing to add yet";
  } else {
   if (!a.hasAttribute("data-notif-on")) return a.hasAttribute("data-notif-off") ? (k.al = Object.assign({}, k.al, {
    notif: !1
   }), S(), void Qn()) : void 0;
   try {
    Notification.requestPermission().then((e => {
     k.al = Object.assign({}, k.al, {
      notif: "granted" === e
     }), S(), Qn();
    }));
   } catch (e) {}
  }
 }));
 const ii = [ [ /\b(house )?rent\b/, "rent" ], [ /\b(petrol|diesel|fuel|cng)\b/, "fuel" ], [ /\b(electricity|power bill|water bill|gas bill|piped gas|utilit)/, "utilities" ], [ /\b(mobile|phone bills?|postpaid|prepaid|recharges?|broadband|wifi|dth|internet)\b/, "telecom" ], [ /\b(insurance|premium(?! (card|cards|credit|tier|variant))|lic)\b/, "insurance" ], [ /\b(schools?|college|tuition|education|fees)\b/, "education" ], [ /\b(grocer|supermarket|kirana|vegetable|milk)/, "grocery" ], [ /\b(dining|restaurants?|eating out|dine out|cafes?|bars?|pubs?)\b/, "dining" ], [ /\b(food delivery|order food|takeaway)\b/, "swiggy" ], [ /\b(quick commerce|instant delivery)\b/, "zomato" ], [ /\b(flights?|air tickets?|airlines?|flying|fly|airfare)\b/, "flights" ], [ /\b(hotel|stay|resort)s?\b/, "hotels" ], [ /\b(abroad|international|foreign|forex|overseas)\b/, "intl" ], [ /\b(trains?|rail|railways?|irctc)\b/, "rail" ], [ /\b(income tax|gst|advance tax|tax)\b/, "govt" ], [ /\b(medical|medicines?|pharmacy|hospitals?|doctors?|health)\b/, "medical" ], [ /\b(cabs?|taxis?|autos?|metro|bus|buses|commute|uber|ola)\b/, "transport" ], [ /\b(ott|subscriptions?|netflix|spotify|prime video|hotstar)\b/, "subscriptions" ], [ /\b(jewel|gold|silver)/, "jewel" ], [ /\b(electronics|gadgets?|laptops?|mobile phones?|appliances?)\b/, "electronics" ], [ /\b(upi|qr|scan and pay|scan to pay)\b/, "upi" ], [ /\b(online shopping|shopping online|online)\b/, "online" ], [ /\b(shopping|clothes|apparel|misc|other|everything else|general)\b/, "offline" ] ];
 function ri(e) {
  const t = String(e).toLowerCase().replace(/rs\.?|inr|₹/g, " ").match(/(\d[\d,]*(?:\.\d+)?)\s*(k|thousand|l|lac|lakh|lakhs|cr|crore)?\b/);
  if (!t) return 0;
  let a = parseFloat(t[1].replace(/,/g, ""));
  const s = t[2] || "";
  return /^k|thousand/.test(s) ? a *= 1e3 : /^l/.test(s) ? a *= 1e5 : /^c/.test(s) && (a *= 1e7), 
  isFinite(a) && a > 0 && a <= b ? Math.round(a) : 0;
 }
 const oi = e => /\b(a|per|every|each)\s+(year|annum)|\byearly|\bannual|\bp\.?\s?a\b|\/\s?y(ea)?r/.test(e) ? 12 : /\b(a|per|every|each)\s+quarter|quarterly/.test(e) ? 3 : 1;
 function li(e) {
  const t = [];
  t.miss = [];
  return String(e).toLowerCase().split(/[\n;,]+|\band\b|\bplus\b/).forEach((e => {
   if (!(e = e.trim())) return;
   const a = ri(e);
   if (!a) return;
   let s = "", n = "";
   const i = e.replace(/[\d,.₹]+\s*(k|l|lac|lakh|lakhs|cr|crore|thousand)?\b/g, " ").replace(/\b(on|at|for|in|a|per|every|each|month|monthly|year|yearly|annual|quarter|spend|spent|i|my|about|around|roughly|approx|rs|inr)\b/g, " ").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
   for (let e = Math.min(4, i.length); e >= 1 && !s; e--) for (let t = 0; t + e <= i.length && !s; t++) {
    const a = i.slice(t, t + e).join(" ");
    if (qi.test(a) || a.length < 3) continue;
    const r = Br(a), o = Rr.find((e => e.names.some((e => e === r))));
    o && (s = o.m[3], n = o.m[0]);
   }
   if (!s) for (const [t, a] of ii) if (t.test(e)) {
    s = a;
    break;
   }
   // 10 Dec (outside report): "30k travel" used to be dropped; a general travel amount is split 60:40 between flights and hotels
   if (!s && /\b(travel(l?ing)?|trips?|holidays?|vacations?|tours?|tourism)\b/.test(e) && h.flights && h.hotels) {
    const m = Math.round(a / oi(e));
    return t.push({ cat: "flights", m: Math.round(.6 * m), from: e.slice(0, 60), key: "", split: 1, per: oi(e) }, { cat: "hotels", m: m - Math.round(.6 * m), from: e.slice(0, 60), key: "", split: 1, per: oi(e) });
   }
   if (!s || !h[s]) return void t.miss.push(e.slice(0, 40));
   s && h[s] && ("samsungStore" !== s && "ppInsurance" !== s && "ppUtilities" !== s || (s = h.online ? "online" : s), 
   t.push({
    cat: s,
    m: Math.round(a / oi(e)),
    from: e.slice(0, 60),
    key: n,
    per: oi(e)
   }));
  })), t;
 }
 const ci = "Rupi", di = {
  log: [],
  ai: null,
  busy: !1,
  msgs: [],
  pend: null
 }, pi = () => {
  const t = e("#askLog");
  t && (t.scrollTop = t.scrollHeight);
 };
 function ui(t, a) {
  di.log.push({
   who: t,
   html: a
  }), di.log.length > 40 && di.log.shift();
  const s = e("#askLog");
  if (s) {
   const n = e(".aw-hello", s);
   n && n.remove();
   const i = e("#awTyping");
   s.insertAdjacentHTML("beforeend", `<div class="ak ak-${t}">${a}</div>`), i && s.appendChild(i), 
   pi();
  }
 }
 function hi(e, miss) {
  const t = {}, sp = e.some((e => e.split)), ms = (miss || []).filter(Boolean), yr = e.some((e => 12 === e.per)), qt = e.some((e => 3 === e.per));
  return e.forEach((e => {
   t[e.cat] = (t[e.cat] || 0) + e.m;
  })), di.pend = t, `<p>I read these monthly spends:</p><ul class="ak-l">${Object.entries(t).map((([e, t]) => `<li><span>${l(h[e].name)}</span><b class="num">${s(t)}</b></li>`)).join("")}</ul>\n    <div class="chips" style="margin-top:8px"><button class="btn sm" type="button" data-ask-apply="add">Add to my spends</button><button class="btn sm ghost" type="button" data-ask-apply="replace">Replace all my spends</button></div>\n    <p class="small" style="margin:8px 0 0">"Add" keeps your other categories and sets these.${yr ? " Yearly amounts were divided by 12." : ""}${qt ? " Quarterly amounts were divided by 3." : ""}${sp ? " Travel was split 60:40 between flights and hotels." : ""}</p>${ms.length ? `<p class="small" style="margin:6px 0 0">I couldn't place ${ms.map((x => "\u201c" + l(x) + "\u201d")).join(", ")}. Tell me what ${ms.length > 1 ? "they are" : "it is"}, or add ${ms.length > 1 ? "them" : "it"} under My spends.</p>` : ""}`;
 }
 const mi = '<p>To pick cards I first need roughly what you spend each month. Type it the way you\'d say it, for example:</p><p><b>"25k Swiggy, 60k rent, 15k petrol, 20k groceries, 2 lakh flights a year"</b></p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-ask-q="25k Swiggy, 60k rent, 15k petrol, 20k groceries, 2 lakh flights a year">Use this example</button><button class="chip" type="button" data-go="spends" data-close>Enter them on the page</button></div>';
 function bi(e) {
  if (ls() <= 0) return mi;
  if (!V) return ue((() => ui("bot", bi(e)))), "<p>Working out your best cards…</p>";
  const t = k.held.length && V.current, a = (V.adds || []).slice(0, 3), r = t ? `<p>Your cards earn about <b>${s(V.current.net)}</b> a year on this, after fees. The best set for you would earn <b>${s(V.best.net)}</b>.</p>` : `<p>Best set of cards for this spending: <b>${V.best.cards.map((e => l(e.short))).join(", ")}</b>, about <b>${s(V.best.net)}</b> a year after fees.</p>`, o = a.length ? `<p>${t ? "Cards worth adding" : "Other strong picks"}:</p><ul class="ak-l">${a.map((e => `<li><span><button class="linkbtn" type="button" data-card="${e.c.id}" data-close>${l(e.c.name)}</button>${e.fills ? `<small>Best for ${l(e.fills.cat.name.toLowerCase())}</small>` : ""}</span><b class="num pos">${n(e.n)}/yr</b></li>`)).join("")}</ul>` : "";
  return function() {
   const e = CATS.map((e => ({
    c: e,
    v: fe(e.id)
   }))).filter((e => e.v > 0)).sort(((e, t) => t.v - e.v));
   if (!e.length) return "";
   const t = e.reduce(((e, t) => e + t.v), 0), a = e.slice(0, 5), n = a[0].v;
   return `<p style="margin:0">First, your spending as I have it:</p><div class="aw-tot"><b>${s(t)}</b><span class="small">a month, ${i(12 * t)} a year</span></div>\n    <ul class="aw-bars">${a.map((e => `<li><span>${l(e.c.name)}</span><b class="num">${s(e.v)}</b><i style="--w:${Math.max(4, Math.round(e.v / n * 100))}%"></i></li>`)).join("")}</ul>${e.length > 5 ? `<p class="small" style="margin:0 0 4px">Plus ${e.length - 5} smaller ${e.length - 5 == 1 ? "category" : "categories"}.</p>` : ""}`;
  }() + r + o + (e ? "" : '<p class="small">Figures are after annual fees, at your point values. Judge a new card on the whole year, not one purchase.</p>') + `<div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="plan" data-gosub="build" data-close>See full plan</button><button class="chip" type="button" data-go="spends" data-close>Card for each spend</button>${k.held.length ? "" : '<button class="chip" type="button" data-go="cards" data-close>Add cards I hold</button>'}</div>`;
 }
 const fi = "October–November 2026";
 function vi(e) {
  const t = [ ...new Set(e.filter(Boolean)) ].slice(0, 3).filter((e => e.source)).map((e => `<a href="${l(e.source)}" target="_blank" rel="noopener">${l(e.short)}</a>`));
  return `<p class="small" style="margin:8px 0 0">Card terms from the planner's data, checked ${fi}${t.length ? " (bank pages: " + t.join(", ") + ")" : ""}. Rates, caps and exclusions change; confirm on the bank's current terms before you rely on them.</p>`;
 }
 const yi = e => [ ...new Set([ ...Bi(), ...e || [] ]) ].map((e => u[e])).filter((e => e && !e.directoryOnly)), gi = e => (e || []).map((e => u[e])).filter((e => e && e.directoryOnly)), $i = '<p class="small" style="margin:0 0 8px">You haven\'t saved any cards, so these are <b>cards on the market</b>, not cards you hold. Only the bank can decide whether you are approved.</p>';
 function wi(e, t, a) {
  const n = yi((a = a || {}).extra), i = (a.extra || []).map((e => u[e])).filter((e => e && !e.directoryOnly)), o = gi(a.extra), c = CARDS.filter((e => !n.includes(e) && "open" === e.status && ENG.eligible(k, e))), d = !(t > 0), p = d ? 1e4 : t, h = e => d ? r(e.val / p) : `${s(e.val)} · ${r(e.val / p)}`, m = t => `${l(Xr(t, e))}${"icash" === t.kind ? "" : ", " + l(t.c.short)}`, b = e => {
   const t = new Set;
   return e.filter((e => {
    const a = e.c.id;
    return !t.has(a) && (t.add(a), !0);
   }));
  }, f = b(n.length ? Ur(e, e[3], p, n) : []), v = b(Ur(e, e[3], p, c)).filter((e => e.val > .5)), y = f[0], g = v.filter((e => !y || e.val > y.val + (d ? .005 * p : 50))).slice(0, n.length ? 2 : 3), $ = d ? `<p>At <b>${l(Gr(e))}</b>, here is what each card gives back per ₹100 (before monthly caps). <b>How much is the purchase?</b> With the amount I can show rupees and check caps.</p>` : `<p>For a <b>${s(t)}</b> purchase at <b>${l(Gr(e))}</b>:</p>`;
  let w = "";
  if (n.length) {
   const t = i.map((e => f.find((t => t.c === e)) || {
    c: e,
    val: 0,
    kind: "direct",
    x: {
     lines: []
    }
   })), a = b([ ...f.slice(0, 3), ...t ]);
   w += `<p style="margin:8px 0 0"><b>${Bi().length ? i.some((e => !k.held.includes(e.id))) ? "Cards in your wallet and cards you named" : "Cards in your wallet" : "The card" + (i.length > 1 ? "s" : "") + " you named"}</b></p><ul class="ak-l">${a.map((t => `<li><span>${t.val > .5 ? m(t) : l(t.c.short)}${t.val > .5 && t.x && t.x.lines && t.x.lines[0] ? `<small>${l(Qr(t, e))}</small>` : ""}</span><b class="num">${t.val > .5 ? h(t) : "little or nothing here"}</b></li>`)).join("")}</ul>`;
   const s = i.filter((e => y && y.c !== e && f.find((t => t.c === e))));
   y && y.val > .5 && (w += `<p style="margin:8px 0 0">Best of these: <b>${m(y)}</b>.${s.length ? ` Your ${l(s.map((e => e.short)).join(", "))} earns less here because its higher rate is for other shops or categories.` : ""}</p>`);
  } else w += $i;
  g.length && (w += `<p style="margin:8px 0 0"><b>${n.length ? "Other cards to consider" : "Market options that earn the most here"}</b>${n.length ? " (not in your wallet; the bank decides approval)" : ""}</p><ul class="ak-l">${g.map((e => `<li><span>${m(e)}</span><b class="num">${h(e)}</b></li>`)).join("")}</ul>`), 
  y || g.length || (w += "<p>None of the cards I know earns much here.</p>"), o.length && (w += `<p class="small" style="margin:8px 0 0">I don't have verified reward terms for ${l(o.map((e => e.name)).join(", "))}, so I can't compare it. Check its rate for this shop on the bank's terms.</p>`);
  const x = y && y.val > .5 ? y : g[0];
  return $ + w + vi([ x && x.c, ...i ]) + (x && !d ? `<div class="chips" style="margin-top:8px"><button class="chip" type="button" data-ask-pay="${e[0]}|${t}" data-close>See the steps</button></div>` : d ? `<div class="chips" style="margin-top:8px">${ir(Gr(e) + " ₹20,000 purchase", "Example: ₹20,000")}</div>` : "");
 }
 const ki = '<p>I can help with:</p><ul class="ak-b"><li><b>Your spends in words</b>: "25k Swiggy, 60k rent, 15k petrol, 2 lakh flights a year"</li><li><b>Best card at a shop</b>: "best card for Croma 20000"</li><li><b>Which card to get</b>: "which card should I get?"</li><li><b>Dates</b>: "what\'s due?"</li></ul>', xi = e => {
  const t = document.createElement("div");
  return t.innerHTML = e, t.querySelectorAll("button,.chips,a").forEach((e => e.remove())), 
  t.textContent.replace(/\s+/g, " ").trim();
 }, FBI = (document.addEventListener("error", (e => {
 const t = e.target;
 t && "IMG" === t.tagName && t.dataset && t.dataset.fb && t.src !== t.dataset.fb && (t.src = t.dataset.fb);
}), !0), 1), Si = e => String(e).replace(/\b(?:\d[ -]?){12,18}\d\b/g, "[card number removed]").replace(/(\b(?:ending(?: in| with)?|ends(?: in| with)?|last ?(?:4|four)(?: digits)?|card no\.?|card number)\b|\bx{2,})([^\d\n]{0,12})\d{4}\b/gi, "$1$2[removed]").replace(/\b(otp|cvv|cvc|pin|password|passcode)\b([^\d\n]{0,15})\d{3,8}/gi, "$1$2[removed]"), Ai = e => /\b(?:\d[ -]?){12,18}\d\b/.test(e) || /\b(otp|cvv|cvc|pin)\b[^\d\n]{0,15}\d{3,8}/i.test(e), Mi = (e, t) => {
  if (Math.abs(e.length - t.length) > 2) return 9;
  const a = [ ...Array(t.length + 1).keys() ];
  for (let s = 1; s <= e.length; s++) {
   let n = a[0];
   a[0] = s;
   for (let i = 1; i <= t.length; i++) {
    const r = a[i];
    a[i] = Math.min(a[i] + 1, a[i - 1] + 1, n + (e[s - 1] === t[i - 1] ? 0 : 1)), n = r;
   }
  }
  return a[t.length];
 }, Ei = {
  "amzn pay": "amazonpay",
  amzn: "amazonpay",
  "live plus": "liveplus",
  "travel one": "travelone",
  "swiggy black": "swiggyblck",
  "tata neu sbi": "tataneusbi",
  "hsbc platinum": "hsbcplat",
  "magnus burgundy": "m4b",
  "magnus for burgundy": "m4b",
  burgundy: "m4b",
  "diners black": "dcb",
  "diners club black": "dcb",
  epm: "epm",
  "emeralde private": "epm",
  apay: "amazonpay",
  "amazon pay icici": "amazonpay",
  "swiggy hdfc": "swiggy",
  "hsbc live": "liveplus",
  "live plus": "liveplus",
  "travel one": "travelone"
 }, Ci = new Set([ "card", "cards", "credit", "bank", "the", "and", "vs", "versus", "or", "with", "for", "is", "my", "better", "than", "compare", "which", "what", "about", "how", "worth", "it", "get", "should", "good", "fee", "fees", "benefits", "perks", "review", "details", "tell", "lounge", "milestone", "waiver", "lifetime", "free", "best", "new", "old", "normal", "not", "from", "to", "getting", "upgraded", "upgrade", "joining", "renewal", "skip", "already", "have", "hold", "which", "one", "does", "can", "are", "any", "this", "that", "its", "their", "there", "apply", "close", "cancel" ]);
 function Ti(e, t) {
  t = t || p;
  const a = Br(e || "");
  if (a.length < 2) return null;
  const s = a.split(" ").filter((e => e && ![ "card", "credit", "bank", "the" ].includes(e)));
  if (!s.length) return null;
  const n = [], i = e => Br(e.name + " " + (e.short || "") + " " + e.bank + " " + e.id), r = Ii(e);
  return r && t.includes(r) && n.push(r), t.forEach((e => {
   !n.includes(e) && s.every((t => i(e).includes(t))) && n.push(e);
  })), n.length || t.forEach((e => {
   const t = i(e).split(" ");
   s.every((e => t.some((t => t.startsWith(e) || e.length >= 4 && Mi(e, t) <= (e.length >= 7 ? 2 : 1))))) && n.push(e);
  })), n;
 }
 function Ii(e) {
  const t = Br(e);
  if (t.length < 2) return null;
  for (const e in Ei) if ((" " + t + " ").includes(" " + e + " ") && u[Ei[e]]) return u[Ei[e]];
  const a = t.split(" ").filter((e => e.length >= 3 && !Ci.has(e)));
  if (!a.length) return null;
  let s = null, n = 0;
  for (const e of p) {
   const i = Br(e.name), r = Br(e.short || ""), o = e.id;
   if (t === i || t === r || t === o) return e;
   const l = [ ...new Set((i + " " + r).split(" ").filter((e => e.length >= 3 && ![ "bank", "card", "credit", "metal" ].includes(e)))) ];
   let c = 0, d = 0;
   a.forEach((e => {
    l.includes(e) ? (c += 10, d++) : e.length >= 5 && l.some((t => t.length >= 5 && Mi(e, t) <= (e.length >= 8 ? 2 : 1))) && (c += 7, 
    d++);
   })), !c || a.length >= 2 && d / a.length < .6 || (c -= .4 * l.length, e.directoryOnly && (c -= 1), 
   c > n && (n = c, s = e));
  }
  return n >= 6 ? s : null;
 }
 function ji(e) {
  const t = String(e).toLowerCase().split(/\bvs\.?\b|\bversus\b|\bor\b|\band\b|,|\bwith\b|\bthan\b/).map((e => e.trim())).filter(Boolean), a = [];
  return t.forEach((e => {
   const t = Ii(e);
   t && !a.includes(t) && a.push(t);
  })), a;
 }
 const Li = () => ENG.scorer(k, V && V.M), Bi = () => k.held.filter((e => u[e] && !u[e].directoryOnly));
 function Ri(e, t) {
  return e.directoryOnly ? [] : CATS.map((t => {
   let a = null, s = "";
   return (ENG.rulesFor(e, t.id) || []).forEach((n => {
    if (!ENG.ruleEligible(k, n, t.id)) return;
    const i = ENG.trancheVal(k, e, n);
    (null === a || i > a) && (a = i, s = n.via);
   })), {
    category: t.name,
    return_percent: null === a ? 0 : +(100 * a).toFixed(1),
    how: s
   };
  })).filter((e => e.return_percent > 0)).sort(((e, t) => t.return_percent - e.return_percent)).slice(0, t || 6);
 }
 function Oi(e, t) {
  const a = ol[e.id], s = Bi(), n = V ? Li() : null, i = {
   name: e.name,
   bank: e.bank,
   annual_fee: e.fee ? `₹${o(e.fee)} + GST` : "No annual fee (lifetime free)",
   fee_waived_at_yearly_spend: e.waiver ? `₹${o(e.waiver)}` : null,
   forex_markup: null != e.fx ? `${e.fx}% (incl. GST)` : "not listed",
   how_to_get: "open" === e.status ? "Open to apply" : "gated" === e.status ? `Invite or criteria: ${(GATES[e.gate] || {}).d || "bank criteria"}` : "paused" === e.status ? "Not open to new applicants now" : String(e.status || "unknown"),
   lounge: a ? {
    domestic: a.dom,
    international: a.intl,
    guests: a.guest,
    condition: a.rule
   } : "No lounge access listed",
   perks: e.perks || "",
   points: CUR[e.cur] ? `${CUR[e.cur].label}: ${CUR[e.cur].how}` : "cash" === e.cur ? "Cashback" : ""
  };
  return e.directoryOnly ? (i.note = "Listed in our directory only; the planner does not model its rewards.", 
  i) : (i.best_returns = Ri(e, t ? 4 : 6), t || (i.milestones = (e.ms || []).map((e => e.label)), 
  i.important_notes = (e.notes || []).slice(0, 3), i.which_spends_count_for_fee_waiver = "Not in the planner data. Say you do not have it and suggest checking the bank terms; do not guess.", 
  i.points_on_each_category = "Use best_returns and the best_for_category tool; categories not listed here may earn base points or none."), 
  n && ls() > 0 ? (i.yearly_value_on_your_spends_alone_after_fee = Math.round(n([ e.id ])), 
  s.includes(e.id) ? i.what_it_adds_to_your_wallet_per_year = Math.round(n(s) - n(s.filter((t => t !== e.id)))) : s.length && (i.gain_if_added_to_your_wallet_per_year = Math.round(n(s.concat(e.id)) - n(s)))) : i.yearly_value = "Needs the visitor's spends; ask them to share monthly spends first.", 
  i.you_hold_it = s.includes(e.id), i);
 }
 const Fi = {
  lifetime_free: "ltf",
  low_forex: "fx0",
  lounge: "lounge",
  airline_miles: "miles",
  cashback: "cash",
  fuel: "fuel",
  upi_rupay: "upi",
  business: "biz",
  first_card: "first",
  low_fee: "low"
 };
 function _i(e) {
  const t = Br(e);
  if (h[t]) return t;
  const a = CATS.find((e => Br(e.name) === t || e.id.toLowerCase() === t));
  if (a) return a.id;
  const lo = String(e).toLowerCase();
  let best = null, bi = 1e9;
  for (const [t, a] of ii) {
   const m = t.exec(lo);
   m && m.index < bi && (bi = m.index, best = a);
  }
  return best && h[best] ? best : null;
 }
 function Pi(e, t, a) {
  const s = Object.assign({}, k, {
   spend: Object.assign({}, k.spend, {
    [e]: t
   })
  }), n = t => {
   const a = ENG.catValue(s, e, t.id), n = (a.lines || [])[0];
   return {
    c: t,
    v: a.val,
    via: n && n.t ? n.t.via : ""
   };
  }, i = a || Bi().map((e => u[e]));
  return {
   mine: i.map(n).filter((e => e.v > .5)).sort(((e, t) => t.v - e.v)),
   mkt: CARDS.filter((e => !i.includes(e) && "open" === e.status && ENG.eligible(k, e))).map(n).filter((e => e.v > .5)).sort(((e, t) => t.v - e.v)).slice(0, 3)
  };
 }
 function Ni(e, t, a) {
  a = a || {};
  const n = {
   grocery: "groceries",
   upi: "UPI scan-and-pay",
   insurance: "insurance premiums",
   utilities: "utility bills",
   intl: "spends abroad",
   jewel: "gold and jewellery",
   govt: "government payments"
  }[e] || h[e].name.toLowerCase(), i = yi(a.extra), o = !(t > 0), c = o ? 1e4 : t, {mine: d, mkt: p} = Pi(e, c, i), u = e => `<li><span><button class="linkbtn" type="button" data-card="${e.c.id}" data-close>${l(e.c.short)}</button>${e.via ? `<small>${l(e.via)}</small>` : ""}</span><b class="num">${(e => o ? r(e.v / c) : `${s(e.v)}${a.once ? "" : "/mo"} · ${r(e.v / c)}`)(e)}</b></li>`, m = d[0], b = p.filter((e => !m || e.v > m.v + (o ? .005 * c : 50)));
  return (o ? `<p>On ${l(n)}, this is roughly what each card gives back per ₹100, before monthly caps. <b>How much do you spend on ${l(n)} a month?</b> With an amount I can apply the caps and show rupees.</p>` : a.once ? `<p>For a one-time <b>${s(t)}</b> ${l(n)} purchase:</p>` : `<p>For <b>${s(t)} a month</b> on ${l(n)}${a.saved ? " (your saved spend)" : ""}:</p>`) + (i.length ? `<p style="margin:8px 0 0"><b>${Bi().length ? "Cards in your wallet" : "The cards you named"}</b></p>${d.length ? `<ul class="ak-l">${d.slice(0, 3).map(u).join("")}</ul>` : "<p>None of them earns much on this.</p>"}` : $i) + (b.length ? `<p style="margin:8px 0 0"><b>${i.length ? "Other cards to consider" : "Market options"}</b>${i.length ? " (not in your wallet; the bank decides approval)" : ""}</p><ul class="ak-l">${b.map(u).join("")}</ul>` : "") + (d.length || b.length ? "" : "<p>No card I know earns much here. Many banks give no points on this spend, and some add a fee.</p>") + ("grocery" === e && (di.ctx || {}).local ? '<p class="small" style="margin:8px 0 0">Small local shops are often not coded as grocery stores by the card network, and many take only UPI. These grocery rates apply only if the shop\'s card machine is coded as a grocery or supermarket; otherwise the card\'s base rate applies.</p>' : "") + `<p class="small" style="margin:8px 0 0">${o ? "" : a.once ? "Assumes nothing else on that card counts toward this month's cap. " : ""}Values are after any platform fee the planner knows of, at your point values.</p>` + vi([ (m || b[0] || {}).c ]) + (o ? `<div class="chips" style="margin-top:8px">${ir("₹10,000 a month on " + n, "Example: ₹10,000 a month")}</div>` : "");
 }
 function Di() {
  if (ls() <= 0 || !V) return null;
  const e = !!(k.held.length && U && U.ids && U.ids.length);
  return {
   useHeld: e,
   rows: CATS.filter((e => fe(e.id) > 0)).sort(((e, t) => fe(t.id) - fe(e.id))).map((t => {
    let a = null, n = 0, i = "";
    if (e) {
     const e = U.plan.by[t.id];
     a = U.sel[t.id], n = e ? e.val : 0;
     const r = (e && e.lines || []).filter((e => e.amt > 1 && e.t));
     i = r.length > 1 ? r.slice(0, 3).map((e => `${s(e.amt)}: ${e.t.via}${e.c && u[e.c.id || e.c] && (e.c.id || e.c) !== a ? " (" + u[e.c.id || e.c].short + ")" : ""}`)).join("; ") : r[0] ? r[0].t.via : "", 
     e && e.lines && e.lines[0] && e.lines[0].c && (a = e.lines[0].c.id || a);
    } else {
     const e = V.best.cats.find((e => e.id === t.id)), s = e && e.list && e.list[0];
     s && (a = s.c.id, n = (e.rate || 0) * fe(t.id), i = "");
    }
    return {
     k: t,
     id: a,
     v: n,
     via: i
    };
   }))
  };
 }
 function Hi() {
  if (ls() <= 0) return mi;
  const e = Di();
  if (!e) return "<p>Still working it out; try again in a moment.</p>";
  const t = e.rows.slice(0, 12).map((({k: e, id: t, v: a, via: n}) => `<li><span>${l(e.name)}<small>${s(fe(e.id))} a month${n ? " · " + l(n) : ""}</small></span><b>${t && u[t] && a > .5 ? l(u[t].short) + ` <span class="pos">${s(12 * a)}/yr</span>` : "No card earns much"}</b></li>`));
  return `<p>${e.useHeld ? "Which of your cards to use for each spend, and how" : "Which card to use for each spend, with the best set you could get"}:</p><ul class="ak-l">${t.join("")}</ul><p class="small">From the planner's spend plan, after caps and monthly limits.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="spends" data-close>Open card for each spend</button></div>`;
 }
 function zi() {
  const e = Kt();
  if (!k.held.length) return '<p>Add the cards you hold first, then I can score your wallet.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="cards" data-close>Add my cards</button></div>';
  if (!e) return mi;
  const t = Bi(), a = Li(), i = a(t), r = t.map((e => ({
   c: u[e],
   g: i - a(t.filter((t => t !== e)))
  }))).sort(((e, t) => e.g - t.g)), o = r.filter((e => e.g < 500)), c = V.opts && V.opts.moves && V.opts.moves[0];
  return `<p>Your cards earn <b>${s(e.cur)}</b> a year after fees, against <b>${s(e.best)}</b> with the best set (${l(e.cards.map((e => e.short)).join(" + "))}). You are leaving about <b>${s(e.gap)}</b> a year on the table.</p>\n    <p style="margin:8px 0 0">What each card adds a year, after its fee:</p><ul class="ak-l">${r.slice().reverse().map((e => `<li><span>${l(e.c.short)}</span><b class="num ${e.g > 0 ? "pos" : ""}">${n(e.g)}</b></li>`)).join("")}</ul>\n    ${o.length ? `<p class="small">${l(o.map((e => e.c.short)).join(", "))} add${1 === o.length ? "s" : ""} little for your spends. Before closing, check fee waivers, lounge use and the age of the account.</p>` : ""}${c && c.g > 1e3 ? `<p>Biggest single change: <b>${"swap" === c.kind ? "swap " + l(c.h.short) + " for " + l(c.c.short) : "add " + l(c.c.short)}</b>, ${n(c.g)} a year.</p>` : ""}<div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="plan" data-gosub="build" data-close>See full plan</button></div>`;
 }
 function Gi(e) {
  const t = Oi(e);
  return `<p><b>${l(e.name)}</b>: ${l(t.annual_fee)}${t.fee_waived_at_yearly_spend ? `, waived at ${l(t.fee_waived_at_yearly_spend)} a year` : ""}. ${l(t.how_to_get)}.</p>\n    ${t.best_returns && t.best_returns.length ? `<ul class="ak-l">${t.best_returns.slice(0, 4).map((e => `<li><span>${l(e.category)}<small>${l(e.how)}</small></span><b class="num">${e.return_percent}%</b></li>`)).join("")}</ul>` : ""}\n    <p>${"object" == typeof t.lounge ? `Lounges: ${l(t.lounge.domestic)} domestic, ${l(t.lounge.international)} international. ` : ""}Forex markup ${l(t.forex_markup)}.</p>\n    ${null != t.yearly_value_on_your_spends_alone_after_fee ? `<p>On your spends it is worth about <b>${s(t.yearly_value_on_your_spends_alone_after_fee)}</b> a year on its own, after the fee${null != t.gain_if_added_to_your_wallet_per_year ? `, and would add <b>${n(t.gain_if_added_to_your_wallet_per_year)}</b> a year to your wallet` : null != t.what_it_adds_to_your_wallet_per_year ? `; in your wallet it adds <b>${n(t.what_it_adds_to_your_wallet_per_year)}</b> a year` : ""}.</p>` : '<p class="small">Tell me your monthly spends to see what it is worth for you.</p>'}\n    <div class="chips" style="margin-top:8px"><button class="chip" type="button" data-card="${e.id}" data-close>Full card details</button></div>`;
 }
 const qi = /^(best|card|cards|pay|paying|use|using|for|the|at|on|my|which|get|good|are|is|me|i|to|a|an|in|of|and|what|how|should|do|can|with|it|this|top|first|one|apply|buy|offer|offers|deal|deals|online|shop|shopping|store|bill|bills|fees?|rent|fuel|petrol|gold|travel|hotel|hotels|flight|flights|food|insurance|education|school|tax|upi|lounge|card\s+for|voucher|vouchers|points?|miles|limit|monthly|emi|step|steps)$/, Vi = e => {
  const t = String(e).toLowerCase().replace(/[^a-z0-9& ]/g, " ").split(/\s+/).filter(Boolean);
  // OQ16 (12 Dec): the shop named after on/at/from/via wins ("iPhone on Amazon" is Amazon)
  for (let a = 0; a < t.length - 1; a++) if (/^(on|at|from|via)$/.test(t[a])) for (let e = Math.min(4, t.length - a - 1); e >= 1; e--) {
   const x = Br(t.slice(a + 1, a + 1 + e).join(" ")), m = x.length >= 3 && Rr.find((e => e.names.some((e => e === x))));
   if (m) return m.m;
  }
  for (let e = Math.min(4, t.length); e >= 1; e--) for (let a = 0; a + e <= t.length; a++) {
   const s = t.slice(a, a + e).join(" ");
   if (qi.test(s) || s.length < 3) continue;
   const n = Br(s), i = Rr.find((e => e.names.some((e => e === n))));
   if (i) return i.m;
  }
  return null;
 }, Ui = () => {
  const e = Vn().slice(0, 4), t = !Object.keys(k.bills || {}).some((e => k.bills[e] && k.bills[e].due)) ? '<p class="small" style="margin:8px 0 0">You haven\'t saved any bill due dates yet. Add them in the Tracker and I\'ll show them here.</p>' : "";
  return e.length ? t + `<p>Coming up:</p><ul class="ak-l">${e.map((e => `<li><span>${l(e.title)}</span><b>${e.days <= 0 ? "Today" : e.days + "d"}</b></li>`)).join("")}</ul><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="travel" data-gosub="track" data-close>Open the tracker</button></div>` : '<p>Nothing due that I know of. Add bill dates, fee dates and vouchers in the tracker and I\'ll remind you.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="travel" data-gosub="track" data-close>Open the tracker</button></div>';
 }, Wi = /\b(is|are|was|does|do|did|can|could|how|why|should|would|worth|better|than|vs|versus|compare|fees?|charges?|surcharge|limits?|milestones?|lifetime|ltf|emi|offers?|membership|gift|redeem|redemption|transfer|ratio|lounges?|forex|markup|score|cancel|close|upgrade|combo|then|it|this|that|these|those|both|either|them|suggested|mean|explain|difference|without|invite|qualify|eligib\w*)\b|\?.*\?/, Yi = /\b(lounge|lifetime|ltf|free|student|first|forex|abroad|international|europe|travel(l?ing)?|trip|business|gst|miles|transfer|rupay|upi|movie|cancel|close|combo|emi|gold|jewel\w*|premium|metal|invite)\b/;
 function Ki(e) {
  const t = Ii(e);
  if (!t) return null;
  const a = Br(e), s = Br(t.name + " " + (t.short || "")).split(" ").filter((e => e.length >= 3 && ![ "bank", "card", "credit", "metal" ].includes(e))), n = a.split(" ").filter((e => e.length >= 3 && !Ci.has(e) && (s.includes(e) || s.some((t => t.length >= 5 && e.length >= 5 && Mi(e, t) <= (e.length >= 8 ? 2 : 1))))));
  for (const e in Ei) if ((" " + a + " ").includes(" " + e + " ")) return t;
  return n.length >= 2 ? t : 1 !== n.length || Rr.some((e => e.names.includes(n[0]))) || h[n[0]] ? /\b(card|hdfc|icici|axis|sbi|hsbc|amex|idfc|kotak|indusind|yes|rbl|au|bob)\b/.test(a) && n.length && !Rr.some((e => e.names.includes(n[0]))) ? t : null : t;
 }
 const Ji = [ [ /\b(bill|statement|due) dates?\b|\btracker\b|\bremind(er|ers)?\b|\bcalendar\b|\b(add|track|where)\b.*\bvouchers?\b|\bfree nights?\b.*\b(add|track)\b/, "Tracker", 'You can tell me right here, for example "Infinia statement 15, due 5" or "Taj voucher ₹5,000 expires 31 Mar 2027", and I\'ll save it after you confirm. Or open Travel, then Reminders. The last 4 digits are optional and the full card number is never needed. Alerts show on the bell, and the Tracker can download a calendar file for phone reminders. Reminders and vouchers are saved only in your browser.', "travel", "track" ], [ /\b(add|tap|select|choose|mark)\b.*\bcards?\b.*\b(have|hold|wallet|own|my)\b|\bremove\b.*\bcards?\b|\bcan'?t find\b.*\bcard|\bnot in (the )?list\b|\b(add|put)\b.+\b(to|in) my (cards|wallet)\b|\bhow (do|can) i add\b/, "Your cards", 'Tell me here, for example "add Infinia and Amazon Pay ICICI to my cards" or "remove Swiggy HDFC from my wallet", and I\'ll update them after you confirm. Or open your cards and tap each card you hold. If a card is missing, it may be listed for reference only and not modelled yet.', "cards", "" ], [ /\bpoint values?\b|\bsimple\b.*\bsavvy\b|\bsavvy\b|\bexpert mode\b|\bdetail level\b|\btext size\b|\btheme\b|\bdark mode\b|\bsettings?\b/, "Settings", 'I can change these for you: say "set point values to savvy" or "dark mode". Simple values a point at easy redemptions (about ₹1 for most banks on their portals); Transfer-savvy values it at airline and hotel transfers, which can change which card wins. They also live in Settings, the gear button at the top right.', "settings", "" ], [ /\b(delete|clear|erase|wipe)\b.*\b(data|everything|history)\b|\bcopy my data\b|\banother device\b|\bnew phone\b/, "Your data", 'Settings, then Your data: "Clear everything" deletes all your planner data from this browser. If you are signed in, delete the copy in your account under Settings, Your account. "Copy my data" and "Paste data from another device" move it to another phone or laptop.', "settings", "" ], [ /\b(stored|store|storing|save|saved|server|privacy|private|safe|secure)\b.*\b(data|spends|cards|info|details|chat)\b|\b(data|spends|cards|info|details|chat)\b.*\b(stored|store|saved|server|private|safe|secure)\b|\bdo you (keep|store|save|see)\b|\bwho can see\b/, "Privacy", "Your cards, spends, reminders and settings are saved in this browser, and in your VybeMoney account if you sign in (optional); there is no bank login, and this chat is not saved. To work out your best cards, your spends, the cards you hold and your plan settings go to VybeMoney's server, which returns the result and does not save them. When a question needs the AI, your message, recent messages in this chat, your monthly spends, card names and point-value setting go through our server to Google Gemini (or Groq as a backup). Card numbers, card endings, OTPs, CVVs and PINs are removed first. Bill dates and vouchers are shared only when you ask about them. Our server counts messages per anonymous visitor ID and does not store what you write.", "", "" ], [ /\byearly\b.*\b(instead|monthly)\b|\bmonthly\b.*\byearly\b|\b(spend )?profiles?\b.*\b(what|mean|are)\b|\bwhat are (spend )?profiles\b|\bprofile\b.*\boverwrite\b/, "Spending page", "On the Spending page you can switch Monthly or Yearly at the top. Profiles (Gen-Z, Young pro, Family and others) fill typical spends as a starting point; if you have typed your own numbers, the planner asks before replacing them and offers Undo.", "spends", "" ], [ /\b(cancel|cancell?ation|reschedul\w*|change)\b.*\b(award|miles|avios|redemption|points? (ticket|booking|flight))\b|\baward\b.*\b(cancel\w*|reschedul\w*|change fee)\b/, "Award changes", "Award tickets are often cheaper to change or cancel than paid tickets. Travel, then Change a booking, has the fees for 26 programmes, including which ones are free (United and American, for example) and which your points can reach.", "travel", "cancel" ], [ /\bcompare\b.*\b(page|section|tool|where)\b|\bwhere\b.*\bcompare\b|\bhow (do|can) i compare\b|^compare cards\??$/, "Compare", 'Get a card, then Compare: pick two or three cards to see fees, lounges, forex and what each earns on your spends, side by side. You can also ask me "Infinia vs Magnus Burgundy".', "plan", "compare" ], [ /\bshare\b.*\b(result|results|friend|score|wallet)\b/, "Share", "In the Points pro look (Settings, Look), Home has Share buttons: WhatsApp text or a picture with your score, yearly value and card names only. Your spends are not included.", "home", "" ], [ /\b(wallet|my) score\b.*\b(mean|means|is)\b|\bwhat (is|does) (the |my )?(wallet )?score\b/, "Wallet score", "Your wallet score is what your cards earn a year after fees, as a share of what the best set of cards for your spends would earn. 100% means there is nothing to gain by changing cards.", "", "" ] ];
 const Qi = [ "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec" ];
 function Zi(e) {
  return di.act = e, `<p>${e.text}</p><div class="chips" style="margin-top:8px"><button class="btn sm" type="button" data-ask-act="ok">${l(e.ok || "Confirm")}</button><button class="btn sm ghost" type="button" data-ask-act="no">Cancel</button></div>`;
 }
 function Xi(e, t) {
  const a = (e || []).map((e => Ii(String(e)))).filter((e => e && !e.directoryOnly && !k.held.includes(e.id))), s = (t || []).map((e => Ii(String(e)))).filter((e => e && k.held.includes(e.id))), n = (e || []).concat(t || []).filter((e => !Ii(String(e)))), i = (e || []).map((e => Ii(String(e)))).filter((e => e && e.directoryOnly));
  return a.length || s.length ? {
   html: Zi({
    kind: "wallet",
    add: a.map((e => e.id)),
    rem: s.map((e => e.id)),
    ok: "Yes, update my cards",
    text: `${a.length ? `Add <b>${l(a.map((e => e.name)).join(", "))}</b> to your cards` : ""}${a.length && s.length ? " and " : ""}${s.length ? `remove <b>${l(s.map((e => e.name)).join(", "))}</b>` : ""}?${n.length ? ` (I couldn't find ${l(n.join(", "))}.)` : ""}`
   })
  } : {
   error: !0,
   html: `<p>${n.length ? `I couldn't find ${l(n.join(", "))} in the planner's card list.` : i.length ? `${l(i.map((e => e.name)).join(", "))} is listed for reference only, so the planner can't model it yet.` : "Those cards are already set that way."}</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="cards" data-close>Open your cards</button></div>`
  };
 }
 function er(e) {
  const t = [], a = {
   kind: "settings",
   ok: "Yes, change it"
  };
  return "simple" !== e.point_values && "savvy" !== e.point_values || (a.val = e.point_values, 
  t.push(`point values to <b>${"simple" === e.point_values ? "Simple (easy redemptions)" : "Transfer-savvy (airline and hotel transfers)"}</b>`)), 
  "light" !== e.theme && "dark" !== e.theme && "system" !== e.theme || (a.theme = e.theme, 
  t.push(`look to <b>${e.theme}</b>`)), t.length ? (a.text = "Change " + t.join(", ") + "?" + (a.val ? " This can change which card wins." : ""), 
  {
   html: Zi(a)
  }) : {
   error: !0,
   html: "<p>I can change point values (Simple or Transfer-savvy), the detail level (Simple or Expert) and the look (light, dark or system).</p>"
  };
 }
 function tr(e) {
  const t = Ii(String(e.card || "")), a = t && k.held.includes(t.id) ? t.id : null;
  if (!a) return {
   error: !0,
   html: `<p>${t ? `${l(t.name)} isn't in your cards yet. Add it first, then I can save its dates.` : "Which of your cards is this for?"}</p>`
  };
  const s = Math.round(+e.statement_day || 0), n = Math.round(+e.due_day || 0), i = "string" == typeof e.fee_month ? Qi.indexOf(e.fee_month.slice(0, 3).toLowerCase()) + 1 : Math.round(+e.fee_month || 0), r = "", o = [];
  return s >= 1 && s <= 31 && o.push(`statement on the ${s}`), n >= 1 && n <= 31 && o.push(`payment due on the ${n}`), 
  i >= 1 && i <= 12 && o.push(`annual fee in ${Qi[i - 1].replace(/^./, (e => e.toUpperCase()))}`), 
  r && o.push(`ending ${r}`), o.length ? {
   html: Zi({
    kind: "bill",
    id: a,
    st: s,
    due: n,
    fm: i,
    l4: r,
    ok: "Save to tracker",
    text: `Save for <b>${l(t.name)}</b>: ${l(o.join(", "))}? You'll get reminders on the bell.`
   })
  } : {
   error: !0,
   html: '<p>Tell me the statement day, the due day or the fee month, for example "Infinia statement 15, due 5".</p>'
  };
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-ask-act]");
  t && (t.closest(".chips") && t.closest(".chips").querySelectorAll("button").forEach((e => {
   e.disabled = !0;
  })), function(e) {
   const t = di.act;
   if (di.act = null, t) if (e) {
    if ("wallet" === t.kind) {
     t.add.forEach((e => {
      k.held.includes(e) || ns(e);
     })), t.rem.forEach((e => {
      k.held.includes(e) && ns(e);
     }));
     for (const e in K) K[e] = !0;
     S(), ui("bot", `<p>Done. Your cards are now: <b>${l(Bi().map((e => u[e].short)).join(", ") || "none")}</b>. Working out your plan again…</p>`), 
     ue((() => ui("bot", ls() > 0 ? zi() : "<p>Add your monthly spends and I'll show what these cards earn.</p>")));
    } else if ("settings" === t.kind) {
     if (t.val && (k.val = t.val, k.pv = $(t.val), Ae.clear(), Me = ""), t.mode2 && (k.mode2 = t.mode2, 
     zt()), t.theme) {
      k.theme = t.theme;
      try {
       jl && jl();
      } catch (e) {}
     }
     for (const e in K) K[e] = !0;
     Ee(), S(), pt(), ui("bot", "<p>Done. Your settings are updated.</p>"), t.val && ue((() => ui("bot", bi(!0))));
    } else if ("bill" === t.kind) {
     const e = k.bills[t.id] || (k.bills[t.id] = {});
     t.st && (e.st = t.st), t.due && (e.due = t.due), t.fm && (e.fm = t.fm), t.l4 && (e.l4 = t.l4), 
     K.tracker = !0, S();
     try {
      Wn();
     } catch (e) {}
     ui("bot", "<p>Saved to your tracker. Reminders will show on the bell.</p>" + Ui());
    } else if ("voucher" === t.kind) {
     k.vouch.push(Object.assign({
      id: "v" + Date.now().toString(36).slice(-8),
      partner: "",
      pts: 0,
      fee: 0,
      used: !1
     }, t.v)), K.tracker = !0, S();
     try {
      Wn();
     } catch (e) {}
     ui("bot", "<p>Saved to your vouchers in the tracker.</p>");
    }
   } else ui("bot", "<p>OK, nothing changed.</p>");
  }("ok" === t.dataset.askAct));
 }));
 const ar = () => ({
  point_values: k.val,
  experience: Mt(),
  theme: k.theme || "system",
  per_point_values: Object.fromEntries(Object.keys(CUR).filter((e => Bi().some((t => u[t].cur === e)))).map((e => [ CUR[e].label, k.pv[e] ])))
 }), sr = () => '<p><b>Saved in this browser:</b> your cards, spends, reminders, vouchers and settings, and also in your VybeMoney account if you choose to sign in. There is no bank login. This chat is not saved; it disappears when you reload.</p>\n<p><b>Working out your plan:</b> To work out your best cards, your spends, the cards you hold and your plan settings go to VybeMoney\'s server, which returns the result and does not save them.</p>\n<p><b>When I need the AI:</b> many answers come from the planner itself and never leave your device. When a question needs the AI, your message goes through VybeMoney\'s server to Google Gemini (or Groq, a backup, when Gemini is busy), with the recent messages in this chat, your monthly spends by category, the names of your cards and your point-value setting. Card numbers, card endings (such as "ending 1234"), OTPs, CVVs and PINs are removed before sending; add the last 4 digits in the Tracker instead. Bill dates and vouchers are shared only when you ask me about them.</p>\n<p><b>Our server</b> passes the message on and counts messages per anonymous visitor ID for daily limits; it does not store what you write. Google and Groq process it under their own API terms.</p>\n<p><b>To remove your data:</b> Settings, then Your data, then Clear everything. If you signed in, also use Settings, Your account, Delete my saved copy. Or remove cards and spends separately; ask me "how do I delete my spending?"</p>', nr = '<p class="small" style="margin:8px 0 0">Banks change these terms; check your card\'s current terms (MITC) or statement for the exact figure.</p>', ir = (e, t) => `<button class="chip" type="button" data-ask-q="${l(e)}">${l(t || e)}</button>`;
 function rr() {
  const e = Bi(), t = ls(), a = e.length || t > 0 ? `<p>You have ${e.length ? `<b>${e.length}</b> card${1 === e.length ? "" : "s"}` : "no cards"}${t > 0 ? ` and <b>${s(t)}</b> a month of spending` : " and no spending"} saved, so I can also answer for you: "which card for each spend?", "best card for Croma 20000", "what's due?"</p>` : '<p>For answers about <b>your</b> cards I need two things, and rough numbers are fine: the cards you hold, and roughly what you spend a month on big items. You can type them, for example <b>"I have Millennia and SBI Cashback; 15k Amazon, 10k groceries a month"</b>. I always show changes first, and nothing is saved until you tap Confirm.</p>';
  return `<p>${e.length || t > 0 ? "I can help with:" : "Even with nothing saved, I can help with:"}</p><ul class="ak-b"><li><b>Which card at a shop</b>: "best card for Croma 20000"</li><li><b>What a card offers</b>: "tell me about HDFC Millennia"</li><li><b>Card basics</b>: "statement date vs due date", "does minimum due avoid interest?"</li><li><b>Points</b>: "do HDFC points expire?"</li><li><b>Quick sums</b>: "₹2,500 fee plus GST"</li></ul>${a}\n  <div class="chips" style="margin-top:8px">${e.length ? "" : '<button class="chip" type="button" data-wizard data-close>Add my cards</button>'}${ir("best card for Croma 20000")}${ir("statement date vs due date")}</div>`;
 }
 function or(e) {
  if (/\b(what can you (do|help)|what do you do|how can you help|help me start|where (do|should) i (start|begin)|how (do i|to) (use|start)( this| the)?( planner| site| tool| rupi| you)?\b|what can i ask|^help\b|^start\b|haven'?t added (any )?(cards|spend))/.test(e)) return rr();
  if (/\b(privacy|private|confidential)\b|\b(data|information|info|details|messages?|chats?|conversation)\b.*\b(send|sent|share|shared|go(es)?|stor(e|ed|ing)|keep|kept|sav(e|ed)|safe|secure|collect(ed)?|see|seen|track(ed)?|sell)\b|\b(gemini|google|groq|ai|server|your company|vybemoney)\b.*\b(see|sees|send|sent|get|gets|receive|know|data|information|share|store|read)\b|\b(do|does) (you|rupi|it) (store|save|keep|record|remember)\b/.test(e) && !/\b(card number|cvv|otp|pin)\b/.test(e)) return sr();
  if (/\b(delete|remove|clear|erase|reset|wipe)\b.*\b(spend|spends|spending|expenses?)\b/.test(e) && /\b(how|where|can i|way to)\b/.test(e)) return '<p>To delete your saved spending (nothing changes until you do one of these):</p><ul class="ak-b"><li><b>Some categories:</b> open My cards, then Spending, and clear the boxes you don\'t want.</li><li><b>All spending at once:</b> tell me "reset my spends" and I\'ll ask you to confirm before setting every amount to ₹0.</li><li><b>Everything</b> (cards, spends, reminders and vouchers): Settings, then Your data, then Clear everything.</li></ul><p class="small" style="margin:8px 0 0">Your cards stay as they are unless you remove them separately.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="spends" data-close>Open My spending</button></div>';
  if (/\b(delete|remove|cancel|stop|turn off|switch off)\b.*\b(reminders?|alerts?|notifications?|bill dates?)\b/.test(e)) return '<p>To stop a reminder: open Travel, then Reminders. For a card\'s bill reminders, set its statement and due day back to "—"; for a voucher, tap Delete (tap twice to confirm). Reminders come only from dates you saved there, so removing the date removes the reminder. I can\'t delete reminders from the chat.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="travel" data-gosub="track" data-close>Open Reminders</button></div>';
  if (/\bstatement\b.*\bdue\b|\bdue\b.*\bstatement\b|\bbilling (cycle|date)\b.*\b(mean|what|difference)|\bwhat is (a |the )?(statement|billing) (date|cycle)\b|\bwhat is (a |the )?(payment )?due date\b/.test(e) && !/\b\d{1,2}(st|nd|rd|th)?\b.*\b\d{1,2}\b/.test(e)) return `<p><b>Statement date:</b> the day the bank closes your monthly bill. Everything you spent since the last statement is added up into the "total amount due".</p><p><b>Payment due date:</b> the last day to pay that bill, usually about two to three weeks after the statement date. Pay the full total amount due by then and those purchases carry no interest.</p><p>Both dates are printed on your statement. Save them in Reminders and I'll remind you before the due date.</p>${nr}`;
  if (/\bminimum (amount )?due\b|\bminimum payment\b|\bpay(ing)? (only )?(the )?minimum\b/.test(e)) return `<p><b>No.</b> Paying the minimum due avoids a late-payment fee and keeps the account regular, but interest is charged on the unpaid balance, usually from the date of each purchase, and new purchases lose their interest-free period until you clear the balance.</p><p>Card interest is high, often around 3–3.75% a month (roughly 36–45% a year). Only paying the full total amount due avoids it.</p>${nr}`;
  if (/\b(when|how)\b.*\binterest\b|\binterest[- ]free (period|days)\b|\binterest\b.*\b(charged|charge|apply|applies|start)\b/.test(e)) return `<p>Pay the full total amount due by the due date and purchases carry <b>no interest</b>: that is the interest-free period, up to roughly 45–50 days depending on when in the cycle you spent.</p><p>Pay less than the full amount and interest is usually charged on the unpaid amount from each purchase date, and new purchases lose the interest-free period until the balance is cleared. Cash withdrawals are charged interest from the first day, plus a fee.</p>${nr}`;
  if (/\b(pay|paying|clear)\b.*\b(credit[- ]?card|card)('?s)? (bill|dues?|outstanding|balance)\b.*\b(with|using|from|by)\b.*\b(another|other|second|different|credit) card\b|\bcard to pay (another|other|a) (credit )?card\b|\bpay (one|a) (credit[- ]?)?card (bill )?with another\b/.test(e)) return `<p>Not directly. Banks don't accept another credit card to pay a card bill. Some payment apps let you route it as a bill or rent-style payment, but:</p><ul class="ak-b"><li>they usually charge a fee, often about 1–3% plus GST;</li><li>the card you pay with often earns no rewards on it, and some banks treat it as a cash advance with a fee and interest from day one;</li><li>it only moves the debt to another card; it doesn't reduce it.</li></ul><p>If you can't pay a bill in full, ask your bank about converting it to EMI or a balance transfer, and compare their fees and interest before choosing.</p>${nr}`;
  if (/\b(points?|miles|avios|rewards?|neucoins?|jewels?|edge|membership rewards)\b.*\bexpir|\bexpir\w*\b.*\b(points?|miles|avios|rewards?)\b|\b(points?|miles)\b.*\b(lapse|valid|validity)\b/.test(e)) {
   const t = [ [ /\bhdfc\b/, "HDFC" ], [ /\bhsbc\b/, "HSBC" ], [ /\baxis\b|\bedge\b/, "Axis" ], [ /\bamex\b|\bamerican express\b|membership rewards/, "Amex" ], [ /\bicici\b|\btimes black\b/, "ICICI" ], [ /krisflyer|singapore/, "KrisFlyer" ], [ /avios|british airways|qatar|finnair/, "Avios" ], [ /\bjal\b/, "JAL" ], [ /marriott|bonvoy/, "Marriott" ], [ /accor/, "Accor" ] ].filter((([t]) => t.test(e))).map((e => e[1])), a = EXPIRY.filter((([e]) => t.some((t => e.includes(t)))));
   return a.length ? `<p>From the planner's data (checked ${CHKR()}):</p><ul class="ak-l">${a.map((([e, t]) => `<li><span>${l(e)}</span><b>${l(t)}</b></li>`)).join("")}</ul><p class="small" style="margin:8px 0 0">Rules can differ by card variant and change over time. Your statement or the bank's rewards page shows the exact expiry for each batch of points.</p>` : t.length || /\b(sbi|idfc|kotak|indusind|yes|rbl|au|federal|bob|standard chartered)\b/.test(e) ? "<p>I don't have verified expiry rules for that bank's points in the planner. Check the rewards section of your statement or the bank's rewards terms; some banks' points never expire while the card is open, others lapse after 2–3 years.</p>" : `<p>It depends on the bank and card. Which bank or card do you mean? For example "do HDFC points expire?"</p><ul class="ak-l">${EXPIRY.slice(0, 5).map((([e, t]) => `<li><span>${l(e)}</span><b>${l(t)}</b></li>`)).join("")}</ul><p class="small" style="margin:8px 0 0">Planner data, checked ${CHKR()}.</p>`;
  }
  return /^(which|what) cards? should i (get|apply)|^(recommend|suggest) (me )?(a |some )?cards?|^best cards? for me\b|^which cards? (are )?(best|good|right) for me/.test(e) && ls() <= 0 ? `<p>To suggest cards for <b>you</b>, I need roughly what you spend a month (rough is fine). Type it like <b>"20k groceries, 15k Amazon, 5k fuel a month"</b> and I'll show it to you to confirm before saving.</p><p style="margin:8px 0 0">Meanwhile, popular cards on the market (not cards you hold; the bank decides approval):</p><ul class="ak-l">${ra.slice(0, 5).filter((([e]) => u[e])).map((([e, t]) => `<li><span><button class="linkbtn" type="button" data-card="${e}" data-close>${l(u[e].name)}</button><small>${l(t)}</small></span><b>${l(Va(u[e]))}</b></li>`)).join("")}</ul>` : "";
 }
 function lr(e) {
  const t = [ ...e.replace(/rs\.?|inr|₹/g, " ").matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(%|percent|k|thousand|l|lac|lakh|lakhs|cr|crore)?/g) ].map((e => {
   let t = parseFloat(e[1].replace(/,/g, ""));
   const a = e[2] || "";
   return "%" === a || "percent" === a ? {
    pct: t
   } : (/^k|thousand/.test(a) ? t *= 1e3 : /^l/.test(a) ? t *= 1e5 : /^c/.test(a) && (t *= 1e7), 
   {
    v: t
   });
  })), a = t.filter((e => void 0 !== e.pct)).map((e => e.pct)), n = t.filter((e => void 0 !== e.v)).map((e => e.v)), i = /\bgst\b/.test(e);
  if (/\b(forex|markup|mark-up|foreign)\b/.test(e) && a.length && n.length) {
   const e = a[0], t = Math.max(...n), i = t * e / 100, r = .18 * i;
   return `<p>On <b>${s(t)}</b> spent abroad with a <b>${e}%</b> markup:</p><ul class="ak-l"><li><span>Markup (${e}% of ${s(t)})</span><b class="num">${s(i)}</b></li><li><span>GST at 18% on the markup</span><b class="num">${s(r)}</b></li><li><span>Total extra cost</span><b class="num">${s(i + r)}</b></li></ul><p class="small" style="margin:8px 0 0">That is ${(1.18 * e).toFixed(2)}% of the spend. Rewards on foreign spends, if the card gives any, would reduce the net cost.</p>`;
  }
  if (/\b(fee|charge|charges)\b/.test(e) && i && n.length && !a.length && !/\b(month|monthly|spend|spent)\b/.test(e)) {
   const e = n[0], t = .18 * e;
   return `<p><b>${s(e)}</b> fee plus 18% GST of <b>${s(t)}</b> = <b>${s(e + t)}</b> in total.</p>`;
  }
  if (/\b(cashback|back|rewards?)\b/.test(e) && a.length && n.length && (/\b(fee|charge)\b/.test(e) || /\b(cap|capped|limit)\b/.test(e))) {
   // exact sums from the numbers given: the cap limits each period's reward, a monthly spend is annualised before an annual fee
   const cm = e.match(/(?:cap(?:ped)?|limit(?:ed)?)\s*(?:at|of|to)?\s*(?:rs\.?|₹|inr)?\s*([\d,]+(?:\.\d+)?)\s*(k|thousand|l|lakh)?|(?:rs\.?|₹|inr)?\s*([\d,]+(?:\.\d+)?)\s*(k|thousand|l|lakh)?\s*(?:a |per )?(?:monthly |month |quarterly |yearly )?(?:cap|limit)\b/), num = (v, u) => {
    let x = parseFloat(String(v).replace(/,/g, ""));
    return /^k|thousand/.test(u || "") ? x *= 1e3 : /^l/.test(u || "") && (x *= 1e5), x;
   }, cap = cm ? num(cm[1] || cm[3], cm[2] || cm[4]) : 0, rest = n.slice();
   cap && rest.indexOf(cap) >= 0 && rest.splice(rest.indexOf(cap), 1);
   const hasFee = /\b(fee|charge)\b/.test(e), spend = rest.length ? Math.max(...rest) : 0, fee = hasFee && rest.length > 1 ? Math.min(...rest) : 0, mo = /\b(a|per|every) month\b|\bmonthly\b|\bpm\b|\/\s?month|\bmonth\b/.test(e.replace(/monthly (cap|limit)|(cap|limit) (a|per) month/g, "")), raw = spend * a[0] / 100, per = cap ? Math.min(raw, cap) : raw, yr = mo ? 12 * per : per, r = 1.18 * fee;
   if (spend) return `<ul class="ak-l"><li><span>${a[0]}% back on ${s(spend)}${mo ? " a month" : ""}</span><b class="num">${s(raw)}${mo ? " a month" : ""}</b></li>${cap ? `<li><span>Cap of ${s(cap)}${raw > cap ? ", so you get" : " not reached"}</span><b class="num">${s(per)}</b></li>` : ""}${mo && fee ? `<li><span>For a year (× 12)</span><b class="num">${s(yr)}</b></li>` : ""}${fee ? `<li><span>Annual fee ${s(fee)} + 18% GST</span><b class="num">−${s(r)}</b></li><li><span>Net a year</span><b class="num">${s(yr - r)}</b></li>` : ""}</ul><p class="small" style="margin:8px 0 0">Worked out from the numbers you gave${mo && fee ? ", treating the fee as yearly" : ""}. Check the card's own terms for exclusions and how its cap resets.</p>`;
  }
  if (/\b(how many|how much)\b.*\b(points?|miles|rewards?|cashback)\b/.test(e) && n.length) {
   const t = ji(e)[0] || Ii(e) || function(e) {
    const t = " " + Br(e) + " ";
    let a = null, s = 0;
    return p.forEach((e => {
     [ e.short, e.name ].forEach((n => {
      const i = Br(n || "");
      i.length >= 4 && t.includes(" " + i + " ") && i.length > s && (a = e, s = i.length);
     }));
    })), a;
   }(e);
   if (t && !t.directoryOnly) {
    const e = Math.max(...n), a = Object.assign({}, k, {
     spend: Object.assign({}, k.spend, {
      offline: e
     })
    }), i = ENG.catValue(a, "offline", t.id), r = (i.lines || [])[0], c = ENG.pvOf(k, t), d = "cash" === t.cur;
    if (r && r.t) {
     const a = d ? i.val : i.pts || i.val / c;
     return `<p>On <b>${s(e)}</b> of everyday spend (shops and card machines), <b>${l(t.name)}</b> earns about <b>${d ? s(i.val) + " back" : o(Math.round(a)) + " points"}</b>${d ? "" : `, worth about <b>${s(i.val)}</b> at ₹${c.toFixed(2)} a point (your point-value setting)`}. Rule used: ${l(r.t.via)}.</p><p class="small" style="margin:8px 0 0">Other categories can earn more or nothing (fuel, rent, wallets and some bills are often excluded), and monthly caps apply. For a shop or category ask, for example, "best card for Croma 40000".</p>` + vi([ t ]);
    }
   }
  }
  return "";
 }
 function cr(e) {
  const t = [];
  ji(e).forEach((e => {
   e && !t.includes(e) && t.push(e);
  }));
  const a = /\b(i (own|have|hold|use|carry|got)|my)\b/.test(e);
  return t.filter((t => a || Ki(e) === t)).map((e => e.id));
 }
 const dr = e => /\b(purchase|purchasing|buy|buying|bought|order|ordering|one[- ]?time|one[- ]?off|single|once|just this|this time)\b/.test(e), pr = e => /\b(a|per|every|each)\s+(month|year|annum|quarter)\b|\bmonthly\b|\byearly\b|\bannual(ly)?\b|\bmahina|mahine\b|\bp\.?\s?m\b|\/\s?mo(nth)?\b|\bevery month\b|\bregular(ly)?\b/.test(e), ur = e => e.split(/\s+/).filter(Boolean).length;
 // 11 Dec (Ankit): "send me the apply link for X" answers at once with the planner's own Apply button (or how to get it)
 function ap7(t) {
  const intent = /\b(apply|applying|application|sign ?up for|link to (apply|get)|kaise (le|lu|lun|milega|apply)|where (do|can) i get)\b/.test(t), linkAsk = /\b(link|url)\b/.test(t);
  if (!intent && !(linkAsk && di.lastCard)) return "";
  if (/\b(vs|versus|compare|better|which)\b/.test(t)) return "";
  const c = Ii(t.replace(/\b(send|share|give|me|my|the|a|an|for|to|please|pls|plz|apply|applying|application|link|links|url|of|card|cards|credit|online|how|do|can|i|where|get|this|kaise|karu|karna|le|lu|lun|milega|want|need|sign|up)\b/g, " ").replace(/\+/g, " plus "));
  const cc = c || (di.lastCard && (intent || linkAsk) ? u[di.lastCard] : null);
  if (!cc || cc.directoryOnly) return "";
  return apAns(cc);
 }
 function apBox(c) {
  return Ss(c) || ("paused" === c.status ? `<p>${l(c.bank)} is not taking new applications for this card right now.</p>` : /^https:\/\//.test(c.source || "") ? `<p><a class="btn sm ghost" href="${l(c.source)}" target="_blank" rel="noopener noreferrer">${l(c.name)} on ${l(c.bank)}'s site</a></p>` : "");
 }
 function apAns(c) {
  di.ctx = {
   kind: "card",
   card: c.id
  }, di.lastCard = c.id;
  const fee = c.fee ? `${s(c.fee)} + GST a year${c.waiver ? `, waived when you spend ${s(c.waiver)} in a year` : ""}` : "No annual fee";
  const box = apBox(c);
  return `<p><b>${l(c.name)}</b>: ${l(fee)}.${"open" === c.status ? " Open to apply." : ""}</p>` + box;
 }
 function x7(t) {
  if (/\b(eligib\w*|qualify|approv\w*|cibil|credit score)\b/.test(t) && !/\bhow (do|does) (a )?credit scores? work\b/.test(t)) {
   const c = Ii(t.replace(/\b(am i|eligible|eligibility|for|qualify|approved?|approval|cibil|credit score|score|need|do i|what|premium|super premium|a|an|the|good|top|high|i|get|card|cards)\b/g, " "));
   const g = c && "gated" === c.status && GATES[c.gate] ? GATES[c.gate].d : "";
   return `<p><b>Only the bank decides approval.</b> If you answer "Which cards can I get?", the planner checks each bank\'s published income rule and city list. For credit scores it uses a rule of thumb, because banks don\'t publish cut-offs; CIBIL says 750 or more is good. Banks also look at your credit history, existing cards and their own policy.</p>${ENG.hasProf(k.elig) && c ? pfWhy(c) : ""}${c ? `<p>${l(c.name)}: ${"open" === c.status ? "open to apply" : "gated" === c.status ? "invite or criteria" : "paused" === c.status ? "not open to new applicants now" : "check the bank page"}${g ? ". " + l(g) : ""} <span class="small">(planner data, checked ${CHKR()}; confirm with the bank)</span></p>` : ""}<p>For a rough, optional estimate, use <b>Only see cards you can get</b> on Get a card: it asks your income band and banking relationship and marks cards as Likely, Possible or Invite only.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="cards">Open My cards</button></div>`;
  }
  {
   const pm = t.match(/(\d[\d,.]*)\s*(k|lakh|l)?\s+([a-z]+\s+)?(reward |)points?\b/);
   if (pm && /\b(worth|value|valued|how much|cash|rupees?)\b/.test(t)) {
    let N = parseFloat(pm[1].replace(/,/g, "")) * ("k" === pm[2] ? 1e3 : pm[2] ? 1e5 : 1);
    const bank = (t.match(/\b(hdfc|icici|axis|sbi|hsbc|amex|idfc|kotak|indusind|yes|au|rbl|scapia|standard chartered)\b/) || [])[1];
    const curs = Object.keys(REDEEM).filter((e => CUR[e] && (REDEEM[e] || []).length && bank && new RegExp("\\b" + bank, "i").test(CUR[e].label + " " + e)));
    const held = curs.filter((e => k.held.some((t => u[t] && u[t].cur === e))));
    const use = (held.length ? held : curs).slice(0, 2);
    if (N > 0 && use.length) return `<p>What <b>${o(N)}</b> ${l(bank.toUpperCase())} points are worth depends on the card and how you use them. They are not the same as ₹${o(N)} cash:</p>${use.map((e => `<p style="margin:8px 0 2px"><b>${l(CUR[e].who || CUR[e].label)}</b></p><ul class="ak-l">${(REDEEM[e] || []).filter((e => +e[2] > 0)).slice(0, 6).map((e => `<li><span>${l(e[0])}${e[1] ? " (" + l(e[1]) + ")" : ""}</span><b class="num">₹${o(Math.round(N * +e[2]))}</b></li>`)).join("")}</ul>`)).join("")}<p class="small" style="margin:8px 0 0">Values per point from the planner's data, checked ${CHKR()}. Airline and hotel values assume a good award seat or room is available; cash-like options are the safe floor. Transfers to airlines and hotels usually cannot be undone, so check award availability first.</p>`;
   }
  }
  if (/\b(flights?|hotels?|book\w*)\b/.test(t) && /\b(direct(ly)?|airline'?s? (own )?(site|website|app)|portal|smartbuy|ishop|travel edge)\b/.test(t) && /\b(better|or|vs|versus|should)\b/.test(t) && !(ri(t) > 0)) return `<p><b>It depends on the card.</b> Bank portals (HDFC SmartBuy, ICICI iShop, Axis Travel EDGE and others) usually give extra points, often 3X to 10X inside a monthly cap. The airline's or hotel's own site often has a lower or more flexible fare and earns your card's normal rate plus the airline's or hotel's own points.</p><p>Compare the final price on both, after convenience fees. If the portal fare is higher by more than the extra rewards, book direct.</p><p>Tell me the card and the fare for a worked answer, for example:</p><div class="chips" style="margin-top:8px">${ir("Best card for MakeMyTrip 20000", "₹20,000 flight on MakeMyTrip")}${ir("Best card for Air India 20000", "₹20,000 on Air India")}</div>`;

  return "";
 }
 function hr(e) {
  const r = hr0(e), t = String(e).toLowerCase();
  return r && /\b(cap|limit)\b/.test(t) && /\b(used|already|exhausted|over|crossed|hit|part)\b/.test(t) && /purchase at|At <b>/.test(r) ? '<p class="small" style="margin:0 0 8px"><b>You said part of a monthly cap is already used.</b> The figures below assume the full cap is free this month. Only the room left in the cap earns the bonus; the rest earns the card\'s normal rate. Tell me how much is left for an exact figure.</p>' + r : r;
 }
 function hr0(e) {
  const t = String(e), a = t.toLowerCase().trim().replace(/\bis (the )?best\b/g, "best"), n = di.ctx || (di.ctx = {});
  if (n.local = /\b(kirana|local (shop|store|grocer\w*)|neighbou?rhood (shop|store)|small shops?)\b/.test(a), 
  Ai(t)) return "<p>Please don't share card numbers, OTPs, CVVs or PINs, here or with anyone who asks. I never need them, and I have not kept or sent what you typed.</p><p>If someone has your OTP or card details, call the number on the back of your card to block it, and report fraud at <b>cybercrime.gov.in</b> or the helpline <b>1930</b>.</p>";
  if (/^(hi+|hey+|hello+|namaste|yo|hola|good (morning|evening|afternoon))\b[\s!.?]*$/.test(a)) return `<p>Hi! I'm ${ci}. I work out answers from this planner's own card data.</p>` + ki;
  {
   const e = or(a);
   if (e) return e;
  }
  {
   const e = x7(a);
   if (e) return e;
  }
  {
   const e = ap7(a);
   if (e) return e;
  }
  {
   const e = lr(a);
   if (e) return e;
  }
  if (/^(what'?s|what is|anything|whats) (due|coming up)\b|\b(my|any|upcoming) (bills?|fees?|payments?|dues)\b|\bwhat (do i|i) (need to |have to )?pay\b|\b(bills?|fees?|payments?) due (this|next|soon|today)\b|\bexpiring (soon|this)\b|^remind me\b/.test(a)) return Ui();
  if ("cat" === n.kind && h[n.cat] && n.amt && (dr(a) || pr(a) || /not monthly/.test(a)) && !Vi(a) && ur(a) <= 14) {
   const e = dr(a) || /not monthly/.test(a), t = ri(a) || n.amt;
   return n.amt = t, n.once = e, Ni(n.cat, t, {
    once: e
   });
  }
  const i = Wi.test(a), r0 = li(e), r = r0.filter((e => e.m >= 300)), o = ri(a), c = a.split(/\s+/).length, d = a.split(/[\n;,]+|\band\b|\bplus\b|\baur\b/).filter((e => ri(e))).length;
  if (1 === r.length && 1 === d && r[0].key && Or[r[0].key] && !/\b(a|per|every|each)\s+(month|year|quarter)|monthly|yearly|annual|mahina|mahine|spend|spent|kharch/.test(a) && c <= 6 && !cr(a).length) return n.kind = "mer", 
  n.mer = r[0].key, n.amt = o, wi(Or[r[0].key], o);
  if (r.length && r.length >= d && !/\?/.test(a) && !/\b(which|what|best|how|kaunsa|konsa|should)\b/.test(a)) return n.kind = "spends", 
  hi(r, r0.miss);
  if (/\b(each|every)\b.*\b(spend|spends|expense|expenses|category|categories|these|them|of these)\b|\bcard for each\b|\btag(ged|ging)?\b.*\bcards?\b|\b(which|what) (expense|expenses|spend|spends)\b.*\b(which|what) cards?\b|\bwhich card for what\b|\bwhich card (to use )?where\b/.test(a)) return Hi();
  {
   const e = a.match(/^(?:please\s+)?(?:add|include|put)\s+(.+?)\s+(?:to|in|into)\s+my\s+(?:cards?|wallet)\b|^i (?:got|have got|just got|received)\s+(?:a |an |the |my )?(?:new )?(.+?)(?:,|\.|$| card\b)|^(?:remove|delete|drop)\s+(.+?)\s+from\s+my\s+(?:cards?|wallet)\b|^i (?:closed|cancelled|canceled)\s+(?:my )?(.+?)(?:,|\.|$| card\b)/);
   if (e) {
    const t = e[1] || e[2], s = e[3] || e[4], n = String(t || s).split(/,|\band\b/).map((e => e.trim())).filter(Boolean), i = t ? Xi(n, []) : Xi([], n);
    if (!i.error || ji(a).length) return i.html;
   }
  }
  if (/^(list|show|what are) (all )?my cards|^how many cards (do i|i) (have|hold)|^which cards do i (have|hold)/.test(a)) {
   const e = Bi();
   return e.length ? `<p>You hold <b>${e.length}</b> card${1 === e.length ? "" : "s"} in the planner:</p><ul class="ak-l">${e.map((e => `<li><span>${l(u[e].name)}</span><b class="num">${u[e].fee ? s(u[e].fee) + "/yr" : "Free"}</b></li>`)).join("")}</ul>` : '<p>You haven\'t added any cards yet. Tell me "add Infinia and Amazon Pay ICICI to my cards".</p>';
  }
  {
   const e = /\b(savvy|transfer[- ]savvy)\b/.test(a) ? "savvy" : /\bsimple point\b|\bpoint values? (to )?simple\b/.test(a) ? "simple" : "", t = /\bexpert (mode|view)\b/.test(a) ? "expert" : /\b(simple|easy) (mode|view)\b/.test(a) ? "easy" : "", s = /\bdark (mode|theme)\b/.test(a) ? "dark" : /\blight (mode|theme)\b/.test(a) ? "light" : "";
   if (t && !e && !s) return '<p>There is no separate expert mode any more: every page shows all the options, best value first. To value points at airline and hotel transfers, say "set point values to savvy".</p>';
   if ((e || s) && /\b(switch|change|set|turn|use|make|enable|go to|put)\b/.test(a)) return er({
    point_values: e,
    theme: s
   }).html;
  }
  {
   const e = a.match(/\b(statement|bill|billing)\b[^\d]{0,20}(\d{1,2})\b|\bdue\b[^\d]{0,12}(\d{1,2})\b/), t = e && Ii(a.replace(/\b(statement|bill|billing|due|date|dates|day|on|the|is|and|fee|month|last|digits?|my|card|generated|every)\b|\d+(st|nd|rd|th)?|[,.]/g, " "));
   if (e && t && !/\?|when|what|which/.test(a)) {
    const e = (a.match(/\b(?:statement|bill|billing)\b[^\d]{0,20}(\d{1,2})\b/) || [])[1], s = (a.match(/\bdue\b[^\d]{0,12}(\d{1,2})\b/) || [])[1];
    return tr({
     card: t.name,
     statement_day: e,
     due_day: s
    }).html;
   }
  }
  const p = /\b(how|where|can i|do you|what (is|are|does)|is my|who)\b/.test(a) && !Vi(a) ? function(e) {
   const t = Ji.find((t => t[0].test(e)));
   if (!t) return "";
   const a = "settings" === t[3] ? '<button class="chip" type="button" data-settings data-close>Open Settings</button>' : t[3] ? `<button class="chip" type="button" data-go="${t[3]}"${t[4] ? ` data-gosub="${t[4]}"` : ""} data-close>Open ${l(t[1])}</button>` : "";
   return `<p>${l(t[2])}</p>${a ? `<div class="chips" style="margin-top:8px">${a}</div>` : ""}`;
  }(a) : "";
  if (p) return p;
  if (/\b(reset|clear)\b.*\bspends?\b|\bspends? to (zero|0)\b/.test(a)) return di.pend = Object.fromEntries(CATS.map((e => [ e.id, 0 ]))), 
  '<p>This sets every spend to ₹0. You can type new spends afterwards.</p><div class="chips" style="margin-top:8px"><button class="btn sm" type="button" data-ask-apply="add">Set all spends to ₹0</button></div>';
  {
   const e = a.match(/\b(remove|delete|drop)\b\s+(?:my\s+)?(.+?)\s+(?:from|in)\s+my\s+spends?\b/), t = e && _i(e[2]);
   if (t && h[t]) return di.pend = {
    [t]: 0
   }, `<p>Remove <b>${l(h[t].name)}</b> (${s(fe(t))} a month) from your spends?</p><div class="chips" style="margin-top:8px"><button class="btn sm" type="button" data-ask-apply="add">Remove it</button></div>`;
  }
  const m = a.replace(/['’]s\b/g, "").replace(/[₹\d,.]+\s*(k|l|lac|lakh|lakhs|cr|crore|thousand)?\b/g, " ").replace(/\b(what|if|it|it's|its|is|about|and|how|for|instead|rs|inr|a|per|month|monthly|then|ok|okay|so|now|make|say|of|the|spend|spending|pay|paying|i|me|my)\b|[?!.,]/g, " ").trim();
  if (!Vi(a) && o >= 500 && c <= 7 && !r.length && !Ki(a) && !m) {
   if ("mer" === n.kind && Or[n.mer]) return n.amt = o, wi(Or[n.mer], o);
   if ("cat" === n.kind && h[n.cat]) return Ni(n.cat, o);
  }
  {
   const e = cr(a);
   if (e.length) {
    const t = function(e, t) {
     let a = " " + e + " ";
     return t.forEach((e => {
      const t = u[e];
      if (!t) return;
      const s = new Set(Br(t.name + " " + (t.short || "")).split(" ").filter((e => e.length >= 2))), n = a.split(/(\s+)/);
      let i = null;
      for (let e = 0; e < n.length; e++) {
       let t = e, a = 0;
       for (;t < n.length && (/^\s+$/.test(n[t]) || s.has(Br(n[t]))); ) /^\s+$/.test(n[t]) || a++, 
       t++;
       a >= 2 && (!i || a > i.n) && (i = {
        i: e,
        j: t,
        n: a
       });
      }
      i && (n.splice(i.i, i.j - i.i, " "), a = n.join(""));
      for (const t in Ei) Ei[t] === e && (a = a.replace(new RegExp("\\b" + t.replace(/[+]/g, "\\+") + "\\b"), " "));
     })), a.replace(/\s+/g, " ").trim();
    }(a, e), s = Vi(t);
    if (s && /\b(best|which|what|use|pay|card for|for a|for my)\b/.test(a)) {
     const i = ri(t) || ri(a);
     return n.kind = "mer", n.mer = s[0], n.amt = i, n.extra = e, wi(s, i || 0, {
      extra: e
     });
    }
   }
  }
  if (i && !/\b(best|which) (credit )?cards?\b/.test(a)) return "";
  const b = function(m) {
   if (!m) return m;
   const hits = ii.map((([e, t]) => {
    const s = e.exec(a);
    return s ? [ s.index, t ] : null;
   })).filter(Boolean).sort(((e, t) => e[0] - t[0]));
   return hits.length > 1 && hits.some((e => e[1] === m[3])) && hits[0][1] !== m[3] ? null : m;
  }(Vi(a)), f = Ki(a), v = /\b(best|which|what|where|use|pay|swipe|kaunsa|konsa|card for|card on)\b/.test(a);
  if (b && !f && r.length <= 1 && (v || /^(and|what about|how about|for)\b/.test(a) || o && c <= 4)) return n.kind = "mer", 
  n.mer = b[0], n.amt = o || (/^(and|what about|how about|for|instead)\b/.test(a) || /\binstead\b/.test(a) ? n.amt : 0) || 0, 
  wi(b, n.amt, {
   extra: n.extra
  });
  if (f && /\b(tell me about|details|benefits|perks|review)\b/.test(a)) return n.kind = "card", 
  n.card = f.id, Gi(f);
  if (/\b(each|every)\b.*\b(spend|spends|expense|expenses|category|categories|these|them|of these)\b|\bcard for each\b|\btag(ged|ging)?\b.*\bcards?\b|\b(which|what) (expense|expenses|spend|spends)\b.*\b(which|what) cards?\b|\bwhich card for what\b|\bwhich card (to use )?where\b/.test(a)) return Hi();
  if (/\bhow good is my wallet\b|\bwallet score\b|\bhow (much )?am i (losing|missing)\b/.test(a)) return zi();
  if (/\b(best|which|good|kaunsa|konsa)\b.*\bcards?\b.*\b(for|on)\b|\bcards? (for|on)\b|\bke liye\b|\bbest (for|on)\b/.test(a) && !f && r.length <= 1) {
   const e = 1 === r.length ? r[0].cat : _i(a.replace(/\b(card|cards|best|which|good)\b/g, " "));
   if (e && h[e]) {
    n.kind = "cat", n.cat = e;
    const t = cr(a), i = o || r[0] && r[0].m || 0;
    if (!i) {
     const a = Math.round(fe(e));
     return a > 0 ? (n.amt = a, Ni(e, a, {
      saved: !0,
      extra: t
     })) : (n.amt = 0, Ni(e, 0, {
      extra: t
     }));
    }
    if (n.amt = i, dr(a)) return n.once = !0, Ni(e, i, {
     once: !0,
     extra: t
    });
    if (pr(a)) return n.once = !1, Ni(e, r[0] ? r[0].m : i, {
     extra: t
    });
    const c = {
     grocery: "groceries",
     upi: "UPI",
     insurance: "insurance",
     utilities: "bills"
    }[e] || h[e].name.toLowerCase();
    return `<p>Is <b>${s(i)}</b> a one-time purchase, or what you spend on ${l(c)} every month? Monthly reward caps make the answer different.</p><div class="chips" style="margin-top:8px">${ir(s(i) + " one-time " + c + " purchase", "One-time purchase")}${ir(s(i) + " a month on " + c, "Every month")}</div>`;
   }
  }
  return /^(which|what|best|recommend|suggest|good)\b.*\bcards?\b.*\b(for me|should i (get|apply)|to get|to apply|apply for)\b|^(which|what) cards? (best|good|right) for me|^recommend (me )?(a |some )?cards?|^best cards? for me\b|^which card should i get/.test(a) && !Yi.test(a) && r.length <= 1 ? bi(!1) : "";
 }
 function mr(e) {
  const t = String(e).toLowerCase();
  {
   const e = or(t);
   if (e) return e;
  }
  if (/^(what'?s|what is|anything) (due|coming up)\b|\b(my|upcoming) (bills?|dues|reminders?|alerts?)\b/.test(t)) return Ui();
  const a = hr(e);
  if (a) return a;
  const s0 = li(e), s = s0.filter((e => e.m >= 300)), n = Vi(t);
  if (n) return wi(n, ri(t) || 0);
  const i = Ii(t);
  if (i) return Gi(i);
  const r = _i(t);
  if (!r && !s.length && ri(t) > 0 && /\b(purchase|buy|buying|spend|spending|pay|paying|use)\b/.test(t)) {
   const v = "₹" + o(ri(t));
   return `<p>Where are you paying the <b>${v}</b>? The best card depends on the shop or type of purchase.</p><div class="chips" style="margin-top:8px">${[ "Amazon", "Flipkart", "Croma", "Tanishq", "MakeMyTrip", "Swiggy" ].map((e => ir("Best card for " + v + " at " + e, e))).join("")}</div><p class="small" style="margin:8px 0 0">Or type the shop name, for example "${v} at Reliance Digital".</p>`;
  }
  if (r && /\b(best|which|card)\b/.test(t) && ri(t) > 0 && dr(t)) return Ni(r, ri(t), {
   once: !0
  });
  if (r && /\b(best|which|card)\b/.test(t) && ri(t) > 0 && !pr(t)) {
   const v = "₹" + o(ri(t)), c = {
    grocery: "groceries",
    upi: "UPI",
    insurance: "insurance",
    utilities: "bills"
   }[r] || h[r].name.toLowerCase();
   return `<p>Is <b>${v}</b> a one-time payment, or what you spend on ${l(c)} every month? Monthly reward caps make the answer different.</p><div class="chips" style="margin-top:8px">${ir("Best card for a one-time " + v + " " + c + " payment", "One-time payment")}${ir("Best card for " + v + " a month on " + c, "Every month")}</div>`;
  }
  return r && /\b(best|which|card)\b/.test(t) ? Ni(r, ri(t) || Math.round(fe(r)) || 0, {
   saved: !ri(t) && fe(r) > 0
  }) : s.length ? hi(s, s0.miss) : /\b(get|add|apply|new card|better card|recommend|upgrade|swap|good|earn)\b/.test(t) ? bi(!1) : /\b(point|redeem|transfer|miles|lounge)/.test(t) ? '<p>Your points and how to use them are under Use my points.</p><div class="chips" style="margin-top:8px"><button class="chip" type="button" data-go="travel" data-gosub="points" data-close>My points</button><button class="chip" type="button" data-go="travel" data-gosub="guide" data-close>Ways to use points</button></div>' : "<p>I'm not sure I understood that.</p>" + rr();
 }
 // X10 (13 Dec): kill switches. assist.json's "off" list ("rupi", "fares", "apply") is read once a visit, with no cache,
 // so one edited file turns a feature off for everyone within a minute of the deploy.
 window.VM_OFF = new Set;
 const vmFlags = () => vmFlags.p || (vmFlags.p = fetch("assist.json", { cache: "no-store" }).then((e => e.ok ? e.json() : null)).then((e => (e && Array.isArray(e.off) && e.off.forEach((x => window.VM_OFF.add(String(x)))), document.documentElement.classList.toggle("vm-norupi", window.VM_OFF.has("rupi")), e))).catch((() => null)));
 setTimeout(vmFlags, 1200);
 // V7 (13 Dec): from 1100 px wide, a side panel beside every tab except Home keeps your cards and totals in view
 const vmSideH = () => {
  const e = k.held.filter((x => u[x] && !u[x].directoryOnly));
  // 15 Dec (Google AI audit #11): the example banner already says "example"; the side panel just lists its cards
  if (!e.length) return `<p class="h3">Your cards</p><p class="small">Add the cards you hold and every tab shows which one to use.</p><button class="btn sm" type="button" data-go="cards">Add my cards</button>`;
  const cur = V && V.current ? V.current.net : 0, n = Kt();
  return `<p class="h3">${k.sample ? "Example cards" : "Your cards"}</p><ul class="vs-l">${e.map((x => `<li><button class="cardln" type="button" data-card="${x}">${l(u[x].short || u[x].name)}</button></li>`)).join("")}</ul>${cur ? `<p class="vs-k">They earn</p><p class="vs-v num">${s(cur)}<small> a year after fees</small></p>` : ""}${n && n.gap > 500 ? `<p class="vs-k">A better set adds</p><p class="vs-v vs-good num">+${s(n.gap)}<small> a year</small></p><button class="btn sm ghost" type="button" data-go="plan" data-gosub="build">See which cards</button>` : ""}<p class="vs-ed"><button class="linkbtn" type="button" data-go="cards">Edit my cards</button></p>`;
 };
 (() => {
  const mq = matchMedia("(min-width:1100px)");
  let side = null, last = "", q = 0;
  // tabs with a Sections column carry the panel under their sections; the others get it as a second column
  const draw = () => {
   if (q = 0, !side) return;
   const m = document.getElementById("main"), v = m && m.querySelector(".view:not([hidden])"), nav0 = v && "v-home" !== v.id ? v.querySelector("nav.sidenav") : null, nav = nav0 && "none" !== getComputedStyle(nav0).display ? nav0 : null, home = !v || "v-home" === v.id;
   nav ? side.parentElement !== nav && nav.appendChild(side) : side.parentElement !== m && m.appendChild(side);
   document.documentElement.classList.toggle("vm-side-col", !nav && !home), side.hidden = home;
   const h = vmSideH();
   h !== last && (side.innerHTML = last = h);
  }, soon = () => { q || (q = requestAnimationFrame(draw)); };
  const on = () => {
   const m = document.getElementById("main");
   if (!m) return;
   if (mq.matches && !side) side = document.createElement("aside"), side.id = "vmSide", side.className = "vm-side", side.setAttribute("aria-label", "Your cards and totals"), m.appendChild(side), soon();
   else !mq.matches && side && (side.remove(), side = null, last = "", document.documentElement.classList.remove("vm-side-col"));
  };
  setTimeout((() => {
   on(), mq.addEventListener && mq.addEventListener("change", on);
   const m = document.getElementById("main");
   m && new MutationObserver((r => { r.some((x => !side || !side.contains(x.target))) && soon(); })).observe(m, { childList: !0, subtree: !0, attributes: !0, attributeFilter: [ "hidden" ] });
   window.addEventListener("hashchange", soon);
  }), 0);
 })();
 async function br() {
  if (null !== di.ai) return di.ai;
  di.ai = !1;
  if (await vmFlags(), window.VM_OFF.has("rupi")) return di.ai;
  try {
   const e = await fetch("assist.json", {
    cache: "no-store"
   });
   if (e.ok) {
    const t = await e.json();
    t && /^https:\/\/(vybemoney\.co\.in|vybe-your-financial-flow\.lovable\.app|[a-z0-9]{20}\.supabase\.co)\//.test(t.url || "") && (di.ai = {
     url: t.url,
     provider: String(t.provider || "an AI provider").slice(0, 40),
     trains: !!t.trains
    });
   }
  } catch (e) {}
  return di.ai;
 }
 function fr(e, t) {
  if (t = t || {}, "get_profile" === e) {
   const e = {};
   return CATS.forEach((t => {
    fe(t.id) > 0 && (e[t.id] = Math.round(fe(t.id)));
   })), {
    monthly_spends: e,
    total_per_month: Math.round(ls()),
    cards_held: k.held.map((e => u[e] && u[e].name)).filter(Boolean),
    point_values: k.val,
    current_net_per_year: V && V.current ? Math.round(V.current.net) : null
   };
  }
  if ("propose_spends" === e) {
   const e = (t.items || []).filter((e => h[e.category] && +e.monthly_amount > 0)).map((e => ({
    cat: e.category,
    m: Math.min(b, Math.round(+e.monthly_amount))
   })));
   return e.length ? (ui("bot", hi(e)), {
    shown: !0,
    note: "Shown to the user with Add and Replace buttons; they decide."
   }) : {
    shown: !1,
    error: "No valid items. Use category ids from the list."
   };
  }
  if ("recommend_cards" === e) return ls() <= 0 ? {
   error: 'The visitor has not entered any spends. Ask for rough monthly spends first (for example "25k groceries, 10k Swiggy, 5k fuel").'
  } : V ? {
   best_set: V.best.cards.map((e => e.name)),
   best_net_per_year: Math.round(V.best.net),
   current_net_per_year: V.current ? Math.round(V.current.net) : null,
   worth_adding: (V.adds || []).slice(0, 5).map((e => ({
    card: e.c.name,
    gain_per_year: Math.round(e.n),
    annual_fee: e.c.fee || 0,
    best_for: e.fills ? e.fills.cat.name : "",
    open_to_apply: "open" === e.c.status
   })))
  } : {
   error: "still computing"
  };
  if ("best_for_merchant" === e) {
   const e = Vi(t.merchant || "") || Fr(t.merchant || "")[0], a = Math.min(b, Math.round(+t.amount || 0));
   if (!e) {
    const e = _i(t.merchant || "");
    return e ? fr("best_for_category", {
     category: e,
     monthly_amount: a
    }) : {
     error: "Merchant not in the list",
     try_category_ids: CATS.map((e => e.id))
    };
   }
   if (!a) {
    const t = Bi().map((e => u[e])), a = Ur(e, e[3], 1e4, t.length ? t : CARDS.filter((e => "open" === e.status && ENG.eligible(k, e)))).slice(0, 4);
    return di.ctx = {
     kind: "mer",
     mer: e[0],
     amt: 0
    }, {
     merchant: e[1],
     need_amount: "The visitor gave no amount. Ask how much the purchase is; do not assume one.",
     cards_saved: t.length,
     using: t.length ? "cards in the visitor's wallet" : "market options (the visitor has no cards saved; not cards they hold, approval is up to the bank)",
     return_percent_before_caps: a.map((t => ({
      route: Xr(t, e),
      card: "icash" === t.kind ? "ICICI NetBanking" : t.c.name,
      percent: +(t.val / 100).toFixed(1)
     }))),
     data_checked: fi
    };
   }
   di.ctx = {
    kind: "mer",
    mer: e[0],
    amt: a
   };
   const s = Bi().map((e => u[e])), n = Ur(e, e[3], a, s.length ? s : CARDS.filter((e => "open" === e.status && ENG.eligible(k, e)))).slice(0, 4), i = s.length ? Ur(e, e[3], a, CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e))))[0] : null, r = VOUCHER_AT[e[0]] || {};
   return {
    merchant: e[1],
    amount: a,
    data_checked: fi + "; confirm current terms with the bank",
    using: s.length ? "cards in the visitor's wallet" : "market options (the visitor has no cards saved; not cards they hold, approval is up to the bank)",
    options: n.map((t => ({
     route: Xr(t, e),
     card: "icash" === t.kind ? "ICICI NetBanking" : t.c.name,
     value_rupees: Math.round(t.val),
     percent: +(t.val / a * 100).toFixed(1),
     how: t.x.lines[0] ? Qr(t, e) : ""
    }))),
    steps_for_best: n[0] ? xi(Zr(n[0], e, a)) : "",
    voucher_monthly_limits: {
     smartbuy: r.sb && r.sb.lim ? "₹" + o(r.sb.lim) : null,
     ishop: r.is ? "available" : null,
     amex_shopwise: r.sw ? "available" : null,
     woohoo_discount: r.wh ? r.wh + "%" : null
    },
    better_card_you_dont_hold: i && n[0] && i.val > n[0].val + 50 ? {
     card: i.c.name,
     value_rupees: Math.round(i.val),
     route: Xr(i, e)
    } : null
   };
  }
  if ("best_for_category" === e) {
   const e = h[t.category] ? t.category : _i(t.category || "");
   if (!e) return {
    error: "Unknown category",
    category_ids: CATS.map((e => e.id))
   };
   const a = Math.round(+t.monthly_amount || 0), s = Math.round(fe(e)), n = Math.min(b, a || s || 0);
   if (!n) {
    const t = Pi(e, 1e4);
    di.ctx = {
     kind: "cat",
     cat: e
    };
    const a = e => ({
     card: e.c.name,
     percent_before_caps: +(e.v / 100).toFixed(1),
     how: e.via
    });
    return {
     category: h[e].name,
     need_amount: "No amount given and none saved. Ask the visitor how much they spend on this a month (or whether it is a one-time purchase); do not assume an amount.",
     with_your_cards: t.mine.slice(0, 3).map(a),
     market_options_not_held: t.mkt.map(a),
     data_checked: fi
    };
   }
   const {mine: i, mkt: r} = Pi(e, n);
   di.ctx = {
    kind: "cat",
    cat: e,
    amt: n
   };
   const o = e => ({
    card: e.c.name,
    value_per_month: Math.round(e.v),
    percent: +(e.v / n * 100).toFixed(1),
    how: e.via,
    annual_fee: e.c.fee || 0
   });
   return {
    category: h[e].name,
    monthly_amount: n,
    amount_source: a ? "given by the visitor" : "the visitor's saved monthly spend",
    with_your_cards: i.slice(0, 3).map(o),
    market_options_not_held: r.map(o),
    note: "Values are after any platform or surcharge fee the planner knows of. Monthly caps applied. If the visitor meant a one-time purchase, say so.",
    data_checked: fi + "; confirm current terms with the bank"
   };
  }
  if ("card_info" === e) {
   const e = Ii(t.card || "");
   return e ? (di.ctx = {
    kind: "card",
    card: e.id
   }, di.lastCard = e.id, Oi(e)) : {
    error: "Card not found. Ask the visitor for the exact card name."
   };
  }
  if ("compare_cards" === e) {
   const e = (Array.isArray(t.cards) ? t.cards : String(t.cards || "").split(/,|vs/)).map((e => Ii(String(e)))).filter(Boolean).filter(((e, t, a) => a.indexOf(e) === t)).slice(0, 3);
   if (e.length < 2) return {
    error: "Need two or three card names I can recognise.",
    found: e.map((e => e.name))
   };
   const a = e.map((e => Oi(e, !0))), s = a.map((e => e.yearly_value_on_your_spends_alone_after_fee));
   return {
    cards: a,
    winner_on_your_spends: s.every((e => "number" == typeof e)) ? e[s.indexOf(Math.max(...s))].name : "Needs the visitor's spends to decide"
   };
  }
  if ("update_wallet" === e) {
   const e = Xi(t.add || [], t.remove || []);
   return ui("bot", e.html), e.error ? {
    shown: !0,
    result: xi(e.html)
   } : {
    shown: !0,
    note: "A Confirm button is shown; nothing changes until the visitor taps it. Do not say it is done."
   };
  }
  if ("update_settings" === e) {
   const e = er(t);
   return ui("bot", e.html), {
    shown: !0,
    note: e.error ? xi(e.html) : "A Confirm button is shown; nothing changes until the visitor taps it."
   };
  }
  if ("save_bill_dates" === e) {
   const e = tr(t);
   return ui("bot", e.html), {
    shown: !0,
    note: e.error ? xi(e.html) : "A Save button is shown; nothing is saved until the visitor taps it."
   };
  }
  if ("save_voucher" === e) {
   const e = function(e) {
    const t = String(e.item || "").slice(0, 80).trim(), a = /^\d{4}-\d{2}-\d{2}$/.test(e.expiry || "") ? e.expiry : "";
    if (!t) return {
     error: !0,
     html: '<p>What is the voucher, and when does it expire? For example "Taj ₹5,000 voucher expires 31 March 2027".</p>'
    };
    const n = [ "Voucher", "Free night", "Points", "Buy one get one", "Other" ].find((t => t.toLowerCase() === String(e.type || "").toLowerCase())) || (/night/i.test(t) ? "Free night" : "Voucher"), i = Ii(String(e.card || "")), r = Math.max(0, Math.min(1e8, Math.round(+e.value || 0)));
    return {
     html: Zi({
      kind: "voucher",
      v: {
       item: t,
       exp: a,
       type: n,
       card: i ? i.name : String(e.card || "").slice(0, 40),
       val: r
      },
      ok: "Save to tracker",
      text: `Save <b>${l(t)}</b>${r ? ` (${s(r)})` : ""}${i ? ` from ${l(i.short)}` : ""}${a ? `, expiring ${l(new Date(a + "T00:00:00").toLocaleDateString("en-IN", {
       day: "numeric",
       month: "short",
       year: "numeric"
      }))}` : ", no expiry date"}?`
     })
    };
   }(t);
   return ui("bot", e.html), {
    shown: !0,
    note: e.error ? xi(e.html) : "A Save button is shown; nothing is saved until the visitor taps it."
   };
  }
  if ("get_tracker" === e) return {
   bills: On().map((e => {
    const t = k.bills[e.id] || {}, a = Gn(e.id);
    return {
     card: e.name,
     statement_day: t.st || null,
     due_day: t.due || null,
     next_due: a.due ? Hn(a.due) : null,
     paid_this_cycle: !!a.paid,
     annual_fee_month: t.fm ? Qi[t.fm - 1] : null
    };
   })),
   vouchers: (k.vouch || []).filter((e => !e.used)).map((e => ({
    item: e.item,
    type: e.type,
    card: e.card,
    value: e.val || null,
    expires: e.exp || null
   }))),
   alerts: Vn().slice(0, 8).map((e => ({
    title: e.title,
    in_days: e.days
   })))
  };
  if ("get_settings" === e) return ar();
  if ("site_help" === e) {
   const e = Ji.find((e => e[0].test(String(t.question || "").toLowerCase())));
   return e ? {
    section: e[1],
    answer: e[2]
   } : {
    sections: Ji.map((e => e[1] + ": " + e[2]))
   };
  }
  if ("card_changes" === e) {
   const e = Br(t.bank || ""), a = new Set(Bi().map((e => u[e].bank))), s = CHANGES.filter((t => e ? Br(t.bank).includes(e) || e.includes(Br(t.bank)) : !a.size || a.has(t.bank))).slice().sort(((e, t) => t.d.localeCompare(e.d))).slice(0, 10);
   return {
    for: e || (a.size ? "the visitor's banks: " + [ ...a ].join(", ") : "all banks"),
    changes: s.map((e => ({
     date: e.d,
     bank: e.bank,
     change: e.t
    }))),
    where_on_site: 'Home shows a "changes for your banks" box when there are changes for banks the visitor holds.'
   };
  }
  if ("card_for_each_spend" === e) {
   const e = Di();
   return e ? {
    using: e.useHeld ? "the cards the visitor holds" : "the best set of cards they could get (they hold none)",
    plan: e.rows.map((({k: e, id: t, v: a, via: s}) => ({
     category: e.name,
     monthly_spend: Math.round(fe(e.id)),
     card: t && u[t] ? u[t].name : "none earns",
     how: s,
     value_per_year: Math.round(12 * a)
    })))
   } : {
    error: "The visitor has not entered any spends."
   };
  }
  if ("find_cards" === e) return function(e, t, a, s) {
   const n = (ll.find((t => t[0] === Fi[e])) || [])[2];
   let i = CARDS.filter((e => "paused" !== e.status && "closed" !== e.status && (!n || n(e)) && (null == t || (e.fee || 0) <= t) && (!a || Br(e.bank).includes(Br(a)))));
   const r = ls() > 0 ? k : Object.assign({}, k, {
    spend: Object.assign({}, PRESETS.young.s)
   }), l = ENG.scorer(r, ls() > 0 && V ? V.M : void 0);
   return i = i.map((e => ({
    c: e,
    v: l([ e.id ])
   }))).sort(((e, t) => t.v - e.v)).slice(0, s || 6), {
    ranked_on: ls() > 0 ? "your spends" : "a typical ₹85k-a-month spender (the visitor has not entered spends)",
    cards: i.map((({c: e, v: t}) => ({
     name: e.name,
     annual_fee: e.fee ? `₹${o(e.fee)}` : "Lifetime free",
     yearly_value_after_fee: Math.round(t),
     forex_markup: null != e.fx ? e.fx + "%" : "",
     lounge: ol[e.id] ? ol[e.id].dom + " domestic, " + ol[e.id].intl + " international" : "none",
     open_to_apply: "open" === e.status,
     best_for: Ri(e, 2).map((e => `${e.category} ${e.return_percent}%`)).join("; ")
    })))
   };
  }(t.need, null == t.max_annual_fee ? null : +t.max_annual_fee, t.bank, Math.min(8, +t.limit || 6));
  if ("wallet_report" === e) {
   if (!k.held.length) return {
    error: "The visitor has not added the cards they hold."
   };
   const e = Kt();
   if (!e) return {
    error: "Needs the visitor's spends first."
   };
   const t = Bi(), a = Li(), s = a(t);
   return {
    score_percent: e.pct,
    current_net_per_year: Math.round(e.cur),
    best_possible_net_per_year: Math.round(e.best),
    best_set: e.cards.map((e => e.name)),
    gap_per_year: Math.round(e.gap),
    note_on_each_card_adds: "Each figure is what the wallet would lose without that card (its extra value over the others). They do not add up to current_net_per_year; never present them as a breakdown of the total.",
    each_card_adds_per_year_after_fee: t.map((e => ({
     card: u[e].name,
     adds: Math.round(s - a(t.filter((t => t !== e)))),
     annual_fee: u[e].fee || 0
    }))),
    top_move: V.opts && V.opts.moves && V.opts.moves[0] ? {
     action: "swap" === V.opts.moves[0].kind ? `swap ${V.opts.moves[0].h.name} for ${V.opts.moves[0].c.name}` : `add ${V.opts.moves[0].c.name}`,
     gain_per_year: Math.round(V.opts.moves[0].g)
    } : null,
    fee_waivers: (V.current ? V.current.per : []).filter((e => e.c.fee && e.c.waiver)).map((e => ({
     card: e.c.name,
     annual_fee: e.c.fee,
     waived_at_yearly_spend: e.c.waiver,
     planned_yearly_spend_on_card: Math.round(e.cnt || 0),
     short_by: Math.max(0, Math.round(e.c.waiver - (e.cnt || 0)))
    }))),
    milestones: (V.current ? V.current.per : []).flatMap((e => (e.c.ms || []).map((t => ({
     card: e.c.name,
     milestone: t.label,
     yearly_spend_needed: t.at,
     your_yearly_spend_on_card: Math.round(e.cnt || 0)
    }))))).slice(0, 8)
   };
  }
  if ("points_guide" === e) {
   const e = Br(t.program || t.card || ""), a = Ii(e), s = a && XFER[a.cur] ? a.cur : Object.keys(XFER).find((t => Br(t) === e || Br(XFER[t].label).includes(e))), n = s ? XFER[s] : null, i = CUR[s || a && a.cur];
   return n || i ? {
    programme: i ? i.label : s,
    value_per_point_in_rupees: i ? {
     easy_redemption: i.simple,
     transfer_savvy_typical: i.savvy,
     best_case_premium_awards: i.max,
     where_these_values_come_from: i.how
    } : null,
    transfers: n ? {
     cards: n.label,
     how_to: n.how,
     time: n.time,
     limit: n.cap || "",
     partners: (n.partners || []).map((e => ({
      partner: e.p,
      alliance: e.al,
      ratio: `${e.a} point${e.a > 1 ? "s" : ""} : ${e.b}`,
      rating: e.v,
      note: e.note || ""
     })))
    } : "No airline or hotel transfers for this card."
   } : {
    error: "No transfer data for that card or points programme."
   };
  }
  return {
   error: "Unknown tool"
  };
 }
 function vr() {
  const e = fr("get_profile");
  return `\n\n[Planner data, for your answer only: ${JSON.stringify({
   monthly_spends: e.monthly_spends,
   cards_held: e.cards_held,
   point_values: k.val
  })}]`;
 }
 const yr = [ "best_for_merchant", "recommend_cards", "propose_spends", "best_for_category", "card_for_each_spend", "update_wallet", "update_settings", "save_bill_dates", "save_voucher" ];
 function gr(t) {
  const a = e("#askLog");
  let s = e("#awTyping");
  clearTimeout(gr.h), t ? a && (s || (a.insertAdjacentHTML("beforeend", `<div class="aw-typing" id="awTyping" role="status"><i><span></span></i><em>${ci} is thinking…</em></div>`), 
  s = e("#awTyping")), pi(), gr.h = setTimeout((() => {
   const t = e("#awTyping em");
   t && (t.textContent = "Checking the numbers…");
  }), 5e3)) : s && s.remove();
 }
 async function $r(t) {
  if (!(t = String(t || "").trim().slice(0, 600)) || di.busy) return;
  ui("me", "<p>" + l(t) + "</p>"), track("ask_msg");
  const a = hr(t);
  if (a) return di.msgs.push({
   role: "user",
   content: Si(t)
  }, {
   role: "assistant",
   content: [ {
    type: "text",
    text: "[Shown by the planner] " + xi(a).slice(0, 700)
   } ]
  }), gr(!0), void setTimeout((() => {
   gr(!1), ui("bot", a);
  }), d() ? 0 : 450);
  t = Si(t), di.busy = !0;
  const s = e(".aw-send");
  s && (s.disabled = !0), gr(!0);
  try {
   const e = await async function(e) {
    const t = await br();
    if (!t) return !1;
    const a = t.url;
    for (di.msgs.push({
     role: "user",
     content: e + vr()
    }), di.msgs = di.msgs.slice(-14); di.msgs.length && ("user" !== di.msgs[0].role || "string" != typeof di.msgs[0].content); ) di.msgs.shift();
    for (let t = 0; t < 4; t++) {
     let s;
     const n = new AbortController, i = setTimeout((() => n.abort()), 18e3);
     try {
      const t = await fetch(a, {
       method: "POST",
       signal: n.signal,
       headers: {
        "Content-Type": "application/json"
       },
       body: JSON.stringify({
        messages: di.msgs,
        categories: CATS.map((e => [ e.id, e.name ]))
       })
      });
      if (429 === t.status) return track("rupi_error", { surface: "busy" }), ui("bot", "<p>The free AI is busy right now, so here is what the planner itself can tell you:</p>" + mr(e)), 
      !0;
      if (!t.ok) throw new Error("http " + t.status);
      s = await t.json();
     } catch (a) {
      return track("rupi_error", { surface: t ? "http" : "network" }), !!t && (ui("bot", "<p>The AI is slow right now. Here is what the planner says:</p>" + mr(e)), 
      !0);
     } finally {
      clearTimeout(i);
     }
     const r = Array.isArray(s.content) ? s.content : [];
     di.msgs.push({
      role: "assistant",
      content: r
     });
     const o = r.filter((e => "text" === e.type)).map((e => e.text)).join("\n").trim();
     o && ui("bot", "<p>" + l(o).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br>") + "</p>" + (() => {
      // 11 Dec: when the reply is about applying for the card in context, show that card's Apply button under it
      const lc = di.lastCard && u[di.lastCard];
      return lc && /\bappl(y|ying|ication)\b/i.test(o) && (o.toLowerCase().includes(String(lc.short || "").toLowerCase()) || o.toLowerCase().includes(String(lc.name || "").toLowerCase()) || /\b(this|that|the) card\b|\bbelow\b/i.test(o)) ? apBox(lc) : "";
     })());
     const c = r.filter((e => "tool_use" === e.type));
     if (!o && !c.length) return ui("bot", mr(e)), !0;
     if (!c.length || "tool_use" !== s.stop_reason) return (di.ctx || (di.ctx = {})).kind = "ai", 
     !0;
     if (di.msgs.push({
      role: "user",
      content: c.map((e => ({
       type: "tool_result",
       tool_use_id: e.id,
       content: JSON.stringify(fr(e.name, e.input))
      })))
     }), c.every((e => yr.includes(e.name)))) return (c.some((e => [ "propose_spends", "update_wallet", "update_settings", "save_bill_dates", "save_voucher" ].includes(e.name))) ? [] : c).forEach((e => {
      if ("best_for_merchant" === e.name) {
       const t = Vi((e.input || {}).merchant || "") || Fr((e.input || {}).merchant || "")[0];
       t && ui("bot", wi(t, Math.min(b, Math.round(+(e.input || {}).amount || 0))));
      }
      if ("recommend_cards" === e.name && (!V || document.body.classList.contains("busy") ? ue((() => ui("bot", bi(!1)))) : ui("bot", bi(!1))), 
      "card_for_each_spend" === e.name && ui("bot", Hi()), "best_for_category" === e.name) {
       const t = h[(e.input || {}).category] ? e.input.category : _i((e.input || {}).category || "");
       if (t) {
        const a = Math.round(+(e.input || {}).monthly_amount || 0);
        ui("bot", Ni(t, Math.min(b, a || Math.round(fe(t)) || 0), {
         saved: !a && fe(t) > 0
        }));
       }
      }
     })), di.msgs.push({
      role: "assistant",
      content: [ {
       type: "text",
       text: "Shown the planner result above."
      } ]
     }), !0;
    }
    return !0;
   }(t);
   e || ui("bot", mr(t));
  } catch (e) {
   ui("bot", mr(t));
  } finally {
   di.busy = !1, gr(!1), s && (s.disabled = !1);
  }
 }
 const wr = () => '<span class="rf-orb" aria-hidden="true"><span class="rf-core"><svg class="rbot" viewBox="0 0 48 48"><use href="#rbot"/></svg></span></span>', kr = [ [ "chat", "Fill my spends", '"25k Swiggy, 60k rent, 15k petrol"', "25k Swiggy, 60k rent, 15k petrol, 20k groceries, 2 lakh flights a year" ], [ "star", "Best cards for me", "From your own spending", "Which cards are best for me?" ], [ "tag", "Paying at a shop", '"Best card for Croma 20000"', "Best card for Croma 20000" ], [ "⏰", "What's due?", "Bills, fees, vouchers", "What's due?" ], [ "flights", "Big one-time spend", '"One-time ₹60,000 flights"', "One-time 60000 flight tickets: best card?" ], [ "gift", "School or college fees", '"One-time ₹1.5 lakh fees"', "One-time 1.5 lakh school fees: best card?" ] ]; // OQ16 (Ankit, 12 Dec): big-spend questions, tested on 12 Dec with sample cards
 async function xr(t) {
  const a = await br();
  k.askSeen = 1, S();
  const s = e("#rupiFab");
  s && s.classList.add("mini");
  const n = `<div class="aw-hello">${wr()}<h3>Hi, I'm ${ci}</h3><p>${ls() > 0 ? "Ask me which card to use, which card to get, or update your spends in plain words." : "Tell me what you spend in plain words and I'll fill in the planner, then find your best cards."}</p><div class="aw-sugg">${kr.map((([e, t, a, s]) => `<button type="button" data-ask-q="${l(s)}">${M(e)}<b>${l(t)}</b><small>${l(a)}</small></button>`)).join("")}</div></div>`;
  e("#askIn").innerHTML = `<div class="aw"><div class="aw-sky" aria-hidden="true"><i></i><i></i><i></i><b></b></div>\n    <div class="aw-hd">${wr()}<div class="aw-ttl"><h2 id="askT">${ci}</h2><p><span class="aw-dot" aria-hidden="true"></span>${a ? `AI card co-pilot · ${l(a.provider)}` : "Card co-pilot · works on this device"}</p></div><button class="x" type="button" data-close aria-label="Close chat">${M("close")}</button></div>\n    <div class="aw-log" id="askLog" aria-live="polite">${di.log.length ? di.log.map((e => `<div class="ak ak-${e.who}">${e.html}</div>`)).join("") : n}</div>\n    <form class="aw-f" id="askF" autocomplete="off"><label class="vh" for="askTxt">Message ${ci}</label><textarea id="askTxt" rows="1" maxlength="600" placeholder="Your spends, or a question">${l(t || "")}</textarea><button class="aw-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form>\n    <p class="aw-note">${ci} answers from this planner's figures. Not financial advice. When you send a message, it goes with the names of your cards and your monthly spending (never card numbers) to ${a ? l(a.provider) : "an AI service"} to write the answer.</p></div>`, 
  vt("askDlg"), pi(), setTimeout((() => {
   const t = e("#askTxt");
   t && t.focus();
  }), 60);
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-ask],[data-ask-q],[data-ask-apply],[data-ask-pay]");
  if (t) if (t.hasAttribute("data-ask")) xr(); else if (t.dataset.askQ) $r(t.dataset.askQ); else {
   if (t.dataset.askApply) return t.closest(".chips") && t.closest(".chips").querySelectorAll("button").forEach((e => {
    e.disabled = !0;
   })), void function(e) {
    const t = di.pend;
    if (t) {
     "replace" === e && CATS.forEach((e => {
      k.spend[e.id] = 0;
     }));
     for (const e in t) k.spend[e] = t[e];
     k.preset = null, di.pend = null, track("ask_apply"), Ee();
     for (const e in K) K[e] = !0;
     S(), ui("bot", "<p>Done. Your planner now uses these numbers on every page. Working out your best cards…</p>"), 
     ue((() => ui("bot", bi(!1) + '<p class="small" style="margin-top:12px">You can close this chat any time; everything else on the site now uses your spends.</p>')));
    }
   }(t.dataset.askApply);
   if (t.dataset.askPay) {
    const [e, a] = t.dataset.askPay.split("|"), s = Or[e];
    if (!s) return;
    return k.pay.key = e, k.pay.q = s[1], k.pay.amt = +a || k.pay.amt, k.pay.view = "best", 
    K.merchant = !0, S(), void nt("pay", "merchant", {
     top: !0
    });
   }
  }
 })), document.addEventListener("submit", (t => {
  if ("askF" !== t.target.id) return;
  t.preventDefault();
  const a = e("#askTxt"), s = a.value;
  a.value = "", a.style.height = "", $r(s);
 })), document.addEventListener("keydown", (t => {
  if ("askTxt" === t.target.id && "Enter" === t.key && !t.shiftKey) {
   t.preventDefault();
   const a = e("#askF");
   a && (a.requestSubmit ? a.requestSubmit() : a.dispatchEvent(new Event("submit")));
  }
 })), document.addEventListener("input", (e => {
  if ("askTxt" !== e.target.id) return;
  const t = e.target;
  t.style.height = "auto", t.style.height = Math.min(140, t.scrollHeight) + "px";
 }));
 const Sr = () => `<button class="sheet askcard" type="button" data-ask><span class="ak-ic" aria-hidden="true">${M("chat")}</span><span><b>${ls() > 0 ? `Ask ${ci}` : `Tell ${ci} your spends`}</b><small>${ls() > 0 ? '"Best card for Croma 20000" or "which card should I get?"' : `Type "25k Swiggy, 60k rent, 15k petrol" and ${ci} fills in the planner for you.`}</small></span></button>`, Ar = {
  q: "",
  f: "mine"
 };
 const Mr = e => /\bfree\b/i.test(e);
 function Er() {
  const t = e("#cancelOut");
  if (!t) return;
  const a = function() {
   const e = gn().filter((e => XFER[e])).flatMap((e => (XFER[e].partners || []).map((e => e.p)))).join(" | ");
   return t => t[2].test(e);
  }(), s = AWARD_CHANGE.some(a);
  "mine" !== Ar.f || s || (Ar.f = "all");
  const n = Ar.q.trim().toLowerCase(), i = AWARD_CHANGE.filter((e => ("all" === Ar.f || ("mine" === Ar.f ? a(e) : Mr(e[3]) || Mr(e[4]))) && (!n || (e[0] + " " + e[1]).toLowerCase().includes(n)))), r = (e, t) => `<button class="chip" type="button" data-acf="${e}" aria-pressed="${Ar.f === e}">${l(t)}</button>`;
  t.innerHTML = `<p class="sub" style="margin:0">Award tickets are often cheaper to change or cancel than paid tickets, and some programmes do it free. Fees are per ticket unless stated.</p>\n    <div class="search" style="margin-top:12px">${M("search", "s-ic")}<input id="acFind" type="search" placeholder="Find an airline or programme" aria-label="Find an airline or programme" autocomplete="off" value="${l(Ar.q)}"></div>\n    <div class="chips" role="group" aria-label="Show" style="margin-top:12px">${s ? r("mine", "Reachable with my points") : ""}${r("free", "Some free options")}${r("all", "All " + AWARD_CHANGE.length)}</div>\n    <ul class="acl" aria-live="polite">${i.map((e => `<li class="sheet ac"><div class="between" style="align-items:flex-start;gap:8px"><div><b class="ac-n">${l(e[0])}</b><small class="ac-p">${l(e[1])}</small></div><span>${a(e) ? '<span class="tag good">Your points reach it</span>' : ""}${Mr(e[3]) || Mr(e[4]) ? ' <span class="tag">Free for some</span>' : ""}</span></div>\n      <dl class="ac-d"><dt>Cancel</dt><dd>${l(e[3])}</dd><dt>Change</dt><dd>${l(e[4])}</dd></dl></li>`)).join("") || '<li class="empty">No programme matches.</li>'}</ul>\n    <p class="small" style="margin:12px 2px 0">Source: ${l(AWARD_CHANGE_SRC)}. Elite tiers, fare types and booking channel change the fee; check the programme's own page before you book or cancel.</p>`;
  const o = e("#acFind");
  o && o.addEventListener("input", (() => {
   Ar.q = o.value;
   const t = o.selectionStart;
   Er();
   const a = e("#acFind");
   a && (a.focus(), a.setSelectionRange(t, t));
  }));
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-acf]");
  t && (Ar.f = t.dataset.acf, Er());
 }));
 const CR0 = [ [ ".hx", "Your yearly value", "What your cards earn in a year after fees. Tap View breakdown for each card." ], [ "#qPay", "Paying somewhere?", "Type the shop and amount to see which card and route gives the most back." ], [ "#rupiFab", "Ask Rupi", 'Ask anything in plain words, like "best card for Croma 20000".' ] ];
 let Tr = -1, Cr = CR0;
 // F3: count only the steps that can be shown on this screen; on phones the Ask step points at the header Ask button
 function Ir() {
  if ("home" !== tt) return;
  const vis = q => {
   const x = e(q);
   return !!(x && x.getClientRects().length);
  };
  Cr = CR0.map((s => "#rupiFab" !== s[0] || vis("#rupiFab") ? s : [ ".ask-b", s[1], s[2] ])).filter((s => vis(s[0]))), 
  Cr.length && (Tr = 0, Lr());
 }
 window.addEventListener("hashchange", (() => {
  Tr >= 0 && jr();
 })), window.addEventListener("scroll", (() => {
  if (Tr < 0 || !Lr.el || !Lr.ring || !Lr.ring.isConnected) return;
  const e = Lr.el.getBoundingClientRect();
  Object.assign(Lr.ring.style, {
   left: e.left - 6 + "px",
   top: e.top - 6 + "px"
  });
  const t = e.bottom + 170 < innerHeight;
  Lr.tip.style.top = (t ? e.bottom + 14 : Math.max(12, e.top - Lr.tip.offsetHeight - 14)) + "px";
 }), {
  passive: !0
 });
 function jr() {
  Tr = -1, t(".coach-ring,.coach-tip").forEach((e => e.remove())), k.coach = 1, S();
 }
 function Lr() {
  t(".coach-ring,.coach-tip").forEach((e => e.remove()));
  const a = Cr[Tr];
  // 11 Dec (ON3): count finished tours (name only)
  if (!a) return Tr >= Cr.length && Cr.length && window.track && track("tour_done"), jr();
  const s = e(a[0]);
  if (!s || !s.getClientRects().length) return Tr++, Lr();
  "#rupiFab" !== a[0] ? s.scrollIntoView({
   block: "center",
   behavior: d() ? "auto" : "smooth"
  }) : s.classList.remove("rf-hide", "rf-typing"), setTimeout((() => {
   if (Tr < 0 || "home" !== tt) return;
   const t = s.getBoundingClientRect(), n = document.createElement("div"), i = document.createElement("div");
   n.className = "coach-ring", Object.assign(n.style, {
    left: t.left - 6 + "px",
    top: t.top - 6 + "px",
    width: t.width + 12 + "px",
    height: t.height + 12 + "px"
   }), i.className = "coach-tip", i.setAttribute("role", "dialog"), i.setAttribute("aria-label", a[1]), 
   i.innerHTML = `<b>${l(a[1])}</b><p>${l(a[2])}</p><div class="between"><span class="small">${Tr + 1} of ${Cr.length}</span><span><button class="linkbtn" type="button" data-coach-skip>Skip</button> <button class="btn sm" type="button" data-coach-next>${Tr === Cr.length - 1 ? "Got it" : "Next"}</button></span></div>`, 
   document.body.append(n, i), Lr.el = s, Lr.ring = n, Lr.tip = i;
   const r = t.bottom + 170 < innerHeight;
   i.style.top = (r ? t.bottom + 14 : Math.max(12, t.top - i.offsetHeight - 14)) + "px";
   const o = e("[data-coach-next]", i);
   o && o.focus({
    preventScroll: !0
   });
  }), d() ? 0 : 420);
 }
 document.addEventListener("click", (e => {
  if (!e.target.closest("[data-coach]")) return e.target.closest("[data-coach-next]") ? (Tr++, 
  void Lr()) : void ((e.target.closest("[data-coach-skip]") || Tr >= 0 && !e.target.closest(".coach-tip")) && (Tr >= 0 && window.track && track("tour_skip_" + (Tr + 1)), 
  jr()));
  setTimeout((() => {
   nt("home", null, {
    top: !0
   }), setTimeout(Ir, 500);
  }), 50);
 })), document.addEventListener("keydown", (e => {
  "Escape" === e.key && Tr >= 0 && jr();
 })), addEventListener("resize", (() => {
  Tr >= 0 && Lr();
 })), (() => {
  let t = 0;
  addEventListener("scroll", (() => {
   const a = e("#rupiFab");
   if (!a) return;
   const s = scrollY;
   t = s;
  }), {
   passive: !0
  }), document.addEventListener("focusin", (t => {
   const a = e("#rupiFab");
   a && t.target.matches("input,textarea,select") && a.classList.add("rf-typing");
  })), document.addEventListener("focusout", (() => {
   const t = e("#rupiFab");
   t && t.classList.remove("rf-typing");
  }));
 })();
 const Br = e => String(e || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9|]+/g, " ").replace(/\s+/g, " ").trim(), Rr = MERCHANTS.map((e => ({
  m: e,
  names: [ ...new Set([ e[1], e[0], ...e[2] ].map(Br)) ]
 }))), Or = Object.fromEntries(MERCHANTS.map((e => [ e[0], e ])));
 function Fr(e) {
  const t = Br(e);
  if (t.length < 2) return [];
  let a = 0, s = [];
  for (const {m: e, names: n} of Rr) {
   let i = 0;
   for (const e of n) e === t ? i = Math.max(i, 3) : (t.length >= 3 && e.startsWith(t) || e.length >= 4 && (" " + t + " ").includes(" " + e + " ")) && (i = Math.max(i, 2));
   i && (i > a ? (a = i, s = [ e ]) : i === a && s.push(e));
  }
  // OQ16 (12 Dec): "iPhone on Amazon" is a purchase at Amazon; when two names tie, the one after on/at/from/via is the shop
  if (s.length > 1) {
   const sh = s.filter((e => Rr.find((x => x.m === e)).names.some((n => (" " + t + " ").includes(" on " + n + " ") || (" " + t + " ").includes(" at " + n + " ") || (" " + t + " ").includes(" from " + n + " ") || (" " + t + " ").includes(" via " + n + " ")))));
   sh.length && (s = sh.concat(s.filter((e => !sh.includes(e)))));
  }
  return s;
 }
 // L19 (Ankit, 12 Dec): 2 to 7 cards; no longer up to 10
 // L18 (12 Dec): card names in Get a card and Home open the card's guide, and the first mention carries a short UPI badge
 const vmLinkCards = root => {
  if (!root) return;
  const by = new Map, seen = new Set;
  CARDS.forEach((c => { by.set(c.name, c), by.set(c.short, c); }));
  root.querySelectorAll("b").forEach((el => {
   if (el.children.length || el.closest("[data-card],a,button,svg,.vh,label,summary")) return;
   const c = by.get(el.textContent.trim());
   if (!c || c.directoryOnly) return;
   // 14 Dec: no UPI badge inside a pay answer (Home quick pay, Which card for what): a "UPI 1%" next to "iShop voucher,
   // 4% back" read as two answers for one payment
   const i = !seen.has(c.id) && "open" === c.status && !el.closest("#qkRes,.q3,.hm-use,.hmf") ? upiInfo(c) : null;
   seen.add(c.id), el.innerHTML = `<button class="linkbtn cardln" type="button" data-card="${c.id}" aria-label="${l(c.name)}: open card guide">${l(el.textContent.trim())}</button>` + (i && i.r > 0 ? ` <small class="upi-b">UPI ${+i.r.toFixed(2)}%${i.cap ? " up to " + s(i.cap) + "/mo" : ""}</small>` : "");
  }));
 };
 setTimeout((() => {
  [ "#v-plan", "#v-home" ].forEach((sel => {
   const v = e(sel);
   if (!v || !window.MutationObserver) return;
   let q = 0;
   new MutationObserver((() => { q || (q = requestAnimationFrame((() => { q = 0, vmLinkCards(v); }))); })).observe(v, { childList: !0, subtree: !0 });
   vmLinkCards(v);
  }));
 }), 0);
 document.addEventListener("click", (ev => {
  const b = ev.target.closest && ev.target.closest("button.cardln[data-card]");
  b && (ev.preventDefault(), ev.stopPropagation(), Es(b.dataset.card));
 }), !0);
 function vmMaxOpts() {
  return [ 2, 3, 4, 5, 6, 7 ];
 }
 function _r(e, t, a, s, n, i) {
  const r = Object.fromEntries(CATS.map((e => [ e.id, 0 ]))), o = Object.assign({}, k, {
   spend: r,
   oneOff: !0,
   merchant: e || "__unlisted",
   portalOk: !!n
  });
  s && s.pump && (o.pump = s.pump), s && s.jBrand && (o.jewelBrand = s.jBrand);
  const l = (e, t, s) => {
   const n = Object.assign({}, o, {
    brandOnly: s,
    spend: Object.assign({}, r, {
     [t]: a
    })
   }), i = ENG.spendPlan(n, {
    [t]: e.id
   }).by[t];
   return {
    val: i.lines.reduce(((e, t) => e + t.val), 0),
    pts: i.lines.reduce(((e, t) => e + t.pts), 0),
    lines: i.lines,
    cat: t,
    covered: a - i.rem
   };
  };
  return i.map((a => {
   let s = l(a, t, !1);
   if (e) for (const n in a.r) {
    if (n === t || !(a.r[n] || []).some((t => t.m && t.m.includes(e)))) continue;
    const i = l(a, n, !0);
    i.val > s.val && (s = i);
   }
   return Object.assign({
    c: a
   }, s);
  }));
 }
 const Pr = (e, t) => "cash" === e.cur ? s(t) + " cashback" : o(t) + " " + (CUR[e.cur] && CUR[e.cur].label || "points").replace(/ at \d+:\d+$/, "");
 function vmChecklist() {
  // B5: a short checklist on Home that finishes setup; each item ticks itself from what is saved
  if (!k.onb || k.checks && k.checks.clHide || !(k.held.length || ls() > 0)) return "";
  const b = Object.values(k.bills || {}).filter(Boolean), c = k.checks || {}, items = [ [ "bills", "Add your bill dates", "So the planner can remind you before each due date", "travel", "track", b.some((e => e.due)) || c["cl-bills"] ], [ "fee", "Set a fee reminder", "Know a month ahead when a yearly fee is coming", "travel", "track", b.some((e => e.fm)) ], [ "apply", "Check a card you could get", "Ranked on your own spending, after fees", "plan", "apply", c["cl-apply"] ], [ "pay", "Try Pay at a shop", "Type a shop and an amount to see the best card", "pay", "merchant", (k.pay && k.pay.recent || []).length > 0 ] ], done = items.filter((e => e[5])).length;
  return done >= items.length ? "" : `<details class="sheet vm-cl"><summary class="between"><h2 class="h3">Finish setting up</h2><span class="small num">${done} of ${items.length} done</span></summary><ul class="vm-cl-l">${items.map((([e, t, a, s, n, i]) => `<li class="${i ? "done" : ""}"><button type="button" data-go="${s}" data-gosub="${n}" data-cl="${e}"><span class="vm-cl-b" aria-hidden="true">${i ? "✓" : ""}</span><span><b>${l(t)}</b><small>${l(a)}</small></span></button></li>`)).join("")}</ul><button class="linkbtn small" type="button" data-cl-hide>Hide this list</button></details>`;
 }
 document.addEventListener("click", (a => {
  const c = a.target.closest("[data-cl]");
  c && (k.checks = k.checks || {}, k.checks["cl-" + c.dataset.cl] = 1, S());
  a.target.closest("[data-cl-hide]") && (k.checks = k.checks || {}, k.checks.clHide = 1, S(), (a.target.closest(".vm-cl") || {}).remove && a.target.closest(".vm-cl").remove());
 }));
 const vmAcctChip = () => {
  const a = window.VM_ACCOUNT_STATE || {};
  return a.signedIn ? `<button class="acct-chip in" type="button" data-vm-acct aria-label="Your account: ${l(a.email || "signed in")}">${l((a.email || "?").charAt(0).toUpperCase())}</button>` : '<button class="acct-chip" type="button" data-vm-acct>Sign in</button>';
 };
 document.addEventListener("click", (a => {
  if (!a.target.closest("[data-vm-acct]")) return;
  e("#uxIn").innerHTML = gt("uxT", "Your account", "Optional. The planner works fully as a guest.") + '<div id="vmAcct"><p class="small">Loading…</p></div>', vt("uxDlg");
  window.VM_ACCOUNT_RENDER && window.VM_ACCOUNT_RENDER(e("#vmAcct"));
 }));
 function vmAlt(e) {
  // B6: what the same reward is worth at easy-redemption values, when the chosen point values differ by more than 20%
  const c = e && e.c;
  if (!c || "cash" === c.cur || !(e.pts > 0) || !(e.val > .5)) return null;
  const now = k.pv && null != k.pv[c.cur] ? +k.pv[c.cur] : CUR[c.cur] && CUR[c.cur].simple || 1, sp = $("easy"), easy = sp && null != sp[c.cur] ? +sp[c.cur] : CUR[c.cur] && CUR[c.cur].simple || 1;
  if (!(now > 0) || Math.abs(now - easy) < 1e-6) return null;
  const alt = Math.max(0, e.val - e.pts * (now - easy));
  return Math.abs(e.val - alt) > .2 * e.val ? alt : null;
 }
 const vmPtsLine = x => x ? Hs().replace(/<p class="small sens">[\s\S]*$/, "") : Hs();
 const payVia = (v, m) => m ? String(v || "").replace(/ \((counted on \d+% of this spend type|assumes about \d+% of this spend is at that shop)\)/, "") : v || "";
 function Nr(e, t, a) {
  const n = e.c, i = e.lines[0], o = i ? payVia(i.t.via, a && a.m) : a && a.none || "Earns nothing here", c = e.covered > 0 && e.covered < t - 1 ? ` Only ${s(e.covered)} of it earns at this rate.` : "";
  return `<button class="opt" type="button" data-card="${n.id}"><span>${D(n)}</span><span class="ot"><b>${l(n.name)}</b><small>${l(o)}.${e.val > .5 ? " You get " + l(Pr(n, e.pts)) + "." : ""}${l(c)}${a && a.fee ? " " + l(Va(n)) + "." : ""}</small>${a && a.tag ? a.tag : ""}${"paused" !== n.status || k.held.includes(n.id) ? "" : '<span class="tag warn">Closed to new applicants</span>'}</span><span class="ov"><b class="num${e.val > .5 ? "" : " z"}">${e.val > .5 ? s(e.val) : "₹0"}</b><small>${e.val > .5 ? l(r(e.val / t)) : "no reward"}</small>${(alt => null == alt ? "" : `<small class="alt-v">${s(alt)} as vouchers or cashback</small>`)(vmAlt(e))}</span></button>`;
 }
 // Spends the planner does not model: say so instead of showing a default-category answer.
 const payNoMod = q => /\b(fastag|fas tag|wallet|wallets|add money|paytm balance)\b/i.test(String(q || ""));
 function Dr(e, t) {
  const a = k.pay;
  if (!t && !e.length && payNoMod(a.q)) return /fas ?tag/i.test(a.q) ? '<div class="note" style="margin:12px 0 0"><b>FASTag top-ups earn nothing</b> on Magnus Burgundy, Infinia, Biz Black, HSBC Premier and EPM, and on most other cards. Pay from the bank account linked to the tag.</div>' : '<div class="note" style="margin:12px 0 0"><b>Wallet loads are not modelled here.</b> Most cards give nothing on them, including Magnus Burgundy, Infinia, Biz Black and EPM. HSBC Premier is the exception, with a small, capped reward. Check your card’s terms before loading a wallet by card.</div>';
  if (t) return `<p class="small" style="margin:12px 0 0">Counted as <b>${l(h[t[3]].name)}</b>${t[4] && t[4].pump && "unknown" !== t[4].pump ? ", " + l(PUMPS[t[4].pump]) + " pump" : ""}.${"hotels" === t[3] || "flights" === t[3] ? " This assumes you book and pay online; paying at a hotel desk or airport counter usually earns the everyday rate instead." : ""} <button class="linkbtn" type="button" data-mer-clear>Not right? Choose the category</button></p>`;
  if (e.length > 1) return `<p class="small" style="margin:12px 0 8px">Which one do you mean?</p><div class="chips" role="group" aria-label="Matching merchants">${e.slice(0, 8).map((e => `<button class="chip" type="button" data-mer-key="${e[0]}">${l(e[1])}</button>`)).join("")}</div>`;
  return `${Br(a.q).length >= 2 ? '<p class="small" style="margin:12px 0 8px">This merchant is not in our list yet, so pick what it is. Brand-only offers are not applied.</p>' : ""}<label class="lbl" for="mer-cat" style="margin-top:12px">Category</label><select class="inp" id="mer-cat" data-mer="cat">${CATS.map((e => `<option value="${e.id}" ${a.cat === e.id ? "selected" : ""}>${l(e.name)}</option>`)).join("")}</select>`;
 }
 const Hr = new Set(CARDS.filter((e => /gift card/i.test((e.notes || []).join(" ") + " " + (e.perks || "")))).map((e => e.id))), zr = Object.fromEntries(MER_GROUPS), Gr = e => String(e[1]).split(/[,(]/)[0].trim(), qr = e => {
  const t = Gr(e).replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/);
  return (t.length > 1 && /^[A-Z0-9]/.test(t[1]) ? t[0][0] + t[1][0] : t[0].slice(0, 2)).toUpperCase();
 }, Vr = e => /SmartBuy|BizDeals/.test(e) ? "SmartBuy" : /iShop/.test(e) ? "iShop" : /ShopWise/.test(e) ? "ShopWise" : /Travel EDGE/.test(e) ? "Axis Travel EDGE" : /Travel with Points/.test(e) ? "HSBC Travel with Points" : /Unbox/.test(e) ? "Kotak Unbox" : "the bank's portal";
 function Ur(e, t, a, s) {
  const n = e ? e[0] : "", i = e ? e[4] : null, r = e && VOUCHER_AT[n] || {}, o = [], l = "flights" === t || "hotels" === t, vfee = r.sb && r.sb.fee || 0, c = (e, t, s, n, i, r) => {
   const o = s ? Math.min(a, s) : a, l = Math.round(o * (1 - t / 100)), c = _r("", "online", l, null, !1, [ e ])[0], d = a > o ? n.val * (a - o) / a : 0;
   return {
    kind: i,
    plat: r,
    c: e,
    val: o - l + c.val + d - ("insta" === i ? vfee * o / 100 : 0),
    pts: c.pts,
    x: c,
    disc: o - l,
    pay: l,
    vAmt: o,
    d: t
   };
  };
  s.forEach((e => {
   const s = _r(n, t, a, i, !1, [ e ])[0];
   o.push({
    kind: "direct",
    c: e,
    val: s.val,
    pts: s.pts,
    x: s
   });
   for (const l of [ "sb", "is", "sw" ]) {
    if (!r[l] || "is" === l && !r.is.x) continue;
    // a voucher rule for another brand in the same category must not block the generic brand-voucher rule.
    // Audit 13 Dec: only voucher routes count here; a SmartBuy/iShop hotel or flight booking route (10X/12X) is not a voucher
    const isV = v => VPLAT[l].re.test(v || "") && /voucher/i.test(v || "") && !/^Pay direct/i.test(v || ""), c = (e.r[t] || []).some((e => isV(e.via) && (!e.m || e.m.includes(n)) && !(e.mnot || []).includes(n))), vl = r[l].lim > 0 && a > r[l].lim ? r[l].lim : 0;
    let d = null;
    (c ? [ t ] : [ t, "online" ]).forEach((t => {
     const cut = "online" === t && vl;
     let x = _r(n, t, cut || a, i, !0, [ e ])[0];
     const r = x.lines[0];
     r && r.t.pt && isV(r.t.via) && (cut && (x = Object.assign({}, x, {
      val: x.val + s.val * (a - cut) / a,
      pts: x.pts + s.pts * (a - cut) / a,
      lines: x.lines.concat([ {
       amt: a - cut,
       t: {
        via: "Rest paid directly"
       },
       val: s.val * (a - cut) / a
      } ]),
      vlim: cut
     })), (!d || x.val > d.val) && (d = x));
    })), d && d.val > s.val + .5 && o.push({
     kind: "voucher",
     plat: l,
     c: e,
     val: d.val,
     pts: d.pts,
     x: d,
     vAmt: d.vlim || void 0
    });
   }
   const shop = !l && (e.r[t] || []).some((x => x.pt && x.m && x.m.includes(n) && !/voucher/i.test(x.via || "")));
   if (r.sb && r.sb.d > 0 && "HDFC" === e.bank && o.push(c(e, r.sb.d, r.sb.lim, s, "insta", "sb")), 
   l || shop) {
    const r = _r(n, t, a, i, !0, [ e ])[0], l = r.lines[0];
    l && l.t.pt && r.val > s.val + .5 && !/voucher/i.test(l.t.via) && o.push({
     kind: "portal",
     c: e,
     val: r.val,
     pts: r.pts,
     x: r,
     pname: Vr(l.t.via),
     shop: shop
    });
   }
   r.wh && !Hr.has(e.id) && o.push(c(e, r.wh, 0, s, "wh", "wh"));
  }));
  const d = s.find((e => "ICICI" === e.bank));
  // P4 (13 Dec): iShop's NetBanking cashback needs an ICICI bank account, so it is offered only after you say you have one;
  // otherwise the caller can show a one-line "Bank with ICICI?" hint with the amount
  return Ur.icHint = d && r.is && r.is.ic > 0 && !k.icicinb ? a * r.is.ic / 100 : 0, d && r.is && r.is.ic > 0 && k.icicinb && o.push({
   kind: "icash",
   plat: "is",
   c: d,
   val: a * r.is.ic / 100,
   pts: 0,
   x: {
    lines: []
   },
   d: r.is.ic
  }), o.filter((e => e.val > .5 || "direct" === e.kind)).sort(((e, t) => t.val - e.val));
 }
 const Wr = new Map;
 const Yr = (e, t) => {
  const a = Or[e];
  if (!a) return "";
  const s = t ? function(e) {
   const t = Or[e];
   if (!t) return null;
   const a = +k.pay.amt > 0 ? +k.pay.amt : 1e4, s = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), n = e + "|" + a + "|" + s.map((e => e.id)).join(",") + "|" + k.val + "|" + JSON.stringify(k.pv);
   if (Wr.has(n)) return Wr.get(n);
   const i = s.length ? s : CARDS.filter((e => "open" === e.status && ENG.eligible(k, e))), r = Ur(t, t[3], a, i)[0], o = r && r.val > .5 ? {
    pct: r.val / a,
    mine: !!s.length
   } : null;
   return Wr.size > 400 && Wr.clear(), Wr.set(n, o), o;
  }(e) : null, n = MER_GROUP[e] || "shop";
  return `<button class="mt" type="button" data-mer-key="${e}"><span class="mt-c g-${n}" aria-hidden="true">${M(a[3])}</span>${s ? `<span class="mt-b">${s.mine ? "" : "up to "}${(100 * s.pct).toFixed(s.pct < .1 ? 1 : 0)}%</span>` : ""}<span class="mt-n">${l(Gr(a)).replace(/\b[A-Za-z]{9,}\b/g, (w => w.replace(/([a-z])(?=[A-Z])/g, "$1\u00ad")))}</span><span class="mt-g">${l(h[a[3]] ? h[a[3]].name : zr[n])}</span></button>`; // 13 Dec issue audit (15): the tile names the category Pay counts the merchant under
 };
 let azCache = "";
 // S6 (8 Dec): the A to Z list is built only when opened, and can be filtered
 document.addEventListener("toggle", (t => {
  const a = t.target;
  if (!a || "merAz" !== a.id || !a.open) return;
  const n = e("#azL", a);
  n && !n.children.length && (n.innerHTML = azCache);
 }), !0);
 document.addEventListener("input", (a => {
  if ("azQ" !== a.target.id) return;
  const n = a.target.value.trim().toLowerCase(), i = e("#azL");
  i && (i.children.length || (i.innerHTML = azCache), t("li", i).forEach((e => {
   e.hidden = e.classList.contains("az-h") ? !!n : !!n && !(e.dataset.find || "").includes(n);
  })));
 }));
 function Kr() {
  const e = k.pay, t = zr[e.grp] ? e.grp : "all";
  const a = MERCHANTS.filter((e => "all" === t || MER_GROUP[e[0]] === t)).sort(((e, t) => e[1].localeCompare(t[1]))), n = (MER_POPULAR[t] || []).filter((e => Or[e])), i = (e.recent || []).filter((e => Or[e]));
  let r = "";
  const o = a.map((e => {
   const t = e[1][0].toUpperCase().replace(/[^A-Z]/, "#"), a = t !== r ? `<li class="az-h" aria-hidden="true">${t}</li>` : "";
   return r = t, `${a}<li data-find="${l(e[1].toLowerCase())}"><button type="button" data-mer-key="${e[0]}"><span class="mt-c sm g-${MER_GROUP[e[0]] || "shop"}" aria-hidden="true">${M(e[3])}</span><span><b>${l(e[1])}</b><small>${l(h[e[3]].name)}</small></span>${M("chev")}</button></li>`;
  })).join("");
  azCache = o;
  return `<div class="sheet mer-br">\n    <div class="chips scroll" role="group" aria-label="Merchant groups">${MER_GROUPS.map((([e, a]) => `<button class="chip" type="button" data-mer-grp="${e}" aria-pressed="${e === t}">${l(a)}</button>`)).join("")}</div>\n    <p class="mer-h">Popular${"all" === t ? "" : " in " + l(zr[t].toLowerCase())}</p>\n    <p class="small" style="margin:2px 0 0">${k.held.length ? "Best return with your cards" : "Best return with cards you could get"} on ${s(+e.amt > 0 ? +e.amt : 1e4)}, including vouchers and portals.</p>\n    <div class="mtg">${n.map((e => Yr(e, !0))).join("")}</div>\n    ${i.length ? `<p class="mer-h">Recent</p><div class="chips" style="margin-top:8px">${i.map((e => `<button class="chip" type="button" data-mer-key="${e}">${l(Or[e][1].replace(/\s*\(.*\)$/, ""))}</button>`)).join("")}</div>` : ""}\n    <details class="acc az" id="merAz" ${"all" !== t ? "open" : ""}><summary>All ${"all" === t ? "" : l(zr[t].toLowerCase()) + " "}merchants, A to Z (${a.length})</summary><input class="inp az-q" id="azQ" type="search" autocomplete="off" placeholder="Filter this list" aria-label="Filter all merchants"><ul class="azl" id="azL">${"all" !== t ? o : ""}</ul></details>\n  </div>`;
 }
 function Jr() {
  const t = k.pay, a = t.key ? [ Or[t.key] ].filter(Boolean) : Fr(t.q), s = 1 === a.length ? a[0] : null, n = s ? s[3] : t.cat;
  e("#merOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">Where are you paying?</h2>\n    <p class="sub">Search ${MERCHANTS.length} shops, apps and bills, or browse below. You see the best way to pay with your cards, including vouchers and bank portals.</p>\n    <div class="grid-inp" style="margin-top:12px">\n      <div style="min-width:0"><label class="lbl" for="mer-q">Shop or app</label><input class="inp" id="mer-q" data-mer="q" list="mer-list" autocomplete="off" placeholder="e.g. Flipkart" value="${l(t.q)}"><datalist id="mer-list">${MERCHANTS.map((e => `<option value="${l(e[1])}"></option>`)).join("")}</datalist></div>\n      <div><label class="lbl" for="mer-amt">Amount</label><div class="money"><span aria-hidden="true">₹</span><input id="mer-amt" data-mer="amt" inputmode="numeric" autocomplete="off" value="${o(t.amt)}"></div></div>\n    </div>\n    <div id="merPick">${Dr(a, s)}</div>\n  </div>\n  <div id="merRes" aria-live="polite">${eo(s, n)}</div>\n  <div id="merBrowse">${Kr()}</div>`;
 }
 const Qr = (e, t) => {
  const a = e.x.lines[0];
  if (!a) return "";
  const s = payVia(a.t.via, t);
  if ("voucher" !== e.kind || !t) return s;
  const n = Gr(t), i = (s.match(/(\d+X)/) || [])[1] || "";
  return new RegExp(n.split(" ")[0], "i").test(s) || /Brand vouchers|other no-fee/i.test(s) ? s : `${n} voucher on ${VPLAT[e.plat].short}${i ? ", " + i : ""}`;
 };
 // U9 and U8 (13 Dec UX audit): under the Pay answer, where the rule comes from (the card's source and check date), and a
 // way to send the tip to someone. The message holds the shop, the amount typed and the card: nothing else.
 const payDate = d => { try { return new Date(String(d).slice(0, 10) + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }); } catch (x) { return ""; } };
 function payTail(h, nm, amt) {
  const c = h.c, src = /^https:\/\//.test(c.source || "") ? c.source : "", d = c.checked || c.sourceChecked || "";
  const line = src || d ? `<p class="small pay-src">${d ? "Checked on " + l(c.bank) + "'s page, " + l(payDate(d)) : "Rules from " + l(c.bank) + "'s page"}${src ? ` · <a href="${l(src)}" target="_blank" rel="noopener noreferrer">Source</a>` : ""}</p>` : "";
  const msg = `Paying ${nm} ${s(amt)}? ${"direct" === h.kind ? "Pay with " + c.short : Xr(h) + " with " + c.short}: about ${s(h.val)} back (${r(h.val / amt)}). Worked out on the free VybeMoney card planner: https://vybemoney.co.in/creditcardplanner/`;
  return line + `<div class="pay-share"><button class="btn sm ghost" type="button" data-paytip="${l(msg)}">Send this tip</button></div>`;
 }
 document.addEventListener("click", (ev => {
  const b = ev.target.closest && ev.target.closest("[data-paytip]");
  if (!b) return;
  const t = b.dataset.paytip;
  window.track && track("pay_tip_share");
  navigator.share ? navigator.share({ text: t }).catch((() => {})) : window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank", "noopener");
 }));
 function Zr(e, t, a) {
  const n = e.c, i = t ? Gr(t) : "the merchant", r = e.x.lines[0], o = e.val > .5 && e.pts ? Pr(n, e.pts) : "", c = e.vAmt && e.vAmt < a ? ` The voucher limit is ${s(e.vAmt)} a month; the rest is paid directly.` : "";
  if ("icash" === e.kind) return `<ol class="chain"><li><span class="st-k">Buy a voucher on</span><b>ICICI iShop</b> <a class="linkbtn" href="${l(VPLAT.is.url)}" target="_blank" rel="noopener noreferrer">Open</a><small>Pay by ICICI NetBanking instead of a card.</small></li><li><span class="st-k">You get</span><b>${e.d}% back as iCash, ${s(e.val)}</b><small>iCash is spent on later iShop bookings or vouchers. No card points on this route.</small></li><li><span class="st-k">Then</span><b>Pay ${l(i)} with the voucher</b></li></ol>`;
  const d = `<li><span class="st-k">Pay with</span><b>${l(n.name)}</b><small>${e.disc ? `Pay ${s(e.pay)} for ${s(e.vAmt)} of voucher. ${e.pts ? "You also get " + l(Pr(n, e.pts)) + " (base rate)." : "No card points on gift vouchers with this card."}${c}` : `${r ? l(Qr(e, t)) + ". " : ""}${o ? "You get " + l(o) + "." : ""}`}</small></li>`;
  if ("direct" === e.kind) return `<ol class="chain">${d.replace("Pay with", t ? "Pay " + l(i) + " directly with" : "Pay directly with")}</ol>`;
  if ("portal" === e.kind && e.shop) return `<ol class="chain"><li><span class="st-k">Order on</span><b>${l(e.pname)}</b><small>Place the same ${l(i)} order through the bank's ${l(e.pname)} page instead of the ${l(i)} app. Compare the price first; a higher price can cancel the extra points.</small></li>${d}</ol>`;
  if ("portal" === e.kind) return `<ol class="chain"><li><span class="st-k">Book on</span><b>${l(e.pname)}</b><small>Book the same ${t && "hotels" === t[3] ? "stay" : "ticket"} on the bank's travel portal instead of ${l(i)}. Compare the price with ${l(i)} first; a higher fare can cancel the extra points.</small></li>${d}</ol>`;
  const p = VPLAT[e.plat], u = "insta" === e.kind ? `Choose the Insta Deal: ${e.d}% off the ${l(i)} voucher instead of 5X points.` : "wh" === e.kind ? `${l(i)} voucher at ${e.d}% off.` : l(p.how);
  return `<ol class="chain"><li><span class="st-k">Buy a voucher on</span><b>${l(p.name)}</b> <a class="linkbtn" href="${l(p.url)}" target="_blank" rel="noopener noreferrer">Open</a><small>${u}</small></li>${d}<li><span class="st-k">Then</span><b>Pay ${l(i)} with the voucher</b><small>${l("voucher" === e.kind || "wh" === e.kind ? p.cap : "Insta Deal discounts change; check the price at checkout.")}</small></li></ol>`;
 }
 const Xr = (e, t) => "direct" === e.kind ? "Pay direct" : "portal" === e.kind ? (e.shop ? "Order on " : "Book on ") + e.pname : "insta" === e.kind ? "SmartBuy Insta Deal, " + e.d + "% off" : "wh" === e.kind ? "Woohoo voucher, " + e.d + "% off" : "icash" === e.kind ? "iShop by NetBanking, " + e.d + "% iCash" : e.x && e.x.lines[0] && /paid direct|not a voucher/i.test(e.x.lines[0].t.via || "") ? "Order on " + VPLAT[e.plat].short : VPLAT[e.plat].short + " voucher";
 function eo(e, t) {
  const a = k.pay, i = +a.amt || 0;
  if (!(i > 0)) return '<p class="empty">Enter an amount above ₹0.</p>';
  if (!e && Br(a.q).length >= 2 && Fr(a.q).length > 1) return "";
  if (!e && Br(a.q).length < 2) return "";
  if (!e && payNoMod(a.q)) return "";
  const o = [ "best", "direct", "upi" ].includes(a.view) ? a.view : "best", c = `<div class="seg mer-tabs" role="group" aria-label="How to pay">${[ [ "best", "Best value" ], [ "direct", "Card directly" ], [ "upi", "UPI" ] ].map((([e, t]) => `<button type="button" data-mer-view="${e}" aria-pressed="${e === o}">${t}</button>`)).join("")}</div>`, d = "upi" === o ? function(e, t, a) {
   const s = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly && e.r.upi)), n = s.length ? _r("", "upi", a, null, !1, s).sort(((e, t) => t.val - e.val)) : [], i = CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && e.r.upi && ENG.eligible(k, e))), r = _r("", "upi", a, null, !1, i).filter((e => e.val > .5)).sort(((e, t) => t.val - e.val)).slice(0, 3);
   return `<div class="sheet"><h2 class="h3">Paying by UPI</h2><p class="sub">Only RuPay credit cards linked to a UPI app earn on UPI payments, and not on every merchant type. Paying a person (not a shop) never counts.</p>\n    ${n.length ? `<div class="opts" style="margin-top:12px">${n.map(((e, t) => Nr(e, a, {
    tag: 0 === t && e.val > .5 ? '<span class="tag ink">Use this</span>' : ""
   }))).join("")}</div>` : '<p class="note">None of your cards earns on UPI. A RuPay credit card linked to your UPI app would.</p>'}\n    ${r.length ? `<h2 class="h4 sp">RuPay cards you could get</h2><div class="opts" style="margin-top:8px">${r.map((e => Nr(e, a, {
    fee: !0,
    tag: be(e.c)
   }))).join("")}</div>` : ""}</div>`;
  }(0, 0, i) : "direct" === o ? function(e, t) {
   const a = k.pay, i = +a.amt || 0, o = e ? e[0] : "", c = e ? e[4] : null, d = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), p = _r(o, t, i, c, !1, d).sort(((e, t) => t.val - e.val)), h = CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e))), m = _r(o, t, i, c, !1, h).filter((e => e.val > .5)).sort(((e, t) => t.val - e.val)).slice(0, 3), b = p[0] ? p[0].val : 0, f = TIPS[t] ? `<p class="note">${l(TIPS[t])}</p>` : "", v = d.length ? `<div class="sheet"><div class="between"><h2 class="h3">Your cards</h2><span class="small">Reward on ${s(i)}</span></div><div class="opts" style="margin-top:8px">${p.slice(0, 6).map(((e, t) => Nr(e, i, {
    m: o,
    tag: 0 === t && e.val > .5 ? '<span class="tag ink">Use this</span>' : ""
   }))).join("")}</div>${b <= .5 ? '<p class="note">None of your cards earns here. Check whether the merchant is excluded on each card (fuel, wallets, rent and tax often are).</p>' : ""}</div>` : '<div class="sheet"><p class="sub" style="margin:0">Add the cards you hold to see which of yours wins here. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p></div>', y = m.length ? `<div class="sheet"><div class="between"><h2 class="h3">Best cards you could get</h2><span class="small">This purchase only</span></div><div class="opts" style="margin-top:8px">${m.map((e => Nr(e, i, {
    m: o,
    fee: !0,
    tag: be(e.c)
   }))).join("")}</div></div>` : "";
   let g = "";
   if (d.length && p[0] && p[0].val > .5) {
    const e = p[0], t = p[1], a = e.lines.length > 1 || e.covered > 0 && e.covered < i - 1;
    g = `<div class="sheet verdict"><p class="kick" style="margin:0">Use this card</p>\n      <div class="vd-top">${D(e.c)}<div style="min-width:0"><h2 class="h3" style="margin:0">${l(e.c.name)}</h2><p class="small" style="margin:2px 0 0">${l(e.lines[0].t.via)}</p></div></div>\n      <div class="vd-grid"><div><small>${"cash" === e.c.cur ? "Cashback" : "Points value, est."}</small><b class="num">${s(e.val)}</b>${(alt => null == alt ? "" : `<small class="alt-v">${s(alt)} as vouchers or cashback</small>`)(vmAlt(e))}</div><div><small>Effective return</small><b class="num">${l(r(e.val / i))}</b></div>\n      <div><small>Next best${t ? ": " + l(t.c.short) : ""}</small><b class="num">${t && t.val > .5 ? s(t.val) : "₹0"}</b></div><div><small>Difference</small><b class="num pos">${n(e.val - (t ? Math.max(0, t.val) : 0))}</b></div></div>\n      <p class="small" style="margin:8px 0 0">${a ? "Note: part of this goes past the bonus cap and earns a lower rate; the figures already allow for that." : "✓ Cap checked: the whole amount fits inside the bonus limit, if you have not used it this month."}</p></div>`;
   }
   return `${g}${v}${y}${f}`;
  }(e, t) : function(e, t, a) {
   const i = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), o = i.length ? Ur(e, t, a, i) : [], icH = Ur.icHint || 0, c = CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e))), d = o[0], p = Ur(e, t, a, c).filter((e => e.val > (d ? d.val : 0) + 1)).slice(0, 2), hx = (() => {
    const dir = o.filter((e => "direct" === e.kind))[0], hasDir = !(!dir || !(dir.val > .5)), gap = Math.max(50, .01 * a), head = d && (!hasDir || d.val > dir.val + .5) ? d : dir, trick = null, alt = hasDir && head && head !== dir ? dir : null;
    return [ head, trick, alt ];
   })(), h = o.filter((e => e.val > .5 && !hx.includes(e))).slice(0, 5), m = o.find((e => "direct" === e.kind)), vk = c => "cash" === c.cur ? "cashback" : "points value, estimated", b = (() => {
    // headline = the best route overall, best first (7 Dec 2026). Paying directly wins only a tie.
    const dir = o.filter((e => "direct" === e.kind))[0], hasDir = !(!dir || !(dir.val > .5)), gap = Math.max(50, .01 * a), head = d && (!hasDir || d.val > dir.val + .5) ? d : dir, trick = null, alt = hasDir && head && head !== dir ? dir : null, nm = e ? Gr(e) : "the merchant", catch_ = t => "portal" === t.kind && t.shop ? "You order through the bank's " + l(t.pname) + " page, not " + l(nm) + "'s own app. Worth it only if the price is the same there; the bonus has a monthly limit, and points are worth this much only if you redeem them well." : "portal" === t.kind ? "You book on the bank's travel site, not " + l(nm) + ". Worth it only if the same stay or fare costs about the same there; portal prices are often higher, bonus points have a monthly cap, and points are worth this much only if you redeem them well." : "Buy the voucher first, then pay " + l(nm) + " with it. Voucher sites have monthly limits, and check that " + l(nm) + " accepts the voucher before you buy.";
    if (!head || !(head.val > .5)) return i.length ? '<div class="sheet"><p class="sub" style="margin:0">None of your cards earns here, directly or through a voucher.</p></div>' : '<div class="sheet"><p class="sub" style="margin:0">Add the cards you hold to see your best route here. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p></div>';
    // 14 Dec (calmer Pay, Ankit + Gemini): one answer card. Always visible: the card, the value and the one step you must
    // take (a portal or voucher step is never folded away). Folded: how it works, the catch (with a short preview when a
    // monthly limit applies), the ICICI NetBanking extra and why this card wins.
    const kf = v => v >= 1e5 ? "₹" + +(v / 1e5).toFixed(1) + "L" : "₹" + +(v / 1e3).toFixed(1) + "k", vat = e ? VOUCHER_AT[e[0]] || {} : {}, plat = head.plat && VPLAT[head.plat], cardN = l(head.c.short),
     step = "direct" === head.kind ? `Pay ${l(nm)} directly with ${cardN}.` : "portal" === head.kind ? `${head.shop ? "Order on" : "Book on"} ${l(head.pname)}, not ${l(nm)}, and pay with ${cardN}.` : "icash" === head.kind ? `Buy the ${l(nm)} voucher on ICICI iShop by NetBanking, then pay ${l(nm)} with it.` : "insta" === head.kind ? `Take the ${l(nm)} Insta Deal on SmartBuy with ${cardN}, then pay ${l(nm)} with the voucher.` : `Buy the ${l(nm)} voucher on ${l(plat ? plat.short : "the voucher site")} with ${cardN} first, then pay ${l(nm)} with it.`,
     lim = head.vAmt && head.vAmt < a - 1 ? head.vAmt : "sb" === head.plat && vat.sb && vat.sb.lim ? vat.sb.lim : 0,
     prev = lim ? kf(lim) + "/mo limit" : head.x && head.x.lines.length > 1 ? "monthly cap applies" : "",
     fold = (k2, t2, sm, body) => `<details class="vd-f" data-vdf="${k2}"><summary><span>${t2}</span>${sm ? `<small>${sm}</small>` : ""}</summary><div class="vd-fb">${body}</div></details>`,
     why = "direct" !== head.kind ? `<p class="small" style="margin:0">${cardN} wins here because of the ${"portal" === head.kind ? "portal bonus" : "voucher deal"}${dir && dir.val > .5 ? `; paid directly it earns ${s(dir.val)}` : ""}.</p>` : "";
    const hv = `<div class="sheet verdict"><div class="between" style="align-items:flex-start"><div><p class="kick" style="margin:0">${"direct" === head.kind ? "Pay " + l(nm) + " with" : l(Xr(head, e))}</p><p class="vd-card">${cardN}</p><p class="vd-big num">${s(head.val)} <span class="tag good">${l(r(head.val / a))}</span></p><p class="small" style="margin:2px 0 0">${l(vk(head.c))}${"cash" !== head.c.cur ? " at " + l(_e[Fe()]) : ""}</p></div>${D(head.c)}</div>
      <p class="vd-step" data-noclamp>${step}${"direct" === head.kind && Qr(head, e) ? ` <span class="small">${l(Qr(head, e))}.</span>` : ""}</p>${head.x.lines.length > 1 ? '<p class="small vd-cap" data-noclamp>Part of this goes past a monthly limit and earns less; the figure allows for that.</p>' : ""}
      <div class="vd-folds">${"direct" === head.kind ? "" : fold("how", "How to do it", "", Zr(head, e, a))}${"direct" === head.kind ? "" : fold("catch", "The catch", prev, `<p class="small" style="margin:0">${catch_(head)}</p>`)}${icH > .5 ? fold("icici", "Bank with ICICI?", "save about " + s(icH), `<p class="small" style="margin:0">Paying by ICICI NetBanking on iShop could also save about ${s(icH)}. <button class="linkbtn" type="button" data-icicinb>I bank with ICICI</button></p>`) : ""}${fold("why", "Why " + cardN, "", why + payTail(head, nm, a).replace(/<div class="pay-share">[\s\S]*$/, ""))}</div>
      ${payTail(head, nm, a).replace(/^[\s\S]*?(<div class="pay-share">)/, "$1")}</div>`, tv = "", av = alt ? `<div class="sheet vd-alt"><p class="kick" style="margin:0">Or pay ${l(nm)} directly</p><div class="vd-alt-r">${H(alt.c)}<b>${l(alt.c.short)}</b><b class="num">${s(alt.val)}</b></div><p class="small" style="margin:4px 0 0">No voucher to buy; ${s(head.val - alt.val)} less (${l(r(alt.val / a))}). ${l(Qr(alt, e))}.</p></div>` : "";
    return hv + av + tv + movieH(e);
   })(), f = h.length ? (oRow => `<div class="sheet"><h2 class="h3">Other ways with your cards</h2><div class="opts" style="margin-top:8px">${h.slice(0, 3).map(oRow).join("")}</div>${h.length > 3 ? `<details class="vd-f vd-more"><summary><span>${h.length - 3} more ${h.length - 3 === 1 ? "way" : "ways"}</span></summary><div class="opts" style="margin-top:8px">${h.slice(3).map(oRow).join("")}</div></details>` : ""}</div>`)((t => `<button class="opt" type="button" data-card="${t.c.id}"><span>${D(t.c)}</span><span class="ot"><b>${"direct" === t.kind ? (e ? "Pay " + l(Gr(e)) + " directly with " : "Pay directly with ") + l(t.c.short) : "icash" === t.kind ? l(Xr(t, e)) : l(Xr(t, e)) + " with " + l(t.c.short)}</b><small>${l(t.disc ? "Discount " + s(t.disc) + " plus card points" : "icash" === t.kind ? "Pay by ICICI NetBanking; iCash is spent on iShop" : Qr(t, e))}</small></span><span class="ov"><b class="num">${s(t.val)}</b><small>${l(r(t.val / a))} ${"cash" === t.c.cur ? "cashback" : "pts value"}</small></span></button>`)) : "", v = p.length ? `<div class="sheet"><div class="between"><h2 class="h3">Better with a card you don't hold</h2><span class="small">This purchase only</span></div><div class="opts" style="margin-top:8px">${p.map((t => `<button class="opt" type="button" data-card="${t.c.id}"><span>${D(t.c)}</span><span class="ot"><b>${l(t.c.name)}</b><small>${l(Xr(t, e))}. ${l(Va(t.c))}.</small>${be(t.c)}</span><span class="ov"><b class="num">${s(t.val)}</b><small>${l(r(t.val / a))}</small></span></button>`)).join("")}</div><p class="small" style="margin:8px 2px 0">Judge a new card on your whole spend; the planner weighs that after fees.</p></div>` : "", y = e ? VOUCHER_AT[e[0]] : null;
   return eo.fine = y ? `<p class="small" style="margin:0">Vouchers for ${l(Gr(e))}: ${[ y.sb ? "SmartBuy (5X points or 5% cashback" + (y.sb.d ? ", or " + y.sb.d + "% off" : "") + (y.sb.lim ? "; " + s(y.sb.lim) + " a month" : "") + ")" : "", y.is ? "iShop (" + (y.is.x ? "6X points by card" : "no bonus points") + (y.is.ic ? ", or " + y.is.ic + "% iCash by NetBanking" : "") + ")" : "", y.sw ? "Amex ShopWise (5X)" : "", y.wh ? "Woohoo (" + y.wh + "% off)" : "" ].filter(Boolean).map(l).join("; ")}. Checked 29 Oct 2026.</p>` : "", b + f + v;
  }(e, t, i);
  const fine = "best" === o ? eo.fine || "" : "";
  eo.fine = "";
  return `<div class="stack">${c}${d}${vmPtsLine(1)}<details class="vd-f pay-fine"><summary><span>Assumptions</span></summary><div class="vd-fb"><p class="small" style="margin:0">Assumes this month's bonus limits are still unused, and values points ${l(se())}. Rewards depend on how the merchant's payment is coded, so a few may differ.</p>${fine}</div></details></div>`;
 }
 function to() {
  const t = k.pay, a = t.key ? [ Or[t.key] ].filter(Boolean) : Fr(t.q), s = 1 === a.length ? a[0] : null;
  s && (t.recent || [])[0] !== s[0] && (t.recent = [ s[0] ].concat((t.recent || []).filter((e => e !== s[0]))).slice(0, 6));
  const n = e("#merPick");
  n && (n.innerHTML = Dr(a, s));
  const i = e("#merRes");
  s && !k.payChecked && (k.payChecked = 1, K.home = !0);
  if (i && (i.innerHTML = (s ? amtWarn(+t.amt || 0) : "") + eo(s, s ? s[3] : t.cat)), i && s && innerWidth < 900 && to._k !== s[0]) {
   to._k = s[0];
   const r = i.getBoundingClientRect();
   r.top > innerHeight - 220 && setTimeout((() => i.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
   })), 120);
  }
 }
 function ao() {
  const t = e("#merBrowse");
  t && (t.innerHTML = Kr());
 }
 function so(e, t) {
  return ABROAD_CASH.map((a => {
   // E8 (8 Dec): the currency markup counts too, so a regular debit card (3.5%) compares fairly with zero-markup cards
   const s = e / t, n = (a.per + Math.max(a.pct / 100 * s, a.min) + (a.mark || 0) / 100 * s) * (a.gst ? 1.18 : 1) * t, i = e * a.int / 100;
   return {
    o: a,
    fee: n,
    interest: i,
    total: n + i
   };
  })).sort(((e, t) => e.total - t.total));
 }
 function no() {
  const t = k.pay, a = +t.fxSpend || 0, n = +t.fxCash || 0, i = Math.max(1, Math.round(+t.fxN || 1)), c = k.held.map((e => u[e])).filter(Boolean), d = c.map((e => {
   const t = !!(e.r && e.r.intl && e.r.intl.length), s = t ? _r("", "intl", a, null, !1, [ e ])[0] : null, n = t ? Math.max(...e.r.intl.map((t => ENG.trancheVal(k, e, t)))) : 0, i = t ? s.val > .5 ? s.val : n * a : null;
   return {
    c: e,
    has: t,
    net: i,
    x: s
   };
  })).sort(((e, t) => t.has - e.has || (t.net ?? -1e9) - (e.net ?? -1e9))), p = CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e) && e.r.intl && e.r.intl.length)), h = a > 0 ? _r("", "intl", a, null, !1, p).filter((e => e.val > .5)).sort(((e, t) => t.val - e.val)).slice(0, 3) : [], m = n > 0 ? so(n, i) : [];
  e("#abrOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">Paying by card abroad</h2>\n    <p class="sub">What each card returns on foreign-currency spends after its forex markup (shown including GST).</p>\n    <div class="grid-inp" style="margin-top:12px"><div><label class="lbl" for="fx-spend">Card spends on the trip</label><div class="money"><span aria-hidden="true">₹</span><input id="fx-spend" data-fx="fxSpend" inputmode="numeric" value="${o(a)}"></div></div></div>\n    ${c.length ? `<div class="tbl-wrap" tabindex="0" style="margin-top:12px"><table class="tbl"><thead><tr><th>Your card</th><th class="r">Markup</th><th class="r">Net return</th></tr></thead><tbody>${d.map((e => `<tr><td>${l(e.c.short)}</td><td class="r num">${null != e.c.fx ? l(String(+e.c.fx.toFixed(2))) + "%" : "—"}</td><td class="r num">${e.has ? s(e.net) : "Not modelled"}</td></tr>`)).join("")}</tbody></table></div>` : '<p class="small" style="margin-top:12px">Add your cards on the Cards page to compare them here.</p>'}\n    ${h.length ? `<h2 class="h3" style="margin-top:20px">Best cards for abroad you could get</h2><div class="opts" style="margin-top:8px">${h.map((e => Nr(e, a, {
   fee: !0,
   tag: be(e.c)
  }))).join("")}</div>` : ""}\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Cash in foreign currency (ATM)</h2>\n    <p class="sub">Total cost of the cash you need, split over the number of withdrawals. Fees include any currency markup and 18% GST; interest assumes you repay within a month.</p>\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="fx-cash">Cash needed</label><div class="money"><span aria-hidden="true">₹</span><input id="fx-cash" data-fx="fxCash" inputmode="numeric" value="${o(n)}"></div></div>\n      <div><label class="lbl" for="fx-n">Number of withdrawals</label><input class="inp" id="fx-n" data-fx="fxN" inputmode="numeric" value="${i}"></div>\n    </div>\n    ${m.length ? `<div class="tbl-wrap" tabindex="0" style="margin-top:12px"><table class="tbl"><thead><tr><th>Option</th><th class="r">Fees</th><th class="r">Interest</th><th class="r">Total</th></tr></thead><tbody>${m.map(((e, t) => `<tr><td>${l(e.o.name)}${0 === t ? ' <span class="tag ink">Cheapest</span>' : ""}</td><td class="r num">${s(e.fee)}</td><td class="r num">${e.interest ? s(e.interest) : "₹0"}</td><td class="r num">${s(e.total)} <span class="small">(${r(e.total / n)})</span></td></tr>`)).join("")}</tbody></table></div>\n    <ul class="roles" style="margin-top:12px">${m.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.o.name)}</b><div class="what">${l(e.o.note)} <a href="${e.o.src}" target="_blank" rel="noopener">Source</a></div></div></li>`)).join("")}</ul>` : '<p class="small" style="margin-top:12px">Enter an amount to compare.</p>'}\n    <p class="note">An ordinary credit card is the most expensive way to get cash: typically a 2.5% fee (at least ₹500), its forex markup, and interest from the same day. Most bank debit cards add a 3.5% markup plus an ATM fee.</p>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Debit cards worth having</h2>\n    <p class="sub">A credit card earns more on almost everything. These two are the exceptions we could verify on the bank's own pages.</p>\n    <ul class="roles" style="margin-top:12px">${DEBIT_CARDS.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.name)}</b> <span class="small">${l(e.fee)}</span><div class="what">${l(e.earn)}. ${l(e.plus)}. Watch out: ${l(e.minus)}. <a href="${e.src}" target="_blank" rel="noopener">Bank page</a></div></div></li>`)).join("")}</ul>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Before you fly</h2>\n    <ul class="roles" style="margin-top:8px">${ABROAD_TIPS.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div class="what">${l(e)}</div></li>`)).join("")}</ul>\n    <p class="small" style="margin:8px 0 0">Fees checked on the issuers' documents on 17 October 2026.</p>\n  </div>`;
 }
 const io = {
  "Earn more": [ "earn", "gift" ],
  "Avoid losses": [ "avoid", "warn" ],
  "Redeem well": [ "redeem", "plane" ],
  Abroad: [ "abroad", "intl" ],
  Housekeeping: [ "house", "info" ]
 }, ro = /Split portal|Pool points|Open airline accounts|transfer bonus|stack/i, oo = e => {
  const t = String(e).match(/^.*?[.!?](\s|$)/);
  return t ? t[0].trim() : e;
 };
 function lo() {
  const t = [ ...new Set(TRICKS.map((e => e.g))) ], a = k.trkF || "all", s = $t(), n = TRICKS.filter((e => s || !ro.test(e.t)));
  e("#trkOut").innerHTML = `<div class="chips" role="group" aria-label="Show tricks">${[ "all" ].concat(t).map((e => `<button class="chip${"all" !== e ? " c-" + (io[e] || [ "earn" ])[0] : ""}" type="button" data-trkf="${l(e)}" aria-pressed="${a === e}">${"all" === e ? "All" : l(e)} <span class="cs">${"all" === e ? n.length : n.filter((t => t.g === e)).length}</span></button>`)).join("")}</div>\n  <div class="trk-grid">${n.map((e => {
   const [t] = io[e.g] || [ "earn" ], s = String(e.d).slice(oo(e.d).length).trim();
   return `<details class="trk t-${t}"${"all" !== a && a !== e.g ? " hidden" : ""}><summary><span class="trk-ic">${M("avoid" === t ? "info" : "redeem" === t ? "flights" : "abroad" === t ? "intl" : "house" === t ? "swap" : "check")}</span><span class="trk-t"><b>${l(e.t)}</b><small>${l(oo(e.d))}</small></span></summary>${s ? `<p>${l(s)}</p>` : ""}</details>`;
  })).join("")}</div>${qt(TRICKS.length - n.length, "advanced tricks")}\n  <details class="sheet acc-plain"><summary><b>What changed recently</b> <span class="small">dated bank changes behind these numbers</span></summary>${function() {
   const e = new Date(Date.now() + 198e5).toISOString().slice(0, 10), t = e => new Date(e + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
   });
   return `<div class="sheet"><h2 class="h3">What changed recently</h2><p class="sub">Dated changes that affect the numbers here, newest first. Upcoming ones are marked. <a href="/creditcardplanner/changes" target="_blank" rel="noopener">All changes by date</a></p><ul class="roles" style="margin-top:8px">${CHANGES.slice().sort(((e, t) => t.d.localeCompare(e.d))).map((a => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(t(a.d))} · ${l(a.bank)}</b> ${a.d > e ? '<span class="tag ink">Upcoming</span>' : ""}<div class="what">${l(a.t)} <a href="${l(a.src)}" target="_blank" rel="noopener">Source</a></div></div></li>`)).join("")}</ul></div>`;
  }().replace(/^<div class="sheet"><h2 class="h3">What changed recently<\/h2>/, "<div>")}</details>`;
 }
 const co = [ [ "grocery", "Groceries", "grocery" ], [ "dining", "Dining and delivery", "dining" ], [ "online", "Online shopping", "online" ], [ "amazon", "Amazon", "amazon" ], [ "flipkart", "Flipkart", "flipkart" ], [ "flights", "Flights", "flights" ], [ "hotels", "Hotels", "hotels" ], [ "intl", "Spends abroad", "intl" ], [ "fuel", "Fuel", "fuel" ], [ "utilities", "Bills and utilities", "utilities" ], [ "education", "Education fees", "education" ], [ "insurance", "Insurance", "insurance" ], [ "jewel", "Jewellery and gold", "jewel" ], [ "upi", "UPI payments", "upi" ], [ "govt", "Tax and government", "govt" ], [ "rent", "Rent", "rent" ] ], po = [ [ "all", "All cards" ], [ "mine", "My cards" ], [ "ltf", "No annual fee" ], [ "low", "Fee under ₹1,000" ], [ "open", "Open to apply" ] ], uo = {
  intl: "Rates here are after each card's markup plus GST. Until 31 Jan 2027 a registered Visa card adds 0.5% abroad, and 10% more when tapped through Google Pay or Samsung Pay (Visa Power Travel). Zero-markup cards such as Scapia, ixigo AU and IDFC FIRST cards are the simple choice when you hold no premium card.",
  fuel: "Fuel cards pay only at their own brand, so the ranking is split by pump. Choose the card for the pump nearest home, not the one with the biggest headline rate.",
  education: "Pay on the school or university's own site or card machine where possible: third-party apps add 1% or more plus GST, which can wipe out the reward. Large fees favour Magnus for Burgundy (tiered) and cards with spend milestones such as Diners Black; Regalia Gold is the low-fee, easy-acceptance option. Diners cards are not accepted everywhere, so check first. For fees paid abroad, Visa Power Travel adds ₹12,000 on ₹1.2 lakh+ paid online to 31 Jan 2027.",
  jewel: "Most cards earn little or nothing on jewellery and gold coins, and EMI usually earns nothing. Tata Neu Infinity pays 5% at Tanishq on non-EMI purchases; Titan SBI suits the Titan group. Set the jeweller in A big purchase for an exact figure, and confirm the shop takes Diners before relying on a Diners card.",
  upi: "Only RuPay credit cards earn on UPI, and many pay less on UPI than on a normal card swipe.",
  rent: "Rent platforms charge 1–2% + GST and several banks cap or exclude rent, so the net is usually negative. Use it only to hit a milestone that pays more than the fee.",
  govt: "Tax and government payments often earn nothing or carry a fee; a few cards still count them toward milestones.",
  utilities: "HSBC Live+ pays 10% on utilities inside its ₹1,200 monthly cap since 26 Jul 2026. Check whether the biller adds a card fee.",
  grocery: "Quick-commerce apps (Zepto, Blinkit, Instamart, BigBasket) usually bill as grocery, which is how cashback cards pay 5–10% on them.",
  amazon: "Amazon Pay ICICI pays 5% for Prime members with no cap and no fee; vouchers bought on bank portals can do better but carry caps and fees."
 };
 function ho(e, t, a) {
  const s = [];
  return CARDS.forEach((n => {
   if (n.directoryOnly || !a(n)) return;
   let i = null;
   ENG.rulesFor(n, e).forEach((a => {
    if (!ENG.ruleEligible(t, a, e)) return;
    const s = ENG.trancheVal(t, n, a);
    (null === i || s > i.v) && (i = {
     v: s,
     t: a
    });
   })), i && i.v > 1e-4 && s.push({
    c: n,
    v: i.v,
    via: i.t.via,
    pool: i.t.p ? Object.keys(i.t.p)[0] : ""
   });
  })), s.sort(((e, t) => t.v - e.v || (e.c.fee || 0) - (t.c.fee || 0)));
 }
 function mo(e, t) {
  return `<ol class="cx-l">${e.slice(0, t).map(((e, t) => {
   const a = e.c, n = k.held.includes(a.id), i = e.pool && a.pools && a.pools[e.pool];
   return `<li><span class="cx-n">${t + 1}</span><button type="button" class="cx-c" data-card="${a.id}"><b>${l(a.short)}</b> ${n ? '<span class="tag">You hold</span>' : "open" !== a.status ? be(a) : ""}<small>${l(e.via)}${i ? " · " + l(i.label) : ""}</small></button><span class="cx-v"><b class="num">${r(e.v)}</b><small>${a.fee ? "Fee " + s(1.18 * a.fee) + " a year" : "No fee"}</small></span></li>`;
  })).join("")}</ol>`;
 }
 function bo() {
  const t = e("#catOut");
  if (!t) return;
  const a = co.some((e => e[0] === k.catX)) ? k.catX : "grocery", s = po.some((e => e[0] === k.catF)) ? k.catF : "all", n = Object.fromEntries(ll.map((([e, , t]) => [ e, t ]))), i = e => "all" === s || ("mine" === s ? k.held.includes(e.id) : !n[s] || n[s](e)), r = co.find((e => e[0] === a))[1];
  let o;
  if ("fuel" === a) o = [ "iocl", "bpcl", "hpcl" ].map((e => {
   const t = ho("fuel", Object.assign({}, k, {
    pump: e
   }), i);
   return `<div class="cx-sub"><h3 class="h3">${l(PUMPS[e])} pumps</h3>${t.length ? mo(t, 3) : '<p class="small">No card matches this filter.</p>'}</div>`;
  })).join(""); else {
   const e = ho(a, k, i);
   o = e.length ? mo(e, k.catAll ? 12 : 5) + (e.length > 5 ? `<button class="linkbtn" type="button" data-catall style="margin-top:8px">${k.catAll ? "Show top 5" : "Show more"}</button>` : "") : '<p class="small">No card matches this filter.</p>';
  }
  t.innerHTML = `<div class="sheet">\n    <div class="chips scroll" role="group" aria-label="Spend category">${co.map((([e, t]) => `<button class="chip" type="button" data-catx="${e}" aria-pressed="${a === e}">${l(t)}</button>`)).join("")}</div>\n    <div class="chips" role="group" aria-label="Which cards" style="margin-top:8px">${po.map((([e, t]) => `<button class="chip" type="button" data-catf="${e}" aria-pressed="${s === e}">${l(t)}</button>`)).join("")}</div>\n  </div>\n  <section class="sheet" aria-labelledby="cxT"><div class="between"><h2 class="h3" id="cxT">Best for ${l(r.toLowerCase())}</h2><span class="small">${l(se())}</span></div>\n    ${o}\n    ${uo[a] ? `<p class="note" style="margin-top:12px">${l(uo[a])}</p>` : ""}\n    <p class="small" style="margin:8px 0 0">The best rate each card pays on this spend, before monthly caps and fee waivers. Best cards for your spending weighs caps, fees and your whole wallet.</p>\n  </section>\n  <section class="sheet" aria-labelledby="ltfGT"><h2 class="h3" id="ltfGT">Good cards with no annual fee</h2>\n    <ul class="roles" style="margin-top:8px">${fo.map((([e, t, a]) => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${a && u[a] ? `<button class="linkbtn" type="button" data-card="${a}">${l(e)}</button>` : l(e)}</b>${a && k.held.includes(a) ? ' <span class="tag">You hold</span>' : ""}<div class="what">${l(t)}</div></div></li>`)).join("")}</ul></section>${featBox()}`;
 }
 const fo = [ [ "Amazon Pay ICICI", "5% on Amazon for Prime members, 1% elsewhere; no fee ever.", "amazonpay" ], [ "Scapia Federal", "No forex markup and Scapia coins on every spend; domestic lounges with a monthly spend condition.", "scapia" ], [ "ixigo AU", "No forex markup; a simple card for trips abroad.", "auixigo" ], [ "IDFC FIRST Select and WOW!", "No forex markup on Select; WOW! is a fixed-deposit card with no income check.", "idfcselect" ], [ "Kiwi RuPay (YES, AU or PNB)", "Cashback on UPI scan-and-pay through the Kiwi app.", "kiwi" ], [ "Axis SuperMoney RuPay", "Cashback on UPI through the super.money app.", "supermoney" ], [ "HSBC Visa Platinum", "Accelerated points for the first year; free for life.", "hsbcplat" ], [ "IndusInd Tiger", "Free for life with lounge visits (2 domestic a quarter, 2 international a year) and Air India transfers; the earn rate rises with annual spend. Not modelled in the planner yet.", null ] ];
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-catx],[data-catf],[data-catall]");
  t && t.closest("#catOut") && (t.dataset.catx ? k.catX = t.dataset.catx : t.dataset.catf ? k.catF = t.dataset.catf : k.catAll = !k.catAll, 
  S(), bo());
 }));
 const vo = [ [ "Le Méridien Kochi", "5 nights", "45,500 Marriott points", "45,500" ], [ "ITC Mughal, Agra (Luxury Collection)", "5 nights", "80,000 Marriott points", "80,000" ], [ "Sheraton Kosgoda, Sri Lanka", "5 nights", "88,000 Marriott points", "88,000" ], [ "Le Méridien Kuala Lumpur", "5 nights", "88,000 Marriott points", "88,000" ], [ "Hilton Kuala Lumpur", "5 nights", "80,000 Hilton points (5th night free needs Silver)", "53,500" ], [ "Hilton Bali Resort", "3 nights", "1,14,000 Hilton points", "76,000" ] ];
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-dealmine]");
  t && (k.dealMine = "1" === t.dataset.dealmine, S(), yo());
 }));
 function yo() {
  const t = e("#dealOut");
  if (!t) return;
  const a = LIVE.filter((e => ae(e) && /^(To |Ongoing|Monthly|Seasonal|Since )/.test(e.when || ""))), s = (new Date).toLocaleString("en-IN", {
   month: "long",
   year: "numeric"
  }), n = new Set, i = [ [ "Abroad and travel", [ "Visa", "Airline", "Accor" ] ], [ "Hotel and airline status", [ "Status" ] ], [ "Bank offers", [ "HDFC", "ICICI", "HSBC", "Axis", "BOB", "SBI", "Amex" ] ], [ "Extra stacks", [ "Stack" ] ] ].map((([e, t]) => {
   const s = a.filter((e => t.includes(e.tag)));
   return s.forEach((e => n.add(e))), [ e, s ];
  })), r = a.filter((e => !n.has(e)));
  r.length && i.push([ "Other", r ]);
  const o = ho("intl", k, (e => k.held.includes(e.id))).slice(0, 3), H = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), mine = H.length && false !== k.dealMine, BK = { HDFC: /HDFC/, ICICI: /ICICI/, HSBC: /HSBC/, Axis: /Axis/, BOB: /Baroda|BOB/, SBI: /SBI/, Amex: /Amex|American Express/ }, nets = H.map((e => cnetOf(e.id) || "")), fit = e => BK[e.tag] ? H.some((t => BK[e.tag].test(t.bank + " " + t.name))) : "Visa" === e.tag ? nets.some((e => /^v/.test(e))) || !nets.some(Boolean) : !/Mastercard/.test(e.t + e.d) || nets.some((e => /^m/.test(e))) || !nets.some(Boolean), all = i.reduce(((e, [, t]) => e + t.length), 0), mn = i.reduce(((e, [, t]) => e + t.filter(fit).length), 0);
  mine && i.forEach((e => e[1] = e[1].filter(fit)));
  t.innerHTML = `${H.length ? `<div class="chips" role="group" aria-label="Which offers" style="margin:0 0 4px"><button class="chip" type="button" data-dealmine="1" aria-pressed="${!!mine}">For my cards (${mn})</button><button class="chip" type="button" data-dealmine="0" aria-pressed="${!mine}">All offers (${all})</button></div>${mine && !mn ? '<p class="small">No running offer is for your cards right now.</p>' : ""}` : ""}${i.filter((([, e]) => e.length)).map((([e, t]) => `<section class="sheet"><h2 class="h3">${l(e)}</h2><ul class="roles" style="margin-top:8px">${t.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.t)}</b> <span class="tag">${l(e.tag)}</span><div class="what"><span class="small">${l(e.when)}.</span> ${l(e.d)}</div></div></li>`)).join("")}</ul></section>`)).join("")}\n  <section class="sheet"><h2 class="h3">Your best card abroad, before Visa's bonus</h2>\n    ${o.length ? mo(o, 3) : '<p class="small">Add your cards to see which one to carry.</p>'}\n    <p class="note" style="margin-top:8px">If the card is a Visa, register it on visapowertravel.com and tap through Google Pay or Samsung Pay abroad for up to 10.5% more until 31 Jan 2027.</p>\n    <button class="linkbtn" type="button" data-go="pay" data-gosub="cats" data-catgo="intl">All cards ranked for spends abroad</button></section>\n  <details class="sheet acc-plain"><summary><b>What 1 lakh Amex points buys in hotels</b></summary>\n    <p class="sub">Amex points move 1:1 to Marriott and 1:1.5 to Hilton. Marriott gives the 5th night free on award stays with no status; Hilton does for Silver and above. Indicative prices from October 2026; check the full stay on the hotel site before moving points.</p>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Hotel</th><th>Stay</th><th class="num">Amex points</th></tr></thead><tbody>${vo.map((e => `<tr><td><b>${l(e[0])}</b><div class="small">${l(e[2])}</div></td><td>${l(e[1])}</td><td class="num">${l(e[3])}</td></tr>`)).join("")}</tbody></table></div></details>\n  <details class="sheet acc-plain"><summary><b>Movies: BookMyShow and District</b> <span class="small">${MOVIES.filter((e => e[3] && k.held.includes(e[3]))).length} on your cards</span></summary>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl"><thead><tr><th>Card</th><th>Offer</th></tr></thead><tbody>${MOVIES.slice().sort(((e, t) => k.held.includes(t[3]) - k.held.includes(e[3]))).map((e => `<tr><td><b>${l(e[0])}</b> ${e[3] && k.held.includes(e[3]) ? '<span class="tag">You hold</span>' : ""}</td><td>${l(e[1])}${e[2] ? `<div class="small">${l(e[2])}</div>` : ""}</td></tr>`)).join("")}</tbody></table></div>\n    <p class="small" style="margin:8px 0 0">Monthly limits and minimum tickets apply; add-on cards usually work too. Check the offer in the app before paying.</p></details>\n  <details class="sheet acc-plain"><summary><b>Ended, so skip these</b></summary><ul class="roles" style="margin-top:8px">${DEAD.slice(0, 6).map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.t)}</b><div class="what">${l(e.d)}</div></div></li>`)).join("")}</ul></details>\n  <div class="chips"><button class="chip" type="button" data-go="pay" data-gosub="offers">Check an offer in the evaluator</button><button class="chip" type="button" data-go="pay" data-gosub="tricks">Money-saving tips</button></div>\n  <p class="small">Offers checked ${l(s)}; only those running at least another month are listed. Banks change terms without notice.</p>`;
 }
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-catgo]");
  t && (k.catX = t.dataset.catgo, S());
 }), !0);
 const go = [ [ "flights", "Flight tickets", "Booked online, paid in rupees" ], [ "hotels", "Hotel stays", "Booked online, paid in rupees" ], [ "intl", "Card payments abroad", "Shops, restaurants and taxis, in foreign currency" ] ];
 const TRCH = [ [ "goa", "Goa long weekend" ], [ "dubai", "Dubai, 4 nights" ], [ "thai", "Thailand, a week" ], [ "europe", "Europe, 10 days" ] ], TRV = {
  goa: { flights: 12e3, hotels: 2e4, intl: 0, cash: 0 },
  dubai: { flights: 3e4, hotels: 35e3, intl: 25e3, cash: 1e4 },
  thai: { flights: 35e3, hotels: 3e4, intl: 3e4, cash: 15e3 },
  europe: { flights: 12e4, hotels: 12e4, intl: 8e4, cash: 3e4 }
 };
 document.addEventListener("click", (e => {
  const t = e.target.closest("[data-trch]");
  t && TRV[t.dataset.trch] && (Object.assign(k.trip, TRV[t.dataset.trch]), S(), $o());
 }));
 function $o() {
  e("#tripOut").innerHTML = function() {
   const e = k.trip, t = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), a = {
    flights: [ "flights", "#0E9F9A" ],
    hotels: [ "hotels", "#8E5AC8" ],
    intl: [ "intl", "#2F7BD6" ],
    cash: [ "cash", "#5E9E4F" ]
   }, i = {}, r = (t, s, n) => `<label class="qk-r" for="tr-${t}"><span class="qk-n">${N(a[t][0], a[t][1])}<span><b>${s}</b><small>${n}</small></span></span><span class="money"><span aria-hidden="true">₹</span><input id="tr-${t}" data-trip="${t}" inputmode="numeric" autocomplete="off" value="${o(e[t])}"></span></label><div class="qk-o">${i[t] || ""}</div>`;
   let c = "";
   if (t.length) {
    let a = 0;
    const r = (t, a) => {
     const s = Object.fromEntries(CATS.map((e => [ e.id, 0 ]))), n = Object.assign({}, k, {
      oneOff: !0,
      merchant: "__unlisted",
      portalOk: a,
      spend: Object.assign(s, {
       flights: e.flights,
       hotels: e.hotels
      })
     }), i = ENG.spendPlan(n, {
      flights: t.id,
      hotels: t.id
     }).by, r = e => ({
      val: i[e].lines.reduce(((e, t) => e + t.val), 0),
      via: i[e].lines[0] ? i[e].lines[0].t.via : "",
      pt: !(!i[e].lines[0] || !i[e].lines[0].t.pt)
     });
     return {
      flights: r("flights"),
      hotels: r("hotels")
     };
    }, o = [];
    t.forEach((e => [ !1, !0 ].forEach((t => o.push({
     c: e,
     p: t,
     r: r(e, t)
    })))));
    let d = null;
    o.forEach((t => o.forEach((a => {
     if (t.c.id === a.c.id && t.p !== a.p) return;
     const s = (e.flights ? t.r.flights.val : 0) + (e.hotels ? a.r.hotels.val : 0);
     (!d || s > d.v + .5) && (d = {
      v: s,
      f: t,
      h: a
     });
    }))));
    const p = {
     flights: d && {
      c: d.f.c,
      ...d.f.r.flights
     },
     hotels: d && {
      c: d.h.c,
      ...d.h.r.hotels
     }
    };
    const allO = o, altL = (L, nm) => L.length ? `<span class="trip-alts">${L.map((e => `<span><b>${l(e.c.short)}</b>${e.pt ? " via bank site" : ""} <span class="num">${s(e.val)}</span></span>`)).join("")}</span>` : "";
    go.filter((([t]) => e[t] > 0)).map((([n, r]) => {
     if ("intl" !== n) {
      const t = p[n], o = t ? t.val : 0, seen = new Set([ t ? t.c.id + "|" + !!t.pt : "" ]), alts = allO.map((e => ({
       c: e.c,
       ...e.r[n]
      }))).filter((e => e.val > .5)).sort(((e, t) => t.val - e.val)).filter((e => {
       const t = e.c.id + "|" + !!e.pt;
       return !seen.has(t) && (seen.add(t), !0);
      })).slice(0, 2);
      return a += o, i[n] = `<span class="qk-c trip"><span class="qk-l">Use</span><span><b>${t && o > .5 ? l(t.c.short) : "None of your cards earns"}</b>${t && o > .5 ? `<small style="display:block">${l(t.pt ? "Book on the bank's travel site: " + t.via : t.via)}</small>` : ""}</span><b class="num ${o > .5 ? "pos" : ""}">${s(o)}<small> back</small></b>${altL(alts)}</span>`, 
      `<li><div><b>${l(r)}: ${t && o > .5 ? l(t.c.name) : "none of your cards"}</b>${t && t.pt ? ' <span class="tag ink">Book on the bank portal</span>' : ""}<div class="what">${l(t && o > .5 ? t.via : "Earns nothing here")}</div></div><div class="num pos">${s(o)}<small class="small" style="display:block;font-weight:400">${s(e[n])} spend</small></div></li>`;
     }
     const o = _r("", n, e[n], null, !1, t).sort(((e, t) => t.val - e.val));
     let c = o[0], d = c && c.lines[0] ? c.lines[0].t.via : "", u = c ? c.val : 0;
     if ("intl" === n && (!c || c.val <= .5)) {
      const a = t.filter((e => e.r.intl && e.r.intl.length)).map((t => ({
       c: t,
       v: Math.max(...t.r.intl.map((e => ENG.trancheVal(k, t, e)))) * e[n]
      }))).sort(((e, t) => t.v - e.v))[0];
      a && (c = {
       c: a.c
      }, u = a.v, d = "Least costly of your cards abroad after its forex markup");
     }
     return a += u + 0, i[n] = `<span class="qk-c trip"><span class="qk-l">Use</span><span><b>${c ? l(c.c.short) : "None of your cards"}</b></span><b class="num ${u >= 0 ? "pos" : "neg"}">${u >= 0 ? s(u) + "<small> back</small>" : "−" + s(-u) + "<small> extra cost</small>"}</b>${altL(o.filter((e => c && e.c.id !== c.c.id && e.val > .5)).filter(((e, t, a) => a.findIndex((t => t.c.id === e.c.id)) === t)).slice(0, 2))}</span>`, 
     `<li><div><b>${l(r)}: ${c ? l(c.c.name) : "none of your cards"}</b><div class="what">${l(d || "Earns nothing here")}</div></div><div class="num ${u >= 0 ? "pos" : "neg"}">${u >= 0 ? s(u) : "−" + s(-u)}<small class="small" style="display:block;font-weight:400">${s(e[n])} spend</small></div></li>`;
    })).join("");
    let u = "";
    if (e.cash > 0) {
     const t = so(e.cash, 2)[0];
     a -= t.total, i.cash = `<span class="qk-c trip"><span class="qk-l">Use</span><span><b>${l(t.o.name)}</b></span><b class="num neg">−${s(t.total)}<small> fees</small></b></span>`, 
     u = `<li><div><b>Cash: ${l(t.o.name)}</b><div class="what">Cheapest way to get this cash, assuming two withdrawals. ${l(t.o.note || "")}</div></div><div class="num neg">−${s(t.total)}<small class="small" style="display:block;font-weight:400">fees and interest</small></div></li>`;
    }
    c = `<div class="between" style="margin-top:8px"><b>This trip gives you back</b><b class="num ${a >= 0 ? "pos" : "neg"}">${a >= 0 ? s(a) : "−" + s(-a)}</b></div>`;
    const h = CARDS.filter((e => !k.held.includes(e.id) && "open" === e.status && ENG.eligible(k, e))), m = t => e.intl > 0 ? _r("", "intl", e.intl, null, !1, [ t ])[0].val : 0, b = t => Math.max(...[ !1, !0 ].map((a => {
     const s = r(t, a);
     return (e.flights ? s.flights.val : 0) + (e.hotels ? s.hotels.val : 0);
    }))) + m(t), f = (d ? d.v : 0) + Math.max(0, ...t.map(m)), v = h.map((e => ({
     c: e,
     g: b(e) - f
    }))).filter((e => e.g > 500)).sort(((e, t) => t.g - e.g)).slice(0, 2);
    v.length && (c += `<p class="small" style="margin:12px 0 4px">Cards that would earn more on this trip alone (a card is worth getting for your whole year, so check Best cards too):</p><ul class="roles aplist">${v.map((e => `<li><div><b>${l(e.c.name)}</b>${As(e.c)}<div class="what">${l(Va(e.c))}</div></div><div class="num pos">${n(e.g)}</div></li>`)).join("")}</ul>${v.some((e => xs(e.c))) ? `<p class="small" style="margin:8px 0 0">${l(REF_NOTE)}</p>` : ""}`);
   } else c = '<p class="note">Add the cards you hold to see which one to use for each part of the trip. <button class="linkbtn" type="button" data-go="cards">Add my cards</button></p>';
   return `<div class="sheet"><h2 class="h3">Spending on a trip</h2><p class="sub">Type rough amounts for one trip, or start from a typical one. The card to use shows next to each one.</p><div class="chips" role="group" aria-label="Typical trips" style="margin:10px 0 4px">${TRCH.map((([e, t]) => `<button class="chip" type="button" data-trch="${e}">${l(t)}</button>`)).join("")}</div><p class="small" style="margin:4px 0 8px">Going abroad? <button class="linkbtn" type="button" data-go="travel" data-gosub="country">Open the trip guide</button> for visas, money, lounges and your points in 52 countries.</p><div class="qk">${go.map((([e, t, a]) => r(e, t, a))).join("") + r("cash", "Cash in foreign currency", "ATM withdrawals or forex notes")}</div></div>\n    <div class="sheet" id="tripRes" aria-live="polite"><h2 class="h3">Trip summary</h2>${c}<p class="small" style="margin:12px 0 0">Assumes this month's bonus limits are unused and values points ${l(se())}. Paying hotels at the desk abroad counts as spends abroad, not an online booking.</p></div>`;
  }();
 }
 function wo() {
  e("#trkOut").addEventListener("click", (e => {
   const t = e.target.closest("[data-trkf]");
   t && (k.trkF = t.dataset.trkf, S(), lo());
  }));
  const t = e("#v-pay");
  t.addEventListener("change", (e => {
   const t = e.target;
   if (!t.dataset.trip) return;
   const a = f(t.value);
   k.trip[t.dataset.trip] = a.ok ? Math.min(1e8, a.value) : 0, S();
   const s = window.scrollY;
   t.id;
   $o(), window.scrollTo(0, s);
  }));
  const a = c((() => {
   to(), S();
  }), 180), s = c(ao, 500);
  t.addEventListener("input", (t => {
   const n = t.target;
   if ("q" === n.dataset.mer) return k.pay.q = n.value.slice(0, 80), k.pay.key = "", 
   void a();
   if ("amt" === n.dataset.mer) {
    const e = f(n.value);
    return k.pay.amt = e.ok && e.value <= b ? e.value : 0, n.setAttribute("aria-invalid", String(!(e.ok && e.value <= b))), 
    a(), void s();
   }
   if (n.dataset.fx) {
    const t = f(n.value);
    let a = t.ok && t.value <= b ? t.value : 0;
    "fxN" === n.dataset.fx && (a = Math.min(50, Math.max(1, Math.round(a || 1)))), k.pay[n.dataset.fx] = a, 
    S(), clearTimeout(wo.t), wo.t = setTimeout((() => {
     const t = n.id, a = n.selectionStart;
     no();
     const s = e("#" + t);
     if (s) {
      s.focus();
      try {
       s.setSelectionRange(a, a);
      } catch (e) {}
     }
    }), 400);
   }
  })), t.addEventListener("change", (e => {
   const t = e.target;
   "cat" === t.dataset.mer && (k.pay.cat = h[t.value] ? t.value : "offline", to(), 
   S());
  })), t.addEventListener("focusout", (e => {
   const t = e.target;
   "amt" === t.dataset.mer && (t.value = o(k.pay.amt));
  })), t.addEventListener("click", (t => {
   const a = t.target.closest("button");
   if (a) if (a.dataset.merKey) {
    const t = Or[a.dataset.merKey];
    if (!t) return;
    k.pay.key = t[0], k.pay.q = t[1];
    const s = e("#mer-q");
    if (s && (s.value = t[1]), to(), ao(), S(), a.closest("#merBrowse")) {
     const t = e("#merOut");
     t && t.scrollIntoView({
      block: "start",
      behavior: d() ? "auto" : "smooth"
     });
    }
   } else {
    if (a.dataset.merGrp) return k.pay.grp = a.dataset.merGrp, ao(), void S();
    if (a.dataset.merView) return k.pay.view = a.dataset.merView, to(), void S();
    if (a.hasAttribute("data-mer-clear")) {
     const t = k.pay.key ? [ Or[k.pay.key] ] : Fr(k.pay.q);
     t[0] && (k.pay.cat = t[0][3]), k.pay.key = "", k.pay.q = "";
     const a = e("#mer-q");
     return a && (a.value = ""), to(), void S();
    }
   }
  }));
 }
 const ko = {
  "ALL Accor": "accor",
  "Marriott Bonvoy": "marriott",
  "Air India Maharaja Club": "airindia",
  "Singapore KrisFlyer": "krisflyer",
  "Club ITC": "itc",
  "IHG One Rewards": "ihg"
 }, xo = "Avios (Qatar, British Airways, Finnair, Iberia)";
 const So = [ [ /Qatar|Avios|Finnair|\bBA\b/i, "qatar" ], [ /KrisFlyer/i, "krisflyer" ], [ /Air India/i, "airindia" ], [ /JAL/i, "jal" ], [ /Flying Blue/i, "flyingblue" ], [ /Asia Miles|Cathay/i, "asiamiles" ] ];
 const Ao = {
  transfer: "Transfer",
  portal: "Book with points",
  catalogue: "Vouchers and products",
  cash: "Cash back",
  fuel: "Fuel",
  programme: "Programme"
 };
 function Mo() {
  const t = function() {
   const e = gn(), t = Object.keys(REDEEM).filter((e => (REDEEM[e] || []).length && CUR[e]));
   return {
    held: e.filter((e => t.includes(e))).sort(((x, y) => (CUR[y].savvy - CUR[y].simple) - (CUR[x].savvy - CUR[x].simple))),
    all: t
   };
  }();
  let a = k.guide && CUR[k.guide] && t.all.includes(k.guide) ? k.guide : t.held[0] || "hdfc";
  const s = Mn(a), n = $t() ? s : s.filter(xt), i = n.length ? n : s.slice(0, 1), r = s.length - i.length, o = k.held.filter((e => u[e] && u[e].cur === a)).map((e => u[e].short)).join(", ") || CUR[a].who;
  e("#guideOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">How to redeem, step by step</h2>\n    <p class="sub">Pick your points. The best three ways to use them come first, each with the steps.</p>\n    <label class="lbl" for="guide-cur" style="margin-top:12px">${t.held.length ? "Your points, or any other card" : "Card or points currency"}</label>\n    <select class="inp" id="guide-cur" data-guide-sel>${(() => {
   const op = e => `<option value="${e}" ${e === a ? "selected" : ""}>${l(CUR[e].label.replace(/ at \d+:\d+$/, ""))} (${l(CUR[e].who)})</option>`;
   return t.held.length ? `<optgroup label="Your cards">${t.held.map(op).join("")}</optgroup><optgroup label="Other cards">${t.all.filter((e => !t.held.includes(e))).map(op).join("")}</optgroup>` : t.all.map(op).join("");
  })()}</select>\n  </div>\n  <div class="sheet">\n    <div class="between" style="align-items:flex-start;flex-wrap:wrap"><div><h2 class="h3">${B((CARDS.find((e => e.cur === a)) || {}).bank)}${l(CUR[a].label.replace(/ at \d+:\d+$/, ""))}</h2><p class="small" style="margin:2px 0 0">${l(o)}</p></div><span class="small">Value per point</span></div>\n    <div style="margin-top:12px">${(x => x.slice(0, 3).join("") + (x.length > 3 ? `<details class="acc"><summary><span>More ways to use them (${x.length - 3})</span></summary><div class="body">${x.slice(3).join("")}</div></details>` : ""))(i.map(((e, t) => {
   const s = function(e, t) {
    const a = REDEEM_WHERE[e] || "Your bank's app, Rewards", s = XFER[e], n = function(e, t, a) {
     return "marriott" === a || "avios" === a ? "programme" : /fuel/i.test(e) ? "fuel" : /statement|cash/i.test(e) && !/catalogue|voucher/i.test(e) ? "cash" : t && /KrisFlyer|Avios|Qatar|Air India|JAL|Accor|Marriott|Finnair|Flying Blue|\bBA\b/i.test(e) ? "transfer" : /SmartBuy flights|iShop|Travel EDGE|app travel|RBL Rewards|YES Rewardz|MakeMyTrip|IRCTC|Scapia|flights and hotels|bookings/i.test(e) ? "portal" : "catalogue";
    }(t.t, t.r, e), i = [];
    if ("transfer" === n) {
     const e = So.find((([e]) => e.test(t.t))), n = e && PROGS[e[1]];
     i.push([ "Open the programme account first", "Join it free if you have not. The name on it must match your card exactly, or the transfer can bounce." ]), 
     i.push([ "Find the seat or room before moving points", n ? n.steps[0][0] + ": " + n.steps[0][1] : "Search award availability on the programme's own site (the Flights tab lists live search tools). Transfers cannot be reversed." ]), 
     i.push([ "Transfer", `${s ? s.how : a}. Add your membership number, choose the amount and confirm.${t.r ? " Ratio " + t.r + " (bank points : partner points)." : ""}` ]), 
     /Finnair, then/i.test(t.t) && i.push([ "Move the Avios on", "Once they land at Finnair Plus, combine them into your Qatar or British Airways account at avios.com, 1:1. Finnair Avios expire after 18 months without activity." ]), 
     i.push([ "Wait for the points to land", (s ? s.time + "." : "Usually one to a few days.") + (s && s.cap ? " Caps: " + s.cap + "." : "") ]), 
     i.push([ "Book straight away", "Award seats can disappear while points are in transit, so book as soon as they arrive." ]);
    } else "portal" === n ? (i.push([ "Open the booking portal", a + "." ]), i.push([ "Search and choose", "Pick the flight, hotel or booking as usual. Compare the price with the airline or hotel site first." ]), 
    i.push([ "Pay with points", "At payment, choose to use points for all or part of the price; any balance goes on the card. Some banks limit the share you can pay with points." ])) : "catalogue" === n ? (i.push([ "Open the rewards catalogue", a + "." ]), 
    i.push([ "Pick the voucher or product", "Check the points price against the ₹ value shown here before you confirm." ]), 
    i.push([ "Use it", "Vouchers usually arrive by email or SMS within a day or two; check their expiry." ])) : "cash" === n ? (i.push([ "Open rewards", a + "." ]), 
    i.push([ "Choose statement credit or cashback", "The credit shows on a later statement. This is usually the lowest value per point, so use it only for small leftover balances." ])) : "fuel" === n ? i.push([ "Redeem at the pump or in the app", a + ". Ask the attendant before paying if redeeming at the outlet." ]) : i.push([ "Use the programme directly", a + "." ]);
    return {
     kind: n,
     steps: i
    };
   }(a, e);
   return `<details class="acc"${0 === t ? " open" : ""}><summary><span style="min-width:0">${l(e.t)} ${0 === t ? '<span class="tag ink">Best value</span>' : ""}<span class="small" style="display:block">${l(Ao[s.kind])}${e.r ? " · " + l(e.r) : ""}${e.n ? " · " + l(e.n) : ""}</span></span><b class="num" style="margin-left:auto;padding-left:12px">₹${l((+e.v).toFixed(2))}</b></summary><div class="body"><ol class="steps">${s.steps.map((([e, t]) => `<li><div><b>${l(e)}</b><p>${l(t)}</p></div></li>`)).join("")}</ol></div></details>`;
  })))}</div>\n    ${qt(r, 1 === r ? "option (airline transfers abroad)" : "options (airline transfers abroad)")}<p class="small" style="margin:12px 0 0">Values are typical for India in 2026 and depend on finding award space. Banks change ratios and fees; check the bank's page before a large transfer.</p>\n  </div>`;
 }
 const Eo = "/api/public/flight-fares";
 // 13 Dec issue audit (4): real-visit speed, sent to Google Analytics as numbers only (no cards, spends or amounts):
 // LCP, CLS (x1000), the slowest interaction (INP) and the time to the first plan number, with phone or wide screen.
 // Skipped off vybemoney.co.in and when the visitor turned analytics off (gtag is then never loaded).
 (() => {
  try {
   if (!/(^|\.)vybemoney\.co\.in$/.test(location.hostname) || !window.PerformanceObserver) return;
   const send = window.__vmVital = (n, v) => { "function" == typeof window.gtag && isFinite(v) && window.gtag("event", "vm_vital", { metric_name: n, value: Math.round(v), device: innerWidth < 760 ? "phone" : "wide" }); };
   let lcp = 0, cls = 0, inp = 0, sent = 0;
   const ob = (t, f, o) => { try { new PerformanceObserver((l => l.getEntries().forEach(f))).observe(Object.assign({ type: t, buffered: !0 }, o || {})); } catch (x) {} };
   ob("largest-contentful-paint", (e => { lcp = e.startTime; })), ob("layout-shift", (e => { e.hadRecentInput || (cls += e.value); })), ob("event", (e => { e.interactionId && (inp = Math.max(inp, e.duration)); }), { durationThreshold: 40 });
   addEventListener("visibilitychange", (() => { "hidden" !== document.visibilityState || sent || (sent = 1, lcp && send("LCP", lcp), send("CLS", 1e3 * cls), inp && send("INP", inp)); }));
  } catch (x) {}
 })();
 // 10 Dec (report H): a health counter for script errors in the planner (the name only, once per visit; no message text)
 window.addEventListener("error", (() => { window.track && window.track("js_error"); })), window.addEventListener("unhandledrejection", (() => { window.track && window.track("js_reject"); }));
 // audit 13 Dec (#5): events may carry a few non-personal labels (which card, which screen, which mode), never amounts
 window.track = function(e, p) {
  try {
   if (!/(^|\.)vybemoney\.co\.in$/.test(location.hostname) || !window.VM_EVENTS) return;
   const P = {};
   p && [ "card_id", "surface", "mode", "rank" ].forEach((k => { const v = null == p[k] ? "" : String(p[k]); /^[A-Za-z0-9_-]{1,40}$/.test(v) && (P[k] = v); }));
   // AN2 (13 Dec): repeats count. A few names stay once a visit; the rest go to Google Analytics every time (up to 30 a
   // visit per name), while the database beacon still sends each name once a visit.
   const t = "vm-ev-" + e + (P.card_id ? ":" + P.card_id : ""), once = /^(first_visit|orient_seen|setup_start|results_seen|js_error|js_reject|example|return_visit)$/.test(e), c = +sessionStorage.getItem(t) || 0;
   if (c && once || c >= 30) return;
   sessionStorage.setItem(t, String(c + 1));
   if (c) return void ("function" == typeof window.gtag && window.gtag("event", "vm_" + String(e).slice(0, 32), P));
   const a = JSON.stringify({
    action: "event",
    name: String(e).slice(0, 32)
   });
   navigator.sendBeacon && navigator.sendBeacon(Eo, new Blob([ a ], {
    type: "application/json"
   }));
   // 10 Dec (OQ23): the same name also goes to Google Analytics as an event (name only, never amounts or cards), because
   // the server on Netlify cannot reach the database that stores these counts
   "function" == typeof window.gtag && window.gtag("event", "vm_" + String(e).slice(0, 32), P);
  } catch (e) {}
 };
 const Co = () => /(^|\.)vybemoney\.co\.in$|\.lovable\.app$|^localhost$|^127\.0\.0\.1$/.test(location.hostname), To = {
  busy: !1,
  res: null,
  err: "",
  links: {},
  linksBusy: ""
 }, Io = new Map;
 async function jo(e) {
  let t;
  if (e && "search" === e.action && track("fare_search"), await vmFlags(), window.VM_OFF.has("fares")) throw new Error("Live fares are paused for a short while. The trip guide still shows typical fares and points prices.");
  const a = "function" == typeof AbortController ? new AbortController : null, s = a ? setTimeout((() => a.abort()), 25e3) : 0;
  try {
   t = await fetch(Eo, {
    method: "POST",
    headers: {
     "Content-Type": "application/json"
    },
    body: JSON.stringify(e),
    signal: a ? a.signal : void 0
   });
  } catch (e) {
   throw new Error(e && "AbortError" === e.name ? "The fare search took too long. Please try again." : "Could not reach live fares. Check your connection and try again.");
  } finally {
   clearTimeout(s);
  }
  let n = null;
  try {
   n = await t.json();
  } catch (e) {
   n = null;
  }
  if (!t.ok || !n || n.error) {
   const e = n && n.error || "";
   429 === t.status && track("fare_429");
   if (/not configured/i.test(e)) throw new Error("Live fares are switching on shortly. Until then, enter a fare you found yourself below to compare points with cash.");
   throw new Error(e || "Live fares are unavailable right now. Please try again.");
  }
  return n;
 }
 const Lo = e => String(e || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 3), Bo = e => Math.floor(e / 60) + "h " + String(e % 60).padStart(2, "0") + "m", Ro = e => (e || "").slice(11, 16), Oo = () => new Date(Date.now() + 198e5).toISOString().slice(0, 10);
 // S9 (8 Dec): popular routes, named by city
 const AP_CITY = { BOM: "Mumbai", DEL: "Delhi", BLR: "Bengaluru", MAA: "Chennai", HYD: "Hyderabad", CCU: "Kolkata", DXB: "Dubai", SIN: "Singapore", BKK: "Bangkok", LHR: "London", JFK: "New York", CDG: "Paris", GOI: "Goa" }, LV_ROUTES = [ [ "BOM", "DXB" ], [ "DEL", "LHR" ], [ "BLR", "SIN" ], [ "BOM", "BKK" ], [ "DEL", "JFK" ], [ "BOM", "GOI" ] ];
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-lvr]");
  if (!a) return;
  const [n, i] = a.dataset.lvr.split("-");
  k.live.from = n, k.live.to = i, S();
  const r = e("#lv-from"), c = e("#lv-to");
  r && (r.value = n), c && (c.value = i);
 }));
 function Fo() {
  const e = k.live;
  return `<div class="sheet" id="liveSheet">\n    <h2 class="h3">Live cash fares</h2>\n    <ul class="pts-b"><li>Search today's fares, then see what your card earns or whether points beat cash.</li><li>Prices come from third-party feeds and can differ from the airline's own site; some airlines (like SpiceJet) may be missing. Always check the final price on the booking page before you pay.</li></ul>\n    ${Co() ? "" : '<p class="note">Live fares run on vybemoney.co.in/creditcardplanner. This preview cannot reach the fare server, so searching is switched off here.</p>'}\n    <div class="chips scroll" role="group" aria-label="Popular routes" style="margin-top:12px">${LV_ROUTES.map((([a, b]) => `<button class="chip" type="button" data-lvr="${a}-${b}">${l((AP_CITY[a] || a) + " → " + (AP_CITY[b] || b))}</button>`)).join("")}</div>\n    <form id="liveForm" class="grid-inp" style="margin-top:12px" autocomplete="off">\n      <div><label class="lbl" for="lv-from">From <span class="lbl-h">city or code</span></label><input class="inp" id="lv-from" data-lv="from" list="lv-ap-from" maxlength="40" placeholder="Mumbai or BOM" value="${l(e.from)}"><datalist id="lv-ap-from"></datalist></div>\n      <div><label class="lbl" for="lv-to">To <span class="lbl-h">city or code</span></label><input class="inp" id="lv-to" data-lv="to" list="lv-ap-to" maxlength="40" placeholder="London or LHR" value="${l(e.to)}"><datalist id="lv-ap-to"></datalist></div>\n      <div><label class="lbl" for="lv-date">Departure</label><input class="inp" type="date" id="lv-date" data-lv="date" min="${Oo()}" value="${l(e.date)}"></div>\n      <div><label class="lbl" for="lv-ret">Return (optional)</label><input class="inp" type="date" id="lv-ret" data-lv="ret" min="${Oo()}" value="${l(e.ret)}"></div>\n      <div><label class="lbl" for="lv-cabin">Cabin</label><select class="inp" id="lv-cabin" data-lv="cabin">${[ [ "economy", "Economy" ], [ "premium_economy", "Premium economy" ], [ "business", "Business" ], [ "first", "First" ] ].map((([t, a]) => `<option value="${t}" ${e.cabin === t ? "selected" : ""}>${a}</option>`)).join("")}</select></div>\n      <div><label class="lbl" for="lv-ad">Adults</label><select class="inp" id="lv-ad" data-lv="adults">${[ 1, 2, 3, 4, 5, 6 ].map((t => `<option ${+e.adults === t ? "selected" : ""}>${t}</option>`)).join("")}</select></div>\n      ${[ "BOM", "NMI" ].includes(Lo(e.from)) || [ "BOM", "NMI" ].includes(Lo(e.to)) ? `<label class="small" style="grid-column:1/-1;display:flex;gap:8px;align-items:center"><input type="checkbox" data-lv-near ${!1 !== e.near ? "checked" : ""}> Include both Mumbai airports (BOM and Navi Mumbai NMI)</label>` : ""}\n      <div style="grid-column:1/-1"><button class="btn block" type="submit" ${Co() && !To.busy ? "" : "disabled"}>${To.busy ? "Searching…" : "Search live fares"}</button></div>\n    </form>\n    <div id="liveRes" aria-live="polite">${Jo()}</div>\n  </div>`;
 }
 const _o = {
  view: "best",
  stops: [],
  air: [],
  dep: [],
  all: !1
 }, Po = [ [ "early", "Before 6 am", 0, 6 ], [ "morning", "6 am–noon", 6, 12 ], [ "afternoon", "Noon–6 pm", 12, 18 ], [ "evening", "After 6 pm", 18, 24 ] ], No = [ [ /^air india/i, "airindia" ], [ /qatar/i, "qatar" ], [ /singapore/i, "krisflyer" ], [ /air france|klm/i, "flyingblue" ], [ /japan airlines|^jal/i, "jal" ], [ /cathay/i, "asiamiles" ] ];
 function Do(e) {
  const t = REDEEM[e] || [], a = e => t.find((t => e.test(t[0]) && +t[2] > 0)), s = a(/^(iShop|SmartBuy|Travel EDGE)/i) || a(/(portal|app travel|RBL Rewards|Rewardz).*(flight|booking|travel)|flights.*(hotels|bookings)/i);
  if (!s) return null;
  const n = /Up to (\d+)%/i.exec(s[3] || ""), i = (/iShop|SmartBuy|Travel EDGE|YES Rewardz|RBL Rewards|IDFC app|Scapia app/i.exec(s[0]) || [ "the bank's rewards site" ])[0];
  return {
   cur: e,
   v: +s[2],
   cap: n ? +n[1] / 100 : 1,
   how: i
  };
 }
 const Ho = {
  economy: [ 0, 1 ],
  premium_economy: [ 2 ],
  business: [ 3 ],
  first: [ 4 ]
 }, zo = {
  economy: 0,
  premium_economy: 1,
  business: 2,
  first: 3
 }, Go = {
  "air india": "AI",
  "singapore airlines": "SQ",
  "british airways": "BA",
  "cathay pacific": "CX",
  "japan airlines": "JL",
  finnair: "AY",
  "malaysia airlines": "MH",
  "srilankan airlines": "UL",
  qantas: "QF",
  "qantas airways": "QF",
  iberia: "IB",
  "royal jordanian": "RJ",
  "royal air maroc": "AT",
  "fiji airways": "FJ"
 }, qo = e => (e.marketing_carrier_code || Go[String(e.operating_carrier_name || "").toLowerCase()] || "").toUpperCase();
 function Vo(e, t) {
  const a = AIRPORTS[e], s = AIRPORTS[t];
  if (!a || !s) return null;
  const n = Math.PI / 180, i = Math.sin((s[0] - a[0]) * n / 2) ** 2 + Math.cos(a[0] * n) * Math.cos(s[0] * n) * Math.sin((s[1] - a[1]) * n / 2) ** 2;
  return 7917.6 * Math.asin(Math.sqrt(i));
 }
 const Uo = [ "AE", "QA", "SA", "OM", "KW", "BH", "JO", "IL", "LB", "IQ", "IR", "YE", "SY", "EG" ];
 function Wo(e) {
  const t = AIRPORTS[e];
  if (!t) return null;
  const [, a, s, n] = t;
  return "SG" === s ? 1 : [ "MY", "ID", "BN" ].includes(s) ? 2 : [ "PH", "TH", "VN", "MM", "KH" ].includes(s) ? 3 : [ "PEK", "PKX", "PVG", "SHA" ].includes(e) ? 5 : [ "CN", "HK", "TW", "MO" ].includes(s) ? 4 : [ "IN", "LK", "MV", "BD", "NP" ].includes(s) ? 6 : [ "JP", "KR" ].includes(s) ? 7 : [ "PER", "DRW" ].includes(e) ? 8 : [ "AU", "NZ" ].includes(s) ? 9 : "US" === s ? a < -100 ? 12 : 13 : "TR" === s || "AF" === n || Uo.includes(s) ? 10 : "EU" === n ? 11 : null;
 }
 const Yo = (e, t, a) => function(e, t, a) {
  if (!e.length) return null;
  const s = e.map(qo), n = (Math.round((new Date(a + "T00:00:00Z") - new Date(Oo() + "T00:00:00Z")) / 864e5), 
  e[0].departure_airport), i = e[e.length - 1].arrival_airport;
  if (s.every((e => "AI" === e || "IX" === e)) || e.every((e => /^air india( express)?$/i.test(e.operating_carrier_name || "")))) {
   const a = e.map((e => AI_AWARD[e.departure_airport + e.arrival_airport] || AI_AWARD[e.arrival_airport + e.departure_airport] || null));
   let s = !1, n = null;
   if (a.forEach(((t, i) => {
    if (t) return;
    const r = e[i], o = AIRPORTS[r.departure_airport], l = AIRPORTS[r.arrival_airport], c = Vo(r.departure_airport, r.arrival_airport);
    if (!o || !l || "IN" !== o[2] || "IN" !== l[2] || null == c) return;
    const d = AI_EST.find((e => c < e[0]));
    a[i] = d[1].concat([ null ]), s = !0, n = d[2];
   })), a.some((e => !e))) return null;
   const i = Ho[t] || Ho.economy, r = e => a.every((t => t[e])) ? a.reduce(((t, a) => t + a[e]), 0) : null, o = {
    prog: "airindia",
    unit: "Maharaja points",
    legs: a.length,
    est: s,
    range: s && 1 === a.length ? n : null,
    src: AI_AWARD_SRC
   };
   if (2 === i.length) {
    const e = r(0), t = r(1);
    return e || t ? Object.assign(o, {
     pts: e || t,
     kind: e ? "Economy Value, if seats are left" : "Economy Prime",
     alt: e && t ? {
      pts: t,
      kind: "Economy Prime, once Value seats are gone"
     } : null
    }) : null;
   }
   const l = r(i[0]);
   return l ? Object.assign(o, {
    pts: l,
    kind: {
     2: "Premium Economy",
     3: "Business",
     4: "First"
    }[i[0]],
    alt: null
   }) : null;
  }
  const r = zo[t] ?? 0;
  if (o = "SQ", s.every((e => e === o))) {
   const e = Wo(n), t = Wo(i);
   if (!e || !t) return null;
   const a = (KF_SAVER[e] || [])[t - 1] || (KF_SAVER[t] || [])[e - 1], s = a && a[r];
   return s ? {
    prog: "krisflyer",
    unit: "KrisFlyer miles",
    pts: 1e3 * s,
    kind: [ "Economy", "Premium Economy", "Business", "Suites/First" ][r] + " Saver",
    alt: null,
    legs: 1,
    est: !1,
    src: KF_SRC
   } : null;
  }
  var o;
  if (s.every((e => AVIOS_CARRIERS[e]))) {
   let t = 0;
   for (const a of e) {
    const e = Vo(a.departure_airport, a.arrival_airport);
    if (null == e) return null;
    t += AVIOS_PARTNER.find((t => e <= t[0]))[1 + r];
   }
   return {
    prog: "qatar",
    unit: "Avios",
    pts: t,
    kind: [ "Economy", "Premium Economy", "Business", "First" ][r] + " via Qatar Privilege Club",
    alt: null,
    legs: e.length,
    est: !1,
    src: AVIOS_SRC
   };
  }
  return null;
 }(e, t, a);
 function Ko(e, t, a) {
  const n = e.outbound || {}, i = n.segments || [], r = i[0] || {}, l = i[i.length - 1] || {}, c = e.price, d = (To.links[e.ignav_id] || []).filter((e => e.price && "INR" === e.price.currency && e.price.amount > 0)).sort(((e, t) => e.price.amount - t.price.amount))[0], p = "INR" === c.currency ? d && d.price.amount < c.amount ? d.price.amount : c.amount : null, u = {
   seller: d && d.price.amount < c.amount - 1 ? d : null,
   x: e,
   o: n,
   first: r,
   last: l,
   stops: Math.max(0, i.length - 1),
   price: p,
   dur: n.duration_minutes || 0,
   dep: Ro(r.departure_time_local),
   arr: Ro(l.arrival_time_local),
   air: n.carrier || r.operating_carrier_name || "Flight",
   earn: null,
   portal: null,
   eff: p,
   pts: null,
   award: null
  }, h = +(u.dep || "00:00").slice(0, 2);
  if (u.win = (Po.find((e => h >= e[2] && h < e[3])) || Po[0])[0], p && t.length) {
   const e = _r("", "flights", p, null, !1, t).sort(((e, t) => t.val - e.val))[0], s = _r("", "flights", p, null, !0, t).sort(((e, t) => t.val - e.val))[0];
   e && e.val > .5 && (u.earn = e), s && s.val > (e ? e.val : 0) + 1 && s.lines[0] && s.lines[0].t.pt && (u.portal = s), 
   u.eff = p - Math.max(u.earn ? u.earn.val : 0, u.portal ? u.portal.val : 0);
   const n = a.map(Do).filter(Boolean).sort(((e, t) => t.v - e.v || t.cap - e.cap || (+k.bal[t.cur] || 0) - (+k.bal[e.cur] || 0)));
   if (n[0]) {
    const e = n[0], t = p * e.cap;
    u.pts = {
     q: e,
     n: Math.ceil(t / e.v),
     cash: Math.max(0, Math.round(p - t)),
     bal: +k.bal[e.cur] || 0
    };
   }
  }
  if (u.ai = Yo(n.segments || [], k.live.cabin, k.live.date), u.ai && p) {
   u.ai.perPt = p / Math.max(1, +k.live.adults || 1) / u.ai.pts;
   const e = (PROGS[u.ai.prog] ? PROGS[u.ai.prog].feeds : []).filter((e => a.includes(e.cur)));
   u.ai.from = e.map((e => ({
    fd: e,
    n: Math.ceil(u.ai.pts * e.a / e.b),
    bal: +k.bal[e.cur] || 0
   }))).sort(((e, t) => e.n - t.n)), u.ai.total = u.ai.pts * Math.max(1, +k.live.adults || 1);
  }
  if (u.ai && u.ai.from && (u.ai.pool = function(e, t) {
   const a = e.map((e => ({
    fd: e,
    bal: +k.bal[e.cur] || 0
   }))).filter((e => e.bal > 0));
   if (a.length < 2 || !(t > 0)) return null;
   if (a.some((e => Math.floor(e.bal * e.fd.b / e.fd.a) >= t))) return null;
   const s = a.reduce(((e, t) => e + Math.floor(t.bal * t.fd.b / t.fd.a)), 0);
   let n = t;
   const i = [];
   return a.slice().sort(((e, t) => e.fd.a / e.fd.b - t.fd.a / t.fd.b)).forEach((e => {
    if (n <= 0) return;
    const t = Math.min(n, Math.floor(e.bal * e.fd.b / e.fd.a));
    t <= 0 || (i.push({
     fd: e.fd,
     miles: t,
     pts: Math.ceil(t * e.fd.a / e.fd.b)
    }), n -= t);
   })), {
    miles: s,
    need: t,
    ok: n <= 0,
    split: i
   };
  }(u.ai.from.map((e => e.fd)), u.ai.total)), u.popts = [], p) {
   const e = p / Math.max(1, +k.live.adults || 1), t = e => ((CUR[e] || {}).label || "points").replace(/ at \d+:\d+$/, ""), n = Math.max(1, +k.live.adults || 1);
   u.ai && (u.ai.from || []).forEach((a => u.popts.push({
    kind: "award",
    cur: a.fd.cur,
    n: a.n * n,
    cash: 0,
    vpp: e / a.n,
    bal: a.bal,
    text: `${o(a.n * n)} ${t(a.fd.cur)} → ${o(u.ai.pts * n)} ${u.ai.unit} (${u.ai.kind})${n > 1 ? " for " + n + " travellers" : ""} + taxes`,
    how: a.fd.how
   }))), a.map(Do).filter(Boolean).forEach((e => {
    const a = p * e.cap, n = Math.ceil(a / e.v);
    u.popts.push({
     kind: "portal",
     cur: e.cur,
     n: n,
     cash: Math.max(0, Math.round(p - a)),
     vpp: e.v,
     bal: +k.bal[e.cur] || 0,
     text: `${o(n)} ${t(e.cur)}${p - a > 1 ? " + " + s(p - a) : ""} on ${e.how}`,
     how: `₹${e.v.toFixed(2)} a point${e.cap < 1 ? ", up to " + Math.round(100 * e.cap) + "% of the fare" : ""}`
    });
   })), u.popts.forEach((e => {
    const t = CUR[e.cur] || {};
    // 10 Dec (report H): "usually worth" is the value at the visitor's own setting (it read the transfer value in Easy mode)
    e.usual = +(k.pv && +k.pv[e.cur] > 0 ? +k.pv[e.cur] : t[k.val] || t.simple || 0);
   })), u.popts.sort(((e, t) => t.vpp - e.vpp));
  }
  const m = (No.find((([e]) => e.test(u.air))) || [])[1];
  if (m && PROGS[m]) {
   const e = PROGS[m].feeds.filter((e => a.includes(e.cur)));
   u.award = {
    prog: PROGS[m],
    feeds: e
   };
  }
  return u;
 }
 function Jo() {
  if (To.err) return `<p class="sp-tip lose" role="alert">${l(To.err)}</p>`;
  const e = To.res;
  if (!e) return "";
  const t = k.held.map((e => u[e])).filter((e => e && !e.directoryOnly)), a = gn(), n = (e.itineraries || []).filter((e => e && e.price && e.price.amount > 0)).filter(((e, i, all) => {
   // 10 Dec (report H): the fare service can list the same flights at the same price twice (two airports searched in
   // parallel, or two fare buckets); keep one
   const key = x => ((x.outbound || {}).segments || []).map((g => Object.keys(g).sort().filter((f => !/(^|_)id$/.test(f) && "object" != typeof g[f])).map((f => g[f])).join("/"))).join("|") + "#" + Math.round(x.price.amount) + (x.price.currency || "");
   const kk = key(e);
   return all.findIndex((x => key(x) === kk)) === i;
  })).map((e => Ko(e, t, a)));
  if (!n.length) return '<p class="empty">No fares found for that search. Try nearby dates or another airport.</p>';
  const i = [ ...new Set(n.map((e => e.air))) ].sort(), r = n.filter((e => (!_o.stops.length || _o.stops.includes(String(Math.min(2, e.stops)))) && (!_o.air.length || _o.air.includes(e.air)) && (!_o.dep.length || _o.dep.includes(e.win)))), c = {
   best: e => e.eff ?? 1e12,
   cash: e => e.price ?? 1e12,
   points: e => e.ai ? e.ai.pts : 1e12,
   fast: e => e.dur || 1e9,
   early: e => e.dep || "99"
  }[_o.view];
  r.sort(((e, t) => c(e) < c(t) ? -1 : c(e) > c(t) ? 1 : (e.price || 0) - (t.price || 0)));
  const d = n.filter((e => e.price)), p = d.slice().sort(((e, t) => e.price - t.price))[0], h = d.slice().sort(((e, t) => e.eff - t.eff))[0], m = n.slice().sort(((e, t) => (e.dur || 1e9) - (t.dur || 1e9)))[0], b = (e, t, a) => `<button class="chip" type="button" aria-pressed="${_o[e].includes(t)}" data-lv-f="${e}:${l(t)}">${l(a)}</button>`, f = k.live.date, v = [ -3, -2, -1, 0, 1, 2, 3 ].map((e => {
   const t = new Date(f + "T00:00:00Z");
   return t.setUTCDate(t.getUTCDate() + e), t.toISOString().slice(0, 10);
  })).filter((e => e >= Oo())), y = `<div class="chips scroll" role="group" aria-label="Nearby dates" style="margin-top:12px">${v.map((t => {
   const a = new Date(t + "T00:00:00Z"), n = To.tp && To.tp.tag === e ? To.tp.byDay[t] : null;
   return `<button class="chip" type="button" aria-pressed="${t === f}" data-lv-day="${t}" ${To.busy ? "disabled" : ""}>${a.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC"
   })}${n ? " · ≈" + s(n.price) : ""}</button>`;
  })).join("")}</div>${v.some((t => To.tp && To.tp.tag === e && To.tp.byDay[t])) ? '<p class="small" style="margin:8px 2px 0">≈ prices on dates are earlier sightings on travel sites (up to 2 days old), not live. Tap a date for live fares.</p>' : ""}`, g = To.tp && To.tp.tag === e ? To.tp.byDay[f] : null, gNote = (g ? `<p class="small" style="margin:10px 2px 0">For comparison, travel sites showed <b>${s(g.price)}</b>${g.airline ? " (" + l({
   "6E": "IndiGo",
   AI: "Air India",
   IX: "Air India Express",
   SG: "SpiceJet",
   QP: "Akasa Air",
   UK: "Vistara",
   EK: "Emirates",
   QR: "Qatar Airways",
   EY: "Etihad",
   SQ: "Singapore Airlines"
  }[g.airline] || "undefined" != typeof AVIOS_CARRIERS && AVIOS_CARRIERS[g.airline] || g.airline) + ")" : ""} for this date in Aviasales searches over the last 48 hours. Earlier sighting, not today's price.</p>` : ""), $ = `<p class="small" style="margin:12px 2px 0"><b>Live fares for this date</b></p><div class="vd-grid" style="margin-top:6px">\n    <div><small>Cheapest fare</small><b class="num">${p ? s(p.price) : "—"}</b><div class="small">${p ? l(p.air + " " + p.dep) : ""}</div></div>\n    <div><small>Lowest after rewards</small><b class="num pos">${h && t.length ? s(h.eff) : "—"}</b><div class="small">${h && t.length ? l(h.air + " " + h.dep) : "Add your cards to see this"}</div></div>\n    <div><small>Fastest</small><b class="num">${m && m.dur ? Bo(m.dur) : "—"}</b><div class="small">${m ? l(m.air + " " + m.dep) : ""}</div></div>\n    <div><small>${n.some((e => e.ai)) ? "Fewest points" : "Flights"}</small>${n.some((e => e.ai)) ? (() => {
   const e = n.filter((e => e.ai)).sort(((e, t) => e.ai.pts - t.ai.pts))[0];
   return `<b class="num">${o(e.ai.pts)}</b><div class="small">${l(e.air + " " + e.dep)}, ${l(e.ai.unit)}</div>`;
  })() : `<b class="num">${r.length} of ${n.length}</b><div class="small">after filters</div>`}</div></div>` + gNote, w = `<div class="subnav" role="group" aria-label="Sort flights" style="margin-top:12px">${[ [ "best", "Best for me" ], [ "cash", "Cheapest" ], [ "points", "Fewest points" ], [ "fast", "Fastest" ], [ "early", "Earliest" ] ].map((([e, t]) => `<button type="button" data-lv-view="${e}" aria-pressed="${_o.view === e}" class="${_o.view === e ? "on" : ""}">${t}</button>`)).join("")}</div>`, x = `<details class="lv-filt" ${_o.stops.length || _o.air.length || _o.dep.length ? "open" : ""} style="margin-top:12px"><summary class="small" style="cursor:pointer;font-weight:600">Filters${_o.stops.length + _o.air.length + _o.dep.length ? " (" + (_o.stops.length + _o.air.length + _o.dep.length) + " on)" : ""}</summary>\n    <div class="lbl" style="margin-top:8px">Stops</div><div class="chips">${b("stops", "0", "Non-stop")}${b("stops", "1", "1 stop")}${b("stops", "2", "2+ stops")}</div>\n    <div class="lbl" style="margin-top:8px">Airlines</div><div class="chips">${i.map((e => b("air", e, e))).join("")}</div>\n    <div class="lbl" style="margin-top:8px">Departure</div><div class="chips">${Po.map((e => b("dep", e[0], e[1]))).join("")}</div>\n    ${_o.stops.length + _o.air.length + _o.dep.length ? '<button class="linkbtn" type="button" data-lv-clear style="margin-top:8px">Clear filters</button>' : ""}</details>`, S = _o.all ? r : r.slice(0, 12), A = S.map((e => {
   const t = e.x, a = To.links[t.ignav_id], n = t.price, i = a ? a.length ? `<div class="chips" style="margin-top:8px">${a.slice(0, 6).map((e => `<a class="chip" href="${l(e.url)}" target="_blank" rel="noopener nofollow">${l(e.provider_name)}${e.price && e.price.amount ? " · " + l(("INR" === e.price.currency ? "₹" : e.price.currency + " ") + o(e.price.amount)) : ""}</a>`)).join("")}</div>` : '<p class="small">No booking links returned; search the airline\'s site.</p>' : "", r = [], c = e.portal && (!e.earn || e.portal.val >= e.earn.val) ? e.portal : e.earn;
   c && r.push(`<b>Pay cash:</b> ${l(c.c.short)}${c === e.portal ? " on " + l(String(c.lines[0].t.via).split(/;\s*/)[0]) : " on the airline or travel site"}. Earns ${s(c.val)}, so it costs you ${s(e.price - c.val)}.`);
   const d = e => e.usual ? e.vpp >= 1.15 * e.usual ? '<span class="tag good">Good use</span>' : e.vpp >= .85 * e.usual ? '<span class="tag">Fair</span>' : '<span class="tag warn">Pay cash</span>' : "", p = e.popts[0];
   if (p ? r.push(`<b>Pay with points:</b> ${l(p.text)}. Worth ₹${p.vpp.toFixed(2)} a point${"award" === p.kind ? " before award taxes" : ""}${p.usual && Math.abs(p.usual - p.vpp) > .05 ? " (at your setting, a point is worth ₹" + p.usual.toFixed(2) + ")" : ""} ${d(p)}${p.bal ? p.bal >= p.n ? " You have enough." : " You have " + o(p.bal) + "." : ""}`) : e.ai ? r.push(`<b>Points price:</b> ${e.ai.est ? "about " : ""}${o(e.ai.pts)} ${l(e.ai.unit)} + taxes (${l(e.ai.kind)})${PROGS[e.ai.prog] ? ". Points from " + l(PROGS[e.ai.prog].feeds.slice(0, 3).map((e => e.how.split(" ")[0])).join(", ")) + " cards move here" : ""}.`) : e.award && r.push(`<b>Points:</b> ${l(e.award.prog.name)} prices awards off the cash fare; check its site.`), 
   e.ai && e.ai.pool) {
    const t = e.ai.pool, a = e => ((CUR[e] || {}).label || "points").replace(/ at \d+:\d+$/, "");
    r.push(t.ok ? `<b>Combine your cards:</b> ${t.split.map((e => o(e.pts) + " " + l(a(e.fd.cur)))).join(" + ")} cover the ${o(t.need)} ${l(e.ai.unit)}. Each bank transfers into the same ${l(PROGS[e.ai.prog] ? PROGS[e.ai.prog].name : "airline")} account.` : `<b>Together</b> your cards reach ${o(t.miles)} of the ${o(t.need)} ${l(e.ai.unit)} needed.`);
   }
   const u = e.popts.slice(1).map((e => `${l(e.text)}: ₹${e.vpp.toFixed(2)} a point${"award" === e.kind ? " before award taxes" : ""} ${d(e)}`));
   e.ai && e.ai.alt && u.unshift(`${l(e.ai.unit)}: ${o(e.ai.alt.pts * Math.max(1, +k.live.adults || 1))} at ${l(e.ai.alt.kind)}`), 
   e.ai && e.ai.est && u.push(`Estimate: this Air India route is not in the published chart, so it uses similar-distance routes${e.ai.range ? " (Value " + o(e.ai.range[0]) + "–" + o(e.ai.range[1]) + ")" : ""}.`), 
   e.ai && u.push("Award seats must be open on your date: check the airline before you transfer points. Transfers usually cannot be reversed.");
   return `<li style="grid-template-columns:minmax(0,1fr) auto"><div><b>${l(e.air)}</b> <span class="small">${l(e.first.departure_airport || "")} ${l(e.dep)} → ${l(e.last.arrival_airport || "")} ${l(e.arr)} · ${e.dur ? Bo(e.dur) : ""} · ${e.stops ? e.stops + (e.stops > 1 ? " stops" : " stop") : "Non-stop"}${t.inbound ? " · return included" : ""}${t.requires_self_transfer ? " · self-transfer" : ""}</span>\n      ${r.length ? `<div class="small" style="margin-top:8px;color:var(--ink-2)">${r[0]}</div>` : ""}\n      ${r.slice(1).map((e => `<div class="small" style="margin-top:4px;color:var(--ink-2)">${e}</div>`)).join("")}\n      ${u.length ? `<details style="margin-top:4px"><summary class="small" style="cursor:pointer;font-weight:600">All points options (${u.length})</summary>${u.map((e => `<div class="small" style="margin-top:8px;color:var(--ink-2)">${e}</div>`)).join("")}</details>` : ""}\n      <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn sm ghost" type="button" data-lv-links="${l(t.ignav_id)}" ${To.linksBusy === t.ignav_id ? "disabled" : ""}>${To.linksBusy === t.ignav_id ? "Loading…" : "Where to book"}</button>${e.price ? `<button class="btn sm ghost" type="button" data-lv-use="${e.price}">Points or cash?</button>` : ""}</div>${i}</div>\n      <div class="num" style="text-align:right">${e.seller ? s(e.price) + `<div class="small">on ${l(e.seller.provider_name)}; ${s(n.amount)} elsewhere</div>` : "INR" === n.currency ? s(n.amount) : l(n.currency + " " + o(n.amount))}${e.price && e.eff < e.price - 1 ? `<div class="small pos">${s(e.eff)} after rewards</div>` : ""}${e.ai ? `<div class="small" style="color:var(--gold-ink,var(--ink-2))">or ${e.ai.est ? "~" : ""}${o(e.ai.pts * Math.max(1, +k.live.adults || 1))} pts + tax</div>` : ""}<div class="small">${"verified" === n.status ? "Price confirmed" : "Price may change"}</div></div></li>`;
  })).join(""), M = e.observed_at ? new Date(e.observed_at).toLocaleString("en-IN", {
   hour: "2-digit",
   minute: "2-digit",
   day: "numeric",
   month: "short"
  }) : "";
  return `${y}${(() => {
   const e = k.live, t = Lo(e.from), a = Lo(e.to), s = (e.date || "").replace(/-/g, "");
   if (3 !== t.length || 3 !== a.length || !s) return "";
   const i = `https://www.skyscanner.co.in/transport/flights/${t.toLowerCase()}/${a.toLowerCase()}/${s.slice(2)}/${e.ret ? e.ret.replace(/-/g, "").slice(2) + "/" : ""}?adultsv2=${+e.adults || 1}&cabinclass=${"premium_economy" === e.cabin ? "premiumeconomy" : e.cabin}`, r = `https://www.google.com/travel/flights?q=${encodeURIComponent("Flights from " + t + " to " + a + " on " + e.date + (e.ret ? " returning " + e.ret : "") + " " + (e.cabin || "economy"))}`, o = [ ...new Set(n.map((e => e.air))) ].map((e => Qo[e] ? `<a href="${Qo[e]}" target="_blank" rel="noopener nofollow">${l(e)}</a>` : "")).filter(Boolean);
   return `<div class="lv-check"><b>Check before you book</b><span>Travel agents and airline sites are often ₹300–₹800 cheaper than these fares, and may list airlines missing here.</span><span class="lv-ck-l"><a href="${r}" target="_blank" rel="noopener nofollow">Google Flights</a> · <a href="${i}" target="_blank" rel="noopener nofollow">Skyscanner</a>${o.length ? " · " + o.join(" · ") : ""}</span><span class="small">Found a lower fare? Use "Points or cash?" with that amount.</span></div>`;
  })()}${$}${w}${x}\n    ${r.length ? `<ul class="roles" style="margin-top:12px">${A}</ul>${r.length > S.length ? `<button class="btn ghost block" type="button" data-lv-more style="margin-top:8px">Show all ${r.length} flights</button>` : ""}` : '<p class="empty">No flights match these filters.</p>'}\n    <p class="small" style="margin:8px 0 0">Total for ${l(String(k.live.adults))} adult${+k.live.adults > 1 ? "s" : ""}${M ? ", fetched " + l(M) : ""}. "After rewards" uses your best card for that fare, with points valued ${l(se())}, and assumes this month's portal cap is unused. Bank portal fares can differ slightly from the airline's. Points prices are one-way, per person, from published charts: Air India's route chart (Value seats are limited; Prime applies when they run out) <a href="${AI_AWARD_SRC}" target="_blank" rel="noopener">source</a>, KrisFlyer Saver for Singapore Airlines <a href="${KF_SRC}" target="_blank" rel="noopener">source</a>, and Qatar Privilege Club's partner chart for British Airways, Cathay, JAL, Finnair, Malaysia, SriLankan, Qantas and other partners <a href="${AVIOS_SRC}" target="_blank" rel="noopener">source</a>. Qatar Airways, Emirates, Etihad, IndiGo, Air France-KLM, Lufthansa and most others price awards off the cash fare, so no fixed number is shown. Taxes are extra and award seats must be open on the date. Prices come from one fare feed and the sellers it returns (we check sellers for the 3 cheapest flights up front, and the rest when you tap Where to book), so travel sites with more sellers, offer codes or logged-in prices can be lower. Fares change quickly; the booking site shows the final price.</p>`;
 }
 const Qo = {
  "Akasa Air": "https://www.akasaair.com",
  IndiGo: "https://www.goindigo.in",
  "Air India": "https://www.airindia.com",
  "Air India Express": "https://www.airindiaexpress.com",
  SpiceJet: "https://www.spicejet.com"
 };
 function Zo() {
  const t = e("#liveSheet");
  t && (t.outerHTML = Fo());
 }
 function Xo() {
  const t = e("#liveRes");
  if (t) {
   const e = !!t.querySelector("details.lv-filt[open]");
   t.innerHTML = Jo();
   const a = t.querySelector("details.lv-filt");
   a && e && (a.open = !0);
  }
 }
 async function el() {
  const e = k.live, t = Lo(e.from), a = Lo(e.to);
  if (To.err = "", To.res = null, To.links = {}, _o.all = !1, 3 !== t.length || 3 !== a.length || t === a) return To.err = "Enter two different 3-letter airport codes, for example BOM and LHR.", 
  void Zo();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date) || e.date < Oo()) return To.err = "Choose a departure date from today onwards.", 
  void Zo();
  if (e.ret && e.ret < e.date) return To.err = "The return date must be on or after the departure date.", 
  void Zo();
  To.busy = !0, Zo();
  const s = [ "BOM", "NMI" ], n = t => !1 !== e.near && s.includes(t) ? s : [ t ], i = [];
  n(t).forEach((e => n(a).forEach((t => {
   e !== t && i.push([ e, t ]);
  }))));
  try {
   const t = await Promise.allSettled(i.map((([t, a]) => jo({
    action: "search",
    origin: t,
    destination: a,
    departure_date: e.date,
    return_date: e.ret || void 0,
    cabin_class: e.cabin,
    adults: +e.adults || 1
   })))), a = t.filter((e => "fulfilled" === e.status)).map((e => e.value));
   if (!a.length) throw t[0].reason;
   const s = new Set;
   To.res = Object.assign({}, a[0], {
    itineraries: a.flatMap((e => e.itineraries || [])).filter((e => e && !s.has(e.ignav_id) && s.add(e.ignav_id)))
   });
  } catch (e) {
   To.err = e.message;
  }
  To.busy = !1, Zo(), To.res && (async function() {
   const e = (To.res.itineraries || []).filter((e => e && e.price && e.price.amount > 0 && !To.links[e.ignav_id])).sort(((e, t) => e.price.amount - t.price.amount)).slice(0, 3), t = To.res; // 10 Dec: 3 cheapest get links up front (was 6); the rest load on tap
   for (const a of e) try {
    const e = await jo({
     action: "links",
     ignav_id: a.ignav_id
    });
    if (To.res !== t) return;
    To.links[a.ignav_id] = (e.booking_options || []).flatMap((e => e.links || [])).filter((e => e && /^https:\/\//i.test(e.url || "")));
   } catch (e) {
    if (To.res !== t) return;
   }
   To.res === t && Xo();
  }(), async function() {
   const e = k.live, t = Lo(e.from), a = Lo(e.to), s = To.res;
   if (e.ret) return;
   const n = [ ...new Set([ -3, 3 ].map((t => {
    const a = new Date(e.date + "T00:00:00Z");
    return a.setUTCDate(a.getUTCDate() + t), a.toISOString().slice(0, 7);
   }))) ];
   try {
    const e = await Promise.allSettled(n.map((e => jo({
     action: "tpprices",
     origin: t,
     destination: a,
     month: e
    }))));
    if (To.res !== s) return;
    const i = e.filter((e => "fulfilled" === e.status)).flatMap((e => e.value.prices || [])).filter((e => e && e.price > 0 && e.departure_at));
    if (!i.length) return;
    const r = {};
    i.forEach((e => {
     const t = String(e.departure_at).slice(0, 10);
     (!r[t] || e.price < r[t].price) && (r[t] = e);
    })), To.tp = {
     tag: s,
     byDay: r
    }, Xo();
   } catch (e) {}
  }());
 }
 const tl = c((async (t, a) => {
  if ((t = String(t || "").trim()).length < 2 || !Co()) return;
  let s = Io.get(t.toLowerCase());
  if (!s) try {
   s = (await jo({
    action: "airports",
    q: t
   })).airports || [], Io.set(t.toLowerCase(), s);
  } catch (e) {
   return;
  }
  const n = e("#" + a);
  n && (n.innerHTML = s.slice(0, 8).map((e => `<option value="${l(e.code)}">${l(e.code + " · " + e.city + " · " + e.name)}</option>`)).join(""));
 }), 300);
 const al = [ [ "DEL", "Delhi" ], [ "BOM", "Mumbai" ], [ "BLR", "Bengaluru" ], [ "HYD", "Hyderabad" ], [ "MAA", "Chennai" ], [ "CCU", "Kolkata" ] ], sl = [ [ "UL", "CMB", [ "BOM", "DEL", "BLR", "MAA", "HYD" ] ], [ "CX", "HKG", [ "BOM", "DEL", "BLR" ] ], [ "BA", "LHR", [ "BOM", "DEL", "BLR", "HYD", "MAA" ] ], [ "MH", "KUL", [ "BOM", "DEL", "BLR", "MAA", "HYD" ] ], [ "JL", "NRT", [ "DEL", "BLR" ] ] ], nl = [ "BOM", "DEL", "BLR", "MAA", "HYD", "CCU" ], il = {
  from: "",
  cab: "economy",
  all: !1
 };
 function rl() {
  il.from || (il.from = al.some((([e]) => e === Lo(k.live.from))) ? Lo(k.live.from) : "BOM");
  const e = function(e, t) {
   const a = "business" === t, s = [];
   if (Object.keys(AI_AWARD).forEach((t => {
    if (t.slice(0, 3) !== e) return;
    const n = t.slice(3), i = AIRPORTS[n];
    if (!i || "IN" === i[2]) return;
    const r = AI_AWARD[t], l = a ? r[3] : r[0];
    l && s.push({
     d: n,
     air: "Air India",
     prog: "airindia",
     unit: "Maharaja points",
     pts: l,
     note: a ? "Business, fixed price" : "Economy Value (book early)" + (r[1] ? "; " + o(r[1]) + " once Value seats go" : "")
    });
   })), nl.includes(e)) {
    const e = KF_SAVER[6][0];
    s.push({
     d: "SIN",
     air: "Singapore Airlines",
     prog: "krisflyer",
     unit: "KrisFlyer miles",
     pts: 1e3 * (a ? e[2] : e[0]),
     note: (a ? "Business" : "Economy") + " Saver"
    });
   }
   sl.forEach((([t, n, i]) => {
    if (!i.includes(e)) return;
    const r = Vo(e, n);
    if (null == r) return;
    const l = AVIOS_PARTNER.find((e => r <= e[0]));
    s.push({
     d: n,
     air: AVIOS_CARRIERS[t],
     prog: "qatar",
     unit: "Avios",
     pts: l[a ? 3 : 1],
     note: (a ? "Business" : "Economy") + " via Qatar Privilege Club, " + o(Math.round(r)) + " miles"
    });
   }));
   const n = gn();
   return s.forEach((e => {
    const t = PROGS[e.prog] ? PROGS[e.prog].feeds : [], a = t.filter((e => n.includes(e.cur))).map((t => ({
     fd: t,
     n: Math.ceil(e.pts * t.a / t.b)
    }))).sort(((e, t) => e.n - t.n));
    e.mine = a[0] || null, e.feeds = t;
   })), s.sort(((e, t) => e.pts - t.pts));
  }(il.from, il.cab), t = il.all ? e : e.slice(0, 5);
  return `<div class="sheet" id="dealSheet">\n    <h2 class="h3">Best points deals abroad</h2>\n    <p class="sub">One-way, per person, from airlines' published award charts, fewest points first. Taxes are extra. Tap a deal to check today's cash fare and see what your points are worth on it.</p>\n    <div class="lbl" style="margin-top:12px">From</div><div class="chips scroll" role="group" aria-label="From city">${al.map((([e, t]) => `<button class="chip" type="button" data-dl-from="${e}" aria-pressed="${il.from === e}">${t}</button>`)).join("")}</div>\n    <div class="lbl" style="margin-top:8px">Cabin</div><div class="chips" role="group" aria-label="Cabin">${[ [ "economy", "Economy" ], [ "business", "Business" ] ].map((([e, t]) => `<button class="chip" type="button" data-dl-cab="${e}" aria-pressed="${il.cab === e}">${t}</button>`)).join("")}</div>\n    <ul class="roles" style="margin-top:12px">${t.map((e => {
   return `<li style="grid-template-columns:minmax(0,1fr) auto"><div><b>${l((a = e.d, 
   (AIRPORT_NAMES || {})[a] || a))}</b> <span class="small">${l(e.d)} · ${l(e.air)}</span>\n      <div class="small" style="margin-top:4px;color:var(--ink-2)">${l(e.note)}. ${e.mine ? "From your cards: <b>" + o(e.mine.n) + " " + l((t = e.mine.fd.cur, 
   ((CUR[t] || {}).label || "points").replace(/ at \d+:\d+$/, ""))) + "</b> (" + l(e.mine.fd.how) + ")." : "Points move here from " + l(e.feeds.slice(0, 4).map((e => e.how.split(" →")[0])).join(", ")) + "."}</div>\n      <div style="margin-top:8px"><button class="btn sm ghost" type="button" data-dl-go="${e.d}">Check fares</button></div></div>\n      <div class="num" style="text-align:right"><b>${o(e.pts)}</b><div class="small">${l(e.unit)}</div></div></li>`;
   var t, a;
  })).join("")}</ul>\n    ${e.length > t.length ? `<button class="btn ghost block" type="button" data-dl-all style="margin-top:8px">Show all ${e.length} destinations</button>` : ""}\n    <p class="small" style="margin:8px 0 0">Air India: route chart <a href="${AI_AWARD_SRC}" target="_blank" rel="noopener">source</a>. Singapore Airlines: KrisFlyer Saver chart <a href="${KF_SRC}" target="_blank" rel="noopener">source</a>. Partners: Qatar Privilege Club partner chart <a href="${AVIOS_SRC}" target="_blank" rel="noopener">source</a>. Award seats are limited; check the airline before you transfer points.</p>\n  </div>`;
 }
 const ol = Object.fromEntries(LOUNGES.map((e => [ e.card, e ]))), ll = [ [ "ltf", "No annual fee", e => !e.fee ], [ "fx0", "No forex markup", e => 0 === e.fx && !(!e.r.intl || !e.r.intl.length) ], [ "lounge", "Lounge access", e => {
  const t = ol[e.id];
  return !!t && !/^none/i.test(t.dom || "");
 } ], [ "miles", "Airline transfers", e => !!XFER[e.cur] ], [ "cash", "Cashback", e => "cash" === e.cur ], [ "fuel", "Fuel", e => (e.r.fuel || []).some((e => e.r > 0)) ], [ "upi", "RuPay UPI", e => !!e.upi ], [ "biz", "Business", e => "business" === e.gate ], [ "open", "Open to apply", e => "open" === e.status ], [ "low", "Fee under ₹1,000", e => (e.fee || 0) < 1e3 && "paused" !== e.status ], [ "first", "Good first card", e => "open" === e.status && (e.fee || 0) <= 500 && !e.gate ] ], cl = e => ll.filter((([, , t]) => {
  try {
   return t(e);
  } catch (e) {
   return !1;
  }
 })).map((([e]) => e)).join(" ");
 function dl() {
  const t = (k.cmp || []).filter((e => u[e] && !u[e].directoryOnly)).slice(0, 3);
  for (;t.length < 2; ) {
   const e = (k.held.length ? k.held.concat(V && V.best ? V.best.cards.map((e => e.id)) : []) : [ "amazonpay", "sbicb" ]).concat([ "travelone", "infinia", "atlas" ]).find((e => u[e] && !t.includes(e)));
   if (!e) break;
   t.push(e);
  }
  k.cmp = t;
  const a = t.map((e => u[e])), r = ENG.scorer(k, V && V.M), c = k.held.filter((e => u[e] && !u[e].directoryOnly)), d = c.length ? r(c) : 0, p = a.map((e => r([ e.id ]))), h = a.map((e => c.length ? c.includes(e.id) ? d - r(c.filter((t => t !== e.id))) : r(c.concat(e.id)) - d : null)), m = CATS.filter((e => fe(e.id) > 0)), b = a.map((e => {
   const t = {};
   return CATS.forEach((a => {
    t[a.id] = e.id;
   })), ENG.spendPlan(k, t);
  })), f = a.map((() => 0)), v = m.map((e => {
   const t = a.map(((t, a) => ((e, t) => b[e].by[t] ? 12 * b[e].by[t].val : 0)(a, e.id))), s = Math.max(...t), n = s > .5 ? t.indexOf(s) : -1;
   return n >= 0 && f[n]++, {
    k: e,
    vals: t,
    wi: n
   };
  })).sort(((e, t) => Math.max(...t.vals) - Math.max(...e.vals))), y = p.indexOf(Math.max(...p)), g = p.map(((e, t) => t === y ? -Infinity : e)).reduce(((e, t) => Math.max(e, t)), -Infinity), $ = location.origin && /^https?:/.test(location.protocol) ? location.href.split("#")[0] + "#compare." + t.join(".") : "", w = e => ol[e.id] || {};
  e("#cmpOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">Compare cards on your spend</h2>\n    <ul class="pts-b"><li>Pick two or three cards. Each one is scored as if it carried all your spend, after fees and caps.</li><li>Tip: tick "Compare" on any card in My cards.</li></ul>\n    <div class="grid-inp" style="margin-top:12px">${[ 0, 1, 2 ].map((e => `<div>${(e => `<select class="inp" data-cmp="${e}" aria-label="Card ${e + 1}"><option value="">${2 === e ? "Add a third card" : "Choose a card"}</option>${Da().map((a => {
   const s = CARDS.filter((e => e.bank === a));
   return s.length ? `<optgroup label="${l(a)}">${s.map((a => `<option value="${a.id}" ${t[e] === a.id ? "selected" : ""}>${l(a.name)}${k.held.includes(a.id) ? " (yours)" : ""}</option>`)).join("")}</optgroup>` : "";
  })).join("")}</select>`)(e)}</div>`)).join("")}</div>\n    <div class="chips cmp-fill" style="margin-top:12px" role="group" aria-label="Fill with the top three for your spend"><span class="small">Top 3 for your spend:</span>${[ [ "any", "Any fee" ], [ "free", "No annual fee" ], [ "mid", "Fee up to ₹5,000" ], [ "prem", "Premium" ] ].map((([v, x]) => `<button class="chip" type="button" data-cmpfill="${v}">${x}</button>`)).join("")}</div>
    ${c.length ? `<div class="chips" style="margin-top:12px" role="group" aria-label="Add one of your cards">${c.filter((e => !t.includes(e))).slice(0, 6).map((e => `<button class="chip" type="button" data-cmpquick="${e}">+ ${l(u[e].short)}</button>`)).join("")}</div>` : ""}\n  </div>\n  ${(() => {
   // R3 (8 Dec): the comparison at a glance, one row per question
   const fee = e => e.fee ? e.relWaived ? "Waived for the relationship" : s(1.18 * e.fee) : "No fee", wv = e => e.fee && !e.relWaived ? e.waiver ? "At " + i(e.waiver) + " a year" : "No waiver" : "—", fxo = e => null != e.fx ? e.fx ? +e.fx.toFixed(2) + "%" : "None" : "Not stated", lg = e => {
    const x = w(e);
    return x.dom || x.intl ? "India: " + (x.dom || "none") + "; abroad: " + (x.intl || "none") : "None";
   }, ct = e => "paused" === e.status ? "Closed to new applicants" : "open" !== e.status ? "Needs " + ((GATES[e.gate] || {}).need || (GATES[e.gate] || {}).label || "a relationship or invite") : (x => x.length > 150 ? x.slice(0, x.lastIndexOf(" ", 145)) + "…" : x)(((e.notes || [])[0] || "").split(/(?<=\.)\s/)[0] || "—");
   const rows = [ [ "Net a year on your spend", (e, t) => `<b class="num ${p[t] >= 0 ? "pos" : "neg"}">${n(p[t])}</b>` ], [ "Fee with GST", e => l(fee(e)) ], [ "Fee waived", e => l(wv(e)) ], [ "Extra charge abroad", e => l(fxo(e)) ], [ "Airport lounges", e => l(lg(e)) ], [ "The catch", e => `<span class="small">${l(ct(e))}</span>` ] ];
   return `<div class="sheet cmp-sum"><h2 class="h3">At a glance</h2><div class="tbl-wrap" tabindex="0"><table class="tbl"><thead><tr><th><span class="vh">Question</span></th>${a.map((e => `<th>${gLink(e, e.short)}</th>`)).join("")}</tr></thead><tbody>${rows.map((([r, f]) => `<tr><th scope="row">${l(r)}</th>${a.map(((e, t) => `<td>${f(e, t)}</td>`)).join("")}</tr>`)).join("")}</tbody></table></div></div>`;
  })()}\n  <div class="cmp-cards">${a.map(((e, t) => `<div class="sheet cmp-c${t === y ? " win" : ""}">\n    ${t === y && a.length > 1 ? '<span class="tag good cmp-badge">Best for your spend</span>' : ""}\n    <div class="cmp-art">${D(e)}</div>\n    <h2 class="h3" style="margin:12px 0 0"><button class="linkbtn" type="button" data-card="${e.id}">${l(e.name)}</button></h2><p class="small" style="margin:2px 0 0"><a class="glink" href="${gHref(e)}">Read the card guide</a></p>\n    <div class="cmp-big num ${p[t] >= 0 ? "pos" : "neg"}">${n(p[t])}<small> a year</small></div>\n    ${null !== h[t] ? `<p class="small" style="margin:2px 0 0">${k.held.includes(e.id) ? "Adds to your wallet today" : "Would add to your wallet"}: <b class="num ${h[t] >= 0 ? "pos" : "neg"}">${n(h[t])}</b></p>` : ""}\n    <dl class="kv cmp-kv"><dt>Annual fee</dt><dd>${l((e => (V && V.best, 
  e.fee ? e.relWaived ? "Waived for the relationship" : "₹" + o(e.fee) + " + GST" + (e.waiver ? ", waived at " + i(e.waiver) + (e.waiverGt ? "+" : "") : "") : "No annual fee"))(e))}</dd><dt>Lounges in India</dt><dd>${l(w(e).dom || "—")}</dd><dt>Lounges abroad</dt><dd>${l(w(e).intl || "—")}</dd><dt>Extra charge abroad</dt><dd>${l((e => null != e.fx ? e.fx ? +e.fx.toFixed(2) + "%" : "None" : "Not stated")(e))}</dd><dt>Categories won</dt><dd>${f[t]} of ${m.length}</dd><dt>Status</dt><dd>${"open" === e.status ? "Open to apply" : "paused" === e.status ? "Closed to new applicants" : "Needs " + l((GATES[e.gate] || {}).need || (GATES[e.gate] || {}).label || "relationship")}</dd></dl>\n    ${!k.held.includes(e.id) && xs(e) ? `<a class="btn sm ghost block" href="${l(REF[e.id])}" target="_blank" rel="sponsored noopener noreferrer" style="margin-top:12px">Apply</a>` : k.held.includes(e.id) ? '<span class="tag good">In your wallet</span>' : ""}\n  </div>`)).join("")}</div>\n  ${a.length > 1 ? `<p class="note">${g > -Infinity && p[y] - g < 1e3 ? "These cards come out about the same for your spend; pick on fees, lounges or the brands you use." : `<b>${l(a[y].short)}</b> earns ${s(p[y] - g)} a year more than the next card on your spend.`}</p>` : ""}\n  <div class="sheet"><div class="between"><h2 class="h3">Winner by category</h2><span class="small">₹ a year on your spend</span></div>\n    ${m.length ? `<div class="tbl-wrap" tabindex="0" style="margin-top:8px"><table class="tbl cmp"><thead><tr><th scope="col">Spend</th>${a.map((e => `<th scope="col" class="r">${l(e.short)}</th>`)).join("")}</tr></thead><tbody>${v.map((e => `<tr><th scope="row">${l(e.k.name)}<div class="small num">${s(fe(e.k.id))} a month</div></th>${e.vals.map(((t, a) => `<td class="r"><span class="num${a === e.wi ? " pos win-c" : ""}">${t > .5 ? s(t) : "₹0"}</span></td>`)).join("")}</tr>`)).join("")}</tbody></table></div><ul class="cmp-wm">${v.map((e => { const o = e.vals.map(((x, i) => [x, i])).sort(((x, y) => y[0] - x[0])), w = o[0], nx = o[1] ? o[1][0] : 0; return `<li><span class="cmp-wm-k">${l(e.k.name)}<small class="num">${s(fe(e.k.id))} a month</small></span><span class="cmp-wm-v">${w[0] > .5 ? `<b>${l(a[w[1]].short)}</b><small class="num pos">${s(w[0])}${a.length > 1 && w[0] - nx > .5 ? " · +" + s(w[0] - nx) + " vs next" : ""}</small>` : '<small>No card earns here</small>'}</span></li>`; })).join("")}</ul>` : '<p class="empty">Enter your spends to see which card wins each one.</p>'}\n    <p class="small" style="margin:8px 0 0">Each card carries all your spend here, so its caps are shared across categories. Points valued ${l(se())}.</p>\n  </div>\n  <div class="sheet"><div class="between"><h2 class="h3">Share this comparison</h2>${$ ? `<button class="btn ghost sm" type="button" data-copy="${l($)}">Copy</button>` : ""}</div><p class="small" style="margin:8px 0 0;word-break:break-all">${$ ? l($) : "Open the planner on vybemoney.co.in to get a link."}</p><p class="small" style="margin:8px 0 0">The link carries only the card names, never your spends.</p></div>\n  ${a.some((e => xs(e) && !k.held.includes(e.id))) ? `<p class="small" style="margin:0 4px">${l(REF_NOTE)}</p>` : ""}`;
 }
 const pl = {
  privacy: [ "Privacy", [ "No sign-in and no bank login. We never ask for card numbers.", "Your cards, spends and settings are saved in this browser (local storage). Clear them any time in Settings.", "Signing in is optional. If you sign in with your VybeMoney account, your cards, spends, reminders, vouchers and settings are also saved to your account so you can use them on other devices; only you can read them. Delete that copy any time in Settings, Your account.", "To work out your best cards, your spends, the cards you hold, your plan settings and your eligibility answers (work type, income band, city, credit-score band, if you gave them) go to VybeMoney's server, which returns the result and does not save them to a database. Bill dates, card endings and vouchers are not sent.", "Many Apply buttons go through our referral partner EarnKaro (CashKaro) on the way to the bank. It sees the click and sets its own cookies; it never gets your spends or answers. Referral fees never change the ranking.", "The card data and the planner's engine are served by VybeMoney's server for use on this site only. Each page load gets a short reference so copies can be traced.", "Flight searches send the route, dates, cabin and number of travellers to our server, which asks Ignav and Travelpayouts for fares. They do not receive your cards or spends.", "Rupi answers many questions on your device. When a question needs the AI, your message, recent messages in that chat, your monthly spends by category, card names and point-value setting go through our server to Google Gemini, or Groq as a backup. Card numbers, card endings, OTPs, CVVs and PINs are removed before sending. Bill dates and vouchers from the Tracker are sent only when you ask Rupi about them. Our server passes messages on and counts them per anonymous visitor ID for daily limits; it does not store what you write. Google and Groq handle requests under their own API terms.", 'We count simple events (for example, "setup finished" or "apply clicked") without any amounts, cards or personal details, to see which features help.', "Google Analytics counts visits to this page: the page address (not the part after #), the site you came from, and the device and browser type. Your cards, spends and amounts never go to it. Google signals and ad personalisation are off.", "Apply links go to the bank through partner links that may pay us a referral fee. The bank then handles your application under its own privacy policy.", "Questions or a data request: use the Contact link." ] ],
  terms: [ "Terms", [ "A planning tool, not financial, legal or tax advice.", "Rates, caps, fees and partner ratios are checked against bank pages but change often. Confirm on the bank's page before a large payment or transfer.", "Live fares come from third-party feeds and can be wrong or out of date. Always check the final price before you pay.", "Pay your card bill in full. Interest and late fees cost far more than any reward." ] ],
  method: [ "How it works", [ "You tell us the cards you hold and what you spend each month.", "For every spend, the planner finds the card that pays most until its monthly cap, then the next best card, and so on.", "It adds milestone bonuses you actually reach and subtracts annual fees (with GST) unless your spend clears the waiver.", "It checks every mix of up to three cards, then runs a guided search for larger sets up to your chosen limit (2 to 6, default 5), and tries swapping each card in the best few sets for every other card. It keeps the best after fees. This search runs on VybeMoney's server. Larger sets are close to, but not guaranteed to be, the very best.", "Yearly figures are for a typical year after the first. A card's first year (joining fee with GST, plus its welcome benefit when your spend meets the condition) is shown separately in its details and in \"Why\". First-year fee waivers are not counted.", "Banks that give points per ₹100 or ₹150 count only full blocks in each payment, so many small payments earn a little less than shown. For example, ₹149 on a per-₹150 card earns nothing.", "Points are valued at each bank's own portal or catalogue rate by default (₹0.20 to ₹1 a point, depending on the card); you can switch to transfer values in Settings.", "Method designed by a Chartered Accountant. Tested with fixed answers worked out by hand from bank rules and thousands of random profiles." ] ],
  // O4 (13 Dec): a dated log of corrections to the planner itself (card rule changes by banks are in "Rule changes")
  changes: [ "What we changed", [ "13 Dec 2026: Amazon Pay balance and gift cards no longer count SmartBuy or Amazon voucher bonuses. Ticket sites show buy-one-get-one offers. iShop NetBanking cashback shows only if you bank with ICICI. Three rules we could not confirm with the bank now say so.", "13 Dec 2026: cards you are likely not eligible for on your answers are tagged and kept out of the premium list; Home and set-up show the same best figure.", "12 Dec 2026: progressive (slab) cards now show the same total in the breakdown and on the card; IDFC app travel bonus, Axis Cashback grocery and telecom, Tata Neu with NeuPass and the Avios milestone corrected.", "12 Dec 2026: point values separated for travel and business-class use; several cards rechecked against bank pages.", "12 Dec 2026: the plan search starts while you answer the set-up questions, so the plan appears sooner.", "Found something wrong? Use Contact; we fix data errors within a week and list them here." ] ],
  contact: [ "Contact", [ "Found a wrong rate or a missing card? Tell us and we fix it, usually within a week.", "Grievances and data requests are handled by the VybeMoney team." ] ]
 }, ul = [ [ "Is the credit card planner free?", "Yes. It is free, needs no sign-in and never asks for card numbers. Your cards and spends are saved in your browser. To work out your best cards, your spends and card list go to VybeMoney's server, which does not save them; Ask Rupi and flight search also send what they need to answer." ], [ "How does it pick the best card for each spend?", "For every spend it finds the card that pays most until its monthly cap, then the next best card, adds milestone bonuses you reach and subtracts annual fees unless your spend clears the waiver." ], [ "Which banks are covered?", "HDFC, ICICI, Axis, HSBC, SBI, Amex, IDFC FIRST, IndusInd, YES, RBL, Standard Chartered and co-branded cards, with rates checked " + CHKR() + "." ], [ "What is a credit card point worth?", "Most bank points are worth about ₹1 on bank portals or as cashback. Transfers to Accor or airlines can be worth more, mainly for business-class flights abroad." ] ];
 function hl(e, t) {
  const a = [], n = ol[e.id];
  n && !/^none/i.test(n.dom || "") && a.push([ "lounge", "Airport lounges", `India: ${n.dom}. Abroad: ${n.intl || "none"}.${n.guest && !/^none/i.test(n.guest) ? " Guests: " + n.guest + "." : ""}`, n.rule && !/^no spend/i.test(n.rule) ? "Condition: " + n.rule : "Show the card at the lounge desk; some lounges ask for a small authorisation charge." ]);
  const r = COVER.find((t => t[0] === e.id));
  r && a.push([ "shield", "Insurance cover", r[1], "Usually applies only when the ticket was paid with this card. Read the policy before you rely on it." ]);
  const l = (e.r.fuel || []).map((e => e.via || "")).join(" ").match(/surcharge waiver[^.;]*/i);
  l && a.push([ "fuel", "Fuel surcharge waiver", l[0].replace(/^surcharge waiver/i, "Surcharge waiver"), "Works on fills inside the stated range at any pump." ]), 
  0 === e.fx && a.push([ "intl", "No forex markup", "Pay abroad or on foreign websites without the usual 2–4% markup.", "Choose to pay in the local currency, never in rupees." ]);
  const c = MOVIES.find((t => t[3] === e.id));
  c && a.push([ "ticket", "Movie offer", c[1] + ".", c[2] || "Book on the partner app with this card." ]);
  const d = t ? t.cnt : 0;
  return (e.ms || []).forEach((e => a.push([ "gift", "Milestone bonus", e.label + (e.pts ? ` (${o(e.pts)} points)` : e.cash ? ` (${s(e.cash)})` : "") + ".", t ? d >= e.at ? "Your spend already reaches this." : `${s(e.at - d)} more a year to reach it.` : "Add your spends to see how close you are.", t && d < e.at ? Math.min(1, d / e.at) : null ]))), 
  e.fee && e.waiver && !e.relWaived && a.push([ "check", "Annual fee waiver", `Fee ₹${o(e.fee)} + GST is waived at ${i(e.waiver)}${e.waiverGt ? " (more than)" : ""} of eligible spend a year.`, t ? t.waived ? "Your spend clears it." : `${s(Math.max(0, e.waiver - d))} more to clear it.` : "Add your spends to see how close you are.", t && !t.waived ? Math.min(1, d / e.waiver) : null ]), 
  e.renewPts && a.push([ "gift", "Renewal benefit", `${o(e.renewPts)} ${e.stayChain ? "free-night value" : "points"} when the fee is paid.`, e.stayChain ? "Use the free night before it expires." : "Credited after the renewal fee posts." ]), 
  e.perks && a.push([ "info", "Also included", e.perks + ".", "" ]), a;
 }
 function ml() {
  const t = k.held.filter((e => u[e] && !u[e].directoryOnly)), a = e => V && V.current ? V.current.per.find((t => t.c.id === e)) : null;
  if (!t.length) return void (e("#benOut").innerHTML = '<div class="sheet"><h2 class="h3">Add your cards to see your benefits</h2><ul class="pts-b"><li>Lounges, insurance, fuel waivers, movie offers, milestones and renewal gifts, card by card.</li><li>With how close your spend is to each milestone.</li></ul><a class="btn sm" href="#cards" style="margin-top:12px">Add my cards</a></div>' + netBox());
  const s = t.map((e => ({
   c: u[e],
   b: hl(u[e], a(e))
  }))), n = s.reduce(((e, t) => e + t.b.filter((e => "info" !== e[0])).length), 0), i = s.filter((e => e.b.some((e => "lounge" === e[0])))).map((e => e.c.short)), r = [];
  s.forEach((e => e.b.forEach((t => {
   null != t[4] && t[4] >= .6 && r.push(`${e.c.short}: ${t[1].toLowerCase()} (${Math.round(100 * t[4])}% there)`);
  })))), e("#benOut").innerHTML = `\n  <div class="ben-sum">\n    <div class="sheet tone-sky"><b class="num">${n}</b><span>benefits across ${t.length} ${1 === t.length ? "card" : "cards"}</span></div>\n    <div class="sheet"><b class="num">${i.length}</b><span>${1 === i.length ? "card with lounge access" : "cards with lounge access"}</span></div>\n    <div class="sheet tone-sand"><b class="num">${r.length}</b><span>${r.length ? "bonuses within reach" : "bonuses within reach yet"}</span></div>\n  </div>\n  ${r.length ? `<div class="note"><b>Close to a bonus:</b> ${l(r.slice(0, 4).join("; "))}. The cards below show which spends to move.</div>` : ""}\n  ${s.slice().sort(((a, b) => b.b.filter((x => "info" !== x[0])).length - a.b.filter((x => "info" !== x[0])).length)).map(((e, j) => `<details class="sheet ben-card"${j ? "" : " open"}><summary class="ben-hd">${D(e.c)}<div><h2 class="h3" style="margin:0">${l(e.c.name)}</h2><p class="small" style="margin:2px 0 0">${l(e.c.bank)} · ${l(Va(e.c))} · ${e.b.filter((x => "info" !== x[0])).length} benefits</p></div></summary>\n    <ul class="ben-list">${e.b.map((e => `<li class="ben-${e[0]}"><span class="ben-ic">${M(e[0])}</span><span class="ben-t"><b>${l(e[1])}</b><span>${l(e[2])}</span>${e[3] ? `<small>${l(e[3])}</small>` : ""}${null != e[4] ? `<span class="cbar"><i style="width:${(100 * e[4]).toFixed(0)}%"></i></span>` : ""}</span></li>`)).join("")}</ul>\n    ${e.c.source ? `<p class="small" style="margin:8px 0 0"><a href="${l(e.c.source)}" target="_blank" rel="noopener noreferrer">Bank's page for ${l(e.c.short)}</a>${e.c.checked ? ". Key rates checked " + l(new Date(e.c.checked).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })) + " against the bank's terms" : ""}</p>` : ""}</details>`)).join("")}\n  <p class="small" style="margin:0 4px">Only benefits we have checked are listed. Banks add and remove benefits often, so confirm on the bank's page before relying on one, especially insurance.</p>\n  ${netBox()}`;
 }
 document.addEventListener("click", (t => {
  const a = t.target.closest("[data-info]");
  a && function(t) {
   const a = pl[t];
   if (!a) return;
   const s = "contact" === t ? '<p class="p">Write to <a href="mailto:contact@vybemoney.co.in">contact@vybemoney.co.in</a>. Please don\'t send card numbers, statements or passwords.</p>' : "";
   e("#infoIn").innerHTML = gt("infoT", a[0], "") + `<ul class="pts-b">${a[1].map((e => `<li>${l(e)}</li>`)).join("")}</ul>${s}`, 
   vt("infoDlg");
  }(a.dataset.info);
 })), A.shield = "M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z", A.ticket = "M4 7.5h16v3a1.5 1.5 0 0 0 0 3v3H4v-3a1.5 1.5 0 0 0 0-3zM14 7.5v9", 
 A.lounge = "M7 4.5 8.5 12H17a1.5 1.5 0 0 1 1.5 1.5V15H7.2M8.5 12 7 15M7 15l-1 5M17.5 15l1 5M10 8.5h6"; // 14 Dec: a reclined lounge seat (the sofa read as a car at 20 px)
 const bl = (e, t) => t && t.fee ? t.fee : e.fee ? "₹" + o(e.fee) + " + GST" + (e.relWaived ? ", waived for relationship" : "") : "No annual fee";
 // Release T1: how the lounge programmes work, and which one each of your cards uses abroad
 const LNG_PROGS = [ [ "Priority Pass", "A membership your bank issues with the card, run by Collinson: about 1,700 lounges worldwide, plus some airport restaurants, spas and sleep rooms at certain airports. Activate it through your bank, add the membership to the Priority Pass app and show the digital card at the desk. Visits beyond your free allowance, and guests, are charged to your card in dollars." ], [ "LoungeKey", "Also Collinson, linked to the card itself (often Mastercard World and World Elite cards): show your credit card at the lounge desk; the LoungeKey site or app lists the lounges. A visit outside your free allowance is charged to the card." ], [ "DragonPass", "App-based: the card's benefit appears in the DragonPass app, which shows a QR code at the lounge. Some network programmes, such as Visa's airport benefits, run on it." ], [ "Diners Club", "Diners Club cards get in by showing the card at partner lounges listed in the Diners Club lounge app." ], [ "DreamFolks (abroad)", "Some banks, IDFC FIRST among them, still give international lounge visits through a DreamFolks card: show it with your boarding pass, or pre-book on DreamFolks' website." ], [ "Bank-direct in India", "DreamFolks left domestic lounge access in India in September 2025. Banks now contract with lounge operators directly: you show your card (a ₹2 test charge is reversed), use a bank voucher, or, at Adani and Encalm lounges, a QR from the Adani One app." ] ];
 // S8 (8 Dec): lounge spend gate checked against what the plan puts on the card each quarter
 const lngGate = (c, e) => {
  if (!c.id || !k.held.includes(c.id) || !/quarter/i.test(e.rule || "") || !/spen/i.test(e.rule || "")) return "";
  const m = [ ...(e.rule || "").matchAll(/₹\s?([\d,.]+)\s*(L|lakh)?/gi) ].pop();
  if (!m) return "";
  const g = parseFloat(m[1].replace(/,/g, "")) * (m[2] ? 1e5 : 1), p = V && V.current && (V.current.per || []).find((e => e.c.id === c.id));
  if (!p || !(g > 0) || ls() <= 0) return "";
  const q = p.yrSpend / 4;
  return q >= g ? `<span class="tag good lng-g">On your plan: about ${s(q)} a quarter, so you qualify</span>` : q < 1 ? `<span class="tag warn lng-g">Your plan puts no spend on this card; visits need ${s(g)} a quarter</span>` : `<span class="tag warn lng-g">On your plan: ${s(g - q)} short each quarter</span>`;
 };
 function lngProgBox() {
  const mine = k.held.map((i => u[i] && ol[i] && !/^none/i.test(ol[i].intl || "none") ? [ u[i].short, ol[i].intl, lngProgOf(ol[i].intl) ] : null)).filter(Boolean);
  return `<div class="sheet" data-noclamp><h2 class="h3">How lounge programmes work</h2><dl class="kv wide mini lng-kv" style="margin-top:8px">${LNG_PROGS.map((([n, d]) => `<dt>${l(n)}</dt><dd>${l(d)}</dd>`)).join("")}</dl>${mine.length ? `<h3 class="h3" style="margin-top:12px">Your cards abroad</h3><ul class="tp-h">${mine.map((([n, t, p]) => `<li><b>${l(n)}</b>${p && -1 === t.indexOf(p) ? " (" + l(p) + ")" : ""}: ${l(t)}</li>`)).join("")}</ul>` : ""}<h3 class="h3" style="margin-top:12px">Get the most from it</h3><ol class="tp-s"><li>Check your free visits and any spend condition in your bank's app before you fly; carry the physical card.</li><li>Look up the airport in the programme's app: at Dubai and Singapore, for example, Priority Pass also covers sleep lounges or a transit lounge next to an hourly hotel.</li><li>Children under 2 usually enter free; older children and guests use a visit or pay a fee, so ask before you go in.</li><li>Most lounges cap a visit at about 3 hours and may turn people away when full.</li></ol><p class="small" style="margin:8px 0 0;color:var(--ink-3)">${tpConf("Medium")} Programme rules change often; your bank's terms decide what you get.</p></div>`;
 }
 function fl() {
  const t = e("#lngOut");
  t && !t.dataset.b && (t.dataset.b = 1, t.addEventListener("click", (e => {
   const t = e.target.closest("[data-lngap]");
   if (!t) return;
   k.lngAp = t.dataset.lngap, S();
   const a = window.scrollY;
   fl(), window.scrollTo(0, a);
  })));
  const a = LOUNGES.map((e => ({
   l: e,
   c: u[e.card] || {
    id: "",
    short: e.name,
    bank: e.bank || ""
   }
  }))).sort(((e, t) => k.held.includes(t.c.id) - k.held.includes(e.c.id)));
  e("#lngOut").innerHTML = `\n  <div class="sheet"><h2 class="h3">Lounge access by card</h2><p class="sub">Your cards first. Unlimited-access cards need no spend; most mid-range cards now tie visits to quarterly spend. Rules change often, so confirm before you travel.</p>\n  ${lfBox(a)}<div class="tbl-wrap" tabindex="0" style="margin-top:12px"><table class="tbl"><thead><tr><th style="min-width:150px">Card</th><th>Annual fee</th><th>Domestic</th><th>International</th><th>Guests</th></tr></thead><tbody>${a.map((({l: e, c: t}) => `<tr data-lb="${l(t.bank)}" data-lh="${k.held.includes(t.id) ? 1 : 0}" data-lhas="${k.held.some((e => a.some((r => r.c.id === e)))) ? 1 : 0}" data-lfee="${t.fee || 0}" data-ld="${lfD(e.dom)}" data-li="${lfD(e.intl)}" data-lg="${lfG(e.guest)}"><td data-th="">${B(t.bank)}<b>${l(t.short)}</b> ${k.held.includes(t.id) ? '<span class="tag good">Yours</span>' : ""}<div class="small">${l(e.rule)}</div>${lngGate(t, e)}</td><td class="num" data-th="Annual fee" style="white-space:nowrap">${l(bl(t, e))}</td><td data-th="Domestic">${l(e.dom)}</td><td data-th="International">${l(e.intl)}</td><td data-th="Guests">${l(e.guest)}</td></tr>`)).join("")}</tbody></table></div></div>\n  ${function() {
   const e = AIRPORT_LOUNGES.find((e => e.code === k.lngAp)) || AIRPORT_LOUNGES[0], t = k.held.map((e => ol[e] && u[e] ? {
    c: u[e],
    l: ol[e]
   } : null)).filter((e => e && !/^none/i.test(e.l.dom || ""))), a = [ "Axis", "ICICI", "Kotak" ];
   return `<div class="sheet"><h2 class="h3">At the airport</h2><p class="sub">Pick your departure airport to see its lounges and how your cards get in.</p>\n    <div class="chips scroll" role="group" aria-label="Airport" style="margin-top:12px">${AIRPORT_LOUNGES.map((t => `<button class="chip" type="button" data-lngap="${t.code}" aria-pressed="${t.code === e.code}">${l(t.city)}</button>`)).join("")}</div>\n    ${e.l.length ? `<ul class="roles" style="margin-top:12px">${e.l.map((([e, t]) => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e)}</b><div class="what">${l(t)}</div></div></li>`)).join("")}</ul>` : '<p class="small" style="margin-top:12px">Card lounges here are listed in the Adani One app.</p>'}\n    <ul class="small" style="margin:12px 0 0;padding-left:20px">\n      <li>Most banks: show your card at the lounge desk; a ₹2 or similar test charge is authorised and reversed.</li>\n      ${e.one ? `<li><b>Lounges on Adani's LoungeOne platform (Adani and Encalm lounges):</b> Axis, ICICI and Kotak cards need a QR from LoungeOne in the Adani One app first: log in, save the card, pick the airport, show the QR.${t.some((e => a.includes(e.c.bank))) ? " <b>This applies to your " + l(t.filter((e => a.includes(e.c.bank))).map((e => e.c.short)).join(", ")) + ".</b>" : ""}</li>` : ""}\n      <li>Axis Priority Pass no longer works at domestic lounges in India (since 28 Aug 2026); use the Axis card itself.</li>\n      <li>Spend-linked cards check the previous quarter's spend at the desk, so confirm in your bank app before you fly.</li>\n    </ul>\n    ${k.held.length ? `<p class="small" style="margin-top:12px">${t.length ? "Your cards with domestic lounge access: " + t.map((e => `<b>${l(e.c.short)}</b> (${l(e.l.dom)})`)).join(", ") + "." : "None of your cards has free domestic lounge access."}</p>` : ""}\n  </div>`;
  }()}\n  ${lngProgBox()}\n  ${meetBox()}\n  <div class="sheet"><h2 class="h3">Picks</h2><ul class="roles" style="margin-top:8px">\n    <li style="grid-template-columns:minmax(0,1fr)"><div><b>Family travel: HSBC Premier</b><div class="what">Unlimited for you plus 8 guest visits a year, with no spend condition.</div></div></li>\n    <li style="grid-template-columns:minmax(0,1fr)"><div><b>Unlimited without a relationship: Infinia, Diners Black or EPM</b><div class="what">Primary and add-on cards unlimited; guests pay.</div></div></li>\n    <li style="grid-template-columns:minmax(0,1fr)"><div><b>Most guest visits: Axis Reserve or Olympus</b><div class="what">10–12 guest visits each way a year, but invite-only.</div></div></li>\n    <li style="grid-template-columns:minmax(0,1fr)"><div><b>Low fee: HDFC Marriott Bonvoy</b><div class="what">12 domestic and 12 international visits for ₹3,000 + GST.</div></div></li>\n  </ul></div>`;
 }
 const vl = e => {
  const t = +k.fly.fare || 0, a = +k.fly.tax || 0;
  return e.opts.filter((e => e.lo)).map((e => {
   const s = (e.lo + e.hi) / 2, n = (t - a) / s, i = n >= 2 ? [ "Excellent", "good" ] : n >= 1.4 ? [ "Good", "good" ] : n >= 1 ? [ "Fair", "" ] : [ "Pay cash", "warn" ];
   return `<tr><td>${l(PROGS[e.prog].name)}<div class="small">${o(s)} ${l(PROGS[e.prog].unit)}, midpoint</div></td><td class="r num">₹${n > 0 ? n.toFixed(2) : "0"}</td><td class="r"><span class="tag ${i[1]}">${i[0]}</span></td></tr>`;
  })).join("");
 };
 function yl() {
  const t = gn(), a = DESTS.find((e => e.id === k.fly.dest)) || DESTS[0], s = (a.opts.find((e => e.lo)) || a.opts[0], 
  14e4), n = a.opts.map((e => {
   const a = PROGS[e.prog], n = a.feeds.filter((e => t.includes(e.cur))), i = e.hi ? n.map((t => `<li>${l(t.how)}: <b class="num">${o(Math.ceil(e.hi * t.a / t.b))}</b> of your points for the top of the range</li>`)).join("") : n.map((e => `<li>${l(e.how)}</li>`)).join(""), r = e.lo ? `<div class="rng"><div class="rbar"><i style="left:${(e.lo / s * 100).toFixed(2)}%;width:${Math.max(1.2, (e.hi - e.lo) / s * 100).toFixed(2)}%"></i></div><div class="scale num"><span>0</span><span>35k</span><span>70k</span><span>105k</span><span>140k</span></div></div>` : '<div class="rng"><div class="rbar"><i class="est" style="left:0;width:100%"></i></div><div class="small" style="margin-top:4px">Dynamic pricing: check the live price</div></div>';
   return `<div class="sheet"><div class="between" style="flex-wrap:wrap;align-items:flex-start"><div><div class="h4">${l(a.name)}</div><div class="small">${l(e.cabin)}</div></div><div class="ratio num">${e.lo ? e.lo === e.hi ? o(e.lo) : o(e.lo) + "–" + o(e.hi) : "Dynamic"} <span class="small" style="font-family:var(--sans)">${l(a.unit)} one-way</span></div></div>${r}<div class="h4" style="margin-top:12px;font-size:16px">From your points</div><ul class="small" style="margin:8px 0 0;padding-left:20px;color:var(--ink-2)">${i || "<li>None of your cards feeds this programme directly.</li>"}</ul></div>`;
  })).join(""), i = +k.fly.fare || 0, c = +k.fly.tax || 0, d = vl(a), p = ENG.market(k, "flights", 6).find((e => k.held.includes(e.c.id) || V.best.cards.includes(e.c))), u = [ ...new Set(a.opts.map((e => e.prog))) ].map((e => {
   const t = PROGS[e];
   return `<details class="acc"><summary>Book with ${l(t.name)}</summary><div class="body"><ol class="steps">${t.steps.map((e => `<li><div><b>${l(e[0])}</b><p>${l(e[1])}</p></div></li>`)).join("")}</ol></div></details>`;
  })).join("");
  $t() ? e("#flyOut").innerHTML = `\n  ${Fo()}\n  ${rl()}\n  ${tpBox()}\n  ${sweetBox()}\n  <div class="sheet">\n    <h2 class="h3">Where to?</h2>\n    <p class="sub">From India, one-way, in business. Prices are typical saver levels seen in 2026; award prices move with demand, so confirm live.</p>\n    <div class="chips" style="margin-top:12px" role="group" aria-label="Destination">${DESTS.map((e => `<button class="chip" type="button" data-dest="${e.id}" aria-pressed="${e.id === a.id}">${l(e.name)}</button>`)).join("")}</div>\n    ${a.note ? `<p class="note">${l(a.note)}</p>` : ""}\n  </div>\n  <div class="two">${n}</div>\n  <div class="sheet">\n    <h2 class="h3">Is this redemption worth it?</h2>\n    <p class="sub">Enter the cash fare for the same flight and the award's taxes. Above ₹1.4 a point beats burning points on a portal.</p>\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="fl-fare">Cash fare, one-way</label><div class="money"><span aria-hidden="true">₹</span><input id="fl-fare" data-fl="fare" inputmode="numeric" value="${o(i)}"></div></div>\n      <div><label class="lbl" for="fl-tax">Taxes on the award</label><div class="money"><span aria-hidden="true">₹</span><input id="fl-tax" data-fl="tax" inputmode="numeric" value="${o(c)}"></div></div>\n    </div>\n    <div class="tbl-wrap" tabindex="0" style="margin-top:12px" id="flVal"><table class="tbl"><thead><tr><th>Programme</th><th class="r">₹ per point</th><th class="r">Verdict</th></tr></thead><tbody>${d || '<tr><td colspan="3" class="small">Dynamic programmes: compare the live points price with the fare.</td></tr>'}</tbody></table></div>\n    ${p ? `<p class="note">The alternative: pay cash for the ticket on ${l(p.c.short)}${k.held.includes(p.c.id) ? "" : " (in your suggested set; you don't hold it yet)"} (${l(p.t.via)}) and earn about ${r(p.val)} back, within its monthly pool.</p>` : ""}\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Booking sequence</h2>\n    <div style="margin-top:4px">${u}</div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Finding award space</h2>\n    <ol class="steps" style="margin-top:8px">\n      <li><div><b>Search at the calendar's opening</b><p>Qatar opens 361 days out, British Airways 355, Singapore about 355. Premium seats go first.</p></div></li>\n      <li><div><b>Be flexible by a day or two</b><p>Award space is released per flight; a day earlier or later often opens a seat.</p></div></li>\n      <li><div><b>Search partners in the same alliance</b><p>KrisFlyer and Air India both book Star Alliance; Qatar, British Airways and JAL book oneworld.</p></div></li>\n      <li><div><b>Watch last-minute releases</b><p>Airlines release unsold premium seats close to departure; KrisFlyer Spontaneous Escapes discount them.</p></div></li>\n      <li><div><b>Check the cash part</b><p>Air India and KrisFlyer add no discretionary fuel surcharges; British Airways and Air France-KLM can.</p></div></li>\n    </ol>\n  </div>\n  <div class="sheet"><h2 class="h3">Search live award seats</h2><p class="sub">Award prices and seats change by the minute, so this planner does not guess them. These independent sites and airline pages search live; some need a paid plan.</p><ul class="roles" style="margin-top:8px">${AWARD_TOOLS.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><a href="${e.url}" target="_blank" rel="noopener"><b>${l(e.name)}</b></a><div class="what">${l(e.what)}</div></div></li>`)).join("")}</ul></div>${bookBox()}` : e("#flyOut").innerHTML = `${Fo()}\n    <div class="sheet tone-sky"><h2 class="h3">Use points for flights, the simple way</h2>\n      <ul class="pts-b"><li><b>Book on your bank's portal with points</b>: about ₹0.50–₹1 a point, no transfers (SmartBuy, Travel EDGE, iShop).</li>\n      <li><b>Air India Maharaja Club</b>: HSBC, ICICI and Axis points move in 1:1 or close; points from two cards add up in one account. Good for domestic and short trips.</li>\n      <li><b>Pay cash and earn</b>: a travel card often returns 3–10% on the ticket inside its monthly cap.</li></ul>\n      ${qt(DESTS.length, "business-class award routes abroad")}</div>`;
 }
 function gl() {
  const e = gn(), t = k.stay, a = (+t.rate || 0) * (+t.nights || 0), n = +t.ppv || 2, i = Math.ceil(a / n), c = ENG.market(k, "hotels", 8).find((e => k.held.includes(e.c.id) || V.best.cards.includes(e.c))), d = c ? a * c.val : 0;
  return `<div class="two" style="margin-top:16px">\n      <div><div class="small">Accor points needed</div><div class="num" style="font-family:var(--display);font-size:30px;line-height:1.1;color:var(--gold-2)">${o(i)}</div>\n        <dl class="kv" style="margin-top:8px"><dt>From HSBC (1:1)</dt><dd>${o(i)}</dd><dt>From HDFC (2:1)</dt><dd>${o(2 * i)}</dd><dt>Stay value</dt><dd>${s(a)}</dd></dl></div>\n      <div><div class="small">Pay cash instead and earn</div><div class="num" style="font-family:var(--display);font-size:30px;line-height:1.1;color:var(--gold-2)">${s(d)}</div>\n        <p class="small" style="margin:8px 0 0">${c ? `on ${l(c.c.short)}${k.held.includes(c.c.id) ? "" : " (in your suggested set; you don't hold it yet)"}, ${l(c.t.via)} (${r(c.val)}), within its monthly pool` : "No hotel portal card in your stack"}</p></div>\n    </div>\n    <p class="note">${e.includes("hsbc") ? `Burning HSBC points here yields ₹${n.toFixed(2)} each. Keep them for Qsuites only if that plan beats it: business class to Europe usually lands at ₹2.5–4 a point.` : "You hold no HSBC card, so each Accor point costs 2 HDFC points: about ₹1 a point. Pay cash through a portal unless you are short of cash."}${a && d > .3 * a ? " Paying cash through the portal returns more than 30% here, often the better deal when the portal price matches the direct rate." : ""}</p>`;
 }
 function $l() {
  const e = k.stay, t = k.pv.hsbc, a = +e.mpts > 0 ? (+e.mcash || 0) / +e.mpts : 0, hs = gn().includes("hsbc");
  // 10 Dec (report H): compare with HSBC points only for someone who holds an HSBC card
  if (a && !hs) return `<p class="note">₹${a.toFixed(2)} a Marriott point. HSBC TravelOne and Premier points move 1:1 to Marriott, and you hold neither, so compare this with the cash price: a free-night certificate or paying cash is usually simpler.</p>`;
  return `<p class="note ${a >= t ? "" : "warn"}">${a ? `₹${a.toFixed(2)} a Marriott point. ${a >= t ? "Beats your HSBC value of ₹" + t.toFixed(2) + ", so transferring 1:1 makes sense." : "Below your HSBC value of ₹" + t.toFixed(2) + ": those points do more at Accor or Qatar. Pay cash or use a certificate."}` : "Enter both prices."}</p>`;
 }
 function wl() {
  const t = e("#bn-stay");
  t && !t.childElementCount && (t.innerHTML = `${q("stay")}<span class="shade"></span><span class="txt"><b>Nights on points</b><small>Accor, Marriott and hotel status.</small></span>`);
  const a = k.stay;
  e("#stayOut").innerHTML = `\n  <div class="sheet">\n    <h2 class="h3">Accor: burn points or pay cash?</h2>\n    <p class="sub">Accor points have a fixed value: 2,000 points take €40 off, about ₹2 a point. HSBC moves 1:1; HDFC 2:1.</p>\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="st-rate">Room rate a night</label><div class="money"><span aria-hidden="true">₹</span><input id="st-rate" data-st="rate" inputmode="numeric" value="${o(a.rate)}"></div></div>\n      <div><label class="lbl" for="st-nights">Nights</label><input class="inp num" id="st-nights" data-st="nights" inputmode="numeric" value="${a.nights}"></div>\n      <div><label class="lbl" for="st-ppv">₹ per Accor point</label><input class="inp num" id="st-ppv" data-st="ppv" inputmode="decimal" value="${a.ppv}"></div>\n    </div>\n    <p class="small st-help">Keep ₹ per point at about 2 (Accor's own value). Lower it only if you would rather save points for something else; the answer below then favours paying cash.</p>\n    <div id="accorRes" aria-live="polite">${gl()}</div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Marriott: is the points price good?</h2>\n    <div class="grid-inp" style="margin-top:12px">\n      <div><label class="lbl" for="st-mcash">Cash rate</label><div class="money"><span aria-hidden="true">₹</span><input id="st-mcash" data-st="mcash" inputmode="numeric" value="${o(a.mcash)}"></div></div>\n      <div><label class="lbl" for="st-mpts">Points price</label><input class="inp num" id="st-mpts" data-st="mpts" inputmode="numeric" value="${o(a.mpts)}"></div>\n    </div>\n    <div id="mRes" aria-live="polite">${$l()}</div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Status shortcuts that make a free night better</h2>\n    <ul class="roles" style="margin-top:8px">${STATUS.map((e => `<li style="grid-template-columns:minmax(0,1fr)"><div><b>${l(e.t)}</b><div class="what">${l(e.d)}</div></div></li>`)).join("")}</ul>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Booking sequences</h2>\n    <div style="margin-top:4px">${[ [ "Accor with HSBC points", [ "HSBC app or NetBanking, Rewards, Transfer to partner, Accor; link your ALL number once.", "Points land in a few days. On all.accor.com search your dates and apply points at checkout in 2,000-point steps (€40 each).", "Book a rate that earns status nights if you are chasing Gold or Platinum; points bookings on paid rates still count." ] ], [ "Marriott with a free night award", [ "Search marriott.com or the app with Use Points ticked, or you will see only cash rates.", "Pick the room, then apply the certificate on the Complete your booking screen.", "If the hotel costs more than the certificate, top up with your own points where allowed. Certificates have no blackout dates but expire 12 months from issue." ] ], [ "Marriott with transferred points", [ "Transfer HSBC → Marriott 1:1 (or Amex 1:1 if you still hold one) only after you see the points price.", "Courtyard-tier stays run about 10,000–35,000 points a night; flagships 50,000–100,000+ since the 2026 increase.", "Compare: at ₹2 an HSBC point at Accor, Marriott must price above ₹2 a point to beat it." ] ], [ "ITC with HDFC points", [ "SmartBuy, Miles Transfer, Club ITC at 2:1; Axis no longer transfers to ITC.", "Get ITC Gold free through a status match when one is open: breakfast and upgrades." ] ] ].map((([e, t]) => `<details class="acc"><summary>${l(e)}</summary><div class="body"><ol class="steps">${t.map((e => `<li><div><p style="margin:0">${l(e)}</p></div></li>`)).join("")}</ol></div></details>`)).join("")}</div>\n    <p class="note">Portal and OTA bookings usually forfeit hotel elite benefits and hotel points. When status matters on a stay, compare the portal's cashback with booking direct.</p>\n  </div>`;
 }
 function kl() {
  const t = PHASES.reduce(((e, t) => e + t.items.length), 0), a = PHASES.reduce(((e, t) => e + t.items.filter(((e, a) => k.checks[t.id + "-" + a])).length), 0), n = t ? a / t : 0, r = 2 * Math.PI * 28, o = `<svg class="ring" viewBox="0 0 68 68" aria-hidden="true"><circle cx="34" cy="34" r="28" fill="none" style="stroke:var(--line-2)" stroke-width="7"/>${n > 0 ? `<circle cx="34" cy="34" r="28" fill="none" style="stroke:var(--gold)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(r * n).toFixed(1)} ${r.toFixed(1)}" transform="rotate(-90 34 34)"/>` : ""}<text x="34" y="40" text-anchor="middle" font-family="Rozha One, Georgia, serif" font-size="18" style="fill:var(--ink)">${Math.round(100 * n)}%</text></svg>`, c = function() {
   const e = V.best, t = [];
   if (V.ret && !k.hdfcRel) {
    const e = V.ret.p;
    t.push(e.feasible ? [ "Keep Infinia through the calendar year", `It carries ${i(e.have)} a year of the ₹18 lakh HDFC’s continued-use test needs. Moving ${ee(e.moves.slice(0, 4).map(((e, t) => X(e.cat) + " (" + s(e.amt) + (t ? "" : " a month") + ")")).concat(e.moves.length > 4 ? [ e.moves.length - 4 + " more" ] : []))} to it costs about ${s(e.cost)} a year; add-on spend counts too.` ] : [ "Infinia may miss HDFC's ₹18 lakh test", `Even with every eligible rupee it reaches ${i(e.newHave)} a year. Weigh a downgrade against additional eligible spend or the ₹1 crore average annual Retail Liability Value test.` ]);
   }
   e.per.forEach((e => {
    k.held.includes(e.c.id) || t.push([ `Apply for ${e.c.name}`, `Adds about ${s(e.marg)} a year as your ${"Anchor" === e.role.role ? "main" : e.role.role.toLowerCase()} card${e.role.names.length ? " (" + e.role.names.join(", ") + ")" : ""}.` ]);
   })), "scratch" === k.mode && k.held.forEach((a => {
    e.cards.some((e => e.id === a)) || t.push([ `Reconsider ${u[a].name}`, "It is not in the best stack for this spend. Weigh its lounges and status before closing, and move its points out first." ]);
   })), e.per.forEach((e => {
    e.yrSpend < 1 && k.held.includes(e.c.id) && t.push([ `${e.c.short} is idle at these point values`, "hsbc" === e.c.cur ? "It earns its place only if you redeem HSBC points at Accor or Qatar (about ₹2 each). Decide which you will do before the next fee." : "Nothing routes to it; check what else it gives you before the next fee." ]);
   }));
   const a = V.opts;
   if (a && (a.drops.slice(0, 2).forEach((e => t.push([ `Drop ${e.c.name}`, `It costs more than it earns at your point values: closing it adds about ${s(e.g)} a year. Move its points out first.` ]))), 
   a.tops.slice(0, 2).forEach((e => t.push([ `Push ${e.c.short} to ${i(e.at)}`, `${e.label}. Re-routing ${ee(e.moves.map((e => X(e.cat))))} to it adds about ${s(e.g)} a year.` ]))), 
   a.gated[0])) {
    const e = a.gated[0];
    t.push([ `Worth qualifying for: ${e.c.name}`, `It needs ${GATES[e.c.gate].need || GATES[e.c.gate].label}, and would add about ${s(e.g)} a year.` ]);
   }
   (+k.spend.utilities || 0) > 0 && t.push([ "Stop paying bills through SmartBuy Amazon Pay vouchers", "That route lost its SmartBuy accelerator, and the ~4.13% voucher fee now makes it lose about 0.8%. Paying the biller directly on Infinia earns 3.33%; HSBC Live+ pays 10% inside its cap." ]), 
   e.per.forEach((e => e.ms.miss.forEach((a => {
    a.short <= .3 * a.at && t.push([ `${e.c.short} is ${i(a.short)} a year from a milestone`, `${a.label}, worth ${s(a.v)}. Route real spend there only where the card's rate is close to your best.` ]);
   })))), e.per.forEach((e => {
    const a = e.c;
    a.waiver && !e.waived && e.yrSpend > 0 && a.waiver - e.yrSpend <= .3 * a.waiver && t.push([ `${a.short} is ${i(a.waiver - e.yrSpend)} a year from its fee waiver`, `Clearing ${i(a.waiver)} saves ${s(1.18 * a.fee - e.renew)}${e.renew ? " after the renewal points" : ""}.` ]);
   })), e.cards.some((e => [ "infinia", "dcb", "bizblack", "regalia", "marriott" ].includes(e.id))) && (+k.spend.intl || 0) > 0 && t.push([ "Enrol in HDFC's Global Value Programme before you travel", "1% back on foreign-currency spends, up to ₹1,000 a statement cycle, for ₹199 + GST a year. It does not apply to spends made before enrolment, so set it up first and decline currency conversion at the terminal." ]);
   const n = e.cats.find((e => "fuel" === e.id)), r = e.cats.find((e => "upi" === e.id));
   if (n.spend > 0 && !n.list.length) {
    const e = V.adds.find((e => e.c.r.fuel));
    e && t.push([ "Fuel earns nothing in your stack", `${e.c.name} would add about ${s(e.n)} a year at ${PUMPS[k.pump]} pumps.` ]);
   }
   if (r.spend > 0 && !r.list.length) {
    const e = V.adds.find((e => e.c.r.upi));
    e && t.push([ "UPI earns nothing in your stack", `${e.c.name} would add about ${s(e.n)} a year.` ]);
   }
   return t;
  }(), d = new Date;
  d.setHours(0, 0, 0, 0);
  const dd = e => Math.round((new Date(e.date + "T00:00:00") - d) / 864e5), p = DEADLINES.filter((e => dd(e) > -45)).sort(((x, y) => (dd(x) < 0) - (dd(y) < 0) || (dd(x) < 0 ? dd(y) - dd(x) : dd(x) - dd(y)))).map((e => {
   const t = new Date(e.date + "T00:00:00"), a = Math.round((t - d) / 864e5), s = t.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
   }), n = a > 1 ? a + " days left" : 1 === a ? "Tomorrow" : 0 === a ? "Today" : "Passed";
   return `<div class="dl${a < 0 ? " past" : ""}"><div class="when">${l(s)}<small>${l(t.getFullYear() + "")}, ${l(n)}</small></div><div><b>${l(e.t)}</b><div class="small" style="color:var(--ink-2)">${l(e.d)}</div></div></div>`;
  })).join("");
  e("#impOut").innerHTML = `\n  <div class="sheet">\n    <div class="row" style="gap:16px;flex-wrap:nowrap">${o}<div><div class="h3"><span class="num">${a}</span> of ${t} steps done</div><p class="sub">Ticks stay in this browser. Work top to bottom: setup once, then the rituals.</p></div></div>\n  </div>\n  <div class="sheet">\n    <h2 class="h3">Your next moves</h2>\n    <p class="sub">For the stack ${l(V.best.cards.map((e => e.short)).join(" + "))}.</p>\n    <ol class="steps" style="margin-top:8px">${c.length ? c.map((e => `<li><div><b>${l(e[0])}</b><p>${l(e[1])}</p></div></li>`)).join("") : "<li><div><b>Nothing urgent</b><p>Your stack is set; run the monthly ritual below.</p></div></li>"}</ol>\n  </div>\n  ${PHASES.map((e => `<div class="sheet"><div class="between"><h2 class="h3">${l(e.t)}</h2><span class="small num">${e.items.filter(((t, a) => k.checks[e.id + "-" + a])).length} of ${e.items.length}</span></div><ul class="check" style="margin-top:8px">${e.items.map(((t, a) => {
   const s = e.id + "-" + a;
   return `<li><label><input type="checkbox" id="chk-${s}" data-chk="${s}" ${k.checks[s] ? "checked" : ""}><span><span class="t">${l(t[0])}</span><span class="d">${l(t[1])}</span></span></label></li>`;
  })).join("")}</ul></div>`)).join("")}\n  <div class="sheet">\n    <h2 class="h3">Dated deadlines</h2>\n    <div style="margin-top:8px">${p}</div>\n  </div>`;
 }
 let xl = 0;
 function Sl(e) {
  return `<button class="chip wz-card" type="button" data-wz-card="${e.id}" aria-pressed="${k.held.includes(e.id)}">${CI.has(e.id) && !VERT.has(e.id) ? `<img class="wz-ci" src="${CIU(e.id)}" alt="" aria-hidden="true" loading="lazy" decoding="async" width="40" height="25">` : `<span class="wz-dot" style="--bk:${(L[e.bank] || [ "#5b5566" ])[0]}" aria-hidden="true"></span>`}${l(e.short)}${e.short.toLowerCase().includes(String(e.bank).toLowerCase()) ? "" : `<span class="vh"> ${l(e.bank)}</span>`}</button>`;
 }
 // Phase 2 (F-14): popular cards cheapest first; cards you picked move up to Your cards
 const wzPop = () => oa.map((e => u[e])).filter((c => c && !k.held.includes(c.id))).sort(((a, b) => (a.fee || 0) - (b.fee || 0)));
 function Al() {
  const e = k.held.filter((e => u[e]));
  return e.length ? e.map((e => Sl(u[e]))).join("") : '<span class="small">None yet. Search above or tap a popular card.</span>';
 }
 function Ml() {
  if (-1 === xl) return gt("wizT", "Find my best cards", "") + `<div class="wz-promise"><div class="wz-orb" aria-hidden="true"></div><h2 class="wz-big">Get more back from every card you use.</h2><p class="wz-lead">Three questions, then your plan.</p><button class="btn wz-cta" type="button" data-wz-next>Get started</button><button class="linkbtn wz-try" type="button" data-wz-sample>Try it with a sample first</button><p class="wz-fine">About a minute. No sign-up needed.</p></div>`;
  const wsI = [ 0, 1, 1.5, 2 ].indexOf(xl), wch = [];
  k.held.length && xl > 0 && wch.push(k.held.length + (1 === k.held.length ? " card" : " cards")), ls() > 0 && xl > 1 && wch.push(i(ls()) + " a month"), xl > 1.5 && wch.push("Points as: " + (Pe[Fe()] || "cashback"));
  const e = `<div class="wz-top"><ol class="wz-seg" aria-label="${wsI < 3 ? "Question " + (wsI + 1) + " of 3" : "Your plan"}">${[ "Your cards", "Your spending", "Your points" ].map(((e, t) => `<li class="${t < wsI ? "done" : t === wsI ? "on" : ""}"${t === wsI ? ' aria-current="step"' : ""}><span class="vh">${l(e)}</span></li>`)).join("")}</ol>${wsI < 3 ? `<p class="wz-step">Question ${wsI + 1} of 3 · ${[ "Your cards", "Your spending", "Your points" ][wsI]}</p>` : ""}${wch.length ? `<div class="wz-chips" aria-label="Your answers so far"><span class="wz-ck">Your plan</span>${wch.map((e => `<span class="wz-c">${l(e)}</span>`)).join("")}</div>` : ""}</div>`;
  let t = "";
  if (1.5 === xl) t = `<h3 class="wz-q">What do you want your rewards for?</h3><p class="sub" style="margin:0 0 14px">This sets what your points are worth. You can change it any time.</p><div class="wz-opts" role="radiogroup" aria-label="What you want your rewards for">${Oe.map((([e, t, a]) => `<button class="wz-o" type="button" role="radio" data-wz-use="${e}" aria-checked="${Fe() === e}" aria-pressed="${Fe() === e}"><b>${l(WZ_USE[e] ? WZ_USE[e][0] : t)}</b><small>${l(WZ_USE[e] ? WZ_USE[e][1] : a)}</small>${wzPv(e)}</button>${e === Fe() && ("accor" === e || "both" === e) ? `<label class="pts-acc"><input type="checkbox" data-accor ${(k.stays || {}).accor ? "checked" : ""}><span>I stay at Accor hotels<small>Counts points moved to ALL Accor (HSBC, Axis and others) at about ₹2 a point</small></span></label>` : ""}`)).join("")}</div>`; else if (0 === xl) {
   const e = [ ...new Set(CARDS.map((e => e.bank))) ], a = wzPop();
   t = `<h3 class="wz-q">Which credit cards do you have?</h3>\n      <label class="vh" for="wzFind">Search your card or bank</label><input class="inp" id="wzFind" type="search" placeholder="Search: Millennia, SBI, Amazon Pay…" autocomplete="off" spellcheck="false">\n      <div class="chips wz-hits" id="wzHits" role="status" aria-live="polite"></div>${k.held.length ? "" : '<button class="linkbtn wz-none" type="button" data-wz-none>I don\'t have a credit card yet</button>'}\n      <p class="lbl" style="margin:16px 0 8px">Your cards <span class="num" id="wzN">${k.held.length ? "(" + k.held.length + ")" : ""}</span></p><div class="chips" id="wzSel">${Al()}</div>\n      <p class="lbl" style="margin:16px 0 8px">Popular cards</p><div class="chips" id="wzPop">${a.map(Sl).join("")}</div>
      ${"" /* U10 (13 Dec UX audit): About you (income, city, score) is asked only on Get a card, under "Hide cards you can't get" */}\n      <details class="wz-all"><summary>Browse all ${CARDS.length} cards by bank</summary>${e.map((e => `<p class="small" style="margin:12px 0 8px">${B(e)}<b>${l(e)}</b></p><div class="chips">${CARDS.filter((t => t.bank === e)).map(Sl).join("")}</div>`)).join("")}</details>\n      <p class="small" style="margin:16px 0 0">No card numbers, no bank login. Your choices are saved in this browser. No credit card yet? Just tap Next and we'll show the best ones to get.</p>`;
  } else if (1 === xl) {
   t = `<h3 class="wz-q">Roughly how much do you spend ${"y" === k.per ? "a year" : "a month"}?</h3><p class="sub" style="margin:0 0 12px">A guess is fine. Leave a box empty if it doesn't apply. You can fine-tune 30+ categories later.</p>\n      <p class="lbl" style="margin:0 0 8px">Quick start: pick the closest profile, then adjust</p><div class="chips wz-pre" role="group" aria-label="Sample profiles">${Object.entries(PRESETS).sort(((a, b) => ("young" === b[0]) - ("young" === a[0]))).map((([e, t]) => `<button class="chip" type="button" data-wz-preset="${e}" aria-pressed="${k.preset === e}">${l(t.label.split(",")[0])} · ${l((t.label.match(/₹[\d.]+[kL]/) || [ "" ])[0])}</button>`)).join("")}</div>
      <div class="wz-one"><label class="lbl" for="wzOne">Or tell Rupi in one line</label><div class="wz-one-r"><input class="inp" id="wzOne" type="text" autocomplete="off" spellcheck="false" placeholder="e.g. 25k Swiggy, 20k groceries"><button class="btn sm ghost" type="button" data-wz-one>Fill in</button></div><p class="small" id="wzOneMsg" role="status" aria-live="polite">${l(wzOneNote)}</p></div>
      <div class="qk" style="margin-top:14px">${BUCKETS.map((e => `<label class="qk-r" for="wzb-${e.id}"><span class="qk-n"><b>${l(e.name)}</b><small>${l(e.hint)}</small></span><span class="wz-amt"><button class="wz-nd" type="button" data-wz-nudge="${e.id}" data-d="-1" aria-label="Less on ${l(e.name)}">−</button><span class="money"><span aria-hidden="true">₹</span><input id="wzb-${e.id}" data-wz-bk="${e.id}" inputmode="numeric" autocomplete="off" placeholder="0" value="${ve(e) > 0 ? o(Math.round(ve(e) * ke())) : ""}"></span><button class="wz-nd" type="button" data-wz-nudge="${e.id}" data-d="1" aria-label="More on ${l(e.name)}">+</button></span></label>`)).join("")}</div>\n      <p class="small" style="margin:12px 0 0" id="wzTot" role="status" aria-live="polite">${ls() > 0 ? `Total: ${s(ls())} a month` : ""}</p>`;
  } else {
   const e = function(e) {
    if (!V || ls() <= 0) return null;
    const t = !(!k.held.filter((e => u[e] && !u[e].directoryOnly)).length || !V.current), a = Di(), n = {};
    (a ? a.rows : []).forEach((e => {
     const t = "intl" === e.k.id ? "abroad" : BUCKET_OF[e.k.id] || "other", a = n[t] || (n[t] = {
      b: "abroad" === t ? { id: "abroad", name: "Spends abroad" } : BUCKETS.find((e => e.id === t)),
      amt: 0,
      v: 0,
      by: {}
     });
     a.amt += fe(e.k.id), a.v += e.v, e.id && (e.v > 0 || "abroad" === t) && (a.by[e.id] = (a.by[e.id] || 0) + Math.abs(e.v));
    }));
    const o = Object.values(n).filter((e => e.b)).sort(((e, t) => t.amt - e.amt)).slice(0, e || 6).map((e => {
     const t = Object.entries(e.by).sort(((e, t) => t[1] - e[1])).map((e => e[0]));
     return {
      g: e,
      id: t[0],
      more: t.slice(1).map((e => u[e] && u[e].short)).filter(Boolean)
     };
    })), c = i(ls()) + " a month of spending", d = t ? `Your cards earn about ${s(V.current.net)} a year` : `The right cards could earn you about ${s(V.best.net)} a year`, p = (t ? `Estimate after card fees, on ${c}.` : `Estimate with ${l(V.best.cards.map((e => e.short)).join(" + "))}, after fees, on ${c}. Add the cards you hold to see what yours earn.`) + ` Points counted ${l(se())}; bank rates checked ${CHKR()}. <button class="linkbtn" type="button" data-go="plan" data-gosub="build" data-close>See how it's worked out</button>`, h = {
     shop: "online",
     food: "grocery",
     bills: "utilities",
     travel: "flights",
     fuel: "fuel",
     other: "offline",
     abroad: "intl"
    }, m = o.length ? `<div class="use-h" aria-hidden="true"><span>What you spend on</span><span>Use this card</span></div><ul class="use-l">${o.map((({g: e, id: t, more: a}) => `<li><span class="ul-c">${N(h[e.b.id] || "offline", F[e.b.id])}<span><b>${l(e.b.name)}</b><small>${s(e.amt)} a month</small></span></span>${t && u[t] ? `<button type="button" class="ul-k" data-card="${t}"><b>${l(u[t].short)}</b><small>${s(12 * e.v)} a year${a.length ? " · with " + l(a.slice(0, 2).join(", ")) : ""}</small></button>` : '<span class="ul-k"><b>No card earns much</b><small>${"upi" === e.b.id ? "UPI earns only on a RuPay credit card linked to UPI" : "Rent, fuel and wallets are often excluded"}</small></span>'}</li>`)).join("")}</ul>` : "";
    let b = "";
    const f = t && V.opts;
    if (f) {
     const e = e => {
      const t = me(e);
      return t ? `It gives about ${r(t.v)} back on ${t.cat.name}` : "It fits your spending better";
     }, t = e => e.fee && !e.relWaived ? `Yearly fee ${s(1.18 * e.fee)}${e.waiver ? ", waived if you spend " + i(e.waiver) + " a year" : ""}` : "No yearly fee", a = [], n = new Set;
     (f.moves || []).filter((e => {
      const t = "swap" === e.kind ? e.h.id : "add";
      return !n.has(t) && (n.add(t), !0);
     })).slice(0, 2).forEach((s => a.push({
      t: "swap" === s.kind ? `Replace ${s.h.short} with ${s.c.short}` : `Get the ${s.c.short} card`,
      g: s.g,
      pts: [ e(s.c), t(s.c), "swap" === s.kind ? `You stop paying for ${s.h.short}` : "Keep the cards you have" ],
      card: s.c.id,
      hue: "#14A38B"
     }))), (f.drops || []).slice(0, 1).forEach((e => a.push({
      t: `Close ${e.c.short}, or ask for a free version`,
      g: e.g,
      pts: [ "Its fee is more than it gives you", "Its spends move to your other cards", "Use up its points first" ],
      card: e.c.id,
      hue: "#D97706"
     }))), (f.tops || []).slice(0, 1).forEach((e => a.push({
      t: `Spend a little more on ${e.c.short}`,
      g: e.g,
      pts: [ e.label, `Move ${ee(e.moves.slice(0, 2).map((e => X(e.cat).toLowerCase())))} to it` ],
      go: "plan",
      hue: "#7A6AD8"
     })));
     const o = a.filter((e => e.g > 500)).sort(((e, t) => t.g - e.g)).slice(0, 3);
     o.length && (b = `<div class="sheet opp2"><h2 class="h3">Easy ways to earn more</h2><p class="sub" style="margin:2px 0 8px">Ideas for your spending. Cards you don't have yet are not in the total above.</p><ul class="ideas">${o.map((e => `<li style="--ci:${e.hue}"><div class="idea-h"><b>${l(e.t)}</b><span class="num pos">+${s(e.g)} a year</span></div><ul class="idea-p">${e.pts.map((e => `<li>${l(e)}</li>`)).join("")}</ul><button class="linkbtn" type="button" ${e.card ? `data-card="${e.card}"` : 'data-go="plan" data-gosub="build"'}>${e.card ? "See this card" : "See how"}</button></li>`)).join("")}</ul></div>`);
    }
    const v = t ? V.current.per.filter((e => e.marg < -100)) : [];
    return {
     head: d,
     sub: p,
     list: m,
     opp: b,
     warn: v.length ? `<p class="small" style="margin:12px 2px 0"><span class="tag warn">Costs more than it adds</span> ${l(v.map((e => e.c.short)).join(", "))}. <a href="#plan">See why</a></p>` : "",
     mine: t
    };
   }(3), a = !!(k.held.length && V && V.current), n = V && V.opts && V.opts.moves && V.opts.moves[0], o = V && V.best ? `<ul class="wz-snap">${a ? `<li><span>Your cards give you</span><b class="num">${s(V.current.net)} a year</b></li>` : ""}<li><span>The best set of cards could give you</span><b class="num pos">${s(V.best.net)} a year</b></li>${n && n.g > 500 ? `<li><span>Biggest single change: ${l("swap" === n.kind ? "replace " + n.h.short + " with " + n.c.short : "get " + n.c.short)}</span><b class="num pos">+${s(n.g)} a year</b></li>` : ""}</ul>` : "";
   // audit 13 Dec (#4): the same "best" as Home (Kt: the higher of building around your cards and starting fresh)
   const KQ = a ? Kt() : null, gC = a ? V.current.net : V && V.best ? V.best.net : 0, gB = KQ ? KQ.best : V && V.best ? V.best.net : 0, gF = a && gB > 0 ? Math.max(4, Math.min(100, Math.round(100 * Math.max(0, gC) / gB))) : 100, gauge = V && V.best ? `<div class="wz-gauge"><svg viewBox="0 0 200 112" aria-hidden="true"><defs><linearGradient id="wzgG" x1="0" x2="1"><stop offset="0" stop-color="#F6A890"/><stop offset="1" stop-color="#F3C969"/></linearGradient></defs><path class="g-bg" d="M16 100 A84 84 0 0 1 184 100" pathLength="100"/><path class="g-fg" d="M16 100 A84 84 0 0 1 184 100" pathLength="100" style="--f:${gF}"/></svg><div class="g-v"><small>${a ? "Your cards give you" : "The right cards could give you"}</small><b class="num" data-count="${Math.round(gC)}">${s(gC)}</b><small>a year, after fees</small></div>${a && gB > gC + 500 ? `<p class="g-more">The best set could give ${s(gB)}: <b>${s(gB - gC)} more</b></p>` : ""}</div>` : "", nx = `<h3 class="wz-q2">What happens next</h3><ol class="wz-tl"><li><b>Today</b><span>Open Pay before you pay. It tells you which card to use at each shop.</span></li>${n && n.g > 500 ? `<li><b>This month</b><span>${l("swap" === n.kind ? "Replace " + n.h.short + " with " + n.c.short : "Get the " + n.c.short + " card")}: about +${s(n.g)} a year.</span></li>` : ""}<li><b>Any time</b><span>Change your cards or spending in My cards. Your plan updates straight away.</span></li></ol>`;
   t = `<div role="status" aria-live="polite">${e && !wzFail ? `${gauge || o}${e.list ? `<p class="lbl" style="margin:16px 0 8px">Use these cards</p>${e.list}` : ""}${V && V.best && (V.best.per || []).some((e => e.c.secured && !k.held.includes(e.c.id))) ? `<p class="small note" style="margin-top:12px">${l((V.best.per || []).filter((e => e.c.secured)).map((e => e.c.short)).join(", "))} is a secured card: the bank issues it against a fixed deposit, so you can get it without income proof or a credit history. It is a good first card to build a credit score.</p>` : ""}${nx}\n        <div class="wz-go"><button class="linkbtn" type="button" data-wz-full>See the full plan</button></div>` : ls() <= 0 ? '<p class="sub">Add your spending in the previous step to see your results.</p>' : wzFail ? '<p class="sub">We could not reach VybeMoney\'s server to work this out. Check your connection and try again.</p><div class="wz-go"><button class="btn sm" type="button" data-wz-retry>Try again</button></div>' : '<p class="sub">Working out your results…</p>'}</div>\n      <p class="small" style="margin:12px 0 0">Points counted ${l(se())}. Change it any time from the Points chip on Home.</p>`;
  }
  const a = 0 === xl ? k.held.length ? "Next: your spending" : "Next" : 1 === xl ? "Next: your points" : 1.5 === xl ? "Show my plan" : "Done", n = `<div class="wz-nav">${xl ? '<button class="btn ghost" type="button" data-wz-back>Back</button>' : ""}<button class="btn" style="flex:1" type="button" data-wz-next>${a}</button>${xl < 2 ? '<button class="linkbtn wz-skip" type="button" data-wz-skip>Skip for now</button>' : ""}</div>`;
  return gt("wizT", "Find my best cards", xl < 2 ? "Three quick questions, then your plan. Rough numbers are fine." : "") + e + t + n;
 }
 function vmCashAlt(i) {
  // the headline counts points the way the visitor chose (travel by default); show the plain vouchers-or-cashback figure
  // for the same cards next to it, so the travel value is never mistaken for cash
  try {
   if ("portal" === Fe() || !i || !i.cards || !i.cards.length) return "";
   const c = JSON.parse(JSON.stringify(k));
   c.use = "portal", c.val = "easy", c.pv = $("easy"), c.stays = Object.assign({}, c.stays, {
    accor: !1
   });
   const r = ENG.stack(c, i.cards.map((x => x.id)));
   return r && i.net - r.net > 500 ? ` (${s(r.net)} as cash)` : "";
  } catch (z) {
   return "";
  }
 }
 function vmMsLbl(m) {
  // a milestone the plan only just reaches (under 3% headroom) is fragile: say what it needs
  return m.label + (m.edge ? " (only just reached: it needs about " + s(Math.ceil(m.at / 12)) + " a month on this card all year, so a small shortfall loses it)" : "");
 }
 function vmDropFee(t) {
  // what dropping a card saves: its fee with GST, less renewal points it would have given, and nothing if spend waives it
  try {
   const p = V && V.current && (V.current.per || []).find((p => p.c.id === t.id)), x = ENG.feeCalc(k, t, p ? +p.yrSpend || 0 : 0);
   return x && !x.waived && x.fee - x.renew > .5 ? "Saves its " + s(x.fee - x.renew) + " fee" + (x.renew ? " after renewal points" : "") + "; " : "";
  } catch (z) {
   return "";
  }
 }
 let wzFail = 0, wzOneNote = "";
 // D8 (8 Dec): setup step 3 as one plain question, with what each answer is worth a year for this person's cards and spending
 const WZ_USE = {
  portal: [ "Cash back and vouchers", "Simple: no travel planning." ],
  accor: [ "Cheaper flights and hotels", "Book on the bank's travel site, or economy seats with airline miles." ],
  both: [ "Business-class flights", "Move points to airlines for premium seats." ]
 };
 // N4 (9 Dec): the points step no longer shows a rupee estimate; it left out milestones and could disagree with the
 // final plan. Only the plan shows a number.
 function wzPv(u) {
  return "";
 }
 const u_ok = e => u[e] && !u[e].directoryOnly;
 // P4 (8 Dec): "Tell Rupi in one line" in setup step 2 reads the line with Rupi's own spend reader (li) and fills the boxes
 function wzOne() {
  const f = e("#wzOne");
  if (!f || !f.value.trim()) return;
  const r0 = li(f.value), r = r0.filter((e => e.m >= 100)), t = {};
  if (!r.length) {
   const m = e("#wzOneMsg");
   m && (m.textContent = 'I could not read any amounts. Try it like this: "25k Swiggy, 20k groceries, 15k petrol".');
   return;
  }
  r.forEach((e => { t[e.cat] = (t[e.cat] || 0) + e.m; }));
  for (const a in t) k.spend[a] = t[a];
  k.preset = null, k.acc.v = null, track("setup_one_line");
  wzOneNote = "Filled from your line: " + Object.entries(t).map((([a, n]) => h[a].name + " " + s(n))).join(", ") + "." + (r.some((e => e.split)) ? " Travel was split 60:40 between flights and hotels." : "") + (r0.miss.length ? ` I couldn't place "${r0.miss.join('", "')}"; add ${r0.miss.length > 1 ? "them" : "it"} in the boxes below.` : " Check the boxes below.");
  S(), Cl(), wzOneNote = "";
 }
 let wzExHeld = 0;
 function El(t, noIntro) {
  // U1 (13 Dec UX audit): setting up from the example starts with no cards ticked (the example cards stay under Popular
  // cards); closing setup without finishing puts the example back
  k.sample && (t || 0) <= 1 && k.held.some((x => SAMPLE_HELD.includes(x))) && (k.held = k.held.filter((x => !SAMPLE_HELD.includes(x))), wzExHeld = 1);
  xl = t || 0, 0 === xl && !k.onb && !k.held.length && !noIntro && (xl = -1), track("setup_start"), wzFin = 0, e("#wizIn").innerHTML = Ml(), e("#wizIn").classList.toggle("wz-p", -1 === xl), vt("wizDlg");
 }
 // AUD1 (12 Dec): while someone is on the points step, the plan search for their current answers starts in the
 // background, so "Show my plan" usually finds it already worked out (or well under way) instead of starting from zero
 let wzPreT = 0;
 const wzPre = () => {
  clearTimeout(wzPreT), wzPreT = setTimeout((() => {
   try {
    if (1.5 !== xl || "function" != typeof window.VM_SEARCH || ls() <= 0) return;
    vmAutoMax(), vmAutoGates();
    const a = JSON.parse(JSON.stringify(k)), fk = fKey(a);
    fk && fGet(fk) || window.VM_SEARCH(a, 1);
   } catch (x) {}
  }), 250);
 };
 function Cl() {
  const t = e("#wizIn");
  t.innerHTML = Ml(), t.scrollTop = 0, t.classList.toggle("wz-p", -1 === xl), 1.5 === xl && wzPre();
  const cu = t.querySelector("[data-count]");
  cu && t.querySelector(".wz-gauge") && !Cl.party && (Cl.party = 1, setTimeout(vmConfetti, 1150));
  if (cu && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
   const to = +cu.dataset.count, fin = cu.textContent, t0 = performance.now(), st = n => {
    const p = Math.max(0, Math.min(1, (n - t0) / 1100)), q = 1 - Math.pow(1 - p, 3); // 10 Dec (N1): a frame stamp can be a little before t0; never count below zero
    p < 1 ? (cu.textContent = s(Math.round(to * q)), requestAnimationFrame(st)) : (cu.textContent = fin, delete cu.dataset.cing, cu.dataset.cnt = fin);
   };
   cu.dataset.cing = 1, cu.dataset.cnt = fin, cu.textContent = s(0);
   requestAnimationFrame(st);
  }
  const a = t.closest("dialog");
  a && (a.scrollTop = 0);
 }
 function vmBuzz(p) {
  try {
   navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive) && navigator.vibrate(p || 10);
  } catch (x) {}
 }
 function vmConfetti() {
  if (vmBuzz([12, 40, 18]), vmRM()) return;
  const host = document.querySelector("dialog[open]") || document.body, c = document.createElement("canvas"), W = innerWidth, H = innerHeight, r = devicePixelRatio || 1;
  c.className = "vm-confetti", c.width = W * r, c.height = H * r, c.setAttribute("aria-hidden", "true"), host.appendChild(c);
  const x = c.getContext("2d");
  x.scale(r, r);
  const cols = [ "#D8B676", "#F4D9A3", "#E8836B", "#C9A3BC", "#2FB38A" ], P = [], g = document.querySelector(".wz-gauge"), gb = g ? g.getBoundingClientRect() : { left: .15 * W, right: .85 * W, bottom: .4 * H };
  for (let i = 0; i < 90; i++) {
   const L = i % 2 == 0, a = (L ? -Math.PI / 2 - .55 : -Math.PI / 2 + .55) + (Math.random() - .5) * .6, v = 8 + 6 * Math.random();
   P.push({ x: L ? gb.left + 24 : gb.right - 24, y: gb.bottom - 30, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 5 + 5 * Math.random(), r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length] });
  }
  const t0 = performance.now(), go = t => {
   const k = (t - t0) / 1600;
   if (k >= 1 || !c.isConnected) return void c.remove();
   x.clearRect(0, 0, W, H), x.globalAlpha = Math.min(1, 2.2 * (1 - k));
   for (const p of P) p.vy += .32, p.vx *= .985, p.x += p.vx, p.y += p.vy, p.r += p.vr, x.save(), x.translate(p.x, p.y), x.rotate(p.r), x.fillStyle = p.c, x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2), x.restore();
   requestAnimationFrame(go);
  };
  requestAnimationFrame(go);
 }
 function Tl() {
  // 15 Dec audit (H5): setup ends on Home with no tour and no toast; the tour is still in the menu
  track("setup_done"), wzFin = 1, k.onb = !0, k.coach = 1, yt(e("#wizDlg")), 
  Ae.clear(), Me = "", Ee();
  for (const e in K) K[e] = !0;
  K.home = K.spends = !0, S(), ue((() => nt("home", null, {
   top: !0
  })));
 }
 function Il() {
  const a = e("#wizIn");
  a.addEventListener("click", (s => {
   const w = s.target.closest("[data-wz-want]");
   if (w) {
    const v = w.dataset.wzWant;
    k.wantBack = v, Re("travel" === v ? "accor" : "portal"), t("[data-wz-want]", a).forEach((e => e.setAttribute("aria-checked", String(e === w))));
    return;
   }
   const n = s.target.closest("[data-wz-nudge]");
   if (!n) return;
   const i = e("#wzb-" + n.dataset.wzNudge, a);
   if (!i) return;
   // F7 (Ankit, 12 Dec): each tap moves about 10% (at least ₹500), rounded to ₹500
   const r = +String(i.value).replace(/[^0-9]/g, "") || 0, d = +n.dataset.d, st = Math.max(500, Math.round(.1 * r / 500) * 500), v = Math.max(0, r + d * st);
   i.value = v ? o(v) : "", i.dispatchEvent(new Event("input", {
    bubbles: !0
   }));
  }));
  a.addEventListener("keydown", (s => {
   if ("Enter" === s.key && "wzFind" === s.target.id) {
    s.preventDefault();
    const t = (Ti(s.target.value, CARDS) || [])[0];
    if (!t) return;
    if (!k.held.includes(t.id)) {
     const a = e(`#wzHits [data-wz-card="${t.id}"]`);
     a && a.click();
    }
    return s.target.value = "", void (e("#wzHits").innerHTML = `<span class="small">Added ${l(t.short)}. Type the next card, or tap Next.</span>`);
   }
   if ("Enter" === s.key && "wzOne" === s.target.id) return s.preventDefault(), void wzOne();
   if ("Enter" === s.key && s.target.dataset.wzBk) {
    s.preventDefault();
    const n = t("[data-wz-bk]", a), i = n.indexOf(s.target);
    if (n[i + 1]) n[i + 1].focus(); else {
     const t = e("[data-wz-next]", a);
     t && t.focus();
    }
   }
  })), a.addEventListener("focusout", (e => {
   const t = e.target;
   if (t.dataset && t.dataset.wzBk && t.value.trim()) {
    const e = v(t.value);
    t.value = e > 0 ? o(e) : "";
   }
  })), a.addEventListener("input", (t => {
   const a = t.target;
   if ("wzFind" !== a.id) {
    if (a.dataset.wzBk && setTimeout((() => {
     const t = e("#wzTot");
     t && (t.textContent = ls() > 0 ? `Total: ${s(ls())} a month` : "");
     const nx = 1 === xl && e("[data-wz-next]");
     nx && nx.setAttribute("aria-disabled", String(ls() <= 0));
    }), 0), a.hasAttribute("data-wz-name")) return k.name = a.value.slice(0, 24), void (K.home = !0);
    if (a.dataset.wzSp && (k.spend[a.dataset.wzSp] = v(a.value) / ke()), a.dataset.wzBk) {
     const e = BUCKETS.find((e => e.id === a.dataset.wzBk));
     e && (ye(e, v(a.value) / ke()), k.preset = null);
    }
   } else e("#wzHits").innerHTML = function(e) {
    const t = (Ti(e, CARDS) || []).slice(0, 14);
    return Br(e || "").length < 2 ? "" : t.length ? t.map(Sl).join("") : '<span class="small">No card by that name. Try the bank name, or add it later from My cards.</span>';
   }(a.value);
  })), a.addEventListener("click", (s => {
   const n = s.target.closest("button");
   if (n) if (n.dataset.wzCard) {
    const s = n.dataset.wzCard;
    ns(s, 1), track("card_added"), t(`[data-wz-card="${s}"]`, a).forEach((e => e.setAttribute("aria-pressed", String(k.held.includes(s)))));
    const i = e("#wzSel"), pp = e("#wzPop");
    if (pp && (pp.innerHTML = wzPop().map(Sl).join("")), i && (i.innerHTML = Al()), n.closest("#wzHits") && k.held.includes(s)) {
     const t = e("#wzFind");
     t && (t.value = "", t.focus()), e("#wzHits").innerHTML = `<span class="small">Added ${l(u[s].short)}. Type the next card, or tap Next.</span>`;
    }
    const r = e("#wzN");
    r && (r.textContent = k.held.length ? "(" + k.held.length + ")" : "");
    const o = e("[data-wz-next]", a);
    o && 0 === xl && (o.textContent = k.held.length ? "Next: your spending" : "Next");
   } else {
    if (n.hasAttribute("data-wz-none")) {
     // 11 Dec (F1, Ankit): someone new to credit gets 2 or 3 cards, in the order to apply for them
     k.noCard = 1, k.maxSet || (k.max = 3), S();
     const x = [ ...a.querySelectorAll("[data-wz-next]") ].pop();
     return void (x && x.click());
    }
    if (n.dataset.wzInc) return k.inc = k.inc === n.dataset.wzInc ? null : n.dataset.wzInc, S(), void t("[data-wz-inc]", a).forEach((e => e.setAttribute("aria-checked", String(e.dataset.wzInc === k.inc))));
    if (n.dataset.wzLtf) return k.ltf[n.dataset.wzLtf] = !k.ltf[n.dataset.wzLtf], void n.setAttribute("aria-pressed", String(!!k.ltf[n.dataset.wzLtf]));
    if (n.dataset.wzGate) return k.gates[n.dataset.wzGate] = !k.gates[n.dataset.wzGate], 
    void n.setAttribute("aria-pressed", String(!!k.gates[n.dataset.wzGate]));
    if (n.hasAttribute("data-wz-sample")) ps("Sample", (() => {
     k.preset = "young", k.spend = Object.assign({}, PRESETS.young.s), k.sample = 1, sampleOn(), 
     Tl();
    })); else {
     if (n.dataset.wzUse) return Re(n.dataset.wzUse), k.mode2 = [ "air", "both" ].includes(n.dataset.wzUse) ? "expert" : "easy", 
     zt(), k.wzI = +n.dataset.wzI, track("setup_points_" + ({ portal: "cash", accor: "travel", both: "business" }[n.dataset.wzUse] || n.dataset.wzUse)), void Cl();
     if (n.hasAttribute("data-wz-one")) return void wzOne();
     if (n.dataset.wzPreset) {
      const e = n.dataset.wzPreset;
      ps(PRESETS[e].label.split(",")[0], (() => {
       k.preset = e, k.spend = Object.assign({}, PRESETS[e].s), k.acc.v = null, Cl();
      }));
     } else {
      if (n.hasAttribute("data-wz-retry")) return wzFail = 0, Cl(), void ue((() => {
       wzFail = !V || !lastOk, Cl();
      }));
      if (n.hasAttribute("data-wz-full")) return yt(e("#wizDlg")), void nt("plan", "build", {
       top: !0
      });
      if (n.hasAttribute("data-wz-pay")) return yt(e("#wizDlg")), void nt("pay", "merchant", {
       top: !0
      });
      if (n.hasAttribute("data-wz-back")) return xl = 1.5 === xl ? 1 : xl - 1, void Cl();
      if (n.hasAttribute("data-wz-skip")) Tl(); else if (n.hasAttribute("data-wz-next")) if (-1 === xl) xl = 0, track("setup_promise"), Cl(); else if (0 === xl) xl = 1, 
      track("setup_cards"), Cl(); else if (1 === xl && ls() <= 0) {
       const t = e("#wzTot");
       t && (t.innerHTML = "<b>Enter at least one rough amount</b>, or pick a profile above to try it out.");
       const s = e("[data-wz-bk]", a);
       s && s.focus();
      } else if (1 === xl) xl = 1.5, track("setup_spends"), Cl(); else if (1.5 === xl) {
       // U1: finishing setup always ends the example, whatever was kept; the plan is now the user's own
       xl = 2, k.onb = !0, k.sample && (k.sample = 0, Object.keys(SAMPLE_BAL).forEach((c => { k.bal && +k.bal[c] === SAMPLE_BAL[c] && delete k.bal[c]; })), exSync()), wzExHeld = 0, track("setup_spends"), 
       Ae.clear(), Me = "", Ee();
       for (const e in K) K[e] = !0;
       S(), n.disabled = !0, n.textContent = "Working it out…";
       {
        const wi = e("#wizIn"), hv = U && k.held.length ? 12 * U.plan.total : 0;
        wi && (wi.innerHTML = `<div class="wz-top"><ol class="wz-seg" aria-label="Your plan"><li class="done"></li><li class="done"></li><li class="done"></li></ol></div><div class="wz-load" role="status" aria-live="polite"><div class="wz-orb sm" aria-hidden="true"></div><h3 class="wz-q">Building your plan…</h3><ul class="wl-steps"><li>Checking ${CARDS.filter((e => !e.directoryOnly)).length} cards against your spending</li><li>Applying monthly caps and fee waivers</li><li>Counting points ${l(se()).replace(/^at /, "at ")}</li></ul>${hv > 0 ? `<p class="sub">Your cards are counted. Now looking for a better set…</p>` : ""}</div>`);
       }
       wzFail = 0;
       let wzDone = 0;
       const wzT = setTimeout((() => {
        // hard fallback: never leave the loading screen up; offer Try again instead
        wzDone || 2 !== xl || !e("#wizIn .wz-load") || (wzDone = 1, wzFail = 1, Cl(), track("plan_timeout"));
       }), 25e3);
       ue((() => {
        wzDone || (wzDone = 1, clearTimeout(wzT), wzFail = !V || !lastOk, Cl(), wzFail || track("results_seen", { mode: k.mode }));
       }));
      } else Tl();
     }
    }
   }
  })), e("#wizDlg").addEventListener("close", (() => {
   // 18 Dec: setup opened from the card score and closed before the end still shows a plan for the cards and amounts it filled in
   const qsAb = qsW && !wzFin;
   qsW = 0;
   wzFin || track("wizard_abandoned_step", { surface: "step_" + String(xl).replace("-", "intro") }), wzFin = 1;
   wzExHeld && k.sample && !k.held.length && (sampleOn(), Ae.clear(), S()), wzExHeld = 0;
   k.onb || (k.onb = !0, S());
   if (qsAb) {
    Ae.clear(), Me = "", Ee();
    for (const x in K) K[x] = !0;
    S(), ue((() => nt("home", null, { top: !0 })));
   }
  }));
 }
 function jl() {
  const e = document.documentElement;
  // 10 Dec (outside report): switch colours without the 0.15 s background fade, which showed light pills with light text
  // mid-switch (and froze that way in browsers that pause animations)
  e.classList.add("no-tx"), requestAnimationFrame((() => requestAnimationFrame((() => e.classList.remove("no-tx")))));
  k.accent ? e.setAttribute("data-accent", k.accent) : e.removeAttribute("data-accent"), 
  "light" === k.theme || "dark" === k.theme ? e.setAttribute("data-mode", k.theme) : e.removeAttribute("data-mode");
  const t = document.querySelector('meta[name="theme-color"]');
  t && (t.content = getComputedStyle(e).getPropertyValue("--bg").trim() || "#0B0A0F");
 }
 let Ll = null;
 function Bl() {
  document.documentElement.setAttribute("data-ux", Mt()), jl(), Ps(), Ot(), Nt(), 
  document.documentElement.style.setProperty("--guil-card", function() {
   let e = "";
   for (let t = 0; t < 15; t++) {
    const a = 6 + 13.5 * t;
    for (let s = 0; s <= 320; s += 8) e += (s ? "L" : "M") + s + " " + (a + 5 * Math.sin(s / 21 + .55 * t)).toFixed(1);
   }
   return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 200' preserveAspectRatio='none'><path d='${e}' fill='none' stroke='white' stroke-opacity='0.07' stroke-width='0.8'/></svg>`)}")`;
  }()), t("dialog.dlg").forEach((t => {
   t.addEventListener("click", (e => {
    (e.target === t || e.target.closest("[data-close]")) && yt(t);
   })), t.addEventListener("close", (() => {
    let t = ft;
    if (t && !t.isConnected && ft.dataset) {
     const a = Object.keys(ft.dataset)[0];
     if (a) {
      const s = "data-" + a.replace(/[A-Z]/g, (e => "-" + e.toLowerCase())), n = ft.dataset[a];
      t = e(`.view:not([hidden]) [${s}${n ? `="${CSS.escape(n)}"` : ""}]`) || e(`[${s}]`);
     }
    }
    t && t.isConnected && t.focus(), ft = null;
   }));
  }));
  {
   const t = e("#rupiFab");
   t && k.askSeen && t.classList.add("mini");
  }
  Gt(), function() {
   const a = e("#v-home"), s = c((() => {
    const t = e("#qkRes");
    t && (t.innerHTML = sa());
   }), 250);
   a.addEventListener("input", (e => {
    if ("qk-q" === e.target.id && (k.pay.q = e.target.value.slice(0, 60), k.pay.key = "", 
    S(), s()), "qk-amt" === e.target.id) {
     const t = v(e.target.value);
     t > 0 && (k.pay.amt = t), S(), s();
    }
   })), a.addEventListener("submit", (e => {
    "qPay" === e.target.id && (e.preventDefault(), s());
   })), a.addEventListener("click", (t => {
    const a = t.target.closest("[data-qkq]");
    if (!a) return;
    k.pay.q = a.dataset.qkq, k.pay.key = "";
    const s = e("#qk-q");
    s && (s.value = k.pay.q), S();
    const n = e("#qkRes");
    n && (n.innerHTML = sa()), track("quick_pay");
   })), a.addEventListener("click", (e => {
    const t = e.target.closest("[data-seg]");
    t && ea(t.dataset.seg);
   })), a.addEventListener("submit", (t => {
    if ("payNow" !== t.target.id) return;
    t.preventDefault();
    const a = (e("#pn-q").value || "").trim().slice(0, 60), s = v(e("#pn-amt").value);
    k.pay.q = a, k.pay.key = "", s > 0 && (k.pay.amt = s);
    const n = Fr(a);
    1 === n.length && (k.pay.cat = n[0][3]), K.merchant = !0, S(), nt("pay", "merchant", {
     top: !0
    });
   })), a.addEventListener("input", (e => {
    "q" === e.target.id && Pa(e.target.value);
   })), a.addEventListener("focusin", (t => {
    if ("q" !== t.target.id || t.target.value || !(k.recentQ || []).length) return;
    const a = e("#qRes");
    a.innerHTML = '<p class="small" style="margin:8px 12px">Recent</p>' + k.recentQ.map((e => `<button type="button" data-recentq="${l(e)}"><span class="q-ic">${M("search")}</span><span>${l(e)}</span></button>`)).join(""), 
    a.hidden = !1;
   })), a.addEventListener("click", (t => {
    const a = t.target.closest("[data-recentq]");
    if (!a) return;
    const s = e("#q");
    s.value = a.dataset.recentq.split(/\s{2,}|Card|Spend|Transfer|Flights/)[0].trim(), 
    Pa(s.value), s.focus();
   })), a.addEventListener("keydown", (a => {
    if ("q" === a.target.id && "Escape" === a.key && (a.target.value = "", Pa("")), 
    "q" === a.target.id && "ArrowDown" === a.key) {
     const t = e("#qRes button");
     t && (a.preventDefault(), t.focus());
    }
    if (a.target.closest("#qRes") && ("ArrowDown" === a.key || "ArrowUp" === a.key)) {
     a.preventDefault();
     const s = t("#qRes button"), n = s.indexOf(a.target), i = s[n + ("ArrowDown" === a.key ? 1 : -1)];
     i ? i.focus() : "ArrowUp" === a.key && e("#q").focus();
    }
   })), a.addEventListener("click", (t => {
    const a = t.target.closest("[data-qk]");
    if (a) {
     const t = a.dataset.qk, s = a.dataset.qid, n = a.textContent.trim().slice(0, 40);
     return k.recentQ = [ n ].concat((k.recentQ || []).filter((e => e !== n))).slice(0, 5), 
     S(), e("#q").value = "", Pa(""), void ("card" === t ? Es(s) : "cat" === t ? bt(s) : "xfer" === t ? (k.xf.src = s, 
     k.xf.partner = +a.dataset.qi || 0, K.transfer = !0, nt("travel", "transfer", {
      top: !0
     })) : "dest" === t && (k.fly.dest = s, K.fly = !0, nt("travel", "fly", {
      top: !0
     })));
    }
    const s = t.target.closest("[data-gocat]");
    if (s) return t.preventDefault(), void bt(s.dataset.gocat);
    const n = t.target.closest("[data-dest]");
    return n ? (k.fly.dest = n.dataset.dest, K.fly = !0, void nt("travel", "fly", {
     top: !0
    })) : void 0;
   })), document.addEventListener("click", (t => {
    if (!t.target.closest(".search")) {
     const t = e("#qRes");
     if (t && !t.hidden) {
      t.hidden = !0;
      const a = e("#q");
      a && a.removeAttribute("aria-expanded");
     }
    }
   }));
  }(), function() {
   const a = e("#v-cards");
   a.addEventListener("input", (e => {
    "cardFind" === e.target.id && (k.find = e.target.value, ss(), S());
   })), a.addEventListener("change", (e => {
    e.target.matches("[data-csort]") && (k.cSort = e.target.value, S(), ts());
   })), a.addEventListener("click", (e => {
    const s = e.target.closest("button");
    if (s) if (s.dataset.held) ns(s.dataset.held); else {
     if (s.dataset.cmpadd) {
      const e = s.dataset.cmpadd;
      let n = (k.cmp || []).slice();
      n = n.includes(e) ? n.filter((t => t !== e)) : n.concat(e).slice(-3), k.cmp = n, 
      t("[data-cmpadd]", a).forEach((e => e.setAttribute("aria-pressed", String(n.includes(e.dataset.cmpadd))))), 
      K.compare = !0, S();
      const i = window.scrollY;
      return ts(), void window.scrollTo(0, i);
     }
     if (!s.dataset.card) return s.dataset.usef ? (k.useF = k.useF === s.dataset.usef ? "" : s.dataset.usef, 
     t("[data-usef]", a).forEach((e => e.setAttribute("aria-pressed", String(k.useF === e.dataset.usef)))), 
     ss(), void S()) : s.dataset.bankf ? (k.bank = s.dataset.bankf, t("[data-bankf]", a).forEach((e => e.setAttribute("aria-pressed", String(e === s)))), 
     ss(), void S()) : void (s.dataset.gate && (k.gates[s.dataset.gate] = !k.gates[s.dataset.gate], 
     s.setAttribute("aria-checked", String(!!k.gates[s.dataset.gate])), Ae.clear(), Me = "", 
     Ee(), K.spends = !0, S(), rs()));
     Es(s.dataset.card);
    }
   }));
  }(), $s(), function() {
   const t = e("#oneOut");
   t.addEventListener("input", (e => {
    const t = e.target;
    if (t.dataset.oneoff) {
     const e = f(t.value), a = "surcharge" === t.dataset.oneoff ? 100 : b;
     return !e.ok || e.value > a ? (t.setAttribute("aria-invalid", "true"), us[t.dataset.oneoff] = 0, 
     us.invalid = !0) : (t.setAttribute("aria-invalid", "false"), us[t.dataset.oneoff] = e.value, 
     us.invalid = !1), void ms();
    }
   })), t.addEventListener("change", (e => {
    const t = e.target;
    return t.matches("[data-oneoff-select]") ? (us[t.dataset.oneoffSelect] = t.value, 
    void ms()) : t.matches("[data-oneoff-check]") ? (us[t.dataset.oneoffCheck] = t.checked, 
    void ms()) : void 0;
   }));
  }(), wo(), function() {
   const t = e("#guideOut");
   t.addEventListener("click", (e => {
    const t = e.target.closest("[data-guide]");
    t && (k.guide = t.dataset.guide, S(), Mo());
   })), t.addEventListener("change", (t => {
    if (!t.target.matches("[data-guide-sel]")) return;
    k.guide = t.target.value, S(), Mo();
    const a = e("#guide-cur");
    a && a.focus();
   }));
  }(), function() {
   const t = e("#flyOut");
   t.addEventListener("submit", (e => {
    "liveForm" === e.target.id && (e.preventDefault(), Co() && !To.busy && el());
   })), t.addEventListener("input", (e => {
    const t = e.target.dataset.lv;
    t && (k.live[t] = String(e.target.value).slice(0, 40), S(), "from" !== t && "to" !== t || tl(e.target.value, "lv-ap-" + t));
   })), t.addEventListener("change", (e => {
    const t = e.target.dataset.lv;
    t && (k.live[t] = String(e.target.value).slice(0, 40), S());
   })), t.addEventListener("change", (e => {
    e.target.matches("[data-lv-near]") && (k.live.near = e.target.checked, S());
   })), t.addEventListener("click", (async t => {
    const a = t.target.closest("[data-lv-f]");
    if (a) {
     const [e, t] = a.dataset.lvF.split(/:(.*)/), s = _o[e], n = s.indexOf(t);
     return n < 0 ? s.push(t) : s.splice(n, 1), void Xo();
    }
    const s = t.target.closest("[data-lv-view]");
    if (s) return _o.view = s.dataset.lvView, void Xo();
    if (t.target.closest("[data-lv-clear]")) return _o.stops = [], _o.air = [], _o.dep = [], 
    void Xo();
    if (t.target.closest("[data-lv-more]")) return _o.all = !0, void Xo();
    const n = t.target.closest("[data-lv-day]");
    if (n && !To.busy) return k.live.date = n.dataset.lvDay, S(), void el();
    const i = t.target.closest("[data-lv-links]");
    if (i) {
     const e = i.dataset.lvLinks;
     To.linksBusy = e, Zo();
     try {
      const t = await jo({
       action: "links",
       ignav_id: e
      });
      To.links[e] = (t.booking_options || []).flatMap((e => e.links || [])).filter((e => e && /^https:\/\//i.test(e.url || "")));
     } catch (t) {
      To.links[e] = [];
     }
     return To.linksBusy = "", void Zo();
    }
    const r = t.target.closest("[data-lv-use]");
    if (r) {
     k.fly.fare = Math.round(+r.dataset.lvUse / Math.max(1, +k.live.adults || 1)), S(), 
     K.fly = !0, mt("fly");
     const t = e("#fl-fare");
     t && (t.scrollIntoView({
      block: "center",
      behavior: d() ? "auto" : "smooth"
     }), t.focus({
      preventScroll: !0
     }));
    }
   }));
  }(), e("#flyOut").addEventListener("click", (t => {
   const a = t.target.closest("[data-dl-from]");
   if (a) {
    il.from = a.dataset.dlFrom, il.all = !1;
    const t = e("#dealSheet");
    return void (t && (t.outerHTML = rl()));
   }
   const s = t.target.closest("[data-dl-cab]");
   if (s) {
    il.cab = s.dataset.dlCab;
    const t = e("#dealSheet");
    return void (t && (t.outerHTML = rl()));
   }
   if (t.target.closest("[data-dl-all]")) {
    il.all = !0;
    const t = e("#dealSheet");
    return void (t && (t.outerHTML = rl()));
   }
   const n = t.target.closest("[data-dl-go]");
   if (n) {
    const t = new Date(Date.now() + 198e5 + 2592e6).toISOString().slice(0, 10);
    Object.assign(k.live, {
     from: il.from,
     to: n.dataset.dlGo,
     date: t,
     ret: "",
     cabin: il.cab
    }), S(), Zo();
    const a = e("#liveSheet");
    a && a.scrollIntoView({
     block: "start",
     behavior: d() ? "auto" : "smooth"
    }), Co() && !To.busy && el();
   }
  })), e("#cmpOut").addEventListener("click", (e => {
   // OQ28 (Ankit, 12 Dec): filter by fee band and sort by net value on your spend; the top three fill the comparison
   const fl = e.target.closest("[data-cmpfill]");
   if (fl) {
    const f = fl.dataset.cmpfill, r = ENG.scorer(k, V && V.M), ok = c => !c.directoryOnly && ("open" === c.status || "gated" === c.status && (k.gates || {})[c.gate]) && ("any" === f || ("free" === f ? !c.fee : "mid" === f ? c.fee > 0 && 1.18 * c.fee <= 5e3 : 1.18 * c.fee > 5e3)), top = CARDS.filter(ok).map((c => [ c.id, r([ c.id ]) ])).sort(((x, y) => y[1] - x[1])).slice(0, 3).map((x => x[0]));
    return void (top.length && (k.cmp = top, S(), dl(), window.track && track("compare_fill_" + f)));
   }
   const t = e.target.closest("[data-cmpquick]");
   if (!t) return;
   const a = (k.cmp || []).slice();
   a.push(t.dataset.cmpquick), k.cmp = a.slice(-3), S(), dl();
  })), e("#cmpOut").addEventListener("change", (e => {
   const t = e.target.dataset.cmp;
   if (void 0 === t) return;
   const a = (k.cmp || []).slice();
   a[+t] = e.target.value, k.cmp = a.filter(((e, t) => e && a.indexOf(e) === t)), S(), 
   dl();
  })), e("#pickIn").addEventListener("click", (t => {
   const a = t.target.closest("[data-opt]"), s = t.target.closest("[data-usebest]");
   if (!a && !s) return;
   const n = ks;
   if (s) delete k.pick[n]; else {
    const e = a.dataset.opt;
    e === U.best[n] ? delete k.pick[n] : k.pick[n] = e;
   }
   Ee(), gs(), S(), yt(e("#pickDlg"));
  })), e("#cardIn").addEventListener("click", (t => {
   const a = t.target.closest("[data-cmpdlg]");
   if (a) {
    const t = a.dataset.cmpdlg;
    return (k.cmp || []).includes(t) || (k.cmp = (k.cmp || []).concat(t).slice(-3)), 
    S(), K.compare = !0, yt(e("#cardDlg")), void nt("plan", "compare", {
     top: !0
    });
   }
   const s = t.target.closest("[data-holdtog]");
   s && (ns(s.dataset.holdtog), s.setAttribute("aria-checked", String(k.held.includes(s.dataset.holdtog))), 
   "spends" === tt && ys());
  })), function() {
   e("#setIn").addEventListener("click", (a => {
    const s = a.target.closest("[data-ts]");
    if (s) return k.ts = +s.dataset.ts, Ps(), t("[data-ts]").forEach((e => e.setAttribute("aria-pressed", String(+e.dataset.ts === k.ts)))), 
    void S();
    const n = e("#dataBox");
    if (n) if (a.target.closest("[data-export]")) {
     const e = JSON.stringify(k);
     n.innerHTML = `<textarea class="inp" rows="4" readonly aria-label="Your data">${l(e)}</textarea><p class="small">Copied if your browser allowed it. Otherwise select the text above and copy it.</p>`;
     try {
      navigator.clipboard.writeText(e).then((() => vbToast("Copied to clipboard"))).catch((() => {}));
     } catch (e) {}
    } else if (a.target.closest("[data-import]")) n.innerHTML = '<textarea class="inp" rows="4" id="impTxt" aria-label="Paste your data"></textarea><button class="btn sm" type="button" data-import-go style="margin-top:8px">Load this data</button>'; else if (a.target.closest("[data-import-go]")) try {
     const t = e("#impTxt").value;
     if (t.length > 2e5) throw new Error("big");
     const a = JSON.parse(t, ((e, t) => "__proto__" === e || "constructor" === e || "prototype" === e ? void 0 : t));
     if (a && a.spend && "object" == typeof a.spend) for (const e in a.spend) a.spend[e] = Math.min(5e6, Math.max(0, +a.spend[e] || 0));
     if (!a || "object" != typeof a || Array.isArray(a) || !Array.isArray(a.held) || a.held.length > 100 || !a.held.every((e => "string" == typeof e)) || a.spend && "object" != typeof a.spend) throw new Error("bad");
     localStorage.setItem(g, JSON.stringify(a)), setTimeout((() => location.reload()), 300); // 10 Dec: after the dialog's history.back(), which used to cancel the reload
    } catch (e) {
     n.insertAdjacentHTML("beforeend", '<p class="small neg" role="alert">That does not look like planner data. Copy it again from the other device.</p>');
    } else if (a.target.closest("[data-clear]")) vbConfirm({ title: "Clear everything?", body: "This removes your cards, spends and settings from this browser. It cannot be undone.", yes: "Clear everything", danger: !0, attr: "data-clear-go", onYes: () => {
     try {
      Object.keys(localStorage).filter((e => 0 === e.indexOf("four-card-ledger"))).forEach((e => localStorage.removeItem(e))), sessionStorage.clear();
     } catch (e) {}
     setTimeout((() => location.reload()), 300); // 10 Dec: after the dialog's history.back(), which used to cancel the reload
    } }); else if (a.target.closest("[data-clear-go]")) {
     try {
      Object.keys(localStorage).filter((e => 0 === e.indexOf("four-card-ledger"))).forEach((e => localStorage.removeItem(e))), sessionStorage.clear();
     } catch (e) {}
     setTimeout((() => location.reload()), 300); // 10 Dec: after the dialog's history.back(), which used to cancel the reload
    }
   }));
   const a = e("#setIn");
   a.addEventListener("toggle", (e => {
    e.target.classList && e.target.classList.contains("pvmore") && (k.pvMore = e.target.open, 
    S());
   }), !0), a.addEventListener("input", (s => {
    const n = s.target;
    if (n.hasAttribute("data-name")) return k.name = n.value.slice(0, 24), K.home = !0, 
    void S();
    if (n.dataset.pv) {
     k.pv[n.dataset.pv] = +n.value, k.val = "custom", k.pvTouched = 1;
     const s = e("#ptsSet");
     s && (s.innerHTML = De()), zt(), e("#pvv-" + n.dataset.pv).textContent = "₹" + (+n.value).toFixed(2), 
     t("[data-val]", a).forEach((e => e.setAttribute("aria-pressed", String("custom" === e.dataset.val)))), 
     _s(), S();
    }
   })), a.addEventListener("click", (s => {
    const n = s.target.closest("button");
    if (n) {
     if (n.dataset.val) {
      k.val = n.dataset.val, "custom" !== k.val && (k.pv = $(k.val)), t("[data-val]", a).forEach((e => e.setAttribute("aria-pressed", String(e === n))));
      for (const t in CUR) {
       const a = e("#pv-" + t), s = e("#pvv-" + t);
       a && (a.value = k.pv[t]), s && (s.textContent = "₹" + (+k.pv[t]).toFixed(2));
      }
      return _s(), void S();
     }
     if (n.dataset.mode) return k.mode = n.dataset.mode, t("[data-mode]", a).forEach((e => e.setAttribute("aria-pressed", String(e === n)))), 
     void ue();
     n.dataset.max && (k.max = +n.dataset.max, k.maxSet = 1, t("[data-max]", a).forEach((e => e.setAttribute("aria-pressed", String(e === n)))), 
     ue());
    }
   })), e("#setDlg").addEventListener("close", (() => {
    "home" === tt && K.home && Aa(), "spends" === tt && ys();
   }));
  }(), function() {
   const a = e("#buildOut");
   a.addEventListener("click", (s => {
    const n = s.target.closest("button");
    if (n && n.dataset.mode) return k.mode = n.dataset.mode, track("plan_mode_" + k.mode), void ue();
    if (n && n.dataset.max) return k.max = +n.dataset.max, k.maxSet = 1, void ue();
    if (n && n.dataset.card && n.closest(".sugg")) return void Es(n.dataset.card);
    if (n && n.hasAttribute("data-hdfcrel")) {
     k.hdfcRel = !k.hdfcRel, J.forEach((e => {
      K[e] = !0;
     })), mt("build");
     const t = e("[data-hdfcrel]");
     return t && t.focus(), void x();
    }
    if (n && n.hasAttribute("data-front")) {
     const e = n.parentElement, s = e.classList.contains("lift");
     return t(".cc-slot", a).forEach((e => e.classList.remove("lift"))), void (s || e.classList.add("lift"));
    }
    const i = s.target.closest("tr[data-goto]");
    i && tn(i.dataset.goto);
   })), a.addEventListener("keydown", (e => {
    const t = e.target.closest("tr[data-goto]");
    !t || "Enter" !== e.key && " " !== e.key || (e.preventDefault(), tn(t.dataset.goto));
   }));
  }(), e("#routeOut").addEventListener("click", (e => {
   const t = e.target.closest("button");
   if (t) if (t.dataset.card) Es(t.dataset.card); else {
    if (t.dataset.g) k.route.g = t.dataset.g; else {
     if (!t.dataset.cat) return;
     k.route.open = k.route.open === t.dataset.cat ? "" : t.dataset.cat;
    }
    K.route = !0, mt("route"), S();
   }
  })), e("#ptsOut").addEventListener("change", (e => {
   const t = e.target;
   if (t.dataset.bal) k.bal[t.dataset.bal] = v(t.value); else if (t.dataset.prog) k.prog[t.dataset.prog] = v(t.value); else {
    if (!t.dataset.exp) return;
    /^\d{4}-\d{2}-\d{2}$/.test(t.value) ? k.exp[t.dataset.exp] = t.value : delete k.exp[t.dataset.exp];
   }
   S();
   const a = window.scrollY;
   Ln(), window.scrollTo(0, a);
  })), ni(), function() {
   const a = e("#accOut");
   a.addEventListener("click", (s => {
    const n = s.target.closest("[data-pdk]");
    if (n) {
     k.acc.pd = Object.assign({}, k.acc.pd, {
      k: n.dataset.pdk
     }), t("[data-pdk]", a).forEach((e => e.setAttribute("aria-pressed", String(e === n))));
     const s = e("#pdRes");
     s && (s.innerHTML = bn(rn())), S();
    }
   })), a.addEventListener("click", (e => {
    const t = e.target.closest("[data-portal]");
    t && (k.acc.portal = t.dataset.portal, K.accelerate = !0, mt("accelerate"), S());
   })), a.addEventListener("change", (t => {
    const a = t.target, s = a.dataset.cym || a.dataset.cys;
    if (!s || !u[s]) return;
    const n = k.cy[s] = k.cy[s] || {
     m: 0,
     spent: 0
    };
    if (a.dataset.cym) n.m = Math.min(12, Math.max(0, +a.value || 0)); else {
     const e = f(a.value);
     n.spent = e.ok ? Math.min(1e9, e.value) : 0;
    }
    S();
    const i = window.scrollY;
    K.accelerate = !0, mt("accelerate"), window.scrollTo(0, i);
    const r = e(a.dataset.cym ? "#cys-" + s : "#cym-" + s);
    r && a.dataset.cym && r.focus({
     preventScroll: !0
    });
   })), a.addEventListener("input", (t => {
    const a = t.target;
    if (a.dataset.pd) {
     const t = f(a.value);
     k.acc.pd = Object.assign({}, k.acc.pd, {
      [a.dataset.pd]: t.ok ? Math.min(1e8, t.value) : 0
     });
     const s = e("#pdRes");
     return s && (s.innerHTML = bn(rn())), void S();
    }
    if (!a.dataset.acc) return;
    k.acc.v[a.dataset.acc] = +a.value;
    const n = e("#acv-" + a.dataset.acc);
    n && (n.textContent = s(+a.value));
    const i = e("#accRes");
    i && (i.innerHTML = on(rn())), S();
   }));
  }(), function() {
   const a = e("#offOut");
   a.addEventListener("click", (e => {
    const t = e.target.closest("button");
    if (t) if (t.dataset.op) {
     const e = OFFER_PRESETS.find((e => e.id === t.dataset.op));
     k.off = Object.assign({}, e, {
      pv: ENG.pvOf(k, u[e.card])
     }), K.offers = !0, mt("offers"), S();
    } else t.hasAttribute("data-ofgst") && (k.off.gst = k.off.gst ? 0 : 1, t.setAttribute("aria-checked", String(!!k.off.gst)), 
    yn(), S());
   })), a.addEventListener("input", (s => {
    const n = s.target, i = n.dataset.of;
    if (i) {
     if ("card" === i) {
      k.off.card = n.value, k.off.pv = ENG.pvOf(k, u[n.value]), k.off.pts = BASE_R[n.value] ?? k.off.pts;
      const t = e("#of-pv");
      t && (t.value = k.off.pv);
      const a = e("#of-pts");
      a && (a.value = k.off.pts);
     } else k.off[i] = v(n.value);
     k.off.id = "", t("[data-op]", a).forEach((e => e.setAttribute("aria-pressed", "false"))), 
     yn(), S();
    }
   })), a.addEventListener("focusout", (e => {
    const t = e.target;
    "spend" === t.dataset.of && (t.value = o(k.off.spend));
   }));
  }(), function() {
   const t = e("#xfOut");
   t.addEventListener("click", (e => {
    const t = e.target.closest("[data-src]");
    t && (k.xf.src = t.dataset.src, k.xf.partner = 0, K.transfer = !0, mt("transfer"), 
    S());
   })), t.addEventListener("change", (t => {
    const a = t.target;
    if (a.matches("[data-src-sel]")) return void (a.value && (k.xf.src = a.value, k.xf.partner = 0, K.transfer = !0, mt("transfer"), S()));
    if (a.matches("[data-want]")) k.want = a.value; else {
     if (!a.matches("[data-wantn]")) return;
     k.xf.need = Math.min(1e8, v(a.value));
    }
    S();
    const s = e("#wantBox");
    s && (s.innerHTML = Sn());
    const n = e(a.matches("[data-want]") ? "#want-p" : "#want-n");
    n && n.focus({
     preventScroll: !0
    });
   })), t.addEventListener("input", (t => {
    const a = t.target, s = a.dataset.xf;
    if (!s) return;
    "amt" === s && (k.xf.amt = v(a.value)), "partner" === s && (k.xf.partner = +a.value);
    const n = XFER[k.xf.src], i = n.partners[k.xf.partner] || n.partners[0], r = +k.xf.amt || 0;
    e("#xfRes").innerHTML = kn(n, i, r), S();
   })), t.addEventListener("focusout", (e => {
    "amt" === e.target.dataset.xf && (e.target.value = o(k.xf.amt));
   }));
  }(), function() {
   const t = e("#flyOut");
   t.addEventListener("click", (e => {
    const t = e.target.closest("[data-dest]");
    t && (k.fly.dest = t.dataset.dest, K.fly = !0, mt("fly"), S());
   })), t.addEventListener("input", (t => {
    const a = t.target.dataset.fl;
    if (!a) return;
    k.fly[a] = v(t.target.value);
    const s = DESTS.find((e => e.id === k.fly.dest)) || DESTS[0], n = vl(s), i = e("#flVal tbody");
    i && n && (i.innerHTML = n), S();
   })), t.addEventListener("focusout", (e => {
    const t = e.target.dataset.fl;
    t && (e.target.value = o(k.fly[t]));
   }));
  }(), function() {
   const t = e("#stayOut");
   t.addEventListener("input", (t => {
    const a = t.target.dataset.st;
    if (a) {
     if (k.stay[a] = v(t.target.value), "mcash" === a || "mpts" === a) {
      const t = e("#mRes");
      t && (t.innerHTML = $l());
     } else {
      const t = e("#accorRes");
      t && (t.innerHTML = gl());
     }
     S();
    }
   })), t.addEventListener("focusout", (e => {
    const t = e.target.dataset.st;
    t && [ "rate", "mcash", "mpts" ].includes(t) && (e.target.value = o(k.stay[t]));
   }));
  }(), e("#impOut").addEventListener("change", (t => {
   const a = t.target.dataset.chk;
   if (!a) return;
   t.target.checked ? k.checks[a] = !0 : delete k.checks[a], K.implement = !0;
   const s = window.scrollY;
   mt("implement"), window.scrollTo(0, s);
   const n = e(`[data-chk="${a}"]`);
   n && n.focus(), x();
  })), Il(), Fa(document), zt(), document.addEventListener("click", (a => {
   if (a.target.closest("[data-settings]")) return void Fs();
   // X13: the trust line opens Settings at "You and your data"
   if (a.target.closest("[data-yourdata]")) return Fs(), void setTimeout((() => {
    const h = [ ...document.querySelectorAll("h2.set-g") ].find((x => /your data/i.test(x.textContent)));
    h && (h.scrollIntoView({ block: "start" }), h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: !0 }));
   }), 350);
   const s = a.target.closest("[data-mode2]");
   if (s) {
    k.mode2 = s.dataset.mode2, zt();
    for (const e in K) K[e] = !0;
    S();
    const e = window.scrollY;
    return "home" === tt && Aa(), pt(), void window.scrollTo(0, e);
   }
   const n = a.target.closest("[data-payopt]");
   if (n) {
    k.opts = k.opts || {}, k.opts[n.dataset.payopt] = !k.opts[n.dataset.payopt], t("[data-payopt]").forEach((e => e.setAttribute("aria-pressed", String(!!k.opts[e.dataset.payopt])))), 
    Ae.clear(), Me = "", Ee();
    for (const e in K) K[e] = !0;
    return S(), he(), void ("spends" === tt && gs());
   }
   const i = a.target.closest("[data-stay]");
   if (i) {
    k.stays = k.stays || {}, k.stays[i.dataset.stay] = !k.stays[i.dataset.stay], "accor" === i.dataset.stay && "accor" === k.use && !k.pvTouched && (k.pv = $("accor")), t("[data-stay]").forEach((e => e.setAttribute("aria-pressed", String(!!k.stays[e.dataset.stay])))), 
    Ae.clear(), Me = "", Ee();
    for (const e in K) K[e] = !0;
    return S(), he(), void ("spends" === tt && gs());
   }
   const r = a.target.closest("[data-per]");
   if (r) return k.per = r.dataset.per, "y" === k.per && (k.perAsk = 1), S(), e("#wizDlg").open && 1 === xl && Cl(), 
   K.spends = !0, void ("spends" === tt && ys());
   const o = a.target.closest("[data-accent-set]");
   if (o) return k.accent = o.dataset.accentSet, jl(), t("[data-accent-set]").forEach((e => e.setAttribute("aria-pressed", String(e === o)))), 
   void S();
   const l = a.target.closest("[data-theme-set]");
   if (l) return k.theme = l.dataset.themeSet, jl(), t("[data-theme-set]").forEach((e => e.setAttribute("aria-pressed", String(e === l)))), 
   void S();
   const wzb = a.target.closest("[data-wizard]");
   // D1 (8 Dec): from Home's main button, go straight to question 1; Home already made the promise
   if (wzb) return void El(0, wzb.matches(".hm-cta,.hx-cta"));
   const tr = a.target.closest("[data-tier]");
   if (tr) return void tierRun(+tr.dataset.tier);
   const tu = a.target.closest("[data-tier-use]");
   if (tu) return k.spend = tierSpend(+tu.dataset.tierUse).spend, k.preset = null, x(), void El(0);
   const mo = a.target.closest("[data-mo]");
   if (mo) {
    k.mo && k.mo.d || (k.mo = {
     m: moItems().ym,
     d: {}
    }), mo.checked ? k.mo.d[mo.dataset.mo] = 1 : delete k.mo.d[mo.dataset.mo], x();
    const t = e("#moN"), n = document.querySelectorAll("[data-mo]").length, i = document.querySelectorAll("[data-mo]:checked").length;
    return void (t && (t.textContent = i + " of " + n + " done"));
   }
   const c = a.target.closest("[data-wizard-step]");
   if (c) return void El(+c.dataset.wizardStep);
   if (a.target.closest("[data-wz-demo]")) return void ps("Example", (() => {
    k.preset = "young", k.spend = Object.assign({}, PRESETS.young.s), k.sample = 1, sampleOn(), 
    k.onb = !0, track("example"), setTimeout((() => { V && V.best || track("example_timeout"); }), 8e3), Ae.clear(), Me = "", Ee();
    for (const e in K) K[e] = !0;
    S(), ue((() => nt("home", null, {
     top: !0
    })));
   }));
   const d = a.target.closest("[data-use]");
   if (d) return void Re(d.dataset.use);
   const p = a.target.closest("[data-settings-open]");
   if (p && !p.closest("#v-spends")) return void Fs();
   const u = a.target.closest(".opt[data-card]");
   if (u) return void Es(u.dataset.card);
   const h = a.target.closest("[data-copy]");
   if (h) {
    const e = h.dataset.copy, t = () => {
     h.textContent = "Copied", setTimeout((() => {
      h.textContent = "Copy";
     }), 1500);
    };
    try {
     navigator.clipboard.writeText(e).then(t, (() => {
      h.textContent = "Select and copy";
     }));
    } catch (e) {
     h.textContent = "Select and copy";
    }
    return;
   }
   const m = a.target.closest(".subnav [data-sub]");
   if (m) {
    const t = m.closest(".view");
    lt(t.dataset.view, m.dataset.sub);
    const a = e(`[data-mod="${m.dataset.sub}"]`, t), s = e(".subnav", t), n = a.getBoundingClientRect().top + window.scrollY - s.offsetHeight - (innerWidth >= 960 ? 78 : 4);
    return void (window.scrollY > n && window.scrollTo({
     top: Math.max(0, n),
     behavior: "auto"
    }));
   }
   const b = a.target.closest("[data-go]");
   b && (nt(b.dataset.go, b.dataset.gosub, {
    top: !0
   }), b.dataset.gosub && Ze[b.dataset.gosub] && vmModGo(b.dataset.go, b.dataset.gosub));
  })), k.off.pv || (k.off.pv = ENG.pvOf(k, u[k.off.card] || CARDS[0])), window.addEventListener("hashchange", (() => {
   const e = st();
   e ? (e.sub && (k.sub[e.t] = e.sub), rt(e.t, {
    top: tt !== e.t && !vmTabTap
   })) : "home" !== tt && rt("home", { top: !0 }), vmTabTap = !1;
  })), window.addEventListener("popstate", (ev => {
   if (vmGoing = !1, vmSheetBack(ev)) return;
   const e = st();
   // 15 Dec (Google AI audit #1): Back to the address with no # (a first visit) is Home
   e ? (e.sub && (k.sub[e.t] = Ze[e.sub] && !We.has(e.sub) ? Ze[e.sub] : e.sub), rt(e.t, {})) : "home" !== tt && rt("home", {});
  }));
  // Launch screen B (Ankit, 14 Dec): the CSS keeps it invisible for the first 250 ms, so a fast start never shows it. The
  // moment the first screen is drawn it goes: removed at once if it never appeared, a 0.2 s fade if it did. No minimum time.
  window.vmSplashOff = () => {
   const sp = document.getElementById("vmSplash");
   if (!sp || sp.dataset.off) return;
   sp.dataset.off = "1";
   if (!(+getComputedStyle(sp).opacity > .05)) return void sp.remove();
   sp.classList.add("out"), setTimeout((() => sp.remove()), 220);
  };
  const vmSplashOff = window.vmSplashOff;
  const a = st();
  if (a && a.sub && (k.sub[a.t] = Ze[a.sub] || a.sub), tt = a ? a.t : "home", document.body.classList.add("booting"), 
  "home" === tt && !k.held.length && ls() <= 0 && !k.sample) try {
   rt("home", {
    top: !0,
    boot: !0
   }), document.body.classList.remove("booting"), vmSplashOff();
   const t = e("#bootMsg");
   t && t.remove();
  } catch (e) {
   document.body.classList.add("booting");
  }
  let n = !1, i = !1;
  const r = () => {
   k.ux || (k.ux = "everyday", k.mode2 = k.mode2 || "easy", S(), track("first_visit")), 
   k.wzAuto || k.onb || k.held.length || !(ls() <= 0) || k.sample || "home" !== tt || e("dialog[open]") ? k.wzAuto || (k.wzAuto = 1, 
   S()) : (k.wzAuto = 1, S());
  };
  // speed (6 Dec): no welcome splash; the planner shows as soon as it is ready
  i = !0, requestAnimationFrame((() => setTimeout((async () => {
   // 18 Dec: the set size is settled before the first search (as every later update does), so the start-up searches
   // ask for the same set-up the planner then keeps
   Ee(), vmAutoMax(), vmAutoGates(), S(), document.querySelectorAll("[data-chkr]").forEach((x => x.textContent = CHKR()));
   const t = JSON.parse(JSON.stringify(k));
   let stale = !1, localBoot = null, bootFast = null, bootFull = null, fastFirst = null;
   // 10 Dec: a result is reused only from this exact build; a result kept from an earlier release is never shown
   const fk = fKey(t), hit = fk && fGet(fk), sk = !hit && fSig(t), QK = [ "elig", "feeCap", "gates", "held", "inc", "jewelBrand", "ltf", "max", "merchant", "opts", "prime", "pump", "pv", "spend", "stays", "mode", "val", "hdfcRel" ], qk = a => JSON.stringify(QK.map((x => a[x]))), same = () => qk(k) === qk(t);
   {
    // speed (18 Dec): the server's full search takes 4-9 s for a set-up it has not seen (measured live), and after each
    // release no result is kept, so the score and better cards waited that long. The quick search (about a quarter of the
    // time; it found the same best set as the full one on 30 of 30 sampled profiles) now runs beside it, and whichever
    // answers first is shown; the full answer then refines the page in place.
    !hit && (k.held.length || ls() > 0) && "function" == typeof window.VM_SEARCH && (bootFast = Promise.race([ window.VM_SEARCH(t, 0, 1), new Promise((r => setTimeout((() => r(null)), 21e3))) ]).catch((() => null)));
    if (hit) ce = hit, sPut(fSig(t), hit); else if (localBoot = localF(t)) ce = localBoot; else if (bootFast) {
     bootFull = le(t);
     const w = await Promise.race([ bootFull.then((s => s ? { s: s, full: 1 } : bootFast.then((f => ({ s: f }))))), bootFast.then((f => f ? { s: f } : bootFull.then((s => ({ s: s, full: 1 }))))) ]);
     ce = w.s, w.full || !ce ? (bootFull = null, w.full && ce && fk && (fPut(fk, ce), sPut(sk, ce))) : (fastFirst = ce, track("plan_fast"));
    } else ce = await le(t), ce && fk && (fPut(fk, ce), sPut(sk, ce));
    ce && (lastF = ce, lastFIn = fIn(t));
   }
   try {
    de();
   } catch (x) {
    if (!stale) throw x;
    // a result kept from an older build that this build cannot read: ask the server as usual
    stale = !1, lastF = null, ce = await le(t), ce && (lastF = ce, lastFIn = fIn(t)), de();
   }
   rt(tt, {
    top: !0,
    boot: !0
   }), document.body.classList.remove("booting"), vmSplashOff();
   stale && setTimeout((() => ue(null, !0)), 60);
   if (localBoot) {
    const p = e(".busy-pill .bp-t");
    p && (p.textContent = "Working out your best cards…"), document.body.classList.add("refining"), setTimeout((() => ue((() => {
     p && (p.textContent = "Updating your plan…");
    }), !0)), 30);
    // the quick answer replaces the on-device estimate as soon as it lands (unless the full one, or a change, came first)
    bootFast && bootFast.then((fs => {
     if (!fs || lastF !== localBoot || !same()) return;
     lastF = ce = fs, lastFIn = fIn(t), p && (p.textContent = "Finishing your plan…"), track("plan_fast");
     requestAnimationFrame((() => {
      try {
       lastF === fs && de();
      } catch (x) {
       console.error("plan", x);
      }
     }));
    }));
   }
   if (fastFirst && bootFull) {
    const p = e(".busy-pill .bp-t");
    p && (p.textContent = "Finishing your plan…"), document.body.classList.add("refining");
    bootFull.then((s => {
     if (lastF !== fastFirst) return;
     if (!s || !same()) return void document.body.classList.remove("refining");
     lastOk = !0, lastF = ce = s, lastFIn = fIn(t), fk && (fPut(fk, s), sPut(sk, s));
     requestAnimationFrame((() => {
      try {
       lastF === s && de();
      } catch (x) {
       console.error("plan", x);
      }
      lastF === s && document.body.classList.remove("refining");
     }));
    }));
   }
   const a = e("#bootMsg");
   a && a.remove(), n = !0, i && r(), Wn(), setTimeout(Zn, 1500);
  }), 0)));
 }
 (() => {
  let seq = 0;
  const tidy = root => {
   root.querySelectorAll(".view .vhd-t > .lede, .view .sheet > h2 + p.sub, .view .sheet > .between + p.sub").forEach((p => {
    if (p.dataset.inf || p.textContent.trim().length < 70) return;
    const h = p.previousElementSibling;
    if (!h) return;
    const head = h.matches("h1,h2,h3") ? h : h.querySelector("h1,h2,h3");
    // 15 Dec audit (M2): never put a button inside a fold header (a control inside a control)
    if (!head || head.querySelector(".inf-b") || head.closest("summary,button,a,[role=button]")) return;
    const id = "inf" + ++seq;
    p.dataset.inf = "1", p.id = p.id || id, p.hidden = !0, p.classList.add("inf-p");
    head.insertAdjacentHTML("beforeend", `<button type="button" class="inf-b" aria-expanded="false" aria-controls="${p.id}" aria-label="More about this">i</button>`);
   }));
  };
  document.addEventListener("click", (e => {
   const b = e.target.closest(".inf-b");
   if (!b) return;
   e.preventDefault(), e.stopPropagation();
   const p = document.getElementById(b.getAttribute("aria-controls"));
   p && (p.hidden = !p.hidden, b.setAttribute("aria-expanded", String(!p.hidden)));
  }), !0);
  let q = 0;
  document.addEventListener("click", (e => {
   e.target.closest && e.target.closest("[data-hmbest]") && "scratch" !== k.mode && (k.mode = "scratch", setTimeout((() => ue()), 0));
  }), !0);
  const nm = () => {
   document.querySelectorAll("input:not([name]):not([type=radio]),select:not([name]),textarea:not([name])").forEach(((e, t) => {
    const a = e.id || e.getAttribute("data-mer") || e.getAttribute("data-wz-bk") || e.getAttribute("data-sp") || e.getAttribute("aria-label") || e.type || "f";
    e.setAttribute("name", String(a).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "f" + t);
   }));
  };
  nm();
  new MutationObserver((() => {
   q || (q = requestAnimationFrame((() => {
    q = 0, tidy(document), nm();
   })));
  })).observe(document.getElementById("app") || document.body, {
   childList: !0,
   subtree: !0
  });
 })();
 window.addEventListener("beforeinstallprompt", (t => {
  t.preventDefault(), Ll = t;
  const a = e("#installBtn");
  a && (a.hidden = !1), document.querySelectorAll("[data-inst-card]").forEach((x => x.hidden = !1));
 })), window.addEventListener("appinstalled", (() => {
  track("app_installed"), Ll = null, k.instNo = 1, S(), document.querySelectorAll("[data-inst-card]").forEach((x => x.remove()));
 })), document.addEventListener("click", (e => {
  e.target.closest("#installBtn") && Ll && (Ll.prompt(), Ll = null, e.target.closest("#installBtn").hidden = !0);
  if (e.target.closest("[data-inst]") && Ll) {
   track("install_tap");
   const p = Ll;
   Ll = null, p.prompt(), Promise.resolve(p.userChoice).then((r => {
    r && "accepted" === r.outcome && (k.instNo = 1, S()), document.querySelectorAll("[data-inst-card]").forEach((x => x.remove()));
   })).catch((() => {}));
  }
  e.target.closest("[data-vbx]") && track("vybe_score_link");
  e.target.closest("[data-inst-no]") && (k.instNo = 1, S(), document.querySelectorAll("[data-inst-card]").forEach((x => x.remove())));
 })), "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", Bl) : Bl();
 // 29 Nov: mobile navigation patterns (tab bar, menu, top tabs, bottom sheets, swipes)
 (() => {
  const narrow = () => window.innerWidth < 960, root = document.documentElement;
  // Tab bar steps aside while the phone keyboard is open, so it never covers the field being typed in
  const vv = window.visualViewport;
  if (vv) {
   const kb = () => {
    const f = document.activeElement, typing = !!f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName) && !/^(checkbox|radio|range|button)$/.test(f.type || "");
    root.classList.toggle("kb-open", narrow() && typing && window.innerHeight - vv.height > 150);
   };
   vv.addEventListener("resize", kb);
   document.addEventListener("focusin", (() => setTimeout(kb, 250)));
   document.addEventListener("focusout", (() => setTimeout(kb, 150)));
  }
  // Phase 2 (F-66): explain both ways to move a plan, then show the data tools
  document.addEventListener("click", (ev => {
   if (!ev.target.closest || !ev.target.closest("[data-mdev]")) return;
   const p = document.getElementById("mnDev"), d = document.getElementById("mnData");
   p && (p.hidden = !1), d && (d.open = !0), d && setTimeout((() => d.scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
   })), 1400);
   track("menu_device");
  }));
  // Menu shortcuts: close the menu, then open the chosen sheet through its usual button
  document.addEventListener("click", (ev => {
   const b = ev.target.closest && ev.target.closest("[data-mgo]");
   if (!b) return;
   const d = document.getElementById("setDlg");
   d && d.open && d.close();
   const [an, av] = b.dataset.mgo.split("=");
   setTimeout((() => {
    const x = document.createElement("button");
    x.type = "button", x.setAttribute(an, av || ""), x.style.display = "none", document.body.appendChild(x), x.click(), x.remove();
   }), 60);
  }));
  // Bottom sheets: drag the handle or the title down to close
  let dg = null;
  document.addEventListener("touchstart", (ev => {
   dg = null;
   if (!narrow() || 1 !== ev.touches.length) return;
   const h = ev.target.closest && ev.target.closest("dialog .grab, dialog .dlg-hd");
   if (!h || ev.target.closest("button,a,input,select,textarea")) return;
   const d = h.closest("dialog");
   if (!d || !d.open) return;
   dg = { d, y: ev.touches[0].clientY, dy: 0, t: Date.now() };
  }), { passive: !0 });
  document.addEventListener("touchmove", (ev => {
   if (!dg) return;
   dg.dy = Math.max(0, ev.touches[0].clientY - dg.y);
   dg.dy > 4 && (dg.d.classList.add("dragging"), dg.d.style.transform = `translateY(${dg.dy}px)`);
  }), { passive: !0 });
  const dragEnd = () => {
   if (!dg) return;
   const { d, dy, t } = dg, fast = dy / Math.max(1, Date.now() - t) > .6;
   dg = null, d.classList.remove("dragging"), d.classList.add("snap");
   if (dy > 110 || dy > 40 && fast) {
    d.style.transform = "translateY(100%)";
    setTimeout((() => { d.close(), d.style.transform = "", d.classList.remove("snap"); }), 200);
   } else d.style.transform = "", setTimeout((() => d.classList.remove("snap")), 220);
  };
  document.addEventListener("touchend", dragEnd), document.addEventListener("touchcancel", dragEnd);
  // Top tabs: a clear sideways swipe on the page moves to the next or previous tab
  const sideScroll = el => {
   for (let n = el; n && n !== document.body; n = n.parentElement) if (n.scrollWidth > n.clientWidth + 4) {
    const o = getComputedStyle(n).overflowX;
    if ("auto" === o || "scroll" === o) return !0;
   }
   return !1;
  };
  let sw = null;
  document.addEventListener("touchstart", (ev => {
   sw = null;
   if (!narrow() || 1 !== ev.touches.length) return;
   const tg = ev.target, x = ev.touches[0].clientX;
   // the screen edges belong to the phone's own Back gesture
   if (x < 28 || x > window.innerWidth - 28) return;
   if (!tg.closest || !tg.closest("#main") || tg.closest("input,select,textarea,[contenteditable],[data-noswipe],dialog,.hm-drag") || sideScroll(tg)) return;
   sw = { x, y: ev.touches[0].clientY, t: Date.now() };
  }), { passive: !0 });
  document.addEventListener("touchend", (ev => {
   if (!sw) return;
   const c = ev.changedTouches[0], dx = c.clientX - sw.x, dy = c.clientY - sw.y, dt = Date.now() - sw.t;
   if (sw = null, dt > 700 || Math.abs(dx) < 80 || Math.abs(dx) < 2.2 * Math.abs(dy)) return;
   if (window.getSelection && String(window.getSelection()).length) return;
   const v = document.querySelector("#main .view:not([hidden])");
   if (!v) return;
   let list = Array.from(v.querySelectorAll(".subnav > button[data-sub]")).filter((b => null !== b.offsetParent)), cur = -1;
   // only where the top tabs switch panels, not where they scroll to a section
   list.length && !v.querySelector("[data-mod][hidden]") && (list = []);
   if (list.length) cur = list.findIndex((b => "true" === b.getAttribute("aria-pressed")));
   else list = Array.from(v.querySelectorAll(".wsw a")).filter((b => null !== b.offsetParent)), cur = list.findIndex((b => "page" === b.getAttribute("aria-current")));
   if (list.length < 2 || cur < 0) return;
   const nx = cur + (dx < 0 ? 1 : -1);
   nx < 0 || nx >= list.length || (list[nx].click(), list[nx].scrollIntoView && list[nx].scrollIntoView({ block: "nearest", inline: "nearest" }), navSlide(dx < 0 ? 1 : -1));
  }), { passive: !0 });
  // ---- 13 Dec navigation polish (NV4-NV8). Phones only, and every movement is skipped under reduced motion. ----
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // NV7: after a swipe changes the section, the new page slides in from the side the finger moved to
  function navSlide(dir) {
   if (calm()) return;
   requestAnimationFrame((() => {
    const vv = document.querySelector("#main .view:not([hidden])");
    vv && vv.animate && vv.animate([ { transform: `translateX(${28 * dir}px)`, opacity: .35 }, { transform: "none", opacity: 1 } ], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" });
   }));
  }
  const tb = document.getElementById("tabbar"), bar = tb && tb.closest(".tabbar");
  if (tb && bar) {
   // NV5: one highlight that slides from the old tab to the new one, and a small lift of the new icon
   const ind = document.createElement("span");
   ind.className = "tb-ind", ind.setAttribute("aria-hidden", "true"), tb.prepend(ind), tb.classList.add("tb-sl");
   let last = null;
   const place = anim => {
    const a = tb.querySelector('a[aria-current="page"]'), svg = a && a.querySelector("svg");
    if (!svg || !narrow()) return void (ind.style.opacity = "0");
    const r = svg.getBoundingClientRect(), o = tb.getBoundingClientRect();
    ind.style.transition = anim && !calm() ? "" : "none", ind.style.opacity = "1", ind.style.width = r.width + 16 + "px", ind.style.height = r.height + 8 + "px", ind.style.transform = `translate(${r.left - o.left - 8}px,${r.top - o.top - 4}px)`;
    a !== last && last && anim && !calm() && svg.animate && svg.animate([ { transform: "translateY(0) scale(1)" }, { transform: "translateY(-3px) scale(1.12)" }, { transform: "none" } ], { duration: 280, easing: "ease-out" }), last = a;
   };
   new MutationObserver((() => place(!0))).observe(tb, { subtree: !0, attributes: !0, attributeFilter: [ "aria-current" ] });
   window.addEventListener("resize", (() => place(!1))), setTimeout((() => place(!1)), 50);
   // NV8: a light tick on Android when a tab is tapped (iPhones ignore this)
   tb.addEventListener("click", (e => {
    const a = e.target.closest("a[data-tab]");
    a && "page" !== a.getAttribute("aria-current") && !calm() && navigator.vibrate && narrow() && navigator.vibrate(8);
   }));
   // NV4: the tab bar steps aside while scrolling down and comes back on any scroll up, at the top, or near the end
   let lastY = window.scrollY, acc = 0;
   window.addEventListener("scroll", (() => {
    const y = window.scrollY, d = y - lastY;
    if (lastY = y, !narrow() || document.querySelector("dialog[open]") || document.activeElement && /^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName)) return void bar.classList.remove("tb-hide");
    acc = d > 0 == acc > 0 ? acc + d : d;
    const end = y + innerHeight > document.documentElement.scrollHeight - 80;
    y < 120 || end || acc < -24 ? bar.classList.remove("tb-hide") : acc > 40 && bar.classList.add("tb-hide");
   }), { passive: !0 });
   // NV6: hold a tab for half a second to jump straight to one of its sections
   let hold = null, held = !1;
   const menu = document.createElement("div");
   menu.className = "tb-menu", menu.setAttribute("role", "menu"), menu.hidden = !0, document.body.appendChild(menu);
   const closeMenu = () => { menu.hidden = !0, menu.innerHTML = ""; };
   tb.addEventListener("touchstart", (e => {
    const a = e.target.closest("a[data-tab]");
    held = !1, clearTimeout(hold), a && narrow() && (hold = setTimeout((() => {
     held = !0;
     const tab = a.dataset.tab;
     "page" !== a.getAttribute("aria-current") && (location.hash = tab);
     setTimeout((() => {
      const v = document.querySelector(`#main .view[data-view="${tab}"]`), btns = v ? Array.from(v.querySelectorAll(".subnav > button")).filter((b => b.textContent.trim() && !b.classList.contains("sn-arr"))) : [];
      if (btns.length < 2) return;
      menu.innerHTML = `<p class="tb-mh">${l(a.textContent.trim())}</p>` + btns.map(((b, i) => `<button type="button" role="menuitem" data-tbi="${i}">${l(b.textContent.trim())}</button>`)).join("");
      menu.hidden = !1, menu.onclick = ev => { const x = ev.target.closest("[data-tbi]"); x && btns[+x.dataset.tbi].click(), closeMenu(); };
      track("tab_hold", { surface: tab }), navigator.vibrate && !calm() && navigator.vibrate(12);
      const f = menu.querySelector("button"); f && f.focus();
     }), 260);
    }), 500));
   }), { passive: !0 });
   const cancel = () => clearTimeout(hold);
   tb.addEventListener("touchmove", cancel, { passive: !0 }), tb.addEventListener("touchend", cancel), tb.addEventListener("touchcancel", cancel);
   tb.addEventListener("click", (e => { held && (e.preventDefault(), held = !1); }), !0);
   tb.addEventListener("contextmenu", (e => e.preventDefault()));
   document.addEventListener("pointerdown", (e => { menu.hidden || menu.contains(e.target) || closeMenu(); }), !0);
   document.addEventListener("keydown", (e => { "Escape" !== e.key || menu.hidden || closeMenu(); }));
  }
 })();
 // end 29 Nov navigation


 // 1 Dec: long text shows two lines with a More button
 (() => {
  const SEL = "p, small, .sub, .note, dd, .lede, li, .d, .what, .desc, .why, .body", SKIP = "a, button, input, select, textarea, label, details summary";
  let tmr = 0;
  const run = () => {
   tmr = 0;
   const v = document.querySelector(".view:not([hidden])");
   if (!v) return;
   v.querySelectorAll(SEL).forEach((el => {
    if (el.dataset.tc || !el.offsetParent || el.closest(".tclamp, .vhd, .hx, form, .q-res, td, th, .hm-val, .dl, [data-noclamp], summary, button, a, .cty-b, .cty-lc, .cty-pp") || el.querySelector(".cty-b")) return;
    el.dataset.tc = "1";
    if ((el.textContent || "").trim().length < 130 || el.querySelector(SKIP)) return;
    const cs = getComputedStyle(el);
    if ("block" !== cs.display && "list-item" !== cs.display) return;
    if (parseFloat(cs.paddingBottom) > 2 || "rgba(0, 0, 0, 0)" !== cs.backgroundColor) return;
    el.classList.add("tclamp");
    if (el.scrollHeight <= el.clientHeight + 2) return void el.classList.remove("tclamp");
    const b = document.createElement("button");
    // 13 Dec issue audit (7): each More button names what it opens, so a screen reader can tell them apart
    const lead = (el.textContent || "").trim().replace(/\s+/g, " ").split(" ").slice(0, 6).join(" ").replace(/[,.;:]$/, "");
    el.id || (el.id = "tc" + Math.random().toString(36).slice(2, 8));
    b.type = "button", b.className = "linkbtn tmore", b.textContent = "More", b.dataset.lead = lead, b.setAttribute("aria-label", "More: " + lead + "…"), b.setAttribute("aria-controls", el.id), b.setAttribute("aria-expanded", "false");
    // 15 Dec audit (M2): inside a list item the button goes inside it, so the list holds only list items
    "LI" === el.tagName ? el.appendChild(b) : el.insertAdjacentElement("afterend", b);
   }));
  };
  // 15 Dec audit (H2): long lists open on their first few items, with a "Show all (n)" button
  const LIM = [ [ "#optSheet", "tbody > tr", "Show all options" ], [ "[data-mod=build] ul.aplist, [data-mod=apply] ul.aplist", ":scope > li", "Show all" ], [ "#trkOut .trk-grid", ":scope > details.trk:not([hidden])", "Show all tips", 6 ], [ "#routeOut .ctls", ":scope > .ctl", "Show every spend type", 5 ], [ "#accOut table.tbl", "tbody > tr", "Show all rows", 6 ], [ "#dealSheet ul.roles", ":scope > li", "Show all deals", 2 ], [ "#wantBox ul.aplist", ":scope > li", "Show all", 3 ] ];
  const lim = () => {
   const v = document.querySelector(".view:not([hidden])");
   if (!v) return;
   LIM.forEach((([c, it, lb, nShow]) => v.querySelectorAll(c).forEach((box => {
    if (box.dataset.lim) return;
    const items = [ ...box.querySelectorAll(it) ], keep = nShow || 3;
    if (items.length <= keep + 1) return;
    box.dataset.lim = "1", box.classList.add("is-lim"), items.slice(keep).forEach((e => e.classList.add("lim-x")));
    const b = document.createElement("button");
    b.type = "button", b.className = "btn ghost lim-b", b.textContent = lb + " (" + items.length + ")";
    b.addEventListener("click", (() => { box.classList.remove("is-lim"), b.remove(); })), box.insertAdjacentElement("afterend", b);
   }))));
  };
  const go = () => { tmr || (tmr = setTimeout((() => requestAnimationFrame((() => { run(), lim(); }))), 120)); };
  new MutationObserver(go).observe(document.body, { childList: !0, subtree: !0 });
  const snScroll = () => document.querySelectorAll(".view:not([hidden]) .subnav").forEach((n => {
   const a = n.querySelector('[aria-pressed="true"],[aria-current="page"]');
   if (!a || n.scrollWidth <= n.clientWidth) return;
   const r = a.getBoundingClientRect(), q = n.getBoundingClientRect();
   (r.left < q.left + 8 || r.right > q.right - 8) && (n.scrollLeft += r.left - q.left - (q.width - r.width) / 2);
  }));
  setTimeout(snScroll, 400), window.addEventListener("hashchange", (() => setTimeout(snScroll, 160))), document.addEventListener("click", (e => { e.target.closest && e.target.closest(".subnav") && setTimeout(snScroll, 160); }));
  window.addEventListener("hashchange", (() => { go(), setTimeout(Ut, 60); })), document.addEventListener("click", (e => {
   const hb = e.target.closest("[data-hxbrk]");
   if (hb) {
    const s = document.getElementById("hxBrk"), open = "true" !== hb.getAttribute("aria-expanded");
    s && (s.hidden = !open, open && (s.querySelector("details") || {}).setAttribute && s.querySelector("details").setAttribute("open", ""), open && s.scrollIntoView({ block: "nearest", behavior: "smooth" })), hb.setAttribute("aria-expanded", String(open));
    return;
   }
   e.target.closest("[data-sub]") && setTimeout(Ut, 60);
   const b = e.target.closest(".tmore");
   if (!b) return void go();
   const el = b.previousElementSibling, open = "false" === b.getAttribute("aria-expanded");
   el && el.classList.toggle("tclamp", !open), b.setAttribute("aria-expanded", String(open)), b.textContent = open ? "Less" : "More", b.dataset.lead && b.setAttribute("aria-label", (open ? "Less: " : "More: ") + b.dataset.lead + "…");
  })), go();
 })();
 // Phase 2 (F-91): someone who arrives through a shared link sees once what this site is
 setTimeout((() => {
  const h = (location.hash || "").slice(1);
  let seen = 0;
  try {
   seen = +sessionStorage.getItem("vm-orient") || 0, sessionStorage.setItem("vm-orient", "1");
  } catch (x) {}
  if (!h || /^home\b/.test(h) || seen || k.orient || k.onb || k.held.length || ls() > 0 || document.getElementById("vmOrient")) return;
  document.body.insertAdjacentHTML("beforeend", '<div class="orient" id="vmOrient" role="region" aria-label="About this site"><p><b>VybeMoney card planner:</b> free, no card numbers or bank logins. It shows which card to use and which to get.</p><div class="orient-a"><button class="btn sm" type="button" data-wizard data-orient>Set up my cards</button><button class="btn sm ghost" type="button" data-wz-demo data-orient>See an example</button><button class="x" type="button" data-orient aria-label="Close">' + M("close") + "</button></div></div>"), track("orient_seen");
 }), 1500), document.addEventListener("click", (ev => {
  if (!ev.target.closest || !ev.target.closest("[data-orient]")) return;
  const o = document.getElementById("vmOrient");
  o && o.remove(), k.orient = 1, S();
 }));
})();

// 17 Dec (Ankit: premium motion and shine). Card pictures tilt toward a mouse pointer with a glare, the main button catches
// the light once after Home opens, and an accordion's content settles in when someone opens it. Nothing runs for people who
// ask for reduced motion, and on touch screens only the button light and the accordion run.
(() => {
 "use strict";
 if ("undefined" == typeof window || !window.matchMedia || !document.addEventListener) return;
 const fine = matchMedia("(hover: hover) and (pointer: fine)"), still = matchMedia("(prefers-reduced-motion: reduce)"), SEL = ".hp-fan .art, .hp-trio .art, .hx-strip .art";
 let cur = null, raf = 0, px = 0, py = 0;
 const reset = el => {
  el.classList.remove("lx-tilt");
  [ "--lx-rx", "--lx-ry", "--lx-gx", "--lx-gy" ].forEach((p => el.style.removeProperty(p)));
 };
 document.addEventListener("pointermove", (ev => {
  if (!fine.matches || still.matches || "mouse" !== ev.pointerType) return;
  const el = ev.target && ev.target.closest ? ev.target.closest(SEL) : null;
  if (el !== cur && (cur && reset(cur), cur = el), !el) return;
  px = ev.clientX, py = ev.clientY, raf || (raf = requestAnimationFrame((() => {
   if (raf = 0, !cur || !cur.isConnected) return void (cur = null);
   const r = cur.getBoundingClientRect();
   if (!r.width || !r.height) return;
   const x = Math.min(1, Math.max(0, (px - r.left) / r.width)), y = Math.min(1, Math.max(0, (py - r.top) / r.height));
   cur.style.setProperty("--lx-rx", (8 * (.5 - y)).toFixed(2) + "deg"), cur.style.setProperty("--lx-ry", (10 * (x - .5)).toFixed(2) + "deg"),
   cur.style.setProperty("--lx-gx", (100 * x).toFixed(1) + "%"), cur.style.setProperty("--lx-gy", (100 * y).toFixed(1) + "%"), cur.classList.add("lx-tilt");
  })));
 }), {
  passive: !0
 }), document.documentElement.addEventListener("mouseleave", (() => {
  cur && reset(cur), cur = null;
 }));
 // The first filled button on Home catches the light once, after the cards have fanned out
 let shone = 0;
 const shine = () => {
  if (shone || still.matches) return;
  const b = document.querySelector("#v-home:not([hidden]) .hm-cta, #v-home:not([hidden]) .hx-cta");
  b && null !== b.offsetParent && (shone = 1, b.classList.add("lx-shine"), setTimeout((() => b.classList.remove("lx-shine")), 2600));
 };
 [ 1200, 2400, 4200 ].forEach((t => setTimeout(shine, t)));
 // Accordion content settles in on open (a click on its summary only, so a re-drawn page never flickers)
 document.addEventListener("click", (ev => {
  const s = ev.target && ev.target.closest ? ev.target.closest("details > summary") : null;
  if (!s || still.matches) return;
  const d = s.parentElement;
  setTimeout((() => {
   d.open && (d.classList.add("lx-open"), setTimeout((() => d.classList.remove("lx-open")), 450));
  }), 0);
 }));
})();

// 18 Dec (Ankit: word of mouth): share the card score. Only the score goes in the message, never amounts or cards; the
// person sees the message in their share sheet or WhatsApp before anything is sent.
(() => {
 "use strict";
 if ("undefined" == typeof document || !document.addEventListener) return;
 document.addEventListener("click", (ev => {
  const b = ev.target && ev.target.closest ? ev.target.closest("[data-brag]") : null;
  if (!b) return;
  const pct = Math.max(0, Math.min(100, +b.dataset.brag || 0)), url = "https://vybemoney.co.in/creditcardplanner/?utm_source=share&utm_medium=score",
   text = pct >= 97 ? "My credit cards scored " + pct + "/100 on VybeMoney: about the best set for how I spend. Check yours in a minute, free, no bank login." : "My credit cards scored " + pct + "/100 on VybeMoney. It shows which card to use for every spend and what I'm missing. What's yours? Free, no bank login.";
  window.track && window.track("score_share");
  navigator.share ? navigator.share({
   title: "My card score",
   text: text,
   url: url
  }).catch((() => {})) : window.open("https://wa.me/?text=" + encodeURIComponent(text + " " + url), "_blank", "noopener");
 }));
})();

// 18 Dec: count returning visitors (the name only, once a visit), so repeat use can be measured. A visit counts as
// returning when this browser already holds a plan with cards.
(() => {
 try {
  if ("undefined" == typeof localStorage) return;
  const raw = localStorage.getItem("four-card-ledger.v1"), st = raw ? JSON.parse(raw) : null;
  st && Array.isArray(st.held) && st.held.length && setTimeout((() => { window.track && window.track("return_visit"); }), 2500);
 } catch (x) {}
})();
