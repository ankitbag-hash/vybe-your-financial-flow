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
  // 18 Dec (.11): Indian banks moved their mail to .bank.in addresses (icici.bank.in, idfcfirst.bank.in…), which Gmail's
  // "from:icicibank" does not match; Ankit's ICICI and IDFC FIRST statements were never searched. Both spellings now.
  var BANKS = [["HDFC", /hdfcbank|hdfc\.bank/i], ["SBI", /sbicard|sbi\.bank/i], ["ICICI", /icicibank|icici\.bank/i], ["Axis", /axisbank|axis\.bank/i], ["HSBC", /hsbc/i],
    ["Amex", /americanexpress|aexp/i], ["IDFC FIRST", /idfcfirst|idfc\.bank/i], ["IndusInd", /indusind/i], ["Kotak", /kotak/i], ["RBL", /rblbank|rbl\.bank/i],
    ["YES", /yesbank|yes\.bank/i], ["Standard Chartered", /standardchartered|[@.]sc\.com/i], ["AU", /aubank|au\.bank/i],
    ["BOBCARD", /bobcard|bobfinancial/i], ["Federal", /federalbank|federal\.bank|scapia/i], ["Kiwi", /gokiwi/i], ["OneCard", /getonecard|onecard/i],
    ["Equitas", /equitas/i], ["CSB", /csb\.co\.in|csb\.bank/i]];
  // Bill-payment apps that email a bill summary for every card a person adds to them (card name, last 4 digits, amount, due
  // date). For a bank that sends only a locked PDF (HDFC, HSBC), this is the only place the amounts are in plain text.
  var AGG = /cred\.club|savesage/i;
  // The bank named in such an email's text.
  var BTXT = [["HDFC", /\bhdfc\b/i], ["SBI", /\bsbi\b/i], ["ICICI", /\bicici\b/i], ["Axis", /\baxis\b/i], ["HSBC", /\bhsbc\b/i], ["Amex", /\bamex\b|american\s+express/i],
    ["IDFC FIRST", /\bidfc\b/i], ["IndusInd", /\bindusind\b/i], ["Kotak", /\bkotak\b/i], ["RBL", /\brbl\b/i], ["YES", /\byes\s+bank\b/i],
    ["Standard Chartered", /standard\s+chartered/i], ["AU", /\bau\s+(?:small\s+finance\s+)?bank\b/i], ["BOBCARD", /\bbobcard\b|bank\s+of\s+baroda/i],
    ["Federal", /\bfederal\s+bank\b|\bscapia\b/i], ["OneCard", /\bonecard\b/i], ["Kiwi", /\bkiwi\b/i], ["Equitas", /\bequitas\b/i], ["CSB", /\bcsb\b/i]];
  var FROM = "hdfcbank OR sbicard OR icicibank OR icici.bank.in OR axisbank OR axis.bank.in OR hsbc OR americanexpress OR aexp OR idfcfirstbank OR idfcfirst.bank.in OR " +
    "indusind OR kotak OR rblbank OR rbl.bank.in OR yesbank OR yes.bank.in OR sc.com OR aubank OR au.bank.in OR bobcard OR bobfinancial OR federalbank OR federal.bank.in OR " +
    "scapia OR gokiwi OR getonecard OR equitas OR csb.co.in OR cred.club OR savesage.club";
  var Q = "from:(" + FROM + ") (subject:(statement OR due OR dues OR payment OR paid OR received OR bill OR summary OR outstanding OR reminder OR balance) OR \"amount due\" OR \"total due\" OR \"minimum due\") newer_than:100d";
  var MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  var MAX = 600;
  // 18 Dec (.11): Amex and IndusInd print a zero bill as "₹ .00", which was not read as a number ("No amount in the email").
  var NUM = "((?:\\d{1,3}(?:,\\d{2,3})+|\\d+)(?:\\.\\d{1,2})?|\\.\\d{2}(?!\\d))";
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
    ["total", "amt", "total\\s+(?:amount\\s+|payment\\s+)?(?:due|dues|payable|outstanding)|total\\s+dues|statement\\s+balance|closing\\s+balance|amount\\s+payable|current\\s+outstanding|net\\s+outstanding|due\\s+amount|amount\\s+due", 1],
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
    // 18 Dec (.11): Amex writes "Account ending: 64202" (five digits, after a colon); the last four are kept.
    var m = /ending\s*:?\s*(?:in\s+|with\s+)?(?:no\.?\s*)?[x*•]{0,16}[\s-]?\d?(\d{4})(?!\d)/i.exec(t) || /card\s+(?:no\.?|number)\s*[:\-]?\s*\d{4,6}[x*•]{2,12}(\d{4})(?!\d)/i.exec(t) || /[x*•]{2}[x*•\s-]{0,24}?(\d{4})(?!\d)/i.exec(t);
    return m ? m[1] : "";
  }
  var PAY = [
    new RegExp("(?:payment|amount)\\s+of\\s+(?:rs\\.?|inr|₹)\\s*" + NUM + "\\s+(?:has\\s+been\\s+|was\\s+|is\\s+)?(?:successfully\\s+)?(?:received|credited|processed)", "i"),
    new RegExp("(?:received|credited)\\s+(?:your\\s+|a\\s+)?payment\\s+of\\s+(?:rs\\.?|inr|₹)\\s*" + NUM, "i"),
    new RegExp("payment\\s+(?:received|credited)[^0-9₹]{0,30}(?:rs\\.?|inr|₹)\\s*" + NUM, "i"),
    // A bill-payment app's receipt (18 Dec .11): "Your credit card payment was successful … amount paid ₹312.40".
    new RegExp("(?:payment\\s+(?:was\\s+)?successful|successfully\\s+paid|payment\\s+(?:has\\s+been\\s+)?posted)[\\s\\S]{0,240}?amount\\s+paid\\s*:?\\s*(?:rs\\.?|inr|₹)\\s*" + NUM, "i")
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
    var re = /[^.:!?]{0,180}\bpassword\b[^.!?]{0,220}[.!?]?/ig, m, best = "", n = 0;
    while ((m = re.exec(t)) && n++ < 12) {
      var x = m[0];
      if (!/statement|pdf|open|attachment|letters|birth|ddmm|dob|digits/i.test(x)) continue;
      // A worked example ("Name: Tanya … Password: tany0709") is cut out, so only the rule is shown.
      x = x.replace(/^[\s\S]*?\bpassword\s*:?\s*\S*\d\S*\s+(?=\S)/i, "").replace(/\b(?:for\s+example|e\.g\.)[\s\S]*$/i, "").replace(/\s\*[\s\S]*$/, "");
      if (/letters|birth|ddmm|dob|digits|date\s+of/i.test(x)) { best = x; break; }
      best = best || x;
    }
    return best ? norm(best).replace(/^(?:\S*\d\S*\s+)+/, "").slice(0, 300) : "";
  }

  // The words just before "credit card" (e.g. "Tata Neu Infinity HDFC Bank Credit Card"), so the planner can tell which card
  // of the bank it is and offer to add it to the person's list (18 Dec .9, Ankit: "update list of all cards based on Gmail").
  // 18 Dec (.11): the card's name is the run of words just before "Credit Card" ("for your Infinia Credit Card", "Tata Neu
  // Infinity HDFC Bank Credit Card"), walking back until a common word, a number or punctuation; then "statement (HSBC PREMIER)"
  // and bill-payment apps' "your HSBC Premier Metal XXXX 3579". The subject is read first; the body only when the subject names none.
  var NSTOP = /^(?:your|my|our|the|a|an|for|of|on|to|is|are|and|with|by|at|in|from|here's|heres|here|dear|hi|statement|e-statement|estatement|period|bill|using|choose|select|click|pay|paid|via|through|new|latest|this|that|all|any|other|payment|due|ending|number|now|you|we|can|help|maximize|manage|login|apply|get|use|view|has|been|generated|seconds|january|february|march|april|may|june|july|august|september|october|november|december)$/i;
  // own: in an email's body a name counts only when it follows "your", "the" or "for" ("for your Infinia Credit Card"), so
  // words from payment instructions ("cheque favouring IndusInd Bank Credit Card") are not taken for a name.
  function nameBefore(t, re, own) {
    var out = [], m;
    re.lastIndex = 0;
    while ((m = re.exec(t)) && out.length < 4) {
      var ws = t.slice(Math.max(0, m.index - 90), m.index).split(/\s+/).filter(Boolean), got = [], by = "";
      for (var i = ws.length - 1; i >= 0 && got.length < 6; i--) {
        var w = ws[i].replace(/[®™©]/g, "");
        if (!w || NSTOP.test(w) || /\d/.test(w) || /^[^A-Za-z]+$/.test(w) || /[.,:;!?)(]$/.test(w) || /^[(]/.test(w)) { by = w; break; }
        got.unshift(w);
      }
      if (own && !/^(?:your|the|for|my|our)$/i.test(by)) continue;
      var x = got.join(" ");
      x.length > 2 && out.indexOf(x) < 0 && out.push(x);
    }
    return out;
  }
  function cardName(t, subj, file) {
    var one = function (u, own) {
      u = String(u || "").replace(/[®™©]/g, "");
      var out = nameBefore(u, /credit\s+card(?!s)/ig, own), p = /statement\s*\(([A-Za-z0-9&+' .\-]{3,60})\)/i.exec(u);
      p && out.push(norm(p[1]).replace(/\s+credit\s+card$/i, ""));
      nameBefore(u, own ? /\s+ending\s+in\s+\d{4}(?!\d)/ig : /\s(?:x{2,}|[*•]{2,})[x*•\s-]{0,12}\d{4}(?!\d)|\s+ending\s+in\s+\d{4}/ig, own).forEach(function (x) { out.push(x); });
      return out.filter(function (x, i) { return x && out.indexOf(x) === i && nameWords(x).length; });
    };
    var a = one(subj, 0);
    a.length || (a = one(t, 1));
    // ICICI names the card in the PDF's file name ("4111XXXXXXXX0000_0000000_Retail_Emeralde_Private_Metal_A.pdf").
    if (!a.length && file) { var f = String(file).replace(/\.pdf$/i, "").split(/[_\s.-]+/).filter(function (w) { return /^[A-Za-z]{3,}$/.test(w) && !/^(?:retail|stmt|statement|estatement|card|credit|cc|pdf|password|protected)$/i.test(w); }).join(" "); nameWords(f).length && a.push(f); }
    return a.slice(0, 3).map(function (x) { return x.slice(-60); }).join(" | ");
  }
  // The trailing digits a bank leaves in a statement PDF's file name ("4111XXXXXXXXXX11_05-12-2026.pdf" → "11").
  function fileDigits(name) { var m = /[x*]{4,}(\d{2,4})(?!\d)/i.exec(String(name || "")); return m ? m[1] : ""; }
  // Which bank an email from a bill-payment app is about: the bank named in its subject, else the one named just before
  // the card's masked number, else the first one named.
  function bankIn(subj, t) {
    var i, b;
    for (i = 0; i < BTXT.length; i++) if (BTXT[i][1].test(subj)) return BTXT[i][0];
    var mk = /(?:[x*•]{2}[x*•\s-]{0,24}?|ending\s+(?:in\s+)?)\d{4}(?!\d)/i.exec(t);
    if (mk) {
      var w = t.slice(Math.max(0, mk.index - 90), mk.index), best = -1;
      for (i = 0; i < BTXT.length; i++) { var re = new RegExp(BTXT[i][1].source, "ig"), x; while ((x = re.exec(w))) if (x.index > best) { best = x.index; b = BTXT[i][0]; } }
      if (b) return b;
    }
    for (i = 0; i < BTXT.length; i++) if (BTXT[i][1].test(t.slice(0, 1500))) return BTXT[i][0];
    return "";
  }
  // Bank-account, deposit and investment statements from the same banks are not card statements.
  var NOTCARD = /savings\s+account|current\s+account|bank\s+account|account\s+statement|smart\s*statement|combined\s+(?:email\s+)?statement|customer\s+id|demat|mutual\s+fund|fixed\s+deposit/i;
  var KEEP = ["total", "min", "due", "sdate", "limit", "avail", "prev", "pay", "pur", "fin"];
  function parse(msg) {
    var from = hdr(msg, "from"), subj = norm(hdr(msg, "subject")).slice(0, 160), agg = AGG.test(from), bank = agg ? "" : (BANKS.find(function (b) { return b[1].test(from); }) || [])[0];
    if (!bank && !agg) return null;
    // A bill-payment app's own news, offers and monthly recaps are not bills.
    if (agg && (!/bill|due|statement|payment|paid/i.test(subj) || /recap|offer|cashback\s+on|refer/i.test(subj))) return null;
    var B = bodyOf(msg), t = subj + " . " + B.text, d = new Date(+msg.internalDate || Date.now()), date = iso(d.getFullYear(), d.getMonth() + 1, d.getDate());
    if (!/credit\s*card|card\s+(?:ending|no|number|account|statement)|[x*•]{2}\s?\d{4}|account\s+ending/i.test(t)) return null;
    if (!/credit\s*card/i.test(subj) && NOTCARD.test(subj + " " + B.text.slice(0, 600))) return null;
    if (agg && !(bank = bankIn(subj, t))) return null;
    var T = tableFields(B.doc), X = fields(t), f = {}, ev = {}, chk = [];
    KEEP.forEach(function (k) { if (T.f[k] != null) { f[k] = T.f[k]; ev[k] = T.ev[k]; } else if (X.f[k] != null) { f[k] = X.f[k]; ev[k] = X.ev[k]; } });
    // Checks: a figure that cannot be right is left out and the card marked "check this", rather than shown wrong.
    if (f.min != null && f.total != null && f.min > f.total + 1) { delete f.min; delete ev.min; chk.push("min"); }
    if (f.due && (days(f.due, date) < -10 || days(f.due, date) > 60)) { delete f.due; delete ev.due; chk.push("due"); }
    if (f.limit != null && f.avail != null && f.avail > f.limit + 1) { delete f.avail; delete ev.avail; }
    if (f.limit != null && f.limit < 1000) { delete f.limit; delete ev.limit; }
    var l4 = last4(t), stmt = /statement/i.test(subj), ts = +msg.internalDate || 0, id = String(msg.id || ""), pdf = pdfOf(msg.payload), pts = ptsOf(t), net = netOf(t, 1), hint = pdf ? pwHint(t) : "";
    var base = { id: id, bank: bank, l4: l4, date: date, ts: ts }, pdf0 = pdfOf(msg.payload), cn = cardName(B.text, subj, pdf0 && pdf0.name);
    cn && (base.cn = cn);
    agg && (base.via = /savesage/i.test(from) ? "SaveSage" : "CRED");
    if (f.total != null || (f.due && /statement|due|dues|reminder|outstanding|bill/i.test(subj))) {
      var r = Object.assign(base, { k: "st", src: stmt && !agg ? 2 : 1, due: f.due || null, ev: ev, subj: subj, chk: chk });
      KEEP.forEach(function (k) { k !== "due" && f[k] != null && (r[k] = f[k]); });
      pts && (r.pts = pts.v, r.ev.pts = pts.ev);
      net.fam && (r.fam = net.fam, net.v && (r.nv = net.v));
      pdf && (r.pdf = pdf, hint && (r.hint = hint), fileDigits(pdf.name) && (r.l2 = fileDigits(pdf.name)));
      return r;
    }
    for (var i = 0; i < PAY.length; i++) { var m = PAY[i].exec(t); if (m) return Object.assign(base, { k: "pay", amt: +m[1].replace(/,/g, "") }); }
    if (!stmt || agg) return null;
    var q = Object.assign(base, { k: "miss", subj: subj });
    pdf && (q.pdf = pdf, hint && (q.hint = hint), fileDigits(pdf.name) && (q.l2 = fileDigits(pdf.name)));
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
  // Words that name a card ("infinia", "travelone", "premier"), without the bank's name and common words.
  var STOPW = /^(?:your|our|the|an|for|of|new|bill|bills|statement|estatement|here|is|dear|card|cards|credit|bank|and|with|to|on|in|by|ltd|limited|my|hi|this|from|has|been|generated|payment|due|amount|total|ending|account|american|express|online|ready|view)$/;
  function nameWords(s, bank) {
    var bw = String(bank || "").toLowerCase().split(/[^a-z0-9]+/), out = [];
    String(s || "").toLowerCase().replace(/[®™©]/g, "").split(/[^a-z0-9+]+/).forEach(function (w) {
      if (w.length > 1 && !STOPW.test(w) && bw.indexOf(w) < 0 && !/^\d+$/.test(w) && !/^x+\d*$/.test(w) && !BTXT.some(function (b) { return b[1].test(w); }) && out.indexOf(w) < 0) out.push(w);
    });
    return out;
  }
  // 18 Dec (.11, Ankit: "It's not showing my all cards"): every card seen in the emails gets a row, including cards whose
  // statement email has the amounts only in the locked PDF (HDFC, HSBC). Emails without the card's last 4 digits join the
  // card their name or the PDF file name points to; one card the bank writes with two different numbers (Amex's old and new
  // emails) is joined when both show the same bill (same due date and amount).
  function combine(list) {
    var groups = {}, pays = [], loose = [];
    list.forEach(function (x) {
      if (!x || (x.k !== "st" && x.k !== "miss" && x.k !== "pay")) return;
      if (x.k === "pay") { pays.push(x); return; }
      if (x.k === "miss" && !x.pdf && !x.l4) return;
      if (x.l4) (groups[x.bank + "|" + x.l4] = groups[x.bank + "|" + x.l4] || []).push(x); else loose.push(x);
    });
    var alt = {};
    // Same bill: the same amount to the paisa, and the same due date (or, where one email gives no due date, sent within 20 days).
    var same = function (x, y) { return x.total === y.total && (x.due && y.due ? x.due === y.due : Math.abs(x.ts - y.ts) < 20 * 864e5); };
    var amts = function (g) { return g.filter(function (x) { return x.k === "st" && x.total > 0; }); };
    Object.keys(groups).forEach(function (a) {
      if (!groups[a]) return;
      Object.keys(groups).forEach(function (b) {
        if (a === b || !groups[a] || !groups[b] || a.split("|")[0] !== b.split("|")[0]) return;
        var A = amts(groups[a]), B = amts(groups[b]);
        if (!A.some(function (x) { return B.some(function (y) { return same(x, y); }); })) return;
        var keep = groups[a].length >= groups[b].length ? a : b, drop = keep === a ? b : a;
        groups[keep] = groups[keep].concat(groups[drop]);
        alt[keep] = (alt[keep] || []).concat([drop.split("|")[1]], alt[drop] || []);
        delete groups[drop]; delete alt[drop];
      });
    });
    var gw = {};
    Object.keys(groups).forEach(function (key) { gw[key] = nameWords(groups[key].map(function (x) { return x.cn || ""; }).join(" "), key.split("|")[0]); });
    loose.forEach(function (x) {
      var w = nameWords(x.cn, x.bank), best = null, bs = 0, tie = 0;
      Object.keys(groups).forEach(function (key) {
        var b = key.split("|"), l4s = [b[1]].concat(alt[key] || []);
        if (b[0] !== x.bank || /^~/.test(b[1])) return;
        var byFile = x.l2 ? l4s.some(function (l) { return l.slice(-x.l2.length) === x.l2; }) : null;
        if (byFile === false) return;
        var sc = w.filter(function (y) { return gw[key].indexOf(y) >= 0; }).length * 2 + (byFile ? 3 : 0);
        if (sc > bs) { best = key; bs = sc; tie = 0; } else if (sc && sc === bs) tie = 1;
      });
      var key = best && !tie ? best : x.bank + "|~" + w.slice(0, 3).join("-");
      (groups[key] = groups[key] || []).push(x);
    });
    var items = Object.keys(groups).map(function (key) {
      var g = groups[key].sort(function (a, b) { return b.ts - a.ts; }), l4 = /^~/.test(key.split("|")[1]) ? "" : key.split("|")[1];
      // The card's name as the emails print it: a bill-payment app's name first ("HSBC TravelOne"), then the bank's own.
      var nm = [], cns = [];
      g.forEach(function (x) { String(x.cn || "").split(" | ").forEach(function (c) { c && nameWords(c, x.bank).length && cns.push([x.via ? 0 : 1, c.length, c]); }); });
      cns.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).forEach(function (c) { nm.indexOf(c[2]) < 0 && nm.push(c[2]); });
      g.forEach(function (x) { x.gk = key; x.gl4 = l4; nm[0] && (x.gname = nm[0]); });
      var sts = g.filter(function (x) { return x.k === "st"; }), pdfN = g.filter(function (x) { return x.pdf; }).length;
      var head = { bank: g[0].bank, l4: l4, key: key, cn: g.map(function (x) { return x.cn || ""; }).filter(Boolean).slice(0, 3).join(" | ").slice(0, 200) };
      nm[0] && (head.name = nm[0].slice(0, 60));
      alt[key] && (head.alt = alt[key]);
      if (!sts.length) return { s: null, head: head, g: g, pdfN: pdfN };
      // One bill per due date: the statement email is its base, reminders about the same due date fill gaps.
      // An email without a due date (a weekly balance update) joins the bill with the same amount, else the nearest one in time.
      var bills = [];
      sts.filter(function (x) { return x.due; }).concat(sts.filter(function (x) { return !x.due; })).forEach(function (x) {
        var b = x.due ? bills.find(function (y) { return y.x[0].due === x.due; }) : bills.find(function (y) { return y.x.some(function (z) { return z.total === x.total && Math.abs(z.ts - x.ts) < 40 * 864e5; }); }) || bills.find(function (y) { return Math.abs(y.x[0].ts - x.ts) < 12 * 864e5; });
        if (!b) { bills.push({ x: [x] }); return; }
        b.x.push(x);
      });
      bills = bills.map(function (b) {
        var base = b.x.find(function (x) { return x.src === 2 && x.total != null; }) || b.x.find(function (x) { return x.total != null; }) || b.x[0];
        var s = Object.assign({}, base, { ev: Object.assign({}, base.ev), chk: (base.chk || []).slice() });
        b.x.forEach(function (x) { x !== base && KEEP.concat(["pts", "fam", "nv"]).forEach(function (k) { if (s[k] == null && x[k] != null) { s[k] = x[k]; x.ev && x.ev[k] && (s.ev[k] = x.ev[k]); } }); });
        s.ts = Math.min.apply(null, b.x.map(function (x) { return x.ts; }));
        return s;
      }).sort(function (a, b) { return (b.due || b.date) < (a.due || a.date) ? -1 : (b.due || b.date) > (a.due || a.date) ? 1 : b.ts - a.ts; });
      var cur = bills[0];
      g.forEach(function (x) { x.fam && !cur.fam && (cur.fam = x.fam); x.nv && !cur.nv && (cur.nv = x.nv); });
      var lim = sts.find(function (x) { return x.limit != null; }), pts = sts.find(function (x) { return x.pts != null; });
      lim && cur.limit == null && (cur.limit = lim.limit, cur.ev.limit = lim.ev.limit);
      pts && cur.pts == null && (cur.pts = pts.pts, cur.ptsAt = pts.date, cur.ev.pts = pts.ev.pts);
      pts && cur.pts != null && !cur.ptsAt && (cur.ptsAt = cur.date);
      cur.bills = bills;
      return { s: cur, head: head, g: g, pdfN: pdfN };
    });
    // Each payment belongs to the newest bill of that card issued before it. The same payment reported twice (the bank and a
    // bill-payment app) counts once.
    var seenPay = [];
    pays.sort(function (a, b) { return a.ts - b.ts; }).forEach(function (p) {
      if (seenPay.some(function (q) { return q.bank === p.bank && Math.abs(q.amt - p.amt) < 0.01 && Math.abs(q.ts - p.ts) < 3 * 864e5 && (!q.l4 || !p.l4 || q.l4 === p.l4); })) return;
      seenPay.push(p);
      var own = function (I) { return I.head.l4 === p.l4 || (I.head.alt || []).indexOf(p.l4) >= 0; };
      var c = items.filter(function (I) { return I.s && I.head.bank === p.bank && (!p.l4 || !I.head.l4 || own(I)); });
      var I = c.length === 1 ? c[0] : c.find(function (I) { return p.l4 && own(I); });
      if (!I) return;
      var b = I.s.bills.find(function (b) { return b.ts <= p.ts; });
      if (!b) return;
      b.paidAmt = (b.paidAmt || 0) + p.amt; b.pd = !b.pd || p.date > b.pd ? p.date : b.pd;
    });
    var paidOf = function (b, o) { if (b.paidAmt) { if (b.total != null && b.paidAmt >= b.total - 1) o.paid = b.paidAmt; else o.part = b.paidAmt; o.pd = b.pd; } return o; };
    var out = items.map(function (I) {
      var h = I.head, o = Object.assign({}, h);
      if (!I.s) return Object.assign(o, { sd: I.g[0].date, subj: I.g[0].subj, ev: {}, inPdf: I.pdfN || 1 });
      var s = I.s;
      Object.assign(o, { total: s.total, min: s.min, due: s.due, sd: s.date, subj: s.subj, ev: s.ev });
      s.via && (o.via = s.via);
      ["limit", "avail", "pts", "ptsAt", "fam", "nv"].forEach(function (k) { s[k] != null && s[k] !== "" && (o[k] = s[k]); });
      s.chk && s.chk.length && (o.chk = s.chk);
      paidOf(s.bills[0], o);
      o.hist = s.bills.slice(0, 3).map(function (b) { return paidOf(b, { due: b.due, total: b.total, min: b.min, sd: b.date }); });
      return o;
    }).sort(function (a, b) { return (a.due || "9") < (b.due || "9") ? -1 : (a.due || "9") > (b.due || "9") ? 1 : a.bank < b.bank ? -1 : 1; });
    return { items: out, miss: out.filter(function (o) { return o.inPdf; }).length };
  }
  // Statement PDFs found in the emails kept (newest first), with the bank's password hint when the email gives one.
  function pdfs(list) {
    // ck: the card the PDF belongs to (banks like HSBC and HDFC lock each card's statement with its own password).
    return (list || []).filter(function (r) { return r && r.pdf && (r.k === "st" || r.k === "miss"); }).map(function (r) { return { mid: r.id, aid: r.pdf.aid, name: r.pdf.name, size: r.pdf.size, bank: r.bank, l4: r.gl4 || r.l4 || "", date: r.date, hint: r.hint || "", ck: r.gk || r.bank + "|" + (r.l4 || ""), cn: r.gname || r.cn || "" }; });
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
    lib: { nameWords: nameWords, fields: fields, LABEL_RE: LABEL_RE, isLabel: isLabel, valOf: valOf, firstDate: firstDate, amtIn: amtIn, iso: iso, MON: MON, norm: norm, last4: last4, ptsOf: ptsOf, netOf: netOf, famOf: famOf, CAP: CAP, KEEP: KEEP, BANKS: BANKS, days: days },
    // Hand the access back to Google straight away, so nothing can read the inbox later with it.
    revoke: function (tok) {
      try { fetch("https://oauth2.googleapis.com/revoke", { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "token=" + encodeURIComponent(tok) }).catch(function () {}); } catch (e) {}
    },
    _t: { fields: function (t) { return fields(t).f; }, tables: function (h) { return tableFields(new DOMParser().parseFromString(h, "text/html")).f; }, last4: last4, parse: parse, combine: combine, ptsOf: ptsOf, netOf: netOf, cardName: cardName, bankIn: bankIn, nameWords: nameWords }
  };
})();
