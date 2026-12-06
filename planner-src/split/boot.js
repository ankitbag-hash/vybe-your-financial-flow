(function () {
  "use strict";
  // Loads the planner from VybeMoney's server. The page itself holds no card data and no engine:
  // a short-lived visitor pass unlocks the runtime (data + engine + interface) for this browser,
  // and the optimiser search runs on the server.
  var API = "/api/public/card-planner/";
  var KEYS = ["elig", "feeCap", "gates", "held", "inc", "jewelBrand", "ltf", "max", "merchant", "opts", "prime", "pump", "pv", "spend", "stays", "mode", "val", "hdfcRel"];
  var pass = null, passAt = 0;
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
      .then(function (j) { pass = j.pass; passAt = Date.now(); if (j.sb) window.VM_SB_CFG = j.sb; return pass; });
  }
  function pick(cfg) {
    var o = {};
    KEYS.forEach(function (k) { if (cfg && cfg[k] !== undefined) o[k] = cfg[k]; });
    return o;
  }
  window.VM_SEARCH = function (cfg) {
    var body = JSON.stringify({ cfg: pick(cfg) });
    function go(force) {
      return getPass(force).then(function (p) {
        var ctl = typeof AbortController === "function" ? new AbortController() : null;
        var t = ctl ? setTimeout(function () { ctl.abort(); }, 20000) : 0;
        return fetch(API + "search", { method: "POST", headers: { "content-type": "application/json", "x-vm-pass": p }, body: body, credentials: "same-origin", cache: "no-store", signal: ctl ? ctl.signal : undefined })
          .finally(function () { clearTimeout(t); });
      });
    }
    return go(false).then(function (r) { return r.status === 401 ? go(true) : r; })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { return j && j.f ? j.f : null; })
      .catch(function () { return null; });
  };
  window.VM_EVENTS = true;
  window.VM_ACCOUNT_STATE = { signedIn: false };
  function addScript(src) {
    return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  var accP = null;
  function loadAccount() {
    if (!accP) accP = (window.supabase ? Promise.resolve() : addScript("/creditcardplanner/vendor/supabase.js")).then(function () { return addScript("/creditcardplanner/account.js?v=2"); });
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
    return Promise.race([t, getPass(false).then(loadAccount).then(function () { return window.VM_ACCOUNT.prepare(window.VM_SB_CFG); })]).catch(function () {});
  }
  document.addEventListener("click", function (e) { var t = e.target; if (t && t.closest && t.closest("[data-vm-retry]")) location.reload(); });
  function load(force) {
    return getPass(force).then(function (p) {
      return fetch(API + "runtime", { headers: { "x-vm-pass": p }, credentials: "same-origin", cache: "no-store" });
    });
  }
  // The runtime is kept on this device, keyed by the page's build id, so a repeat visit starts at once.
  // A fresh copy is fetched in the background and used from the next visit.
  var meta = document.querySelector('meta[name="vm-build"]'), BUILD = meta ? meta.getAttribute("content") : "";
  var CK = "/creditcardplanner/__rt/" + BUILD;
  function cacheGet() {
    if (!BUILD || !window.caches) return Promise.resolve(null);
    return caches.open("vm-rt").then(function (c) { return c.match(CK); }).then(function (r) { return r ? r.text() : null; }).catch(function () { return null; });
  }
  function cachePut(code) {
    if (!BUILD || !window.caches || !code) return;
    caches.open("vm-rt").then(function (c) {
      return c.keys().then(function (ks) {
        return Promise.all(ks.filter(function (k) { return k.url.indexOf(BUILD) < 0; }).map(function (k) { return c.delete(k); }));
      }).then(function () { return c.put(CK, new Response(code, { headers: { "content-type": "text/javascript" } })); });
    }).catch(function () {});
  }
  // Release G2: without a pass yet, ask for the pass and the runtime in one request (POST); older servers fall back to two
  function loadOne() {
    return fetch(API + "runtime", { method: "POST", headers: { "content-type": "application/json" }, body: "{}", credentials: "same-origin", cache: "no-store" })
      .then(function (r) {
        var p = r.ok && r.headers.get("x-vm-pass");
        if (!p) return load(false);
        pass = p; passAt = Date.now();
        try { var sb = r.headers.get("x-vm-sb"); if (sb) window.VM_SB_CFG = JSON.parse(decodeURIComponent(sb)); } catch (e) {}
        return r;
      }, function () { return load(false); });
  }
  // the Travel tab's country guides and airports, fetched when Travel needs them
  window.VM_TRAVEL = function () {
    function go(force) { return getPass(force).then(function (p) { return fetch(API + "travel", { headers: { "x-vm-pass": p }, credentials: "same-origin" }); }); }
    return go(false).then(function (r) { return r.status === 401 ? go(true) : r; }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  };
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
  cacheGet().then(function (cached) {
    if (cached) {
      prepareAccount().then(function () { run(cached); });
      setTimeout(function () { fetchCode().then(cachePut).catch(function () {}); }, 4000);
      return;
    }
    return fetchCode().then(function (code) {
      cachePut(code);
      return prepareAccount().then(function () { run(code); });
    });
  }).catch(function () {
    msg("Could not reach VybeMoney's server, so the planner can't load. Check your connection and try again.", true);
  });
})();
