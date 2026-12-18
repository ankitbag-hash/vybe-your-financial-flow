/* VybeMoney card planner: card statement emails read from Gmail, in this browser (18 Dec, Ankit chose this route).
   Loaded only when someone taps "Read from Gmail". It talks to Google only:
     accounts.google.com   sign-in and consent (a full-page visit, no pop-up)
     gmail.googleapis.com  read-only search and read of card issuers' statement and payment emails
     oauth2.googleapis.com hands the access back as soon as the read ends
   Nothing in this file sends anything to VybeMoney; the planner keeps the result in this browser only. */
(function () {
  "use strict";
  var BANKS = [["HDFC", /hdfcbank/i], ["SBI", /sbicard/i], ["ICICI", /icicibank/i], ["Axis", /axisbank|axis\.bank/i], ["HSBC", /hsbc/i],
    ["Amex", /americanexpress|aexp/i], ["IDFC FIRST", /idfcfirst/i], ["IndusInd", /indusind/i], ["Kotak", /kotak/i], ["RBL", /rblbank|rbl\.bank/i],
    ["YES", /yesbank|yes\.bank/i], ["Standard Chartered", /standardchartered|[@.]sc\.com/i], ["AU", /aubank|au\.bank/i],
    ["BOBCARD", /bobcard|bobfinancial/i], ["Federal", /federalbank|federal\.bank|scapia/i], ["Kiwi", /gokiwi/i], ["OneCard", /getonecard|onecard/i],
    ["Equitas", /equitas/i], ["CSB", /csb\.co\.in/i]];
  var FROM = "hdfcbank OR sbicard OR icicibank OR axisbank OR axis.bank.in OR hsbc OR americanexpress OR aexp OR idfcfirstbank OR indusind OR kotak OR " +
    "rblbank OR yesbank OR sc.com OR aubank OR bobcard OR bobfinancial OR federalbank OR scapia OR gokiwi OR getonecard OR equitas OR csb.co.in";
  var Q = "from:(" + FROM + ") subject:(statement OR due OR payment OR received OR bill) newer_than:100d";
  var MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };

  function rnd() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function rq(tok, path) {
    var ac = typeof AbortController === "function" ? new AbortController() : null, tm = ac && setTimeout(function () { ac.abort(); }, 20000);
    return fetch("https://gmail.googleapis.com/gmail/v1/users/me/" + path, { headers: { Authorization: "Bearer " + tok }, cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: ac ? ac.signal : undefined })
      .then(function (r) {
        tm && clearTimeout(tm);
        if (r.status === 401 || r.status === 403) { var e = new Error("auth"); e.auth = 1; throw e; }
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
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
  // The email's words only. An HTML part is parsed into an inert document: no scripts run and no images or trackers load.
  function textOf(msg) {
    var parts = []; walk(msg.payload, parts);
    var plain = parts.filter(function (x) { return x[0].indexOf("text/plain") === 0; }).map(function (x) { return x[1]; }).join(" ");
    var html = parts.filter(function (x) { return x[0].indexOf("text/html") === 0; }).map(function (x) { return x[1]; }).join(" "), t = plain;
    if (html) try {
      var d = new DOMParser().parseFromString(html, "text/html");
      d.querySelectorAll("style,script,head,title").forEach(function (n) { n.remove(); });
      d.querySelectorAll("td,th,p,div,br,tr,li,span").forEach(function (n) { n.append(" "); });
      t = (d.body ? d.body.textContent : "") + " " + plain;
    } catch (e) {}
    return t.replace(/\u00a0/g, " ").replace(/\s+/g, " ");
  }
  function hdr(msg, n) { var h = ((msg.payload || {}).headers || []).find(function (x) { return String(x.name).toLowerCase() === n; }); return h ? String(h.value) : ""; }
  function iso(y, m, d) {
    y = +y; m = +m; d = +d; if (y < 100) y += 2000;
    if (!(y > 2000 && y < 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
    return y + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  // Labels, amounts and dates in the order they appear. Statements often put labels in one table row and values in the next,
  // so each value goes to the oldest label still waiting for that kind of value.
  var MN = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";
  var TOK = new RegExp([
    "(min(?:imum)?\\.?\\s*(?:amount|amt\\.?)?\\s*(?:due|payable)|minimum\\s+payment(?:\\s+due)?)",
    "(total\\s+(?:amount\\s+)?(?:due|payable|outstanding)|total\\s+dues|statement\\s+balance|closing\\s+balance|amount\\s+payable)",
    "((?:payment\\s+)?due\\s+(?:date|by|on)|pay(?:ment)?\\s+by)",
    "\\b(\\d{1,2})[\\/\\-. ](\\d{1,2})[\\/\\-. ](\\d{4}|\\d{2})\\b",
    "\\b(\\d{1,2})(?:st|nd|rd|th)?[\\/\\-. ]?(" + MN + ")[\\/\\-., ]*(\\d{4}|\\d{2})\\b",
    "\\b(" + MN + ")\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b",
    "(?:rs\\.?|inr|₹)\\s*((?:\\d{1,3}(?:,\\d{2,3})+|\\d+)(?:\\.\\d{1,2})?)(\\s*cr\\b)?",
    "\\b((?:\\d{1,3}(?:,\\d{2,3})+)(?:\\.\\d{1,2})?|\\d+\\.\\d{2})\\b(\\s*cr\\b)?"
  ].join("|"), "gi");
  function fields(t) {
    var out = {}, q = [], m; TOK.lastIndex = 0;
    while ((m = TOK.exec(t))) {
      var at = m.index, kind = null, v = null;
      if (m[1]) { q.push(["min", at]); continue; }
      if (m[2]) { q.push(["total", at]); continue; }
      if (m[3]) { q.push(["due", at]); continue; }
      if (m[4]) { kind = "date"; v = iso(m[6], m[5], m[4]); }
      else if (m[7]) { kind = "date"; v = iso(m[9], MON[m[8].slice(0, 3).toLowerCase()], m[7]); }
      else if (m[10]) { kind = "date"; v = iso(m[12], MON[m[10].slice(0, 3).toLowerCase()], m[11]); }
      else if (m[13]) { kind = "amt"; v = m[14] ? 0 : +m[13].replace(/,/g, ""); }
      else if (m[15]) { kind = "amt"; v = m[16] ? 0 : +m[15].replace(/,/g, ""); }
      q = q.filter(function (x) { return at - x[1] < 260; });
      var i = q.findIndex(function (x) { return kind === "date" ? x[0] === "due" : x[0] !== "due"; });
      if (i < 0 || v == null) continue;
      var f = q[i][0]; q.splice(i, 1);
      if (out[f] == null) out[f] = v;
    }
    return out;
  }
  // 18 Dec (.7): every pattern here runs in time proportional to the text. The first version had a nested repeat that froze
  // the page on a line of asterisks, which bank emails often have ("Reading your Gmail…" never ended on Ankit's phone).
  function last4(t) {
    var m = /ending\s+(?:in\s+|with\s+)?(?:no\.?\s*)?[x*•]{0,16}\s?(\d{4})(?!\d)/i.exec(t) || /card\s+(?:no\.?|number)\s*[:\-]?\s*\d{4,6}[x*•]{2,12}(\d{4})(?!\d)/i.exec(t) || /[x*•]{2}[x*•\s-]{0,24}?(\d{4})(?!\d)/i.exec(t);
    return m ? m[1] : "";
  }
  var PAY = [
    /(?:payment|amount)\s+of\s+(?:rs\.?|inr|₹)\s*((?:\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d{1,2})?)\s+(?:has\s+been\s+|was\s+|is\s+)?(?:successfully\s+)?(?:received|credited|processed)/i,
    /(?:received|credited)\s+(?:your\s+|a\s+)?payment\s+of\s+(?:rs\.?|inr|₹)\s*((?:\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d{1,2})?)/i,
    /payment\s+(?:received|credited)[^0-9₹]{0,30}(?:rs\.?|inr|₹)\s*((?:\d{1,3}(?:,\d{2,3})+|\d+)(?:\.\d{1,2})?)/i
  ];
  function parse(msg) {
    var from = hdr(msg, "from"), subj = hdr(msg, "subject"), bank = (BANKS.find(function (b) { return b[1].test(from); }) || [])[0];
    if (!bank) return null;
    var t = (subj + " . " + textOf(msg)).slice(0, 60000), d = new Date(+msg.internalDate || Date.now()), date = iso(d.getFullYear(), d.getMonth() + 1, d.getDate());
    if (!/credit\s*card|card\s+(?:ending|no|number|account|statement)|[x*•]{2}\s?\d{4}/i.test(t)) return null;
    var f = fields(t), l4 = last4(t);
    if (f.total != null || (f.due && /statement|due/i.test(subj))) return { k: "st", bank: bank, l4: l4, date: date, ts: +msg.internalDate || 0, total: f.total, min: f.min, due: f.due || null };
    for (var i = 0; i < PAY.length; i++) { var m = PAY[i].exec(t); if (m) return { k: "pay", bank: bank, l4: l4, date: date, ts: +msg.internalDate || 0, amt: +m[1].replace(/,/g, "") }; }
    return /statement/i.test(subj) ? { k: "miss", bank: bank } : null;
  }
  function combine(list) {
    var by = {}, pays = [], miss = 0;
    list.forEach(function (x) {
      if (!x) return;
      if (x.k === "miss") { miss++; return; }
      if (x.k === "pay") { pays.push(x); return; }
      var key = x.bank + "|" + x.l4, o = by[key];
      if (!o || x.ts > o.ts) by[key] = Object.assign({}, x, { total: x.total != null ? x.total : o && o.due === x.due ? o.total : null, min: x.min != null ? x.min : o && o.due === x.due ? o.min : null });
      else if (o.due === x.due) { if (o.total == null && x.total != null) o.total = x.total; if (o.min == null && x.min != null) o.min = x.min; }
    });
    var items = Object.keys(by).map(function (k) { return by[k]; });
    pays.forEach(function (p) {
      var c = items.filter(function (s) { return s.bank === p.bank && (!p.l4 || !s.l4 || s.l4 === p.l4); });
      var s = c.length === 1 ? c[0] : c.find(function (s) { return s.l4 && s.l4 === p.l4; });
      if (!s || p.ts < s.ts) return;
      s.paidAmt = (s.paidAmt || 0) + p.amt; s.pd = !s.pd || p.date > s.pd ? p.date : s.pd;
    });
    return {
      items: items.map(function (s) {
        var o = { bank: s.bank, l4: s.l4, total: s.total, min: s.min, due: s.due, sd: s.date };
        if (s.paidAmt) { if (s.total != null && s.paidAmt >= s.total - 1) o.paid = s.paidAmt; else o.part = s.paidAmt; o.pd = s.pd; }
        return o;
      }).sort(function (a, b) { return (a.due || "9") < (b.due || "9") ? -1 : 1; }),
      miss: miss
    };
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
    read: function (tok, prog) {
      return rq(tok, "messages?maxResults=60&q=" + encodeURIComponent(Q)).then(function (r) {
        var ids = (r.messages || []).map(function (m) { return m.id; }), out = [], i = 0;
        function next() {
          try { prog && prog(Math.min(i, ids.length), ids.length); } catch (e) {}
          var batch = ids.slice(i, i + 6); i += 6;
          if (!batch.length) return Promise.resolve();
          return Promise.all(batch.map(function (id) {
            return rq(tok, "messages/" + encodeURIComponent(id) + "?format=full").then(parse).catch(function (e) { if (e && e.auth) throw e; return null; });
          })).then(function (rs) { out = out.concat(rs); return next(); });
        }
        return next().then(function () { var c = combine(out); c.n = ids.length; return c; });
      });
    },
    // Hand the access back to Google straight away, so nothing can read the inbox later with it.
    revoke: function (tok) {
      try { fetch("https://oauth2.googleapis.com/revoke", { method: "POST", mode: "no-cors", credentials: "omit", referrerPolicy: "no-referrer", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "token=" + encodeURIComponent(tok) }).catch(function () {}); } catch (e) {}
    },
    _t: { fields: fields, last4: last4, parse: parse, combine: combine }
  };
})();
