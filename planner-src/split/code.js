function base(e, a, n) {
 const t = {};
 return n.forEach((n => {
  t[n] = [ {
   r: e,
   via: a
  } ];
 })), t;
}
function axisTier(e) {
 const a = {};
 return e.forEach((e => {
  a[e] = [ {
   r: 6,
   tier: 1,
   via: "12 points per ₹200; 35 above ₹1.5L of spend in a month"
  } ];
 })), a;
}
function axisPartners(e, a, n) {
 return n = n || {}, AXIS_P.map((([t, i, r, o, s, l]) => {
  let c = e, p = a;
  return o ? n.red ? (c = n.red[0], p = n.red[1]) : p = a / 2 : n.mm && /Miles & More|Radisson|^Orchid/.test(t) && (c = n.mm[0], 
  p = n.mm[1]), p < 1 && (c /= p, p = 1), {
   p: t,
   al: i,
   a: c,
   b: p,
   g: r,
   t: AXIS_TAT[t] ? "Up to " + AXIS_TAT[t] + (AXIS_TAT[t] === "1" ? " working day" : " working days") : "",
   v: n.redOk && o ? "ok" : s,
   note: o ? (l ? l + " " : "") + "Half the standard ratio." : l
  };
 }));
}
const ENG = (() => {
 const e = CATS.map((e => e.id)), a = Object.fromEntries(e.map(((e, a) => [ e, a ]))), n = CARDS.length, t = Object.fromEntries(CARDS.map(((e, a) => [ e.id, a ]))), i = (e, a) => "cash" === a.cur ? 1 : e.pv[a.cur] ?? CUR[a.cur]?.simple ?? 1, r = e => CUR[e.cur] && CUR[e.cur].xa || null, o = (e, a) => a.prime && !e.prime ? 3 : a.r, s = (e, n) => e.r[n] || ("samsung" === n ? e.r.electronics ? e.r.electronics.slice(-1) : null : "samsungStore" === n ? e.r.offline : "ppUtilities" === n ? e.r.utilities : "ppInsurance" === n ? e.r.insurance : CATS[a[n]]?.fallback ? e.r[CATS[a[n]].fallback] : null) || [];
 function l(e, a) {
  const n = e.progressiveCashback;
  if (!(n && a > 0)) return 0;
  let t = 0, i = 0;
  for (const e of n.tiers) {
   const n = Math.min(a, e.upto);
   if (n > i && (t += (n - i) * e.rate), i = n, a <= e.upto) break;
  }
  return Math.min(t, n.cap ?? Infinity);
 }
 function c(e, a) {
  const n = function(e, a) {
   return (a.progressiveCashback?.cats || []).reduce(((a, n) => a + Math.max(0, +e.spend[n] || 0)), 0);
  }(e, a);
  return n > 0 ? l(a, n) / n * 100 : 0;
 }
 const p = (e, a, n) => {
  if ("jewel" === n && "scheme" === e.jewelBrand) return !1;
  if (a.mo && !(e.merchant && a.m && a.m.includes(e.merchant))) return !1;
  if (a.opt && (!e.opts || !e.opts[a.opt]) && !(e.merchant && a.m && a.m.includes(e.merchant))) return !1;
  if (e.merchant) {
   if (a.m && !a.m.includes(e.merchant)) return !1;
   if (a.mnot && a.mnot.includes(e.merchant)) return !1;
   if (a.pt && !e.portalOk) return !1;
   if (e.brandOnly && (!a.m || !a.m.includes(e.merchant))) return !1;
  }
  return (!a.pump || a.pump === e.pump) && (!a.jBrand || (Array.isArray(a.jBrand) ? a.jBrand.includes(e.jewelBrand) : a.jBrand === e.jewelBrand));
 };
 function d(e, a, n, t) {
  void 0 === t && (t = i(e, a));
  return (n.prog && a.progressiveCashback ? c(e, a) : o(e, n)) * t / 100 - (n.fx ? (n.fxr ?? a.fx ?? 0) / 100 : 0) - (n.fee || 0) / 100;
 }
 const h = (e, a) => !a.stayChain || !(!e.stays || !e.stays[a.stayChain]), u = (e, a) => a.renewPts && h(e, a) ? a.renewPts : 0;
 function A(e, a) {
  const n = function(e, a) {
   const n = i(e, a), t = [];
   if ((a.ms || []).forEach((i => t.push({
    at: i.at,
    v: i.stay && !h(e, a) ? 0 : i.pts ? i.pts * n : i.cash
   }))), a.fee && a.waiver && !a.relWaived && (!e.ltf || !e.ltf[a.id])) {
    const i = 1.18 * a.fee - u(e, a) * n;
    i > 0 && t.push({
     at: a.waiver + (a.waiverGt ? 12 : 0),
     v: i
    });
   }
   return t.sort(((e, a) => e.at - a.at));
  }(e, a);
  if (!n.length) return [];
  const t = [ {
   x: 0,
   y: 0
  } ];
  let r = 0;
  n.forEach((e => {
   r += e.v;
   const a = t[t.length - 1];
   a.x === e.at ? a.y = r : t.push({
    x: e.at,
    y: r
   });
  }));
  const o = [];
  t.forEach((e => {
   for (;o.length >= 2; ) {
    const a = o[o.length - 2], n = o[o.length - 1];
    if (!((n.y - a.y) * (e.x - a.x) <= (e.y - a.y) * (n.x - a.x))) break;
    o.pop();
   }
   o.push(e);
  }));
  const s = [], l = t.slice(1).map((e => e.x));
  for (let e = 1; e < o.length; e++) {
   const a = o[e].x - o[e - 1].x, n = o[e].y - o[e - 1].y;
   a > 0 && n / a > 5e-4 && s.push({
    cap: a / 12,
    rate: n / a,
    from: o[e - 1].x,
    to: o[e].x,
    evs: l
   });
  }
  return s;
 }
 function m(n) {
  const t = [], l = new Map, c = [], h = [], u = [], m = new Set(n.held), S = (e, a, n) => (l.has(e) || (l.set(e, c.length), 
  c.push(a), h.push(n)), l.get(e)), ST0 = n, PCAP = (cd, k) => null == cd.pools[k].baseX ? cd.pools[k].cap : 0;
  CARDS.forEach(((l, c) => {
   const h = i(n, l), f = r(l), g = A(n, l).map(((e, a) => ({
    id: S(l.id + ":MS" + a, e.cap, {
     card: l.id,
     k: "MS" + a,
     label: "Milestone stretch"
    }),
    rate: e.rate,
    from: e.from,
    to: e.to,
    evs: e.evs
   })));
   g.length && (u[c] = g);
   const b = f ? S(l.id + ":XA", f.cap / 12, {
    card: l.id,
    k: "XA",
    label: "Group A transfer cap"
   }) : -1, y = f && f.b < h ? [ {
    pv: h,
    a: !0
   }, {
    pv: f.b,
    a: !1
   } ] : [ {
    pv: h,
    a: !1
   } ], v = l.tier ? l.tier.hi / l.tier.lo : 1;
   for (const i of e) {
    const e = s(l, i);
    if (!e) continue;
    let r = !1;
    if (e.forEach(((e, s) => {
     if (!p(n, e, i)) return;
     r = !0;
     const h = o(n, e), u = !(!e.tier || !l.tier), A = [];
     if (e.p) for (const a in e.p) A.push([ S(l.pools[a].shared || l.id + ":" + a, PCAP(l, a), {
      card: l.id,
      k: a,
      label: l.pools[a].label
     }), e.p[a] / 100 ]);
     if (1 === e.r && !e.p && l.pools) for (const a in l.pools) null != l.pools[a].baseX && A.push([ S(l.id + ":" + a, 0, {
      card: l.id,
      k: a,
      label: l.pools[a].label
     }), -l.pools[a].baseX / 100 ]);
     e.cap && A.push([ S(l.id + ":" + i + ":" + s, e.cap, {
      card: l.id,
      k: "cap",
      label: "Rule cap"
     }), 1 ]), e.sh && !n.merchant && A.push([ S(l.id + ":" + i + ":SH" + s, e.sh * Math.max(0, +(n.spend && n.spend[i]) || 0), {
      card: l.id,
      k: "sh",
      label: "Assumed brand share"
     }), 1 ]), l.cycleCap && h > 0 && A.push([ S(l.id + ":CYC", l.cycleCap, {
      card: l.id,
      k: "cyc",
      label: "Points cap per statement cycle"
     }), h / 100 ]), y.forEach((r => {
      const o = d(n, l, e, r.pv), s = u ? (l.tier.hi - l.tier.lo) * r.pv / 100 : 0, p = r.a ? A.concat([ [ b, h / 100 ] ]) : A, S = r.a ? A.concat([ [ b, (u ? h * v : h) / 100 ] ]) : A, f = (n, r) => t.push({
       ci: c,
       cat: a[i],
       catId: i,
       t: e,
       c: l,
       r: h,
       tier: u,
       tierD: s,
       bonus: n,
       val: o + n,
       held: m.has(l.id),
       nm: !!e.nm,
       pools: null == r ? p : p.concat([ [ r, 1 ] ]),
       poolsHi: null == r ? S : S.concat([ [ r, 1 ] ])
      });
      e.nm || g.forEach((e => f(e.rate, e.id))), f(0, null);
     }));
    })), r && (l.fee && l.waiver || l.ms && l.ms.length)) {
     const soc = Math.min(...e.filter((x => p(ST0, x, i))).map((x => (x.fx ? (x.fxr ?? l.fx ?? 0) / 100 : 0) + (x.fee || 0) / 100)));
     const n = {
      r: 0,
      via: "Eligible spend beyond the reward cap; counts for fee/milestones only",
      spendOnly: !0,
      noMin: e.some((e => e.noMin)) ? 1 : 0
     }, r = (e, r) => t.push({
      ci: c,
      cat: a[i],
      catId: i,
      t: n,
      c: l,
      r: 0,
      tier: !1,
      tierD: 0,
      bonus: e,
      spendOnly: !0,
      val: e - (isFinite(soc) ? soc : 0) + 1e-12,
      held: m.has(l.id),
      nm: !1,
      pools: null == r ? [] : [ [ r, 1 ] ],
      poolsHi: null == r ? [] : [ [ r, 1 ] ]
     });
     g.forEach((e => r(e.rate, e.id))), r(0, null);
    }
   }
  }));
  const f = e => e.val + (e.held ? 1e-7 : 0);
  return {
   T1: t.slice().sort(((e, a) => f(a) - f(e))),
   T2: t.map((e => e.tier ? Object.assign({}, e, {
    val: e.val + e.tierD,
    pools: e.poolsHi
   }) : e)).sort(((e, a) => f(a) - f(e))),
   poolCap: c,
   poolMeta: h,
   poolKey: l,
   segsByCard: u
  };
 }
 function S(e, a, t, i, r, o) {
  const s = i.slice(), l = (o || e.poolCap).slice(), c = new Float64Array(n), p = new Float64Array(n), d = new Float64Array(n), h = new Float64Array(n), u = new Float64Array(n), A = new Float64Array(n), m = new Float64Array(n), S = new Float64Array(n), f = r ? [] : null;
  for (let e = 0; e < a.length; e++) {
   const n = a[e];
   if ((n.sk ?? n.val) <= 0) break;
   if (!t[n.ci]) continue;
   let i = s[n.cat];
   if (i < 1) continue;
   const o = n.pools;
   for (let e = 0; e < o.length; e++) {
    if (!(o[e][1] > 0)) continue;
    const a = l[o[e][0]] / o[e][1];
    a < i && (i = a);
   }
   if (i >= 1) {
    s[n.cat] -= i;
    for (let e = 0; e < o.length; e++) l[o[e][0]] -= i * o[e][1];
    c[n.ci] += i, n.nm || (p[n.ci] += i), n.t.noMin || (u[n.ci] += i), d[n.ci] += i * n.val, 
    h[n.ci] += i * n.bonus, n.tier && (A[n.ci] += i, m[n.ci] += i * n.tierD), n.t.prog && n.c.progressiveCashback && (S[n.ci] += i), 
    r && f.push({
     tr: n,
     amt: i
    });
   }
  }
  return {
   cs: c,
   cm: p,
   ce: d,
   cb: h,
   cx: u,
   tierS: A,
   tierV: m,
   progS: S,
   out: f,
   rem: s,
   pc: l
  };
 }
 function f(e, a, t, i, r, o, s) {
  const l = o || e.poolCap, c = [];
  for (let e = 0; e < a.length; e++) {
   const n = a[e];
   if (!t[n.ci] || i[n.cat] < 1) continue;
   const r = n.val + (s ? s(n) : 0);
   r > 0 && c.push([ n, r ]);
  }
  const p = new Map, d = new Map, h = [];
  c.forEach((([e]) => {
   p.has(e.cat) || (p.set(e.cat, h.length), h.push(i[e.cat]));
  })), c.forEach((([e]) => e.pools.forEach((([e]) => {
   d.has(e) || (d.set(e, h.length), h.push(Math.max(0, l[e])));
  }))));
  const u = h.length, A = c.length, m = A + u + 1;
  if (!A) return S(e, a, t, i, r, o);
  const f = new Float64Array((u + 1) * m), g = u * m;
  for (let e = 0; e < A; e++) {
   const a = c[e][0];
   f[p.get(a.cat) * m + e] = 1;
   for (const [n, t] of a.pools) f[d.get(n) * m + e] += t;
   f[g + e] = -c[e][1];
  }
  for (let e = 0; e < u; e++) f[e * m + A + e] = 1, f[e * m + m - 1] = h[e] + 1e-6 * (e + 1);
  const b = new Int32Array(u);
  for (let e = 0; e < u; e++) b[e] = A + e;
  let y = !1;
  for (let e = 0; e < 4e3; e++) {
   let e = -1, a = -1e-9;
   for (let n = 0; n < A + u; n++) {
    const t = f[g + n];
    t < a && (a = t, e = n);
   }
   if (e < 0) {
    y = !0;
    break;
   }
   let n = -1, t = Infinity;
   for (let a = 0; a < u; a++) {
    const i = f[a * m + e];
    if (i > 1e-11) {
     const e = f[a * m + m - 1] / i;
     e < t && (t = e, n = a);
    }
   }
   if (n < 0) break;
   const i = n * m, r = f[i + e];
   for (let e = 0; e < m; e++) f[i + e] /= r;
   for (let a = 0; a <= u; a++) {
    if (a === n) continue;
    const t = a * m, r = f[t + e];
    if (0 !== r) for (let e = 0; e < m; e++) {
     const a = f[i + e];
     0 !== a && (f[t + e] -= r * a);
    }
   }
   b[n] = e;
  }
  if (!y) return S(e, a, t, i, r, o);
  const v = i.slice(), C = l.slice(), w = new Float64Array(n), N = new Float64Array(n), B = new Float64Array(n), E = new Float64Array(n), U = new Float64Array(n), k = new Float64Array(n), P = new Float64Array(n), I = new Float64Array(n), R = r ? [] : null;
  for (let e = 0; e < u; e++) {
   const a = b[e];
   if (a >= A) continue;
   const n = Math.min(f[e * m + m - 1], v[c[a][0].cat]);
   if (!(n >= 1)) continue;
   const t = c[a][0];
   v[t.cat] -= n;
   for (const [e, a] of t.pools) C[e] -= n * a;
   w[t.ci] += n, t.nm || (N[t.ci] += n), t.t.noMin || (U[t.ci] += n), B[t.ci] += n * t.val, 
   E[t.ci] += n * t.bonus, t.tier && (k[t.ci] += n, P[t.ci] += n * t.tierD), t.t.prog && t.c.progressiveCashback && (I[t.ci] += n), 
   r && R.push({
    tr: t,
    amt: n
   });
  }
  return {
   cs: w,
   cm: N,
   ce: B,
   cb: E,
   cx: U,
   tierS: k,
   tierV: P,
   progS: I,
   out: R,
   rem: v,
   pc: C
  };
 }
 function g(e, a, n) {
  if (!a.fee || e.ltf && e.ltf[a.id]) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Lifetime free"
  };
  if (a.relWaived) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Waived for the banking relationship"
  };
  if (a.waiver && (a.waiverGt ? n > a.waiver : n >= a.waiver)) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Waived: spend clears " + y(a.waiver)
  };
  const t = 1.18 * a.fee, r = u(e, a) * i(e, a);
  let o = a.waiver ? y(a.waiver - n) + " short of the " + y(a.waiver) + " waiver" : "No spend-based waiver";
  return r ? o += "; " + u(e, a).toLocaleString("en-IN") + " points back on renewal" : a.renewPts && !h(e, a) && (o += "; renewal free night not counted (tick that you stay at this chain)"), 
  {
   fee: t,
   waived: !1,
   renew: r,
   note: o
  };
 }
 function b(e, a, n) {
  let t = 0;
  const r = [], o = [];
  return (a.ms || []).forEach((s => {
   const l = s.stay && !h(e, a) ? 0 : s.pts ? s.pts * i(e, a) : s.cash;
   n >= s.at ? (t += l, r.push(Object.assign({
    v: l
   }, s))) : o.push(Object.assign({
    v: l,
    short: s.at - n
   }, s));
  })), {
   value: t,
   hit: r,
   miss: o
  };
 }
 function y(e) {
  const a = Math.abs(e);
  return a >= 1e5 ? "₹" + (a / 1e5).toFixed(a >= 1e6 ? 0 : 1).replace(/\.0$/, "") + "L" : "₹" + Math.round(a).toLocaleString("en-IN");
 }
 function v(e, a, n, t) {
  let i = 0;
  const r = [];
  for (const o of n) {
   const n = CARDS[o];
   let s = a.ce[o] - a.cb[o], p = 1;
   if (n.progressiveCashback && a.progS[o] > 0 && (s += l(n, a.progS[o]) - a.progS[o] * c(e, n) / 100), 
   n.tier && a.tierS[o] > 0) {
    p = Math.min(a.tierS[o], n.tier.at) / a.tierS[o], s += 1 === t ? a.tierV[o] * (1 - p) : -a.tierV[o] * p;
   }
   const d = 12 * a.cs[o], h = 12 * a.cm[o], u = 12 * s, A = g(e, n, h), m = b(e, n, h);
   let S = u + m.value + A.renew - A.fee;
   d < 6e3 && S > 0 && (S = 0), i += S, r.push({
    ci: o,
    c: n,
    yrSpend: d,
    cnt: h,
    earn: u,
    fee: A.fee,
    waived: A.waived,
    renew: A.renew,
    feeNote: A.note,
    ms: m,
    net: S,
    lowShare: p
   });
  }
  return {
   net: i,
   per: r,
   A: a,
   scen: t
  };
 }
 const C = new Uint8Array(n), w = new WeakMap;
 function N(e, a, n, t, i, r, o, s, l, z) {
  const c = function(e, a) {
   let n = w.get(e);
   n || (n = new Map, e.forEach(((e, a) => {
    let t = n.get(e.ci);
    t || n.set(e.ci, t = []), t.push(a);
   })), w.set(e, n));
   let t = null;
   for (const e of a) {
    const a = n.get(e);
    if (!a) continue;
    if (!t) {
     t = a;
     continue;
    }
    const i = new Array(t.length + a.length);
    let r = 0, o = 0, s = 0;
    for (;r < t.length && o < a.length; ) i[s++] = t[r] < a[o] ? t[r++] : a[o++];
    for (;r < t.length; ) i[s++] = t[r++];
    for (;o < a.length; ) i[s++] = a[o++];
    t = i;
   }
   if (!t) return [];
   const i = new Array(t.length);
   for (let a = 0; a < t.length; a++) i[a] = e[t[a]];
   return i;
  }(n, t), p = n => {
   let s = v(e, S(a, c, C, i, r, n), t, o);
   if (l) {
    const l = v(e, f(a, c, C, i, r, n), t, o);
    l.net > s.net && (s = l);
   }
   return s.caps = n, s;
  }, d = t.filter((e => CARDS[e].poolMin)), h = e => {
   let n = p(e);
   for (let e = 0; e < 4 && d.length; e++) {
    let e = null;
    for (const t of d) {
     const i = CARDS[t];
     for (const r in i.poolMin) {
      const o = a.poolKey.get(i.pools[r] && i.pools[r].shared || i.id + ":" + r);
      if (void 0 === o) continue;
      const s = e || n.caps || a.poolCap;
      s[o] > 0 && n.A.cx[t] < i.poolMin[r] - .005 && (e = e || s.slice(), e[o] = 0);
     }
    }
    if (!e) break;
    n = p(e);
   }
   return n;
  };
  let u = h(null), A = u;
  for (let e = 0; e < (s ?? 4); e++) {
   const e = u.caps || a.poolCap;
   let n = null, i = null;
   for (const r of t) {
    const t = a.segsByCard[r];
    if (!t) continue;
    const o = 12 * u.A.cm[r];
    for (const a of t) {
     const t = e[a.id];
     if (t - u.A.pc[a.id] > 1 && a.to > o + 12) {
      const r = a.evs.filter((e => e > a.from && e <= o + 12)).pop();
      n = n || e.slice(), n[a.id] = 0, i = i || e.slice(), i[a.id] = Math.min(t, r ? (r - a.from) / 12 : 0);
     }
    }
   }
   if (!n) break;
   let r = h(n);
   if (i.some(((e, a) => e !== n[a]))) {
    const e = h(i);
    e.net > r.net && (r = e);
   }
   r.net > A.net + .5 && (A = r), u = r;
  }
  return z ? PZ(e, a, c, t, i, r, o, A) : A;
 }
 function PZ(e, a, c, t, i, r, o, best) {
  // threshold push (F-01): the LP values milestones on a concave hull, which under-values a step that is close.
  // For each card, find the smallest per-rupee nudge that lifts its counted spend to the next milestone or waiver,
  // re-route, and keep the result only if the true yearly net (steps, fees, caps, forex) is higher.
  let cur = best;
  for (let it = 0; it < 3; it++) {
   let imp = null;
   for (const ci of t) {
    const cd = CARDS[ci], ths = [];
    (cd.ms || []).forEach((m => ths.push(m.at)));
    cd.fee && cd.waiver && !cd.relWaived && !(e.ltf && e.ltf[cd.id]) && ths.push(cd.waiver + (cd.waiverGt ? 12 : 0));
    const have = 12 * cur.A.cm[ci], next = [ ...new Set(ths) ].filter((x => x > have + 1)).sort(((x, y) => x - y)).slice(0, 2);
    for (const T of next) {
     // cap this card's counted spend at the threshold, then reward every rupee it takes: the LP fills the card to
     // exactly T with the cheapest spend to move, splitting a category where needed
     const caps = (cur.caps || a.poolCap).concat([ T / 12 + .01 ]), PI = caps.length - 1, rows = c.map((q => q.ci === ci && !q.nm ? Object.assign({}, q, {
      pools: q.pools.concat([ [ PI, 1 ] ])
     }) : q)), R = v(e, f(a, rows, C, i, r, caps, (q => q.ci === ci && !q.nm ? .5 : 0)), t, o);
     if (!(12 * R.A.cm[ci] >= T - 1e-6)) continue;
     R.caps = cur.caps;
     R.net > cur.net + .5 && (!imp || R.net > imp.net) && (imp = R);
    }
   }
   if (!imp) break;
   cur = imp;
  }
  return cur;
 }
 function B(e, a, n, t, i, r, o, z) {
  C.fill(0);
  let s = !1;
  for (const e of n) C[e] = 1, CARDS[e].tier && (s = !0);
  let l = N(e, a, a.T1, n, t, i, 1, r, o, z);
  if (s) {
   const s = N(e, a, a.T2, n, t, i, 2, r, o, z);
   s.net > l.net && (l = s);
  }
  return l;
 }
 const INC_MAX = { stu: 0, lt50: 1, ret: 1, mid: 2, hi: 3 };
 const ELIG = {"infinia": {"s": 60, "g": 42, "e": 60, "n": "invite only; reported in 2026 as take-home over ₹5 lakh a month (₹3.5 lakh in government jobs) or ₹60 lakh in tax returns", "u": "https://www.hdfc.bank.in/credit-cards/infinia-credit-card"}, "dcb": {"s": 30, "g": 21, "e": 30, "n": "take-home over ₹2.5 lakh a month, or tax-return income over ₹30 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/diners-club-black-metal-edition/eligibility"}, "bizblack": {"e": 45, "n": "business income over ₹45 lakh a year in tax returns, plus a deposit or account relationship with HDFC", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-black-credit-card/eligibility"}, "regalia": {"s": 18, "g": 12, "e": 18, "n": "over ₹1.5 lakh a month (₹1 lakh in government jobs), or tax-return income over ₹18 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/regalia-gold-credit-card/eligibility"}, "swiggyblck": {"s": 1.8, "e": 6, "n": "over ₹15,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card/eligibility"}, "swiggyornge": {"s": 1.8, "e": 6, "n": "over ₹15,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card/eligibility"}, "tataneu": {"s": 12, "e": 12, "n": "₹1 lakh a month, or ₹12 lakh a year if self-employed", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/tata-neu-infinity-hdfc-bank-credit-card/eligibility"}, "marriott": {"s": 12, "e": 15, "n": "take-home over ₹1 lakh a month, or tax-return income over ₹15 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/marriott-bonvoy-credit-card/eligibility"}, "iochdfc": {"s": 1.44, "e": 6, "n": "take-home over ₹12,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/indianoil-hdfc-bank-credit-card"}, "millennia": {"s": 4.2, "e": 6, "n": "take-home over ₹35,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/millennia-cards/millennia-cc-new/eligibility"}, "pixelplay": {"s": 3, "e": 6, "n": "₹25,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfc.bank.in/credit-cards/pixel-play-credit-card"}, "pixelgo": {"s": 1.44, "e": 6, "n": "₹12,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/pixel-go-credit-card"}, "phonepeuno": {"s": 3, "n": "over ₹25,000 a month before tax", "u": "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-uno-credit-card"}, "phonepeultimo": {"s": 3, "n": "over ₹25,000 a month before tax", "u": "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-ultimo-credit-card"}, "paytmselect": {"s": 3.6, "n": "over ₹30,000 a month", "u": "https://www.hdfc.bank.in/credit-cards/paytm-select-credit-card"}, "hdfcfreedom": {"s": 1.44, "e": 2, "n": "over ₹12,000 a month before tax, or tax-return income over ₹2 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/freedom-card-new/eligibility"}, "bizpower": {"e": 12, "n": "self-employed with tax-return income over ₹12 lakh a year", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-power/eligibility"}, "bizgrow": {"e": 6, "n": "self-employed with tax-return income over ₹6 lakh a year", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-grow/eligibility"}, "travelone": {"s": 6, "e": 12, "n": "₹6 lakh a year if salaried, ₹12 lakh if self-employed", "u": "https://www.hsbc.co.in/credit-cards/products/travelone/"}, "liveplus": {"s": 6, "e": 12, "n": "₹6 lakh a year if salaried, ₹12 lakh if self-employed", "u": "https://www.hsbc.co.in/credit-cards/products/live-plus/"}, "hsbcplat": {"s": 4, "n": "₹4 lakh a year, for existing HSBC customers", "u": "https://www.hsbc.co.in/credit-cards/products/visa-platinum/eligibility-and-required-documents/"}, "powerplus": {"s": 3, "e": 3, "n": "₹3 lakh a year", "u": "https://www.idfcfirstbank.com/credit-card/hpcl-power-fuel-credit-card"}, "idfcselect": {"s": 12, "n": "₹12 lakh a year", "u": "https://www.idfcfirstbank.com/credit-card/select"}, "eazydiner": {"s": 2.4, "e": 2.4, "n": "IndusInd's general rule: take-home of ₹20,000 a month or more", "u": "https://www.indusind.com/in/en/personal/cards/all-you-need-to-know-about-credit-cards.html"}, "zenithplus": {"s": 30, "n": "take-home of ₹2.5 lakh a month", "u": "https://www.au.bank.in/premium-banking/credit-cards/zenith-plus-credit-card"}, "eterna": {"s": 12, "e": 12, "n": "over ₹12 lakh a year after tax", "u": "https://www.bobcard.co.in/credit-card-types/eterna"}, "powermiles": {"s": 18, "e": 18, "n": "₹18 lakh a year", "u": "https://www.equitasbank.com/personal-banking/pay/credit-cards/"}, "amazonpay": {"s": 3.6, "e": 3.6, "n": "₹30,000 a month; offered through the Amazon app, often by invitation", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/amazon-pay-credit-card"}, "icicihpcl": {"s": 2.4, "e": 2.4, "n": "₹20,000 a month, or ₹2.4 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/hpcl-super-saver"}, "icicicoral": {"s": 2.4, "e": 2.4, "n": "₹20,000 a month, or ₹2.4 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/coral-credit-card/key-privileges"}, "icicirubyx": {"s": 9, "e": 9, "n": "₹75,000 a month, or ₹9 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/rubyx-credit-card/key-privileges"}, "icicisapphiro": {"s": 9, "e": 9, "n": "₹75,000 a month, or ₹9 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-credit-card/key-privileges"}, "timesblack": {"s": 24, "e": 24, "n": "₹2 lakh a month, or ₹24 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/times-black-icici-credit-card"}, "magnus": {"s": 24, "e": 24, "n": "₹24 lakh a year after tax, salaried or in tax returns", "u": "https://www.axisbank.com/retail/cards/credit-card/axis-bank-magnus-card/feature-benefits"}};
 const CITY_OPTS = ["Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Bhopal", "Bhubaneswar", "Chandigarh", "Chennai", "Coimbatore", "Cuttack", "Dehradun", "Delhi NCR", "Goa", "Guwahati", "Hyderabad", "Indore", "Jaipur", "Jalandhar", "Jalgaon", "Jodhpur", "Kanpur", "Kochi", "Kolkata", "Lucknow", "Ludhiana", "Madurai", "Mangaluru", "Mathura", "Mumbai", "Mysuru", "Nagpur", "Nashik", "Patna", "Prayagraj", "Proddatur", "Pune", "Raipur", "Rajkot", "Ranchi", "Saharanpur", "Siliguri", "Surat", "Thane or Navi Mumbai", "Thiruvananthapuram", "Udaipur", "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam"];
 const CITY_BANKS = {"HSBC": {"hard": 1, "c": ["Ahmedabad", "Amritsar", "Bengaluru", "Chandigarh", "Chennai", "Coimbatore", "Delhi NCR", "Hyderabad", "Indore", "Jaipur", "Kochi", "Kolkata", "Lucknow", "Mumbai", "Nagpur", "Pune", "Surat", "Thiruvananthapuram", "Vadodara"]}, "Standard Chartered": {"c": ["Ahmedabad", "Bengaluru", "Chennai", "Delhi NCR", "Hyderabad", "Kolkata", "Mumbai", "Pune", "Prayagraj", "Amritsar", "Bhopal", "Bhubaneswar", "Chandigarh", "Kochi", "Coimbatore", "Indore", "Jaipur", "Jalandhar", "Kanpur", "Lucknow", "Ludhiana", "Nagpur", "Patna", "Rajkot", "Surat", "Vadodara", "Jalgaon", "Guwahati", "Cuttack", "Mysuru", "Thiruvananthapuram", "Visakhapatnam", "Mathura", "Proddatur", "Dehradun", "Saharanpur", "Siliguri"]}};
 const BAND_UP = { 0: 3, 3: 6, 6: 12, 12: 18, 18: 24, 24: 36, 36: 60, 60: 1e9 };
 const lakh = v => v >= 100 ? "₹" + (v / 100).toLocaleString("en-IN") + " crore" : "₹" + v.toLocaleString("en-IN") + " lakh";
 const hasProf = p => !!(p && (p.work || (p.inc !== "" && null != p.inc) || p.city || p.score));
 const isPrem = c => (c.fee || 0) >= 5e3 || "gated" === c.status;
 function profFit(p, c) {
  const why = [], lv = { ok: 0, maybe: 1, no: 2 };
  let st = "ok";
  const bump = (s, w) => { lv[s] > lv[st] && (st = s); w && why.push({ s: s, w: w }); };
  if (!p || !c) return { st: st, why: why };
  if (c.secured) return { st: "ok", why: [ { s: "ok", w: "Issued against a fixed deposit, so income and credit score matter less" } ] };
  const w = p.work, inc = "" === p.inc || null == p.inc ? null : +p.inc, r = ELIG[c.id];
  "stu" === w && bump("no", "Needs a regular income. A card against a fixed deposit is the usual first card");
  if (r && null != inc && w && "stu" !== w) {
   const need = "gov" === w ? (r.g ?? r.s) : "self" === w || "biz" === w ? (r.e ?? r.s) : r.s;
   null != need && inc < need && bump(BAND_UP[inc] > need ? "maybe" : "no", (BAND_UP[inc] > need ? "Close to the bank's minimum: " : "The bank asks for ") + r.n);
  }
  const cl = CITY_BANKS[c.bank];
  if (cl && p.city) "other" === p.city ? bump("maybe", c.bank + " issues credit cards only in listed cities; check yours") : cl.c.includes(p.city) || bump(cl.hard ? "no" : "maybe", cl.hard ? c.bank + " issues credit cards only in listed cities, and " + p.city + " is not one of them" : c.bank + "'s list of card cities does not include " + p.city + "; check with the bank");
  const sc = p.score;
  "lt650" === sc ? bump("no", "Banks usually decline a score under 650. A card against a fixed deposit helps rebuild it") :
  "650" === sc ? (isPrem(c) ? bump("no", "Premium cards are hard to get with a score under 700") : bump("maybe", "A score under 700 can lead to a decline")) :
  "700" === sc ? isPrem(c) && bump("maybe", "CIBIL treats 750 or more as good; premium cards are harder below it") :
  "new" === sc && ((c.fee || 0) <= 1e3 ? bump("maybe", "With no credit history, approval often depends on your bank account with them") : bump("no", "Banks rarely give this card without a credit history"));
  return { st: st, why: why };
 }
 function incOk(e, a) {
  if (hasProf(e.elig)) return "no" !== profFit(e.elig, a).st;
  // older saved answer: rough income fit from the card's fee tier
  if (!e.inc || !(e.inc in INC_MAX)) return !0;
  const f = a.fee || 0, tier = a.incTier || (f <= 1500 ? 1 : f <= 5e3 ? 2 : 3);
  return "stu" === e.inc ? !!a.secured : tier <= INC_MAX[e.inc];
 }
 function E(e, a) {
  return !!e.held.includes(a.id) || "paused" !== a.status && incOk(e, a) && ("gated" === a.status ? !!e.gates[a.gate] : !(e.feeCap && (a.fee || 0) > e.feeCap));
 }
 const U = e => e.slice().sort(((e, a) => e - a)), k = e => U(e).map((e => CARDS[e]));
 function P(e, a, n, t) {
  a.length && t(a.slice());
  const i = (a, n, r) => {
   for (let o = a; o < e.length; o++) {
    const a = n.concat(e[o]);
    t(a), r > 1 && i(o + 1, a, r - 1);
   }
  };
  n > 0 && i(0, a, n);
 }
 function I(e) {
  let a = [];
  const n = e || 30;
  return {
   thr: -Infinity,
   add(e, t) {
    a.push({
     ids: e,
     net: t,
     n: e.length
    }), a.length > 3 * n && this.trim();
   },
   trim() {
    a.sort(((e, a) => a.net - e.net || e.n - a.n)), a = a.slice(0, n), a.length >= n && (this.thr = a[n - 1].net);
   },
   list() {
    return this.trim(), a;
   }
  };
 }
 function R(e, a, n, t, i) {
  const r = e.slice().sort(((e, n) => a[n] - a[e])), o = () => {
   let e = Infinity;
   for (const a of t) e = Math.min(e, a.thr);
   return e;
  }, s = (e, n, t, l) => {
   for (let c = e; c < r.length; c++) {
    const e = a[r[c]];
    if (1.02 * (t + e * l) + 500 < o()) break;
    const p = n.concat(r[c]);
    i(U(p)), l > 1 && s(c + 1, p, t + e, l - 1);
   }
  };
  n > 0 && s(0, [], 0, n);
 }
 const T_rules = (c, cat) => s(c, cat), T_ok = (a, r, cat) => p(a, r, cat), T_val = (a, c, r) => d(a, c, r);
 function T_prune(a, cand, alone, held, spend) {
  // keep the cards that can matter: the strongest alone, the best few for each spend, and every held card
  if (cand.length <= 46) return cand;
  const keep = new Set(held.filter((x => cand.includes(x))));
  cand.slice().sort(((x, y) => alone[y] - alone[x])).slice(0, 34).forEach((x => keep.add(x)));
  e.forEach(((cat, ci) => {
   if (!(spend[ci] > 0)) return;
   const sc = [];
   cand.forEach((x => {
    let b = 0;
    T_rules(CARDS[x], cat).forEach((r => {
     if (!T_ok(a, r, cat)) return;
     const v = T_val(a, CARDS[x], r);
     v > b && (b = v);
    })), b > 0 && sc.push([ x, b ]);
   })), sc.sort(((x, y) => y[1] - x[1])).slice(0, 6).forEach((x => keep.add(x[0])));
  }));
  return cand.filter((x => keep.has(x)));
 }
 function T(a, i) {
  i = i || m(a);
  const r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = [ ...new Set(a.held.map((e => t[e])).filter((e => void 0 !== e))) ], l = Math.max(1, Math.min(6, a.max || 5));
  let s = CARDS.map(((e, a) => a)).filter((e => E(a, CARDS[e])));
  const c = (e, n) => B(a, i, e, r, !1, n ?? 1).net, p = e => (e.forEach((e => {
   e.net = B(a, i, e.ids, r, !1, 4, !0).net;
  })), e.sort(((e, a) => a.net - e.net || e.n - a.n)), e.slice(0, 12).forEach((e => {
   e.net = Math.max(e.net, B(a, i, e.ids, r, !1, 4, !0, !0).net);
  })), e.sort(((e, a) => a.net - e.net || e.n - a.n)), e), d = e => {
   const a = {}, n = e.add.bind(e), t = e.list.bind(e);
   return e.add = (e, t) => {
    n(e, t), (a[e.length] = a[e.length] || I(8)).add(e, t);
   }, e.list = () => {
    const e = new Set, n = [];
    return t().concat(...Object.values(a).map((e => e.list()))).forEach((a => {
     const t = U(a.ids).join(",");
     e.has(t) || (e.add(t), n.push(a));
    })), n;
   }, e;
  }, h = d(I(60)), u = new Float64Array(n);
  if (s.forEach((e => {
   u[e] = Math.max(0, B(a, i, [ e ], r, !1, 1).net);
  })), s = T_prune(a, s, u, o, r), l <= 3 || s.length <= 14) R(s, u, l, [ h ], (e => h.add(e, c(e)))); else {
   const e = I(120);
   R(s, u, 3, [ h, e ], (a => {
    const n = c(a, 0);
    h.add(a, n), 3 === a.length && e.add(a, n);
   }));
   const a = new Set;
   let n = e;
   for (let e = 4; e <= l; e++) {
    const t = I(e < l ? 120 : 1);
    n.list().forEach((({ids: n, net: i}) => s.forEach((r => {
     if (n.includes(r)) return;
     if (1.05 * (Math.max(0, i) + u[r]) + 1e3 < h.thr) return;
     const o = U(n.concat(r)), s = o.join(",");
     if (a.has(s)) return;
     a.add(s);
     const p = c(o);
     h.add(o, p), e < l && t.add(o, p);
    })))), n = t;
   }
  }
  const A = d(I(40));
  if (o.length) if (o.length <= l) {
   const e = s.filter((e => !o.includes(e))), a = l - o.length;
   if (a <= 2) P(e, o, a, (e => A.add(e, c(e)))); else {
    let n = I(120);
    P(e, o, 2, (e => {
     const a = c(e);
     A.add(e, a), e.length === o.length + 2 && n.add(e, a);
    }));
    const t = new Set;
    for (let i = 3; i <= a; i++) {
     const a = I(120);
     n.list().forEach((({ids: n}) => e.forEach((e => {
      if (n.includes(e)) return;
      const i = U(n.concat(e)), r = i.join(",");
      if (t.has(r)) return;
      t.add(r);
      const o = c(i);
      A.add(i, o), a.add(i, o);
     })))), n = a;
    }
   }
  } else P(o, [], l, (e => A.add(e, c(e))));
  const S = p(function(e) {
   const a = new Set;
   return e.filter((e => {
    const n = U(e.ids).join(",");
    return !a.has(n) && (a.add(n), !0);
   }));
  }(h.list().concat(o.length ? A.list() : []))), f = o.length ? p(A.list()) : S, g = e => e.map((e => ({
   ids: e.ids.slice(),
   net: e.net,
   n: e.n
  })));
  return {
   sList: g(S),
   aList: g(f)
  };
 }
 function M(a, n, i) {
  i = i || m(a);
  const r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = [ ...new Set(a.held.map((e => t[e])).filter((e => void 0 !== e))) ], s = n.sList, l = n.aList, c = "around" === a.mode && o.length ? l : s, p = c[0], d = O(a, i, p.ids, r), h = o.length ? O(a, i, o, r) : null, u = s[0], A = [];
  for (const e of c.slice(1)) {
   if (A.length >= 3) break;
   const a = U(e.ids).join(",");
   if (a === d.key || A.some((e => e.key === a))) continue;
   const n = a => e.ids.length > a.ids.length && a.ids.every((a => e.ids.includes(a))) && e.net <= a.net + 1;
   n(p) || A.some(n) || A.push({
    ids: U(e.ids),
    key: a,
    net: e.net,
    cards: k(e.ids)
   });
  }
  return {
   M: i,
   spend: r,
   best: d,
   current: h,
   alts: A,
   scratchBest: {
    ids: U(u.ids),
    key: U(u.ids).join(","),
    net: u.net,
    cards: k(u.ids)
   },
   heldIdx: o,
   cfg: a
  };
 }
 function O(a, n, t, i) {
  t = U(t);
  const r = B(a, n, t, i, !0, 4, !0, !0);
  r.per.forEach((e => {
   const o = t.filter((a => a !== e.ci));
   e.marg = o.length ? r.net - B(a, n, o, i, !1, 4, !0).net : r.net;
  }));
  const o = {};
  r.per.forEach((e => {
   o[e.ci] = e.lowShare;
  }));
  const s = e.map((() => [])), c = {};
  r.A.out.forEach((({tr: e, amt: a}) => {
   let n = e.val - e.bonus - (2 === r.scen && e.tier ? e.tierD : 0);
   e.tier && (n += e.tierD * (1 - (o[e.ci] ?? 1))), e.t.prog && e.c.progressiveCashback && r.A.progS[e.ci] > 0 && (n = l(e.c, r.A.progS[e.ci]) / r.A.progS[e.ci]), 
   s[e.cat].push({
    ci: e.ci,
    c: e.c,
    t: e.t,
    amt: a,
    val: n
   }), c[e.ci] = c[e.ci] || {}, c[e.ci][e.catId] = (c[e.ci][e.catId] || 0) + a * n * 12;
  }));
  const p = r.per.slice().sort(((e, a) => a.yrSpend - e.yrSpend));
  p.forEach(((e, a) => {
   e.slot = a + 1, e.valByCat = c[e.ci] || {}, e.role = function(e, a) {
    const n = Object.entries(e.valByCat).sort(((e, a) => a[1] - e[1])), t = n.reduce(((e, a) => e + a[1]), 0) || 1, i = n.filter((e => e[1] / t >= .15)).slice(0, 3).map((e => e[0])), r = i.map((e => CATS.find((a => a.id === e)).name.split(",")[0]));
    let o = 0 === a ? "Anchor" : D[i[0]] || "Specialist";
    0 === a && i[0] && [ "flights", "hotels" ].includes(i[0]) && (o = "Anchor");
    return {
     role: o,
     names: r,
     tops: i
    };
   }(e, a);
  }));
  const d = e.map(((e, a) => {
   const n = s[a], t = i[a], o = n.reduce(((e, a) => e + a.amt * a.val), 0);
   return {
    id: e,
    spend: t,
    list: n,
    rem: r.A.rem[a],
    value: 12 * o,
    rate: t > 0 ? o / t : 0
   };
  }));
  return {
   ids: t,
   key: t.join(","),
   net: r.net,
   per: p,
   cats: d,
   scen: r.scen,
   cards: k(t)
  };
 }
 const D = {
  flights: "Travel portal",
  hotels: "Travel portal",
  rail: "Rail",
  intl: "Forex",
  amazon: "Shopping",
  flipkart: "Shopping",
  online: "Shopping",
  electronics: "Big-ticket",
  swiggy: "Food",
  zomato: "Food",
  dining: "Dining",
  grocery: "Groceries",
  utilities: "Bills",
  telecom: "Bills",
  insurance: "Insurance",
  education: "Education",
  fuel: "Fuel",
  upi: "UPI",
  offline: "Base spend",
  govt: "Tax and GST"
 };
 function F(a, n) {
  const i = n || m(a), r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = new Map, s = new Map, l = e => U([ ...new Set(e.map((e => t[e])).filter((e => void 0 !== e))) ]), c = e => {
   const n = l(e);
   if (!n.length) return 0;
   const t = n.join(",");
   return o.has(t) || o.set(t, B(a, i, n, r, !1, 4, !0).net), o.get(t);
  };
  return c.fast = e => {
   const n = l(e);
   if (!n.length) return 0;
   const t = n.join(",");
   return o.has(t) ? o.get(t) : (s.has(t) || s.set(t, B(a, i, n, r, !1, 1, !1).net), 
   s.get(t));
  }, c;
 }
 function L(a, n, c) {
  const h = [], u = new Map, A = {};
  for (const i of e) {
   const e = Math.max(0, +a.spend[i] || 0), r = n[i];
   if (!e || !r || void 0 === t[r]) continue;
   const l = CARDS[t[r]];
   s(l, i).forEach(((n, t) => {
    if (!p(a, n, i)) return;
    const r = d(a, l, n);
    if (!(r > 0 || n.tier && l.tier)) return void (A[i] = Math.max(A[i] ?? -Infinity, r));
    const s = [];
    if (n.p) for (const e in n.p) {
     const t = l.pools[e].shared || l.id + ":" + e;
     u.has(t) || u.set(t, c && c.has(t) ? 0 : a.oneOff && null != l.pools[e].oneOffCap ? l.pools[e].oneOffCap : l.pools[e].cap), 
     s.push([ t, n.p[e] / 100 ]);
    }
    if (n.cap) {
     const e = l.id + ":" + i + ":" + t;
     u.has(e) || u.set(e, n.cap), s.push([ e, 1 ]);
    }
    if (n.sh && !a.merchant) {
     const a = l.id + ":" + i + ":SH" + t;
     u.has(a) || u.set(a, n.sh * e), s.push([ a, 1 ]);
    }
    if (l.cycleCap && o(a, n) > 0) {
     const e = l.id + ":CYC";
     u.has(e) || u.set(e, l.cycleCap), s.push([ e, o(a, n) / 100 ]);
    }
    h.push({
     cat: i,
     c: l,
     t: n,
     v: r,
     P: s,
     r: o(a, n)
    });
   }));
  }
  h.sort(((e, a) => a.v - e.v));
  const m = {}, S = {};
  for (const t of e) {
   const e = Math.max(0, +a.spend[t] || 0);
   m[t] = e, S[t] = {
    cat: t,
    card: n[t] || null,
    amt: e,
    pts: 0,
    val: 0,
    lines: [],
    rem: e
   };
  }
  for (const e of h) {
   let a = m[e.cat];
   if (!(a < 1)) {
    for (const [n, t] of e.P) {
     const e = u.get(n) / t;
     e < a && (a = e);
    }
    if (a >= 1) {
     m[e.cat] -= a;
     for (const [n, t] of e.P) u.set(n, u.get(n) - a * t);
     S[e.cat].lines.push({
      t: e.t,
      c: e.c,
      amt: a,
      pts: a * e.r / 100,
      val: a * e.v
     });
    }
   }
  }
  const f = {};
  for (const a of e) S[a].lines.forEach((e => {
   (f[e.c.id] = f[e.c.id] || []).push(e);
  }));
  for (const e in f) {
   const n = CARDS[t[e]], s = f[e], c = i(a, n);
   if (n.tier) {
    const e = s.filter((e => e.t.tier)), a = e.reduce(((e, a) => e + a.amt), 0);
    if (a > n.tier.at) {
     const t = 1 - n.tier.at / a;
     e.forEach((e => {
      const a = e.amt * t * (n.tier.hi - n.tier.lo) / 100;
      e.pts += a, e.val += a * c, e.hi = t;
     }));
    }
   }
   a.oneOff && s.forEach((e => {
    if (!e.t.round) return;
    const n = Math.floor((e.amt + 1e-9) / e.t.round) * e.t.round * o(a, e.t) / 100;
    e.val -= (e.pts - n) * c, e.pts = n;
   }));
   const p = r(n);
   if (p && p.b < c) {
    const e = s.reduce(((e, a) => e + a.pts), 0), a = p.cap / 12;
    if (e > a) {
     const n = (e - a) * (c - p.b) / e;
     s.forEach((e => {
      e.val -= e.pts * n, e.xa = !0;
     }));
    }
   }
   if (n.progressiveCashback) {
    const e = s.filter((e => e.t.prog && "online" === e.t.prog)), a = e.reduce(((e, a) => e + a.amt), 0);
    if (a > 0) {
     const t = l(n, a);
     e.forEach((e => {
      e.pts = t * e.amt / a, e.val = e.pts, e.r = t / a * 100;
     }));
    }
   }
  }
  if (!a.oneOff) {
   const i = new Set(c || []);
   for (const a in f) {
    const r = CARDS[t[a]];
    if (!r.poolMin) continue;
    const o = e => s(r, e).some((e => e.noMin)), l = f[a].reduce(((e, a) => e + (a.t.noMin || o(a.cat || "") ? 0 : a.amt)), 0) + e.reduce(((e, t) => e + (n[t] !== a || o(t) ? 0 : m[t])), 0);
    for (const e in r.poolMin) {
     const a = r.pools[e].shared || r.id + ":" + e;
     l < r.poolMin[e] - .005 && !i.has(a) && i.add(a);
    }
   }
   if (i.size > (c ? c.size : 0)) return L(a, n, i);
  }
  let g = 0;
  for (const a of e) {
   const e = S[a];
   e.lines.forEach((a => {
    e.pts += a.pts, e.val += a.val;
   })), e.rem = m[a], e.rate = e.amt > 0 ? e.val / e.amt : 0, void 0 === A[a] || e.lines.length || (e.loss = A[a]), 
   g += e.val;
  }
  return {
   by: S,
   total: g
  };
 }
 function G(e, a, n) {
  return L(e, {
   [a]: n
  }).by[a];
 }
 return {
  optimise: function(e) {
   const a = m(e);
   return M(e, T(e, a), a);
  },
  search: T,
  assemble: M,
  stack: function(a, n, i) {
   const r = i || m(a), o = e.map((e => Math.max(0, +a.spend[e] || 0))), s = U([ ...new Set(n.map((e => t[e])).filter((e => void 0 !== e))) ]);
   return s.length ? O(a, r, s, o) : null;
  },
  ladder: function(e, a, n) {
   const r = [];
   return n.forEach((n => {
    const o = CARDS[t[n]];
    s(o, a).forEach((n => {
     if (!p(e, n, a)) return;
     const t = d(e, o, n);
     let s = null;
     n.tier && o.tier && (s = t + (o.tier.hi - o.tier.lo) * i(e, o) / 100), (t > 0 || s && s > 0) && r.push({
      c: o,
      t: n,
      val: t,
      hi: s
     });
    }));
   })), r.sort(((e, a) => a.val - e.val)), r;
  },
  market: function(e, a, n) {
   const t = [];
   return CARDS.forEach((n => {
    let r = null;
    s(n, a).forEach((t => {
     if (!p(e, t, a)) return;
     let o = d(e, n, t);
     t.tier && n.tier && (o += (n.tier.hi - n.tier.lo) * i(e, n) / 100), (!r || o > r.val) && (r = {
      c: n,
      t: t,
      val: o
     });
    })), r && r.val > 0 && t.push(r);
   })), t.sort(((e, a) => a.val - e.val)), t.slice(0, n || 3);
  },
  scoreCards: function(e, a) {
   return F(e)(a);
  },
  scorer: F,
  protect: function(a, i, r, o, s) {
   const l = t[r], c = U(i);
   if (void 0 === l || !c.includes(l)) return null;
   const p = s || m(a), d = e.map((e => Math.max(0, +a.spend[e] || 0))), h = c.some((e => CARDS[e].tier)) ? [ [ p.T1, 1 ], [ p.T2, 2 ] ] : [ [ p.T1, 1 ] ], u = new Uint8Array(n);
   c.forEach((e => {
    u[e] = 1;
   }));
   const A = e => {
    let n = null;
    for (const [t, i] of h) {
     const r = f(p, t, u, d, !0, null, e ? a => a.ci === l ? e : 0 : null), s = v(a, r, c, i);
     s.have = 12 * r.cs[l];
     const h = s.have >= o - 12, A = n && n.have >= o - 12;
     (!n || h && !A || h === A && (h ? s.net > n.net : s.have > n.have)) && (n = s);
    }
    return n;
   }, S = A(0);
   if (S.have >= o - 12) return {
    ok: !0,
    have: S.have,
    target: o
   };
   const g = e => {
    const a = {};
    return e.out.forEach((({tr: e, amt: n}) => {
     e.ci === l && (a[e.catId] = (a[e.catId] || 0) + n);
    })), a;
   }, b = g(S.A), y = e => Object.keys(e).map((a => ({
    cat: a,
    amt: e[a] - (b[a] || 0)
   }))).filter((e => e.amt >= 500)).sort(((e, a) => a.amt - e.amt)), C = A(1);
   if (C.have < o - 12) return {
    ok: !1,
    have: S.have,
    target: o,
    feasible: !1,
    newHave: C.have,
    net: C.net,
    cost: Math.max(0, S.net - C.net),
    moves: y(g(C.A))
   };
   let w = 0, N = 1, B = S, E = C;
   for (let e = 0; e < 18; e++) {
    const e = (w + N) / 2, a = A(e);
    a.have >= o - 12 ? (N = e, E = a) : (w = e, B = a);
   }
   const k = E.have - B.have, P = k > 0 ? Math.min(1, Math.max(0, (o - B.have) / k)) : 1, I = e => {
    const a = e.per.find((e => e.ci === l));
    return a ? a.ms.value + a.renew - a.fee : 0;
   }, R = I(E) - I(B), T = B.net + P * (E.net - R - B.net) + R, M = g(B.A), O = g(E.A), D = {};
   return new Set([ ...Object.keys(M), ...Object.keys(O) ]).forEach((e => {
    D[e] = (M[e] || 0) + P * ((O[e] || 0) - (M[e] || 0));
   })), {
    ok: !1,
    have: S.have,
    target: o,
    feasible: !0,
    newHave: o,
    net: T,
    cost: Math.max(0, S.net - T),
    moves: y(D)
   };
  },
  pvOf: i,
  trancheVal: d,
  ruleEligible: p,
  rulesFor: s,
  feeCalc: g,
  msHull: A,
  CAT_IDS: e,
  IDX: t,
  eligible: E,
  fit: profFit,
  hasProf: hasProf,
  ELIG: ELIG,
  CITY_BANKS: CITY_BANKS,
  CITY_OPTS: CITY_OPTS,
  lakh: lakh,
  spendPlan: L,
  catValue: G,
  bestSel: function(a, n, t) {
   const i = Object.assign({}, t || {}), r = e.filter((e => (+a.spend[e] || 0) > 0 && !(t && t[e])));
   r.forEach((e => {
    let t = null, r = -1;
    n.forEach((n => {
     const i = G(a, e, n).val;
     i > r + 1e-9 && (r = i, t = n);
    })), i[e] = t;
   }));
   for (let e = 0; e < 2; e++) {
    let e = !1;
    if (r.forEach((t => {
     let r = i[t], o = L(a, i).total;
     n.forEach((e => {
      if (e === i[t]) return;
      const n = L(a, Object.assign({}, i, {
       [t]: e
      })).total;
      n > o + .5 && (o = n, r = e);
     })), r !== i[t] && (i[t] = r, e = !0);
    })), !e) break;
   }
   return i;
  }
 };
})();
