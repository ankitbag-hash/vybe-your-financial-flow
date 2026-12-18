/* VybeMoney card planner: card statement PDFs opened in this browser (18 Dec .9, Ankit: "transactions from the statement
   using password", spending trends, fees, limit, points).
   The PDF comes from a statement email the person's Gmail read found, or from a file they pick. Its password is typed by the
   person, passed to pdf.js (Mozilla's PDF reader, served from this site) in this browser, and never sent anywhere. The figures
   and transactions read stay in this browser. Loaded only when a statement is opened; needs gmail.js (window.VMG.lib). */
(function () {
  "use strict";
  var L = window.VMG && window.VMG.lib;
  if (!L) return;
  var BASE = "/creditcardplanner/vendor/pdfjs/", lib = null;
  function pdfjs() {
    if (!lib) lib = import(BASE + "pdf.min.js").then(function (m) { m.GlobalWorkerOptions.workerSrc = BASE + "pdf.worker.min.js"; return m; }).catch(function (e) { lib = null; throw e; });
    return lib;
  }
  var norm = L.norm;

  // Text of each page, put back into lines and cells the way it is printed: items at the same height make a line, and a wide gap
  // between items starts a new cell (a new column).
  function linesOf(doc) {
    var n = Math.min(doc.numPages, 30), out = [], chain = Promise.resolve();
    for (var p = 1; p <= n; p++) (function (p) {
      chain = chain.then(function () { return doc.getPage(p); }).then(function (pg) { return pg.getTextContent(); }).then(function (tc) {
        var it = tc.items.filter(function (i) { return i.str && i.str.trim(); }).map(function (i) {
          var h = Math.abs(i.transform[3]) || i.height || 8;
          return { s: i.str, x: i.transform[4], y: i.transform[5], w: i.width || i.str.length * h * 0.5, h: h };
        }).sort(function (a, b) { return b.y - a.y || a.x - b.x; });
        var rows = [];
        it.forEach(function (i) {
          var r = rows.length && rows[rows.length - 1];
          if (r && Math.abs(r.y - i.y) <= Math.max(2, i.h * 0.45)) r.it.push(i); else rows.push({ y: i.y, it: [i] });
        });
        rows.forEach(function (r) {
          r.it.sort(function (a, b) { return a.x - b.x; });
          var cells = [], c = null;
          r.it.forEach(function (i) {
            var gap = c ? i.x - c.x1 : 0;
            if (!c || gap > Math.max(6, i.h * 0.9)) { c = { t: i.s, x0: i.x, x1: i.x + i.w }; cells.push(c); }
            else { c.t += (gap > i.h * 0.12 && !/\s$/.test(c.t) && !/^\s/.test(i.s) ? " " : "") + i.s; c.x1 = Math.max(c.x1, i.x + i.w); }
          });
          cells.forEach(function (c) { c.t = norm(c.t); });
          cells = cells.filter(function (c) { return c.t; });
          cells.length && out.push({ p: p, y: r.y, cells: cells, t: cells.map(function (c) { return c.t; }).join("  ") });
        });
      });
    })(p);
    return chain.then(function () { return out; });
  }

  // A label cell, then its value in the same cell, the next cell, or the cell printed under it (header row, then value row).
  var DATEISH = /^\s*\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4}|^\s*\d{1,2}[\s\-]?[a-z]{3}/i;
  function val(kind, t) {
    if (kind === "amt" && DATEISH.test(t)) return null;
    return L.valOf(kind, t);
  }
  function under(lines, li, c) {
    for (var j = li + 1; j <= li + 2 && j < lines.length; j++) {
      if (lines[j].p !== lines[li].p) return null;
      var best = null, bo = -1;
      lines[j].cells.forEach(function (d) {
        var o = Math.min(c.x1, d.x1) - Math.max(c.x0, d.x0), cd = Math.abs((c.x0 + c.x1) / 2 - (d.x0 + d.x1) / 2);
        var sc = o > 0 ? 1e4 + o : cd < 50 ? 50 - cd : -1;
        sc > bo && (bo = sc, best = d);
      });
      if (best) return best;
    }
    return null;
  }
  function pairs(lines) {
    var out = {}, ev = {};
    lines.forEach(function (ln, li) {
      ln.cells.forEach(function (c, ci) {
        for (var i = 0; i < L.LABEL_RE.length; i++) {
          var X = L.LABEL_RE[i], m = X[2].exec(c.t);
          if (!m) continue;
          var f = X[0], kind = X[1] === "date2" ? "date" : X[1];
          if (!L.CAP[f] || out[f] != null || c.t.length > 60) return;
          var rest = c.t.slice(m[0].length).replace(/^[\s:\-–=]+/, ""), v = rest ? val(kind, rest) : null;
          var nx = ln.cells[ci + 1];
          if (!v && !rest && nx && !L.isLabel(nx.t)) v = val(kind, nx.t);
          if (!v && !rest) { var u = under(lines, li, c); u && !L.isLabel(u.t) && (v = val(kind, u.t)); }
          if (v) { out[f] = v.v; ev[f] = norm(m[0]) + " → " + v.raw; }
          return;
        }
      });
    });
    return { f: out, ev: ev };
  }

  // Merchants to the planner's spend groups, and bank charges with their reversals.
  var CATS = [
    [/NETFLIX|SPOTIFY|YOUTUBE|GOOGLE ?PLAY|GOOGLE \*|APPLE\.COM|ITUNES|PRIME ?VIDEO|AMAZON ?PRIME|HOTSTAR|JIOCINEMA|JIO ?HOTSTAR|SONYLIV|ZEE5|MICROSOFT|ADOBE|OPENAI|CHATGPT|ANTHROPIC|CANVA|NOTION|DROPBOX|ICLOUD|LINKEDIN/, "subscriptions"],
    [/AMAZON|AMZN/, "amazon"], [/FLIPKART|MYNTRA/, "flipkart"], [/SWIGGY|INSTAMART|DINEOUT/, "swiggy"], [/ZOMATO|BLINKIT|ZEPTO/, "zomato"],
    [/IRCTC/, "rail"],
    [/INDIGO|INTERGLOBE|AIR ?INDIA|VISTARA|AKASA|SPICEJET|AIR ?ASIA|EMIRATES|QATAR ?AIR|ETIHAD|SINGAPORE ?AIR|LUFTHANSA|BRITISH ?AIR|AIRLINE|AIRWAYS|CLEARTRIP|IXIGO|YATRA|EASEMYTRIP|MAKEMYTRIP|\bMMT\b/, "flights"],
    [/MARRIOTT|\bTAJ\b|IHCL|HYATT|HILTON|ACCOR|NOVOTEL|\bIBIS\b|\bOYO\b|AGODA|BOOKING\.COM|AIRBNB|HOTEL|RESORT|LEMON TREE|RADISSON|\bITC\b/, "hotels"],
    [/HPCL|BPCL|IOCL|INDIAN OIL|BHARAT PETRO|HINDUSTAN PETRO|\bSHELL\b|NAYARA|PETROL|\bFUEL|FILLING STATION|SERVICE STATION|\bHP PAY\b/, "fuel"],
    [/BIGBASKET|BBNOW|DMART|AVENUE SUPER|RELIANCE (?:FRESH|SMART|RETAIL)|SMART BAZAAR|MORE RETAIL|NATURE.?S BASKET|STAR BAZAAR|SPENCER|SUPERMARKET|GROCER|JIOMART|MILKBASKET|LULU/, "grocery"],
    [/ELECTRICITY|BESCOM|MSEDCL|MAHAVITARAN|TATA POWER|ADANI ELEC|TORRENT POWER|\bBSES|\bCESC|TNEB|TANGEDCO|KSEB|UPPCL|MAHANAGAR GAS|\bIGL\b|INDRAPRASTHA GAS|GUJARAT GAS|WATER (?:BILL|BOARD|SUPPLY)/, "utilities"],
    [/AIRTEL|RELIANCE JIO|\bJIO\b|VODAFONE|\bVI\b|BSNL|ACT FIBERNET|HATHWAY|TATA PLAY|TATASKY|DISH ?TV|\bD2H\b|SUN DIRECT|EXCITEL/, "telecom"],
    [/INSURANCE|\bLIC\b|LIFE INS|HDFC LIFE|ICICI PRU|ICICI LOMBARD|STAR HEALTH|NIVA BUPA|CARE HEALTH|BAJAJ ALLIANZ|TATA AIG|POLICYBAZAAR|DIGIT INS|\bACKO\b|MAX LIFE|SBI LIFE/, "insurance"],
    [/APOLLO|PHARM|MEDPLUS|\b1MG\b|NETMEDS|HOSPITAL|CLINIC|DIAGNOSTIC|HEALTHCARE|MEDICAL|CHEMIST/, "medical"],
    [/\bUBER\b|\bOLA\b|OLACABS|RAPIDO|BLUSMART|\bMETRO\b|BMTC|FASTAG|\bNETC\b|PARKING|NAMMA YATRI/, "transport"],
    [/SCHOOL|COLLEGE|UNIVERSITY|ACADEMY|EDUCATION|BYJU|UNACADEMY|COURSERA|UDEMY|TUITION/, "education"],
    [/\bRENT\b|NOBROKER|REDGIRAFFE/, "rent"],
    [/TANISHQ|KALYAN|MALABAR|JOYALUKKAS|CARATLANE|JEWEL|BLUESTONE|SENCO/, "jewel"],
    [/CROMA|RELIANCE DIGITAL|VIJAY SALES|APPLE (?:STORE|INDIA)|IMAGINE|UNICORN|SAMSUNG|ONEPLUS|XIAOMI|\bDELL\b|LENOVO/, "electronics"],
    [/RESTAURANT|\bCAFE|COFFEE|STARBUCKS|DOMINO|MCDONALD|\bKFC\b|PIZZA|BURGER|BARBEQUE|\bBBQ\b|SUBWAY|HALDIRAM|BIKANERVALA|CHAAYOS|THIRD WAVE|\bBAR\b|BREW|\bPUB\b|KITCHEN|DHABA|BISTRO|BAKERY|SWEETS/, "dining"],
    [/GST PAYMENT|INCOME TAX|TAX PAYMENT|CBDT|TIN NSDL|PROTEAN|GSTN/, "govt"],
    [/\bUPI\b/, "upi"],
    [/\.COM\b|WWW\.|PAYU|RAZORPAY|CCAVENUE|PAYTM|BILLDESK|CASHFREE|JUSPAY|ONLINE/, "online"]
  ];
  var FX = /\b(?:USD|EUR|GBP|AED|SGD|THB|JPY|AUD|CAD|CHF|MYR|HKD|IDR|VND|LKR|NPR|QAR|SAR|NZD|KRW|CNY|TRY|ZAR)\b/;
  function cat(d, line) {
    var u = String(d || "").toUpperCase();
    if (FX.test(line || u)) return "intl";
    for (var i = 0; i < CATS.length; i++) if (CATS[i][0].test(u)) return CATS[i][1];
    return "offline";
  }
  var CHG = [
    ["annual", /ANNUAL (?:MEMBERSHIP )?FEES?|MEMBERSHIP FEES?|RENEWAL FEES?|ANNUAL CHARGES?/],
    ["joining", /JOINING FEES?|FIRST YEAR FEES?|ENROL+MENT FEES?/],
    ["late", /LATE (?:PAYMENT )?(?:FEES?|CHARGES?)/],
    ["interest", /FINANCE CHARGES?|INTEREST (?:CHARGE|ON|AMOUNT)|^INTEREST\b/],
    ["fuelsur", /FUEL SURCHARGE/],
    ["forex", /MARK-?UP|CROSS CURRENCY|FOREIGN CURRENCY (?:TRANSACTION )?(?:FEE|CHARGE|MARKUP)|CURRENCY CONVERSION|DCC (?:FEE|CHARGE)/],
    ["cash", /CASH (?:ADVANCE|WITHDRAWAL) (?:FEES?|CHARGES?)|ATM (?:FEE|CHARGE)/],
    ["overlimit", /OVER ?LIMIT/],
    ["emi", /PROCESSING FEES?|EMI (?:PROCESSING|CONVERSION) FEES?|PRE-?CLOSURE|FORECLOSURE/],
    ["redeem", /REDEMPTION (?:FEE|CHARGE)|REWARD REDEMPTION/],
    ["gst", /^(?:IGST|CGST|SGST|UTGST|GST)\b|\b(?:IGST|CGST|SGST)\b|GST ON |SERVICE TAX/],
    ["platform", /(?:RENT|EDUCATION|UTILITY|UTILITIES|WALLET|GAMING|FUEL) (?:TRANSACTION )?(?:FEES?|CHARGES?)|CONVENIENCE FEE|SURCHARGE|TRANSACTION FEE|PLATFORM FEE/],
    ["other", /CHEQUE BOUNCE|RETURN(?:ED)? PAYMENT|DISHONOU?R|CARD REPLACEMENT|REISSUE FEE|STATEMENT (?:FEE|CHARGE)|DUPLICATE STATEMENT/]
  ];
  function chg(d) {
    var u = String(d || "").toUpperCase();
    for (var i = 0; i < CHG.length; i++) if (CHG[i][1].test(u)) return CHG[i][0];
    return "";
  }
  var CREDITW = /PAYMENT\s*(?:RECEIVED|RECD|-?\s*THANK)|THANK\s*YOU|\bNEFT\b|\bIMPS\b|REFUND|REVERSAL|REVERSED|CASHBACK|CASH BACK|WAIVER|WAIVED|CREDIT ADJ/i;

  // A transaction line: a date first, an amount with paise last, the words in between.
  var D1 = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4}|\d{2})\b/, D2 = /^(\d{1,2})[\s\-]?([a-z]{3})[a-z]*[\s\-,]*(\d{4}|\d{2})\b/i, TM = /^\s*[|,]?\s*\d{1,2}:\d{2}(?::\d{2})?(?:\s*[ap]m)?/i;
  var MONEY = /(\+|-)?(\s*)(?:₹|rs\.?|inr)?\s*(\d{1,3}(?:,\d{2,3})+|\d+)\.(\d{2})(?![\d,])\s*(cr|dr|c|d)?\b/gi;
  function lineDate(t) {
    var m = D1.exec(t), v = null;
    if (m) v = L.iso(m[3], m[2], m[1]);
    else if ((m = D2.exec(t)) && L.MON[m[2].toLowerCase()]) v = L.iso(m[3], L.MON[m[2].toLowerCase()], m[1]);
    return v ? { v: v, len: m[0].length } : null;
  }
  function moneyIn(t) {
    var out = [], m; MONEY.lastIndex = 0;
    while ((m = MONEY.exec(t))) out.push({ i: m.index, end: m.index + m[0].length, sign: m[1] === "+" || (m[1] === "-" && !m[2]) ? m[1] : "", v: +(m[3].replace(/,/g, "") + "." + m[4]), sfx: (m[5] || "").toLowerCase() });
    return out;
  }
  function txnsOf(lines, sd) {
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].t, d = lineDate(t);
      if (!d) continue;
      var rest = t.slice(d.len), tm = TM.exec(rest);
      tm && (rest = rest.slice(tm[0].length));
      var mm = moneyIn(rest), extra = "";
      // A long description can wrap onto the next line, with the amount there.
      if (!mm.length && i + 1 < lines.length && !lineDate(lines[i + 1].t) && lines[i + 1].p === lines[i].p) {
        var nx = lines[i + 1].t, nm = moneyIn(nx);
        if (nm.length) { rest = rest + " " + nx; mm = moneyIn(rest); i++; }
      }
      if (!mm.length) continue;
      var a = mm[mm.length - 1], first = mm[0];
      var desc = rest.slice(0, first.i).replace(/\b\d{6,}\b/g, " ").replace(/[|]/g, " ").replace(FX, " ").replace(/\s+-?\d{1,6}\s*$/g, " ");
      desc = norm(desc).replace(/^[\s\-:,.]+|[\s\-:,.]+$/g, "");
      if ((desc.match(/[a-z]/gi) || []).length < 3 || a.v <= 0) continue;
      if (/^(?:statement|payment due|minimum|total|opening|closing|credit limit|available)/i.test(desc)) continue;
      var after = rest.slice(a.end, a.end + 6), cr = a.sfx === "cr" || a.sfx === "c" || a.sign === "+" || a.sign === "-" || /^\s*cr\b/i.test(after) ? 1 : a.sfx === "dr" || a.sfx === "d" ? 0 : CREDITW.test(desc) ? 1 : 0;
      if (sd && (L.days(d.v, sd) < -75 || L.days(d.v, sd) > 5)) continue;
      var c = chg(desc);
      out.push([d.v, desc.slice(0, 70), a.v, cr, c ? "" : cr ? "" : cat(desc, t), c]);
    }
    return out;
  }
  var BANKN = [["HDFC", /HDFC\s*Bank/gi], ["ICICI", /ICICI\s*Bank/gi], ["Axis", /Axis\s*Bank/gi], ["SBI", /SBI\s*Card/gi], ["Amex", /American\s*Express/gi], ["HSBC", /\bHSBC\b/gi],
    ["IDFC FIRST", /IDFC\s*FIRST/gi], ["IndusInd", /IndusInd/gi], ["Kotak", /Kotak/gi], ["RBL", /\bRBL\b/gi], ["YES", /YES\s*BANK/gi], ["Standard Chartered", /Standard\s*Chartered/gi],
    ["AU", /AU\s*Small\s*Finance|\bAU\s*Bank/gi], ["BOBCARD", /BOBCARD|Bank\s+of\s+Baroda/gi], ["Federal", /Federal\s*Bank/gi], ["OneCard", /OneCard/gi], ["Kiwi", /\bKiwi\b/gi], ["Equitas", /Equitas/gi], ["CSB", /CSB\s*Bank/gi]];
  function bankOf(t) {
    var best = "", n = 0;
    BANKN.forEach(function (b) { var c = (t.match(b[1]) || []).length; c > n && (n = c, best = b[0]); });
    return best;
  }
  var LABELS = { annual: "Annual fee", joining: "Joining fee", late: "Late payment fee", interest: "Interest (finance charges)", fuelsur: "Fuel surcharge", forex: "Forex markup",
    cash: "Cash withdrawal fee", overlimit: "Over-limit fee", emi: "EMI processing fee", redeem: "Points redemption fee", gst: "GST on charges", platform: "Platform or convenience fee", other: "Other bank charges" };

  function cardName(t) {
    var re = /((?:[A-Za-z0-9&+'.\-]+\s+){1,7})credit\s+card/ig, m, out = [];
    while ((m = re.exec(t)) && out.length < 3) { var x = norm(m[1]); x.length > 3 && out.indexOf(x) < 0 && out.push(x.slice(-70)); }
    return out.join(" | ");
  }
  function parse(lines, ctx) {
    ctx = ctx || {};
    var text = lines.map(function (l) { return l.t; }).join(" \n "), head = lines.slice(0, 80).map(function (l) { return l.t; }).join(" ");
    var P = pairs(lines), X = L.fields(text), f = {}, ev = {};
    L.KEEP.forEach(function (k) { if (P.f[k] != null) { f[k] = P.f[k]; ev[k] = P.ev[k]; } else if (X.f[k] != null) { f[k] = X.f[k]; ev[k] = X.ev[k]; } });
    if (f.min != null && f.total != null && f.min > f.total + 1) { delete f.min; delete ev.min; }
    if (f.limit != null && f.avail != null && f.avail > f.limit + 1) { delete f.avail; delete ev.avail; }
    // 18 Dec (.11, Ankit's HSBC statement showed "Limit ₹11" and a due date two months before the statement): a figure that
    // cannot be right is left out rather than shown. A limit is at least ₹1,000; a statement date is near the email that
    // brought it; a due date falls within 60 days after the statement date.
    if (f.limit != null && f.limit < 1000) { delete f.limit; delete ev.limit; f.avail != null && (delete f.avail, delete ev.avail); }
    if (f.sdate && ctx.date && Math.abs(L.days(f.sdate, ctx.date)) > 25) { delete f.sdate; delete ev.sdate; }
    var sd0 = f.sdate || ctx.date || null;
    if (f.due && sd0 && (L.days(f.due, sd0) < 0 || L.days(f.due, sd0) > 60)) { delete f.due; delete ev.due; }
    var sd = f.sdate || ctx.date || null, pts = L.ptsOf(text), net = L.netOf(head), tx = txnsOf(lines, sd);
    var D = 0, C = 0;
    tx.forEach(function (x) { x[3] ? (C += x[2]) : (D += x[2]); });
    D = Math.round(D * 100) / 100; C = Math.round(C * 100) / 100;
    // Do the lines read add up to the statement's own totals? Previous balance − credits + debits = total due.
    var rec = { D: D, C: C, n: tx.length, ok: null };
    if (f.prev != null && f.total != null) { rec.exp = Math.round((f.total - f.prev + C) * 100) / 100; rec.ok = Math.abs(rec.exp - D) <= 1.5; }
    else if (f.pur != null) { rec.exp = f.pur + (f.fin || 0); rec.ok = Math.abs(D - f.pur) <= 1.5 || Math.abs(D - rec.exp) <= 1.5; }
    var charges = {};
    tx.forEach(function (x) { if (!x[5]) return; var c = charges[x[5]] = charges[x[5]] || { k: x[5], label: LABELS[x[5]], amt: 0, rev: 0, n: 0, last: "" }; x[3] ? (c.rev += x[2]) : (c.amt += x[2], c.n++, c.last = x[0] > c.last ? x[0] : c.last); });
    return {
      bank: ctx.bank || bankOf(head) || "", l4: L.last4(head) || ctx.l4 || L.last4(text) || "", fam: net.fam, nv: net.v, cn: ctx.cn || cardName(head),
      sd: sd, due: f.due || null, total: f.total, min: f.min, prev: f.prev, pay: f.pay, pur: f.pur, fin: f.fin, limit: f.limit, avail: f.avail,
      pts: pts ? pts.v : null, ev: Object.assign(ev, pts ? { pts: pts.ev } : {}), txns: tx, rec: rec,
      charges: Object.keys(charges).map(function (k) { return charges[k]; })
    };
  }
  // pw: one password, or a list tried in turn on the same opened file (18 Dec .12: passwords worked out from the person's
  // details). The password that opened it is returned with the lines.
  function open(bytes, pw) {
    var list = Array.isArray(pw) ? pw.filter(function (x, i) { return typeof x === "string" && pw.indexOf(x) === i; }) : [pw || ""];
    list.length || list.push("");
    return pdfjs().then(function (P) {
      var i = 0, tried = !!list[0];
      var task = P.getDocument({ data: bytes, password: list[0], isEvalSupported: false, disableFontFace: true, useSystemFonts: false, enableXfa: false, disableAutoFetch: true, stopAtErrors: false });
      if (list.length > 1) task.onPassword = function (update, code) {
        if (++i < list.length) { list[i] && (tried = true); return update(list[i]); }
        var x = new Error("pw"); x.name = "PasswordException"; x.code = tried ? 2 : code; throw x;
      };
      return task.promise.then(function (doc) { return linesOf(doc).then(function (ls) { try { doc.destroy(); } catch (e) {} return { ls: ls, pw: list[i] }; }); }, function (e) {
        try { task.destroy(); } catch (x) {}
        var err = new Error("pdf");
        if (e && e.name === "PasswordException") err.pw = e.code === 2 ? "wrong" : "need"; else err.bad = 1;
        throw err;
      });
    });
  }
  // 18 Dec (.12, Ankit: "ask users about password combination data and the site should read the statements"): most banks build
  // the statement password from the first 4 letters of the name, the date of birth and the card's last digits. The password
  // is worked out from those details: the rule in the bank's own email first, then the bank's usual rules, then the other
  // usual combinations. N = name letters, L4 / L6 = the card's last 4 / 6 digits.
  var RULES = {
    "HDFC": [["NU", "L4"], ["NU", "DDMM"], ["NL", "DDMM"]], "SBI": [["DDMMYYYY", "L4"], ["NU", "DDMM"]], "ICICI": [["NL", "DDMM"], ["NU", "DDMM"], ["DDMMYYYY"]],
    "Axis": [["NU", "DDMM"], ["NU", "L4"]], "HSBC": [["DDMMYY", "L6"]], "IndusInd": [["NU", "DDMM"], ["NL", "DDMM"], ["DDMMYYYY"]], "IDFC FIRST": [["DDMM"], ["DDMMYYYY"]],
    "Kotak": [["DDMMYYYY"]], "RBL": [["NU", "DDMMYY"], ["NU", "DDMM"]], "YES": [["NU", "DDMM"], ["DDMMYYYY"]], "Standard Chartered": [["DDMMYYYY"]]
  };
  var GEN = [["NU", "DDMM"], ["NL", "DDMM"], ["NU", "L4"], ["NL", "L4"], ["DDMMYYYY"], ["DDMMYYYY", "L4"], ["DDMMYY", "L6"], ["NU", "DDMMYYYY"], ["NL", "DDMMYYYY"], ["NU", "DDMMYY"], ["DDMM"], ["DDMMYY"],
    ["NT", "DDMM"], ["DDMM", "L4"], ["DDMMYY", "L4"], ["L4", "DDMM"], ["NU", "YYYY"]];
  function ruleOf(h) {
    h = String(h || "").toLowerCase();
    var at = function (re) { var m = re.exec(h); return m ? m.index : -1; };
    var df = /dd\s*[\/-]?\s*mm\s*[\/-]?\s*yyyy/.test(h) ? "DDMMYYYY" : /dd\s*[\/-]?\s*mm\s*[\/-]?\s*yy\b/.test(h) ? "DDMMYY" : "DDMM";
    var cs = /lower\s*case|small\s*(?:case|letters)/.test(h) ? "NL" : /upper\s*case|capital|\bcaps\b/.test(h) ? "NU" : "N";
    var ps = [[at(/first\s+(?:four|4)\s+(?:letters|characters|alphabets)/), cs], [at(/date\s+of\s+birth|\bdob\b|\bddmm|dd\s*\/\s*mm|date\s+and\s+month/), df], [at(/last\s+(?:four|4)\s+digits/), "L4"], [at(/last\s+(?:six|6)\s+digits/), "L6"]];
    var t = ps.filter(function (x) { return x[0] >= 0; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (x) { return x[1]; });
    return t.length ? [t] : [];
  }
  // det: { n4, dob: "YYYY-MM-DD", l6: { card: "123456" } }; p: { bank, l4, alt, ck, hint, l4s }. Returns passwords to try, best first.
  function cands(det, p) {
    det = det || {}; p = p || {};
    var n = String(det.n4 || "").replace(/[^A-Za-z]/g, "").slice(0, 4), m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(det.dob || "");
    var v = { NU: [n.toUpperCase()], NL: [n.toLowerCase()], NT: [n.charAt(0).toUpperCase() + n.slice(1).toLowerCase()], N: [n.toUpperCase(), n.toLowerCase()],
      DDMM: m ? [m[3] + m[2]] : [], DDMMYY: m ? [m[3] + m[2] + m[1].slice(2)] : [], DDMMYYYY: m ? [m[3] + m[2] + m[1]] : [], YYYY: m ? [m[1]] : [],
      L4: [p.l4].concat(p.alt || [], p.l4s || []).filter(function (x, i, a) { return /^\d{4}$/.test(x || "") && a.indexOf(x) === i; }), L6: (p.ck ? [(det.l6 || {})[p.ck] || ""] : Object.keys(det.l6 || {}).map(function (x) { return det.l6[x]; })).filter(function (x) { return /^\d{6}$/.test(x || ""); }) };
    n.length < 2 && (v.NU = v.NL = v.NT = v.N = []);
    var out = [];
    ruleOf(p.hint).concat(RULES[p.bank] || [], GEN).forEach(function (t) {
      var acc = [""];
      t.forEach(function (k) { var nx = []; acc.forEach(function (a) { (v[k] || []).forEach(function (x) { x && nx.push(a + x); }); }); acc = nx; });
      acc.forEach(function (x) { x && out.indexOf(x) < 0 && out.push(x); });
    });
    return out.slice(0, 80);
  }
  window.VMS = {
    // bytes: Uint8Array of the PDF; pw: what the person typed. Resolves to the statement read; rejects with .pw = "need" | "wrong".
    read: function (bytes, pw, ctx) { return open(bytes, pw).then(function (o) { var st = parse(o.ls, ctx); st.pwUsed = o.pw; return st; }); },
    cands: cands,
    labels: LABELS,
    _t: { parse: parse, txnsOf: txnsOf, cat: cat, chg: chg, open: open, ruleOf: ruleOf, cands: cands }
  };
})();
