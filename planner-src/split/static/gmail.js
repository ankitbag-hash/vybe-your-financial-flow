/* VybeMoney card planner: card statement emails read from Gmail, in this browser (18 Dec, Ankit chose this route).
   Loaded only when someone taps "Read from Gmail". It talks to Google only:
     accounts.google.com   sign-in and consent (a full-page visit, no pop-up)
     gmail.googleapis.com  read-only search and read of card issuers' statement and payment emails
     oauth2.googleapis.com hands the access back as soon as the read ends
   Nothing in this file sends anything to VybeMoney; the planner keeps the result in this browser only.
   18 Dec (.8, Ankit: "it should be accurate", time is fine): every matching email is read (Gmail is paged through, up to 600),
   tables are read the way a person reads them (label, then the value beside or below it), other dates and amounts in the same
   tables (statement date, credit limit, previous balance…) are recognised so they are never taken for the due figures, each
   figure is checked (minimum not above the total, due date soon after the statement) and kept with the words it was read from. */
(function () {
  "use strict";
  var BANKS = [["HDFC", /hdfcbank/i], ["SBI", /sbicard/i], ["ICICI", /icicibank/i], ["Axis", /axisbank|axis\.bank/i], ["HSBC", /hsbc/i],
    ["Amex", /americanexpress|aexp/i], ["IDFC FIRST", /idfcfirst/i], ["IndusInd", /indusind/i], ["Kotak", /kotak/i], ["RBL", /rblbank|rbl\.bank/i],
    ["YES", /yesbank|yes\.bank/i], ["Standard Chartered", /standardchartered|[@.]sc\.com/i], ["AU", /aubank|au\.bank/i],
    ["BOBCARD", /bobcard|bobfinancial/i], ["Federal", /federalbank|federal\.bank|scapia/i], ["Kiwi", /gokiwi/i], ["OneCard", /getonecard|onecard/i],
    ["Equitas", /equitas/i], ["CSB", /csb\.co\.in/i]];
  var FROM = "hdfcbank OR sbicard OR icicibank OR axisbank OR axis.bank.in OR hsbc OR americanexpress OR aexp OR idfcfirstbank OR indusind OR kotak OR " +
    "rblbank OR yesbank OR sc.com OR aubank OR bobcard OR bobfinancial OR federalbank OR scapia OR gokiwi OR getonecard OR equitas OR csb.co.in";
  var Q = "from:(" + FROM + ") (subject:(statement OR due OR dues OR payment OR received OR bill OR summary OR outstanding OR reminder) OR \"amount due\" OR \"total due\" OR \"minimum due\") newer_than:120d";
  var MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  var MAX = 600;
  var NUM = "((?:\\d{1,3}(?:,\\d{2,3})+|\\d+)(?:\\.\\d{1,2})?)";
  var MN = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

  function rnd() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rq1(tok, path) {
    var ac = typeof AbortController === "function" ? new AbortController() : null, tm = ac && setTimeout(function () { ac.abort(); }, 25000);
    return fetch("https://gmail.googleapis.com/gmail/v1/users/me/" + path, { headers: { Authorization: "Bearer " + tok }, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: ac ? ac.signal : undefined })
      .then(function (r) {
        tm && clearTimeout(tm);
        if (r.status === 401 || r.status === 403) { var e = new Error("auth"); e.auth = 1; throw e; }
        if (!r.ok) { var e2 = new Error("http " + r.status); e2.retry = r.status === 429 || r.status >= 500; throw e2; }
        return r.json();
      }, function (e) { tm && clearTimeout(tm); var e3 = new Error("net"); e3.retry = 1; throw e3; });
  }
  // Each request is tried up to three times (network drops, Gmail's rate limit) before it counts as unread.
  function rq(tok, path) {
    return rq1(tok, path).catch(function (e) {
      if (e.auth || !e.retry) throw e;
      return wait(1500).then(function () { return rq1(tok, path); }).catch(function (e2) {
        if (e2.auth || !e2.retry) throw e2;
        return wait(4000).then(function () { return rq1(tok, path); });
      });
    });
  }
  function b64(s) {
    s = (s || "").replace(/-/g, "+").replace(/_/g, "/");
    try { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder("utf-8").decode(u); } catch (e) { return ""; }
  }
  function walk(p, out) {
    if (!p) return;
    if (p.body && p.body.data && /^text\/(plain|html)/i.test(p.mimeType || "")) out.push([String(p.mimeType).toLowerCase(), b64(p.body.data)]);
    (p.parts || []).forEach(function (q) { walk(q, out); });
  }
  function norm(s) { return String(s || "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim(); }
  // The email's words, and its HTML as an inert document: no scripts run and no images or trackers load.
  function bodyOf(msg) {
    var parts = []; walk(msg.payload, parts);
    var plain = parts.filter(function (x) { return x[0].indexOf("text/plain") === 0; }).map(function (x) { return x[1]; }).join(" ");
    var html = parts.filter(function (x) { return x[0].indexOf("text/html") === 0; }).map(function (x) { return x[1]; }).join(" "), t = plain, doc = null;
    if (html) try {
      doc = new DOMParser().parseFromString(html.slice(0, 400000), "text/html");
      doc.querySelectorAll("style,script,head,title").forEach(function (n) { n.remove(); });
      var d2 = doc.cloneNode(true);
      d2.querySelectorAll("td,th,p,div,br,tr,li,span,h1,h2,h3,h4,b,strong").forEach(function (n) { n.append(" "); });
      t = (d2.body ? d2.body.textContent : "") + " " + plain;
    } catch (e) { doc = null; }
    return { text: norm(t).slice(0, 60000), doc: doc };
  }
  function hdr(msg, n) { var h = ((msg.payload || {}).headers || []).find(function (x) { return String(x.name).toLowerCase() === n; }); return h ? String(h.value) : ""; }
  function iso(y, m, d) {
    y = +y; m = +m; d = +d; if (y < 100) y += 2000;
    if (!(y > 2000 && y < 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
    return y + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  var DATES = [
    [new RegExp("\\b(\\d{1,2})[\\/\\-. ](\\d{1,2})[\\/\\-. ](\\d{4}|\\d{2})\\b"), function (m) { return iso(m[3], m[2], m[1]); }],
    [new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?[\\/\\-. ]?(" + MN + ")[\\/\\-., ]*(\\d{4}|\\d{2})\\b", "i"), function (m) { return iso(m[3], MON[m[2].slice(0, 3).toLowerCase()], m[1]); }],
    [new RegExp("\\b(" + MN + ")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b", "i"), function (m) { return iso(m[3], MON[m[1].slice(0, 3).toLowerCase()], m[2]); }]
  ];
  function firstDate(s) {
    var best = null;
    DATES.forEach(function (D) { var m = D[0].exec(s); if (m && (!best || m.index < best.i)) { var v = D[1](m); v && (best = { i: m.index, v: v, raw: m[0] }); } });
    return best;
  }
  var AMT_CELL = new RegExp("^[^0-9a-z]*(?:rs\\.?|inr|₹)?\\s*" + NUM + "\\s*(cr\\b|dr\\b)?", "i");
  function amtIn(s) { var m = AMT_CELL.exec(s); return m ? { v: /^cr/i.test(m[2] || "") ? 0 : +m[1].replace(/,/g, ""), raw: m[0].replace(/^[^0-9a-z₹]+/i, "").trim() } : null; }

  // Labels. The first three are the figures wanted. The rest are other figures that sit in the same tables and lines
  // (statement date, credit limit, previous balance…): recognising them means their values are never taken for the due figures.
  // The last group is only used inside tables, because words like "purchases" or "late fee" also turn up in ordinary sentences.
  var LABELS = [
    ["min", "amt", "min(?:imum)?\\.?\\s*(?:amount|amt\\.?)?\\s*(?:due|payable)|minimum\\s+payment(?:\\s+due)?", 1],
    ["total", "amt", "total\\s+(?:amount\\s+|payment\\s+)?(?:due|dues|payable|outstanding)|total\\s+dues|statement\\s+balance|closing\\s+balance|amount\\s+payable|current\\s+outstanding|net\\s+outstanding", 1],
    ["due", "date", "(?:payment\\s+)?due\\s+(?:date|by|on)|pay(?:ment)?\\s+by", 1],
    ["sdate", "date", "(?:statement|bill(?:ing)?)\\s+(?:generation\\s+)?date|statement\\s+(?:generated|dated)\\s+on", 1],
    ["period", "date2", "(?:statement|billing)\\s+(?:period|cycle)", 1],
    ["other", "amt", "(?:available\\s+)?(?:credit|cash)\\s+limit|available\\s+(?:credit|limit)|opening\\s+balance|previous\\s+(?:balance|statement\\s+(?:balance|dues))|payments?\\s*(?:\\/|and|&)\\s*credits?", 1],
    ["other", "amt", "purchases?(?:\\s*(?:\\/|and|&)\\s*(?:debits?|other\\s+charges))?|finance\\s+charges?|(?:late|annual|renewal)\\s+fee|fees?\\s*(?:\\/|and|&)\\s*charges|reward\\s+points?|cash\\s*back\\s+earned", 0]
  ];
  var LABEL_RE = LABELS.map(function (L) { return [L[0], L[1], new RegExp("^[^a-z0-9]*(?:" + L[2] + ")\\b", "i")]; });
  function isLabel(s) { return LABEL_RE.some(function (X) { return X[2].test(s); }); }

  // Tables, read as a person reads them: a label cell, then its value in the same cell, in the next cells of the row,
  // or in the same column of the next row.
  function cellsOf(tr) { return Array.prototype.filter.call(tr.children, function (c) { return /^(TD|TH)$/.test(c.tagName); }); }
  function colOf(cell) { var n = 0, c = cell.previousElementSibling; while (c) { if (/^(TD|TH)$/.test(c.tagName)) n += Math.max(1, +c.getAttribute("colspan") || 1); c = c.previousElementSibling; } return n; }
  function atCol(tr, col) { var n = 0, cs = cellsOf(tr); for (var i = 0; i < cs.length; i++) { var w = Math.max(1, +cs[i].getAttribute("colspan") || 1); if (col >= n && col < n + w) return cs[i]; n += w; } return null; }
  function valOf(kind, s) { if (kind === "amt") return amtIn(s); var d = firstDate(s); return d ? { v: d.v, raw: d.raw } : null; }
  function tableFields(doc) {
    var out = {}, ev = {};
    if (!doc) return { f: out, ev: ev };
    var cells = Array.prototype.filter.call(doc.querySelectorAll("td,th"), function (c) { return !c.querySelector("td,th"); }).slice(0, 4000);
    cells.forEach(function (c) {
      var t = norm(c.textContent);
      if (!t || t.length > 90) return;
      for (var i = 0; i < LABEL_RE.length; i++) {
        var L = LABEL_RE[i], m = L[2].exec(t);
        if (!m) continue;
        var f = L[0], kind = L[1] === "date2" ? "date" : L[1];
        if (f !== "min" && f !== "total" && f !== "due") return;
        if (out[f] != null) return;
        var rest = t.slice(m[0].length).replace(/^[\s:\-–=]+/, ""), v = rest ? valOf(kind, rest) : null;
        for (var n = c.nextElementSibling, k = 0; !v && n && k < 3; n = n.nextElementSibling, k++) {
          var tn = norm(n.textContent);
          if (!tn) continue;
          if (isLabel(tn)) break;
          v = valOf(kind, tn); break;
        }
        if (!v) {
          var tr = c.closest("tr"), col = colOf(c), nr = tr && tr.nextElementSibling;
          while (nr && !cellsOf(nr).length) nr = nr.nextElementSibling;
          var below = nr && atCol(nr, col), tb = below && norm(below.textContent);
          if (tb && !isLabel(tb)) v = valOf(kind, tb);
        }
        if (v) { out[f] = v.v; ev[f] = norm(m[0]) + " → " + v.raw; }
        return;
      }
    });
    return { f: out, ev: ev };
  }
  // Running text (plain-text emails, or labels outside tables): labels and values in the order they appear. A value right
  // after a single label belongs to it ("Total Amount Due: Rs 1,234"); after a row of labels, values fill them in order
  // ("Statement Date  Due Date  Total Due  Minimum Due  10/12  05/01  Rs 1,234  Rs 62").
  var TL = LABELS.filter(function (L) { return L[3]; }), NL = TL.length;
  var TOK = new RegExp(TL.map(function (L) { return "(" + L[2] + ")"; }).concat([
    "\\b(\\d{1,2})[\\/\\-. ](\\d{1,2})[\\/\\-. ](\\d{4}|\\d{2})\\b",
    "\\b(\\d{1,2})(?:st|nd|rd|th)?[\\/\\-. ]?(" + MN + ")[\\/\\-., ]*(\\d{4}|\\d{2})\\b",
    "\\b(" + MN + ")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b",
    "(?:rs\\.?|inr|₹)\\s*" + NUM + "(\\s*cr\\b)?",
    "\\b((?:\\d{1,3}(?:,\\d{2,3})+)(?:\\.\\d{1,2})?|\\d+\\.\\d{2})\\b(\\s*cr\\b)?"
  ]).join("|"), "gi");
  function fields(t) {
    var out = {}, ev = {}, q = [], run = 0, last = null, m; TOK.lastIndex = 0;
    while ((m = TOK.exec(t))) {
      var at = m.index, li = -1;
      for (var i = 0; i < NL; i++) if (m[i + 1]) { li = i; break; }
      if (li >= 0) { var L = TL[li]; last = { f: L[0], k: L[1] === "amt" ? "amt" : "date", n: L[1] === "date2" ? 2 : 1, at: at, end: at + m[0].length, lab: m[0] }; q.push(last); run++; continue; }
      var g = NL + 1, kind, v, raw = m[0];
      if (m[g]) { kind = "date"; v = iso(m[g + 2], m[g + 1], m[g]); }
      else if (m[g + 3]) { kind = "date"; v = iso(m[g + 5], MON[m[g + 4].slice(0, 3).toLowerCase()], m[g + 3]); }
      else if (m[g + 6]) { kind = "date"; v = iso(m[g + 8], MON[m[g + 6].slice(0, 3).toLowerCase()], m[g + 7]); }
      else if (m[g + 9]) { kind = "amt"; v = m[g + 10] ? 0 : +m[g + 9].replace(/,/g, ""); }
      else if (m[g + 11]) { kind = "amt"; v = m[g + 12] ? 0 : +m[g + 11].replace(/,/g, ""); }
      else continue;
      q = q.filter(function (x) { return at - x.at < 300; });
      var j = run === 1 && last && last.k === kind && at - last.end < 40 && q.indexOf(last) >= 0 ? q.indexOf(last) : q.findIndex(function (x) { return x.k === kind; });
      run = 0;
      if (j < 0 || v == null) continue;
      var x = q[j];
      if (--x.n <= 0) q.splice(j, 1);
      if ((x.f === "min" || x.f === "total" || x.f === "due") && out[x.f] == null) { out[x.f] = v; ev[x.f] = norm(x.lab) + " → " + norm(raw); }
    }
    return { f: out, ev: ev };
  }
  // 18 Dec (.7): every pattern here runs in time proportional to the text (a nested repeat once froze the page on a line of asterisks).
  function last4(t) {
    var m = /ending\s+(?:in\s+|with\s+)?(?:no\.?\s*)?[x*•]{0,16}\s?(\d{4})(?!\d)/i.exec(t) || /card\s+(?:no\.?|number)\s*[:\-]?\s*\d{4,6}[x*•]{2,12}(\d{4})(?!\d)/i.exec(t) || /[x*•]{2}[x*•\s-]{0,24}?(\d{4})(?!\d)/i.exec(t);
    return m ? m[1] : "";
  }
  var PAY = [
    new RegExp("(?:payment|amount)\\s+of\\s+(?:rs\\.?|inr|₹)\\s*" + NUM + "\\s+(?:has\\s+been\\s+|was\\s+|is\\s+)?(?:successfully\\s+)?(?:received|credited|processed)", "i"),
    new RegExp("(?:received|credited)\\s+(?:your\\s+|a\\s+)?payment\\s+of\\s+(?:rs\\.?|inr|₹)\\s*" + NUM, "i"),
    new RegExp("payment\\s+(?:received|credited)[^0-9₹]{0,30}(?:rs\\.?|inr|₹)\\s*" + NUM, "i")
  ];
  function days(a, b) { return (Date.parse(a + "T00:00:00Z") - Date.parse(b + "T00:00:00Z")) / 864e5; }
  function parse(msg) {
    var from = hdr(msg, "from"), subj = norm(hdr(msg, "subject")).slice(0, 160), bank = (BANKS.find(function (b) { return b[1].test(from); }) || [])[0];
    if (!bank) return null;
    var B = bodyOf(msg), t = subj + " . " + B.text, d = new Date(+msg.internalDate || Date.now()), date = iso(d.getFullYear(), d.getMonth() + 1, d.getDate());
    if (!/credit\s*card|card\s+(?:ending|no|number|account|statement)|[x*•]{2}\s?\d{4}/i.test(t)) return null;
    var T = tableFields(B.doc), X = fields(t), f = {}, ev = {}, chk = [];
    ["total", "min", "due"].forEach(function (k) { if (T.f[k] != null) { f[k] = T.f[k]; ev[k] = T.ev[k]; } else if (X.f[k] != null) { f[k] = X.f[k]; ev[k] = X.ev[k]; } });
    // Checks: a figure that cannot be right is left out and the card marked "check this", rather than shown wrong.
    if (f.min != null && f.total != null && f.min > f.total + 1) { delete f.min; delete ev.min; chk.push("min"); }
    if (f.due && (days(f.due, date) < -10 || days(f.due, date) > 60)) { delete f.due; delete ev.due; chk.push("due"); }
    var l4 = last4(t), stmt = /statement/i.test(subj);
    if (f.total != null || (f.due && /statement|due|dues|reminder|outstanding/i.test(subj))) return { k: "st", src: stmt ? 2 : 1, bank: bank, l4: l4, date: date, ts: +msg.internalDate || 0, total: f.total, min: f.min, due: f.due || null, ev: ev, subj: subj, chk: chk };
    for (var i = 0; i < PAY.length; i++) { var m = PAY[i].exec(t); if (m) return { k: "pay", bank: bank, l4: l4, date: date, ts: +msg.internalDate || 0, amt: +m[1].replace(/,/g, "") }; }
    return stmt ? { k: "miss", bank: bank } : null;
  }
  function combine(list) {
    var groups = {}, pays = [], miss = 0;
    list.forEach(function (x) {
      if (!x) return;
      if (x.k === "miss") { miss++; return; }
      if (x.k === "pay") { pays.push(x); return; }
      (groups[x.bank + "|" + x.l4] = groups[x.bank + "|" + x.l4] || []).push(x);
    });
    var items = Object.keys(groups).map(function (key) {
      var g = groups[key].sort(function (a, b) { return b.ts - a.ts; });
      // The latest statement email is the base (a reminder only if no statement came, or if it is about a later bill);
      // other emails about the same due date fill any gap.
      var base = g.find(function (x) { return x.src === 2 && x.total != null; }) || g.find(function (x) { return x.total != null; }) || g[0];
      if (g[0].ts > base.ts + 20 * 864e5 && g[0].due && g[0].due !== base.due) base = g[0];
      var s = Object.assign({}, base, { ev: Object.assign({}, base.ev), chk: (base.chk || []).slice() });
      g.forEach(function (x) {
        if (x === base || !(x.due && s.due ? x.due === s.due : Math.abs(x.ts - base.ts) < 12 * 864e5)) return;
        ["total", "min", "due"].forEach(function (k) { if (s[k] == null && x[k] != null) { s[k] = x[k]; s.ev[k] = x.ev[k]; } });
      });
      return s;
    });
    pays.forEach(function (p) {
      var c = items.filter(function (s) { return s.bank === p.bank && (!p.l4 || !s.l4 || s.l4 === p.l4); });
      var s = c.length === 1 ? c[0] : c.find(function (s) { return s.l4 && s.l4 === p.l4; });
      if (!s || p.ts < s.ts) return;
      s.paidAmt = (s.paidAmt || 0) + p.amt; s.pd = !s.pd || p.date > s.pd ? p.date : s.pd;
    });
    return {
      items: items.map(function (s) {
        var o = { bank: s.bank, l4: s.l4, total: s.total, min: s.min, due: s.due, sd: s.date, subj: s.subj, ev: s.ev };
        s.chk && s.chk.length && (o.chk = s.chk);
        if (s.paidAmt) { if (s.total != null && s.paidAmt >= s.total - 1) o.paid = s.paidAmt; else o.part = s.paidAmt; o.pd = s.pd; }
        return o;
      }).sort(function (a, b) { return (a.due || "9") < (b.due || "9") ? -1 : 1; }),
      miss: miss
    };
  }
  function listAll(tok) {
    var ids = [];
    function page(pt) {
      return rq(tok, "messages?maxResults=100&q=" + encodeURIComponent(Q) + (pt ? "&pageToken=" + encodeURIComponent(pt) : "")).then(function (r) {
        (r.messages || []).forEach(function (m) { ids.indexOf(m.id) < 0 && ids.push(m.id); });
        return r.nextPageToken && ids.length < MAX ? page(r.nextPageToken) : ids.slice(0, MAX);
      });
    }
    return page("");
  }
  window.VMG = {
    // A full-page visit to Google's consent screen; Google sends the person back to gauth.html, which returns here.
    auth: function (cid) {
      var st = rnd();
      try { sessionStorage.setItem("vm_gstate", st); sessionStorage.setItem("vm_gret", location.pathname + location.search + "#track"); } catch (e) {}
      // An installed app on a phone opens Google in a separate in-app tab that has its own sessionStorage, so the state is
      // also kept in localStorage (shared with that tab) for up to 15 minutes. 18 Dec: Ankit's phone hit exactly this.
      try { localStorage.setItem("vm_gstate", JSON.stringify({ s: st, t: Date.now() })); } catch (e) {}
      location.assign("https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({
        client_id: cid, redirect_uri: location.origin + "/creditcardplanner/gauth.html", response_type: "token",
        scope: "https://www.googleapis.com/auth/gmail.readonly", state: st, include_granted_scopes: "false"
      }).toString());
    },
    // o.prog(done, total) for progress; o.save(state) after every few emails, so a read cut short (app closed, phone asleep)
    // continues where it stopped; o.resume is that saved state. The state holds Gmail message ids and the figures read, never email text.
    read: function (tok, o) {
      o = o || {};
      var start = o.resume && Array.isArray(o.resume.ids) ? Promise.resolve(o.resume) : listAll(tok).then(function (ids) { return { ids: ids, done: 0, recs: [], errs: 0 }; });
      return start.then(function (S) {
        function next() {
          try { o.prog && o.prog(S.done, S.ids.length); } catch (e) {}
          var batch = S.ids.slice(S.done, S.done + 6);
          if (!batch.length) return Promise.resolve();
          return Promise.all(batch.map(function (id) {
            return rq(tok, "messages/" + encodeURIComponent(id) + "?format=full").then(parse).catch(function (e) { if (e && e.auth) throw e; return { k: "err" }; });
          })).then(function (rs) {
            rs.forEach(function (r) { if (r && r.k === "err") S.errs++; else if (r) S.recs.push(r); });
            S.done += batch.length;
            try { o.save && o.save(S); } catch (e) {}
            return next();
          });
        }
        return next().then(function () { var c = combine(S.recs); c.n = S.ids.length; c.errs = S.errs; return c; });
      });
    },
    // Hand the access back to Google straight away, so nothing can read the inbox later with it.
    revoke: function (tok) {
      try { fetch("https://oauth2.googleapis.com/revoke", { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "token=" + encodeURIComponent(tok) }).catch(function () {}); } catch (e) {}
    },
    _t: { fields: function (t) { return fields(t).f; }, tables: function (h) { return tableFields(new DOMParser().parseFromString(h, "text/html")).f; }, last4: last4, parse: parse, combine: combine }
  };
})();
