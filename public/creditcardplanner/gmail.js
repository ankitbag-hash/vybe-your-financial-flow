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
  var Q = "from:(" + FROM + ") (subject:(statement OR due OR dues OR payment OR received OR bill OR summary OR outstanding OR reminder) OR \"amount due\" OR \"total due\" OR \"minimum due\") newer_than:100d";
  var MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  var MAX = 600;
  var NUM = "((?:\\d{1,3}(?:,\\d{2,3})+|\\d+)(?:\\.\\d{1,2})?)";
  var MN = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

  function rnd() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  // 18 Dec (.10): Gmail answers 403 for its own speed limits too (rateLimitExceeded, userRateLimitExceeded), not only for a
  // missing permission; Ankit's read stopped at 120 of 141 emails with "Google did not let the planner read". Speed limits and
  // 429 (too many requests at once) are now waited out; 401 means the hour of access ran out.
  var SLOW = /rateLimitExceeded|userRateLimitExceeded|backendError|concurrent/i, QUOTA = /dailyLimitExceeded|quotaExceeded/i;
  function rq1(tok, path) {
    var ac = typeof AbortController === "function" ? new AbortController() : null, tm = ac && setTimeout(function () { ac.abort(); }, 25000);
    return fetch("https://gmail.googleapis.com/gmail/v1/users/me/" + path, { headers: { Authorization: "Bearer " + tok }, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: ac ? ac.signal : undefined })
      .then(function (r) {
        tm && clearTimeout(tm);
        if (r.ok) return r.json();
        return r.text().catch(function () { return ""; }).then(function (body) {
          var e = new Error("http " + r.status), ra = +r.headers.get("retry-after") || 0;
          e.code = r.status;
          if (r.status === 401) { e.auth = 1; e.exp = 1; }
          else if (r.status === 403 && QUOTA.test(body)) e.quota = 1;
          else if (r.status === 403 && !SLOW.test(body)) e.auth = 1;
          else if (r.status === 403 || r.status === 429 || r.status >= 500) { e.retry = 1; e.wait = Math.min(60, ra) * 1000; }
          throw e;
        });
      }, function () { tm && clearTimeout(tm); var e3 = new Error("net"); e3.retry = 1; throw e3; });
  }
  // Each request is tried up to five times, waiting longer each time (and as long as Gmail asks), before it counts as unread.
  var BACKOFF = [1500, 4000, 10000, 20000];
  function rq(tok, path, n) {
    n = n || 0;
    return rq1(tok, path).catch(function (e) {
      if (e.auth || e.quota || !e.retry || n >= BACKOFF.length) throw e;
      return wait(Math.max(e.wait || 0, BACKOFF[n] + Math.random() * 500)).then(function () { return rq(tok, path, n + 1); });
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
    ["avail", "amt", "available\\s+(?:credit\\s+)?limit|available\\s+credit", 1],
    ["cash", "amt", "(?:available\\s+)?cash\\s+(?:withdrawal\\s+)?limit", 1],
    ["limit", "amt", "(?:total\\s+)?credit\\s+limit|card\\s+limit", 1],
    ["prev", "amt", "opening\\s+balance|previous\\s+(?:balance|statement\\s+(?:balance|dues))", 1],
    ["pay", "amt", "payments?\\s*(?:\\/|and|&)\\s*(?:other\\s+)?credits?", 1],
    ["pur", "amt", "purchases?(?:\\s*(?:\\/|and|&)\\s*(?:other\\s+)?(?:debits?|charges))?", 0],
    ["fin", "amt", "finance\\s+charges?", 0],
    ["other", "amt", "(?:late|annual|renewal)\\s+fee|fees?\\s*(?:\\/|and|&)\\s*charges|reward\\s+points?|cash\\s*back\\s+earned", 0]
  ];
  var LABEL_RE = LABELS.map(function (L) { return [L[0], L[1], new RegExp("^[^a-z0-9]*(?:" + L[2] + ")\\b", "i")]; });
  function isLabel(s) { return LABEL_RE.some(function (X) { return X[2].test(s); }); }
  // 18 Dec (.9): the figures kept. Credit limit, available limit, previous balance, payments, purchases and finance charges
  // are kept too now (Ankit: show limit and spending), still never taken for the amount due.
  var CAP = { min: 1, total: 1, due: 1, sdate: 1, limit: 1, avail: 1, prev: 1, pay: 1, pur: 1, fin: 1 };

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
        if (!CAP[f]) return;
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
      if (CAP[x.f] && out[x.f] == null) { out[x.f] = v; ev[x.f] = norm(x.lab) + " → " + norm(raw); }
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
  // Reward points closing balance, only inside a stretch of text about points or miles. A row of labels ("Opening balance
  // Earned Redeemed Closing balance") followed by a row of numbers is read by position, so the opening figure is never taken.
  var PTS_CTX = /reward\s+points?|points?\s+summary|rewards?\s+summary|edge\s+(?:reward\s+)?(?:points|miles)|neucoins|membership\s+rewards|points\s+balance|miles\s+summary|reward\s+miles/ig;
  function ptsOf(t) {
    PTS_CTX.lastIndex = 0;
    var m, n = 0;
    while ((m = PTS_CTX.exec(t)) && n++ < 40) {
      var w = t.slice(m.index, m.index + 600), H = /opening(?:\s+(?:points\s+)?balance)?|(?:points\s+)?earned|(?:points\s+)?redeemed|expired|lapsed|adjust(?:ed|ments?)|bonus(?:\s+points)?|closing(?:\s+(?:points\s+)?balance)?/ig, h, heads = [], end = 0;
      while ((h = H.exec(w))) { if (heads.length && h.index - end > 30) break; heads.push(h[0].toLowerCase()); end = h.index + h[0].length; }
      var ci = heads.findIndex(function (x) { return /^closing/.test(x); });
      if (heads.length >= 2 && ci >= 0) {
        var rest = w.slice(end), nums = [], re = /(?:^|[^\d.,])(-?\d{1,3}(?:,\d{2,3})*|-?\d+)(\.\d+)?(?![\d,])/g, x;
        while ((x = re.exec(rest)) && nums.length < heads.length) { if (/[a-z]{4,}/i.test(rest.slice(0, x.index)) && !nums.length && x.index > 60) break; nums.push(x); }
        if (nums.length === heads.length && !nums[ci][2]) { var v = +nums[ci][1].replace(/,/g, ""); if (v >= 0) return { v: v, ev: heads.join(" · ") + " → " + nums.map(function (q) { return q[1]; }).join(" · ") }; }
      }
      var c = /(?:closing\s+(?:points\s+)?balance|(?:reward\s+)?points?\s+(?:balance|available)|available\s+(?:reward\s+)?points|balance\s+points|total\s+(?:reward\s+)?points(?:\s+available)?)\s*(?:is|:|-|of|as\s+on\s+\S+)?\s*(\d{1,3}(?:,\d{2,3})*|\d+)(?![\d,]|\.\d)/i.exec(w);
      if (c) return { v: +c[1].replace(/,/g, ""), ev: norm(c[0]) };
    }
    return null;
  }
  // The card's network, from a masked card number that shows its first digits (never kept) or from the card type printed.
  var VARS = [[/visa\s+infinite/i, "vinf", "visa"], [/visa\s+signature/i, "vsig", "visa"], [/visa\s+platinum/i, "vplat", "visa"], [/world\s+elite/i, "mwe", "mc"],
    [/world\s+mastercard|mastercard\s+world/i, "mw", "mc"], [/platinum\s+mastercard|mastercard\s+platinum/i, "mplat", "mc"], [/\brupay\b/i, "rupay", "rupay"], [/diners\s+club/i, "diners", "diners"]];
  function famOf(t) {
    var m = /\b([2-8]\d{3})[\s-]?(?:\d{2}|[x*•]{2})[x*•\s-]{4,14}\d{4}(?!\d)/i.exec(t);
    if (!m) return "";
    var d = m[1];
    return /^4/.test(d) ? "visa" : /^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(d) ? "mc" : /^3[47]/.test(d) ? "amex" : /^(36|38|30[0-5])/.test(d) ? "diners" : /^(60|65|81|82|508|353|356)/.test(d) ? "rupay" : "";
  }
  function netOf(t, strict) {
    var fam = famOf(t), v = "";
    for (var i = 0; i < VARS.length; i++) if (VARS[i][0].test(t) && (!fam || VARS[i][2] === fam)) { v = VARS[i][1]; fam = fam || VARS[i][2]; break; }
    return strict && !famOf(t) ? { fam: "", v: "" } : { fam: fam, v: v };
  }
  function pdfOf(p) {
    if (!p) return null;
    if (/\.pdf$/i.test(p.filename || "") && p.body && p.body.attachmentId) return { aid: p.body.attachmentId, name: String(p.filename).slice(0, 80), size: +p.body.size || 0 };
    for (var i = 0; i < (p.parts || []).length; i++) { var r = pdfOf(p.parts[i]); if (r) return r; }
    return null;
  }
  // The sentence in which the bank explains the statement password (e.g. "first four letters of your name and DDMM of birth").
  function pwHint(t) {
    var m = /[^.:!?]{0,180}\bpassword\b[^.!?]{0,220}[.!?]?/i.exec(t);
    return m && /statement|pdf|open|attachment|letters|birth|ddmm|dob|digits/i.test(m[0]) ? norm(m[0]).replace(/^(?:\S*\d\S*\s+)+/, "").slice(0, 300) : "";
  }
  // The words just before "credit card" (e.g. "Tata Neu Infinity HDFC Bank Credit Card"), so the planner can tell which card
  // of the bank it is and offer to add it to the person's list (18 Dec .9, Ankit: "update list of all cards based on Gmail").
  function cardName(t) {
    var re = /((?:[A-Za-z0-9&+'.\-]+\s+){1,7})credit\s+card/ig, m, out = [];
    while ((m = re.exec(t)) && out.length < 3) { var x = norm(m[1]); x.length > 3 && out.indexOf(x) < 0 && out.push(x.slice(-70)); }
    return out.join(" | ");
  }
  var KEEP = ["total", "min", "due", "sdate", "limit", "avail", "prev", "pay", "pur", "fin"];
  function parse(msg) {
    var from = hdr(msg, "from"), subj = norm(hdr(msg, "subject")).slice(0, 160), bank = (BANKS.find(function (b) { return b[1].test(from); }) || [])[0];
    if (!bank) return null;
    var B = bodyOf(msg), t = subj + " . " + B.text, d = new Date(+msg.internalDate || Date.now()), date = iso(d.getFullYear(), d.getMonth() + 1, d.getDate());
    if (!/credit\s*card|card\s+(?:ending|no|number|account|statement)|[x*•]{2}\s?\d{4}/i.test(t)) return null;
    var T = tableFields(B.doc), X = fields(t), f = {}, ev = {}, chk = [];
    KEEP.forEach(function (k) { if (T.f[k] != null) { f[k] = T.f[k]; ev[k] = T.ev[k]; } else if (X.f[k] != null) { f[k] = X.f[k]; ev[k] = X.ev[k]; } });
    // Checks: a figure that cannot be right is left out and the card marked "check this", rather than shown wrong.
    if (f.min != null && f.total != null && f.min > f.total + 1) { delete f.min; delete ev.min; chk.push("min"); }
    if (f.due && (days(f.due, date) < -10 || days(f.due, date) > 60)) { delete f.due; delete ev.due; chk.push("due"); }
    if (f.limit != null && f.avail != null && f.avail > f.limit + 1) { delete f.avail; delete ev.avail; }
    if (f.limit != null && f.limit < 1000) { delete f.limit; delete ev.limit; }
    var l4 = last4(t), stmt = /statement/i.test(subj), ts = +msg.internalDate || 0, id = String(msg.id || ""), pdf = pdfOf(msg.payload), pts = ptsOf(t), net = netOf(t, 1), hint = pdf ? pwHint(t) : "";
    var base = { id: id, bank: bank, l4: l4, date: date, ts: ts }, cn = cardName(t);
    cn && (base.cn = cn);
    if (f.total != null || (f.due && /statement|due|dues|reminder|outstanding/i.test(subj))) {
      var r = Object.assign(base, { k: "st", src: stmt ? 2 : 1, due: f.due || null, ev: ev, subj: subj, chk: chk });
      KEEP.forEach(function (k) { k !== "due" && f[k] != null && (r[k] = f[k]); });
      pts && (r.pts = pts.v, r.ev.pts = pts.ev);
      net.fam && (r.fam = net.fam, net.v && (r.nv = net.v));
      pdf && (r.pdf = pdf, hint && (r.hint = hint));
      return r;
    }
    for (var i = 0; i < PAY.length; i++) { var m = PAY[i].exec(t); if (m) return Object.assign(base, { k: "pay", amt: +m[1].replace(/,/g, "") }); }
    if (!stmt) return null;
    var q = Object.assign(base, { k: "miss", subj: subj });
    pdf && (q.pdf = pdf, hint && (q.hint = hint));
    net.fam && (q.fam = net.fam);
    return q;
  }
  // 18 Dec (.9, Ankit: "store info for last 3 months"): every figure read is kept for 3 months, so each card shows its last
  // three bills, and a daily update only reads what arrived since.
  var KEEP_MS = 95 * 864e5;
  function merge(old, nu) {
    var by = {}, cut = Date.now() - KEEP_MS;
    (old || []).concat(nu || []).forEach(function (r) { if (r && (!r.ts || r.ts >= cut)) by[r.id || (r.bank + r.ts + r.k)] = r; });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return b.ts - a.ts; });
  }
  function combine(list) {
    var groups = {}, pays = [], miss = 0;
    list.forEach(function (x) {
      if (!x) return;
      if (x.k === "miss") { miss++; return; }
      if (x.k === "pay") { pays.push(x); return; }
      (groups[x.bank + "|" + x.l4] = groups[x.bank + "|" + x.l4] || []).push(x);
    });
    var g0 = {};
    Object.keys(groups).forEach(function (key) { var w = groups[key].map(function (x) { return x.cn || ""; }).filter(Boolean); w.length && (g0[key] = w.slice(0, 3).join(" | ").slice(0, 200)); });
    var items = Object.keys(groups).map(function (key) {
      var g = groups[key].sort(function (a, b) { return b.ts - a.ts; });
      // One bill per due date: the statement email is its base, reminders about the same due date fill gaps.
      var bills = [];
      g.forEach(function (x) {
        var b = bills.find(function (y) { var z = y.x[0]; return x.due && z.due ? x.due === z.due : Math.abs(x.ts - z.ts) < 12 * 864e5; });
        if (!b) { bills.push({ x: [x] }); return; }
        b.x.push(x);
      });
      bills = bills.map(function (b) {
        var base = b.x.find(function (x) { return x.src === 2 && x.total != null; }) || b.x.find(function (x) { return x.total != null; }) || b.x[0];
        var s = Object.assign({}, base, { ev: Object.assign({}, base.ev), chk: (base.chk || []).slice() });
        b.x.forEach(function (x) { x !== base && KEEP.concat(["pts", "fam", "nv"]).forEach(function (k) { if (s[k] == null && x[k] != null) { s[k] = x[k]; x.ev && x.ev[k] && (s.ev[k] = x.ev[k]); } }); });
        return s;
      }).sort(function (a, b) { return b.ts - a.ts; });
      // The newest bill is shown, unless an older statement email is about the same or a later due date.
      var cur = bills[0];
      g.forEach(function (x) { x.fam && !cur.fam && (cur.fam = x.fam); x.nv && !cur.nv && (cur.nv = x.nv); });
      var lim = g.find(function (x) { return x.limit != null; }), pts = g.find(function (x) { return x.pts != null; });
      lim && cur.limit == null && (cur.limit = lim.limit, cur.ev.limit = lim.ev.limit);
      pts && cur.pts == null && (cur.pts = pts.pts, cur.ptsAt = pts.date, cur.ev.pts = pts.ev.pts);
      pts && cur.pts != null && !cur.ptsAt && (cur.ptsAt = cur.date);
      cur.bills = bills;
      return cur;
    });
    // Each payment belongs to the newest bill of that card issued before it.
    pays.forEach(function (p) {
      var c = items.filter(function (s) { return s.bank === p.bank && (!p.l4 || !s.l4 || s.l4 === p.l4); });
      var s = c.length === 1 ? c[0] : c.find(function (s) { return s.l4 && s.l4 === p.l4; });
      if (!s) return;
      var b = s.bills.find(function (b) { return b.ts <= p.ts; });
      if (!b) return;
      b.paidAmt = (b.paidAmt || 0) + p.amt; b.pd = !b.pd || p.date > b.pd ? p.date : b.pd;
    });
    var paidOf = function (b, o) { if (b.paidAmt) { if (b.total != null && b.paidAmt >= b.total - 1) o.paid = b.paidAmt; else o.part = b.paidAmt; o.pd = b.pd; } return o; };
    return {
      items: items.map(function (s) {
        var o = { bank: s.bank, l4: s.l4, total: s.total, min: s.min, due: s.due, sd: s.date, subj: s.subj, ev: s.ev };
        var cnr = g0[s.bank + "|" + s.l4];
        cnr && (o.cn = cnr);
        ["limit", "avail", "pts", "ptsAt", "fam", "nv"].forEach(function (k) { s[k] != null && s[k] !== "" && (o[k] = s[k]); });
        s.chk && s.chk.length && (o.chk = s.chk);
        paidOf(s.bills[0], o);
        o.hist = s.bills.slice(0, 3).map(function (b) { return paidOf(b, { due: b.due, total: b.total, min: b.min, sd: b.date }); });
        return o;
      }).sort(function (a, b) { return (a.due || "9") < (b.due || "9") ? -1 : 1; }),
      miss: miss
    };
  }
  // Statement PDFs found in the emails kept (newest first), with the bank's password hint when the email gives one.
  function pdfs(list) {
    return (list || []).filter(function (r) { return r && r.pdf && (r.k === "st" || r.k === "miss"); }).map(function (r) { return { mid: r.id, aid: r.pdf.aid, name: r.pdf.name, size: r.pdf.size, bank: r.bank, l4: r.l4, date: r.date, hint: r.hint || "" }; });
  }
  function listAll(tok, after) {
    var ids = [], q = Q + (after ? " after:" + Math.floor(after / 1000) : "");
    function page(pt) {
      return rq(tok, "messages?maxResults=100&q=" + encodeURIComponent(q) + (pt ? "&pageToken=" + encodeURIComponent(pt) : "")).then(function (r) {
        (r.messages || []).forEach(function (m) { ids.indexOf(m.id) < 0 && ids.push(m.id); });
        return r.nextPageToken && ids.length < MAX ? page(r.nextPageToken) : ids.slice(0, MAX);
      });
    }
    return page("");
  }
  function u8(b64s) {
    var bin = atob(String(b64s || "").replace(/-/g, "+").replace(/_/g, "/")), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  window.VMG = {
    // A full-page visit to Google's consent screen; Google sends the person back to gauth.html, which returns here.
    // o.quiet (18 Dec .9, the daily update): Google is asked not to show any screen (prompt=none). If the person is signed in to
    // that Google account in this browser and allowed the planner before, Google answers straight away; otherwise it says so,
    // and the planner shows its button instead. o.hint is the Gmail address read last time, so Google picks the right account.
    auth: function (cid, o) {
      o = o || {};
      var st = rnd(), ret = o.ret || (location.pathname + location.search + "#cards");
      try { sessionStorage.setItem("vm_gstate", st); sessionStorage.setItem("vm_gret", ret); } catch (e) {}
      // An installed app on a phone opens Google in a separate in-app tab that has its own sessionStorage, so the state is
      // also kept in localStorage (shared with that tab) for up to 15 minutes. 18 Dec: Ankit's phone hit exactly this.
      try { localStorage.setItem("vm_gstate", JSON.stringify({ s: st, t: Date.now(), q: o.quiet ? 1 : 0, r: ret })); } catch (e) {}
      var q = { client_id: cid, redirect_uri: location.origin + "/creditcardplanner/gauth.html", response_type: "token", scope: "https://www.googleapis.com/auth/gmail.readonly", state: st, include_granted_scopes: "false" };
      o.quiet && (q.prompt = "none");
      o.hint && /^[^@\s]+@[^@\s]+$/.test(o.hint) && (q.login_hint = o.hint);
      location[o.quiet ? "replace" : "assign"]("https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams(q).toString());
    },
    // o.prog(done, total) for progress; o.save(state) after every few emails, so a read cut short (app closed, phone asleep)
    // continues where it stopped; o.resume is that saved state. The state holds Gmail message ids and the figures read, never email text.
    // o.after (ms): only emails since then (the daily update); o.skip: ids already read.
    read: function (tok, o) {
      o = o || {};
      var skip = o.skip || {};
      var start = o.resume && Array.isArray(o.resume.ids) ? Promise.resolve(o.resume) : listAll(tok, o.after).then(function (ids) { return { ids: ids.filter(function (i) { return !skip[i]; }), done: 0, recs: [], errs: 0 }; });
      return start.then(function (S) {
        function next() {
          try { o.prog && o.prog(S.done, S.ids.length); } catch (e) {}
          var batch = S.ids.slice(S.done, S.done + 4);
          if (!batch.length) return Promise.resolve();
          // Google's access lasts an hour: stop a minute before it ends, with progress saved, rather than fail part-way.
          if (o.until && Date.now() > o.until) { var ex = new Error("expired"); ex.auth = 1; ex.exp = 1; return Promise.reject(ex); }
          return Promise.all(batch.map(function (id) {
            return rq(tok, "messages/" + encodeURIComponent(id) + "?format=full").then(function (m) { m && !m.id && (m.id = id); return parse(m); }).catch(function (e) { if (e && (e.auth || e.quota)) throw e; return { k: "err" }; });
          })).then(function (rs) {
            rs.forEach(function (r) { if (r && r.k === "err") S.errs++; else if (r) S.recs.push(r); });
            S.done += batch.length;
            try { o.save && o.save(S); } catch (e) {}
            return next();
          });
        }
        return next().then(function () { var c = combine(S.recs); c.recs = S.recs; c.n = S.ids.length; c.errs = S.errs; return c; });
      });
    },
    // The Gmail address, kept in this browser only so the daily update asks Google for the right account.
    profile: function (tok) { return rq(tok, "profile").then(function (r) { return String(r && r.emailAddress || ""); }); },
    // A statement PDF attached to an email, as bytes; it stays locked until the person types its password.
    att: function (tok, mid, aid) { return rq(tok, "messages/" + encodeURIComponent(mid) + "/attachments/" + encodeURIComponent(aid)).then(function (r) { return u8(r && r.data); }); },
    merge: merge, combine: combine, pdfs: pdfs,
    // Shared with the statement reader (stmt.js).
    lib: { fields: fields, LABEL_RE: LABEL_RE, isLabel: isLabel, valOf: valOf, firstDate: firstDate, amtIn: amtIn, iso: iso, MON: MON, norm: norm, last4: last4, ptsOf: ptsOf, netOf: netOf, famOf: famOf, CAP: CAP, KEEP: KEEP, BANKS: BANKS, days: days },
    // Hand the access back to Google straight away, so nothing can read the inbox later with it.
    revoke: function (tok) {
      try { fetch("https://oauth2.googleapis.com/revoke", { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "token=" + encodeURIComponent(tok) }).catch(function () {}); } catch (e) {}
    },
    _t: { fields: function (t) { return fields(t).f; }, tables: function (h) { return tableFields(new DOMParser().parseFromString(h, "text/html")).f; }, last4: last4, parse: parse, combine: combine, ptsOf: ptsOf, netOf: netOf }
  };
})();
