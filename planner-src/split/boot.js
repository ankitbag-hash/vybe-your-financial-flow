(function () {
  "use strict";
  // Loads the planner from VybeMoney's server. The page itself holds no card data and no engine:
  // a short-lived visitor pass unlocks the runtime (data + engine + interface) for this browser,
  // and the optimiser search runs on the server.
  var API = "/api/public/card-planner/";
  var KEYS = ["elig", "feeCap", "gates", "held", "inc", "jewelBrand", "ltf", "max", "merchant", "opts", "prime", "pump", "pv", "spend", "stays", "mode", "val", "hdfcRel"];
  var pass = null, passAt = 0;
  // speed (6 Dec): someone with a saved plan sees an outline of their home page while the planner loads, not the intro text
  var saved = null;
  try { saved = JSON.parse(localStorage.getItem("four-card-ledger.v1") || "null"); } catch (e) {}
  if (saved && ((saved.held && saved.held.length) || saved.onb)) {
    document.documentElement.classList.add("vm-ret");
    var bm = document.getElementById("bootMsg");
    if (bm) bm.textContent = "Loading your plan…";
  }
  var passOk, passReady = new Promise(function (ok) { passOk = ok; });
  function msg(t, retry) {
    var m = document.getElementById("bootMsg");
    if (!m) return;
    m.textContent = t;
    if (retry) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "btn sm"; b.textContent = "Try again"; b.style.marginLeft = "10px";
      b.addEventListener("click", function () { location.reload(); });
      m.appendChild(b);
    }
  }
  function getPass(force) {
    if (pass && !force && Date.now() - passAt < 20 * 60 * 1000) return Promise.resolve(pass);
    return fetch(API + "session", { method: "POST", headers: { "content-type": "application/json" }, body: "{}", credentials: "same-origin", cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("session " + r.status); return r.json(); })
      .then(function (j) { pass = j.pass; passAt = Date.now(); if (j.sb) window.VM_SB_CFG = j.sb; passOk(); return pass; });
  }
  function pick(cfg) {
    var o = {};
    KEYS.forEach(function (k) { if (cfg && cfg[k] !== undefined) o[k] = cfg[k]; });
    return o;
  }
  // a search asked for early (while the planner itself downloads), kept for the planner's first identical request
  var early = {};
  // fast (13 Dec): a quick first answer; the full search follows and refines it
  window.VM_SEARCH = function (cfg, pre, fast) {
    var body = JSON.stringify(fast ? { cfg: pick(cfg), fast: 1 } : { cfg: pick(cfg) });
    if (!pre && early[body]) { var q = early[body]; delete early[body]; return q; }
    if (pre) return (early[body] = window.VM_SEARCH(cfg, 0, fast));
    function go(force) {
      return getPass(force).then(function (p) {
        var ctl = typeof AbortController === "function" ? new AbortController() : null;
        var t = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : 0;
        return fetch(API + "search", { method: "POST", headers: { "content-type": "application/json", "x-vm-pass": p }, body: body, credentials: "same-origin", cache: "no-store", signal: ctl ? ctl.signal : undefined })
          .finally(function () { clearTimeout(t); });
      });
    }
    // 13 Dec issue audit (14): remember why a search failed, so the page can say "busy" or "slow" instead of "could not reach"
    function why(r) { window.VM_SEARCH_ERR = r; return null; }
    return go(false).then(function (r) { return r.status === 401 ? go(true) : r; })
      .then(function (r) { if (r.ok) return r.json(); return why(r.status === 429 ? "busy" : "server"); })
      .then(function (j) { if (j && j.f) { window.VM_SEARCH_ERR = ""; return j.f; } return j === null ? null : why("server"); })
      .catch(function (e) { return why(e && e.name === "AbortError" ? "timeout" : (typeof navigator !== "undefined" && navigator.onLine === false) ? "offline" : "network"); });
  };
  window.VM_EVENTS = true;
  window.VM_ACCOUNT_STATE = { signedIn: false };
  function addScript(src) {
    return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  var accP = null;
  function loadAccount() {
    if (!accP) accP = (window.supabase ? Promise.resolve() : addScript("/creditcardplanner/vendor/supabase.js")).then(function () { return addScript("/creditcardplanner/account.js?v=4"); });
    return accP;
  }
  window.VM_ACCOUNT_RENDER = function (el) {
    loadAccount().then(function () { return (window.VM_SB_CFG ? Promise.resolve() : getPass(true)); }).then(function () { window.VM_ACCOUNT.render(el); })
      .catch(function () { if (el) el.innerHTML = '<p class="small">Sign-in is not available right now. You can keep using the planner as a guest.</p>'; });
  };
  function hasSession() {
    try { for (var i = 0; i < localStorage.length; i++) if (/^sb-.+-auth-token$/.test(localStorage.key(i))) return true; } catch (e) {}
    return false;
  }
  function prepareAccount() {
    // signed in on VybeMoney: line up this browser and the account copy before the planner reads its data
    if (!hasSession()) return Promise.resolve();
    var t = new Promise(function (ok) { setTimeout(ok, 6000); });
    return Promise.race([t, Promise.all([getPass(false), loadAccount()]).then(function () { return window.VM_ACCOUNT.prepare(window.VM_SB_CFG); })]).catch(function () {});
  }
  document.addEventListener("click", function (e) { var t = e.target; if (t && t.closest && t.closest("[data-vm-retry]")) location.reload(); });
  function load(force) {
    return getPass(force).then(function (p) {
      return fetch(API + "runtime", { headers: { "x-vm-pass": p }, credentials: "same-origin", cache: "no-store" });
    });
  }
  // The runtime is kept on this device, keyed by the page's build id, so a repeat visit starts at once. It is used only
  // when its build id is exactly the page's (10 Dec): after a release the new runtime is fetched before the planner starts,
  // so no visitor ever runs an earlier build. The page itself is always checked with the server (max-age=0).
  var meta = document.querySelector('meta[name="vm-build"]'), BUILD = meta ? meta.getAttribute("content") : "";
  var CK = "/creditcardplanner/__rt/" + BUILD;
  var sm = document.querySelector('meta[name="vm-shell"]'), SHELL = sm ? sm.getAttribute("content") : "0";
  function cacheGet() {
    if (!BUILD || !window.caches) return Promise.resolve(null);
    return caches.open("vm-rt").then(function (c) { return c.match(CK); }).then(function (r) { return r ? r.text() : null; }).catch(function () { return null; });
  }
  function cachePut(code) {
    if (!BUILD || !window.caches || !code) return;
    caches.open("vm-rt").then(function (c) {
      return c.keys().then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k.url.indexOf(BUILD) < 0; }).map(function (k) { return c.delete(k); }));
      }).then(function () { return c.put(CK, new Response(code, { headers: { "content-type": "text/javascript", "x-vm-shell": SHELL } })); });
    }).catch(function () {});
  }
  // Release G2: without a pass yet, ask for the pass and the runtime in one request (POST); older servers fall back to two
  function loadOne() {
    return fetch(API + "runtime", { method: "POST", headers: { "content-type": "application/json" }, body: "{}", credentials: "same-origin", cache: "no-store" })
      .then(function (r) {
        var p = r.ok && r.headers.get("x-vm-pass");
        if (!p) return load(false);
        pass = p; passAt = Date.now(); passOk();
        try { var sb = r.headers.get("x-vm-sb"); if (sb) window.VM_SB_CFG = JSON.parse(decodeURIComponent(sb)); } catch (e) {}
        return r;
      }, function () { return load(false); });
  }
  // the Travel tab's country guides and airports, fetched when Travel needs them
  window.VM_TRAVEL = function () {
    function go(force) { return getPass(force).then(function (p) { return fetch(API + "travel", { headers: { "x-vm-pass": p }, credentials: "same-origin" }); }); }
    return go(false).then(function (r) { return r.status === 401 ? go(true) : r; }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  };
  // 13 Dec issue audit (6): a shared trip link (#country.xx) starts fetching the guides at once, beside the runtime,
  // instead of after the planner has started; the planner's first VM_TRAVEL call picks up this request
  if (/^#(country\.|travel)/.test(location.hash || "")) {
    var trEarly = window.VM_TRAVEL(), trFn = window.VM_TRAVEL;
    window.VM_TRAVEL = function () { var p = trEarly; trEarly = null; return p ? p.then(function (d) { return d || trFn(); }) : trFn(); };
  }
  function fetchCode() {
    return (pass ? load(false) : loadOne())
      .then(function (r) { return r.status === 401 ? load(true) : r; })
      .then(function (r) {
        if (!r.ok) throw new Error("runtime " + r.status);
        return r.text();
      });
  }
  function run(code) {
    var url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
    var s = document.createElement("script");
    s.src = url;
    s.onload = function () { URL.revokeObjectURL(url); window.VM_ACCOUNT && window.VM_ACCOUNT.startSync(); };
    s.onerror = function () { msg("The planner could not start. Please reload the page.", true); };
    document.body.appendChild(s);
  }
  // speed (8 Dec): with a plan already in this browser, start the planner at once and line up the account in the
  // background. If the account copy replaces this browser's plan, reload once so the planner shows the account copy.
  var local = !!(saved && ((saved.held && saved.held.length) || saved.onb));
  function accountLater() {
    if (!hasSession()) return;
    // reload only when the account copy really replaced this browser's plan (account.js v4 reports it); comparing the
    // stored text reloaded every signed-in visit, because Postgres and the planner order the plan's keys differently
    Promise.all([getPass(false), loadAccount()]).then(function () { return window.VM_ACCOUNT.prepare(window.VM_SB_CFG); }).then(function (changed) {
      if (changed === true) { window.VM_HOLD_SAVE = 1; location.reload(); return; }
      window.VM_ACCOUNT && window.VM_ACCOUNT.startSync();
    }).catch(function () {});
  }
  cacheGet().then(function (cached) {
    if (cached && local) { run(cached); accountLater(); return; }
    if (cached) { prepareAccount().then(function () { run(cached); }); return; }
    return fresh();
  }).catch(function (e) {
    // 10 Dec (report H): say why. A busy shared network (an office, or a mobile network sharing one address) can hit
    // the hourly limit; that is not a connection problem
    if (/ 429$/.test(String(e && e.message))) { track429(); msg("Lots of visits from your network right now, so the planner is paused for a few minutes. Please try again shortly.", true); return; }
    msg("Could not reach VybeMoney's server, so the planner can't load. Check your connection and try again.", true);
  });
  function track429() { try { typeof window.gtag === "function" && window.gtag("event", "vm_runtime_429"); } catch (e) {} }
  // 10 Dec: a tab left open across a release. The page asks the server for the live build id (a tiny file, never cached)
  // when the visitor comes back to the tab, when the browser restores the page from its back/forward cache, and every
  // 15 minutes while it is in view. On a new build: back after 10 minutes or more away with nothing being typed or open,
  // the page reloads itself (the plan is kept in this browser); otherwise a note at the bottom offers a one-tap reload.
  var hidAt = 0, lastChk = Date.now(), noted = false;
  function busy() {
    var a = document.activeElement;
    if (document.querySelector("dialog[open]")) return true;
    return !!(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.value);
  }
  function check(away) {
    if (!BUILD || noted) return;
    lastChk = Date.now();
    fetch("/creditcardplanner/version.json", { cache: "no-store", credentials: "omit" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.build || j.build === BUILD) return;
        // one automatic reload per new build in this tab, so a server still rolling out can never cause a reload loop
        if (away >= 600000 && !busy()) {
          var once = false;
          try { once = sessionStorage.getItem("vm-rel") !== j.build; if (once) sessionStorage.setItem("vm-rel", j.build); } catch (e) {}
          if (once) { location.reload(); return; }
        }
        newReady();
      }).catch(function () {});
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") { hidAt = Date.now(); return; }
    var away = hidAt ? Date.now() - hidAt : 0; hidAt = 0;
    if (away >= 60000 || Date.now() - lastChk >= 300000) check(away);
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted) check(600000); });
  setInterval(function () { if (document.visibilityState === "visible") check(0); }, 900000);
  // a quiet note at the bottom, never a pop-up; stays until the visitor reloads or closes it
  function newReady() {
    noted = true; window.VM_NEW_READY = 1;
    if (document.getElementById("vmNew")) return;
    var d = document.createElement("div");
    d.id = "vmNew"; d.className = "vtoast"; d.setAttribute("role", "status");
    d.innerHTML = '<span>A newer version of the planner is ready.</span> <button type="button" class="linkbtn" data-r>Reload</button> <button type="button" class="linkbtn" data-x aria-label="Close">\u00d7</button>';
    d.querySelector("[data-r]").addEventListener("click", function () { location.reload(); });
    d.querySelector("[data-x]").addEventListener("click", function () { d.remove(); });
    document.body.appendChild(d);
  }
  function fresh() {
    // a new build or a first visit: fetch the planner and line up the account at the same time, and start the first search
    // as soon as a pass arrives so it runs while the planner downloads (results kept from an older build are never used)
    var codeP = fetchCode();
    var accP = local ? passReady : passReady.then(prepareAccount);
    if (local) codeP.then(function () { accountLater(); }, function () {});
    accP.then(function () {
      try {
        var s = JSON.parse(localStorage.getItem("four-card-ledger.v1") || "null");
        // 18 Dec: the quick search too, so the planner can show the server's best cards in about a second
        if (s && s.held && s.spend) { window.VM_SEARCH(s, 1); window.VM_SEARCH(s, 1, 1); }
      } catch (e) {}
    });
    return Promise.all([codeP, accP]).then(function (r) {
      cachePut(r[0]);
      run(r[0]);
    });
  }
})();
