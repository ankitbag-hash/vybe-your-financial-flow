/* VybeMoney card planner: optional sign-in and saving the plan to your VybeMoney account.
   Guests keep everything in this browser. Signed-in users also get a copy in the card_planner_state table,
   which only they can read (row-level security). This file holds no secrets: the URL and public key come
   from the planner's session route. */
(function () {
  "use strict";
  var KEY = "four-card-ledger.v1", MARK = "four-card-ledger.sync", TABLE = "card_planner_state";
  var AUTH = "/auth?redirect=" + encodeURIComponent("/creditcardplanner/");
  var sb = null, user = null, lastUp = null, timer = 0, busy = false;
  var st = { signedIn: false, email: "", savedAt: "", error: "", note: "" };
  function pub() { window.VM_ACCOUNT_STATE = { signedIn: st.signedIn, email: st.email }; try { window.VM_UI_REFRESH && window.VM_UI_REFRESH(); } catch (e) {} }
  // Postgres stores the plan's keys in its own order, so compare plans by content, not by text (8 Dec: stops a reload
  // and a re-upload on every signed-in visit)
  function sortK(v) { if (Array.isArray(v)) return v.map(sortK); if (v && typeof v === "object") { var o = {}; Object.keys(v).sort().forEach(function (k) { o[k] = sortK(v[k]); }); return o; } return v; }
  function canon(s) { try { return JSON.stringify(sortK(JSON.parse(s))); } catch (e) { return s; } }
  function same(a, b) { return a === b || (!!a && !!b && canon(a) === canon(b)); }
  function h(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return (x >>> 0).toString(36) + "." + s.length; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function blank(str) {
    try {
      var k = JSON.parse(str);
      var sp = k.spend || {}, any = Object.keys(sp).some(function (c) { return +sp[c] > 0; });
      return !(k.held && k.held.length) && !any && !(k.vouch && k.vouch.length) && !Object.keys(k.bills || {}).length;
    } catch (e) { return true; }
  }
  function client(c) {
    if (sb) return sb;
    var key = c.key;
    var f = function (input, init) {
      var hd = new Headers((init && init.headers) || {});
      if (/^sb_(publishable|secret)_/.test(key) && hd.get("Authorization") === "Bearer " + key) hd.delete("Authorization");
      hd.set("apikey", key);
      return fetch(input, Object.assign({}, init, { headers: hd }));
    };
    // use the main site's saved session: same key as its client; if a single VybeMoney session key exists under another name, use that
    var auth = { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }, keys = [];
    try { for (var i = 0; i < localStorage.length; i++) if (/^sb-.+-auth-token$/.test(localStorage.key(i))) keys.push(localStorage.key(i)); } catch (e) {}
    var def = "sb-" + new URL(c.url).hostname.split(".")[0] + "-auth-token";
    if (keys.length === 1 && keys[0] !== def) auth.storageKey = keys[0];
    sb = window.supabase.createClient(c.url, key, { global: { fetch: f }, auth: auth });
    sb.auth.onAuthStateChange(function (ev, session) {
      var u = session && session.user;
      if (ev === "SIGNED_OUT" || (!u && user)) { user = null; st.signedIn = false; st.email = ""; stopSync(); pub(); }
    });
    return sb;
  }
  function when(t) { try { return new Date(t).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  function choose(cloudAt, mid) {
    // shown before the planner starts: the account copy and this browser's copy differ
    return new Promise(function (done) {
      // 15 Dec (Google AI audit R4): a native modal dialog, so keyboard focus stays inside until a choice is made
      var d = document.createElement("dialog");
      d.setAttribute("aria-labelledby", "vmChT");
      d.style.cssText = "position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:rgba(0,0,0,.55);padding:16px;border:0;margin:0;width:100%;height:100%;max-width:none;max-height:none";
      d.addEventListener("cancel", function (e) { e.preventDefault(); });
      d.innerHTML = '<div style="max-width:420px;width:100%;background:var(--panel,#fff);color:var(--ink,#111);border:1px solid var(--line-2,#ddd);border-radius:16px;padding:20px">' +
        '<h2 id="vmChT" style="margin:0 0 8px;font-size:18px">Which plan do you want to use?</h2>' +
        '<p style="margin:0 0 16px;font-size:14px;line-height:1.5">' + (mid ? "Your plan was changed on another device" + (cloudAt ? " (saved " + esc(when(cloudAt)) + ")" : "") + " after this browser last saved, and this browser has changes too." : "Your VybeMoney account has a saved plan" + (cloudAt ? " (saved " + esc(when(cloudAt)) + ")" : "") + ", and this browser has a different one.") + " The one you don't pick is replaced.</p>" +
        '<div style="display:grid;gap:8px"><button type="button" class="btn" data-pick="cloud">Use my saved plan</button><button type="button" class="btn ghost" data-pick="local">Keep this browser\'s plan</button></div></div>';
      d.addEventListener("click", function (e) { var b = e.target.closest("[data-pick]"); if (b) { try { d.close(); } catch (x) {} d.remove(); done(b.getAttribute("data-pick")); } });
      document.body.appendChild(d);
      try { d.showModal(); } catch (x) { d.setAttribute("open", ""); }
      var first = d.querySelector("[data-pick]"); first && first.focus();
    });
  }
  // Release S2: the planner can start before the account is checked (a plan already in this browser). Saving to the
  // account must wait until that check is done, or this browser's copy would overwrite the account copy before the
  // person chooses which to keep.
  var preparing = 0;
  async function prepare(c) { preparing = 1; try { return await prepare0(c); } finally { preparing = 0; } }
  async function prepare0(c) {
    client(c);
    var s = (await sb.auth.getSession()).data.session;
    user = s && s.user;
    if (!user) { pub(); return; }
    st.signedIn = true; st.email = user.email || ""; pub();
    var r = await sb.from(TABLE).select("data,updated_at").eq("user_id", user.id).maybeSingle();
    if (r.error) { st.error = "Could not reach your account just now. Changes are kept in this browser and saved to your account when the connection is back."; return; }
    var local = get(KEY), mark = null;
    try { mark = JSON.parse(get(MARK) || "null"); } catch (e) {}
    if (!r.data) { lastUp = null; if (local && !blank(local)) st.note = "Your plan from this browser is now saved to your account."; return false; }
    var cloud = JSON.stringify(r.data.data), useCloud = false;
    if (local && !blank(local) && same(cloud, local)) { lastUp = local; put(MARK, JSON.stringify({ uid: user.id, h: h(local), at: r.data.updated_at })); st.savedAt = r.data.updated_at; return false; }
    if (!local || blank(local)) useCloud = true;
    else if (cloud === local) useCloud = true;
    else if (mark && mark.uid === user.id && mark.h === h(local)) useCloud = true;            // browser unchanged since last save: account copy is newer
    else if (mark && mark.uid === user.id && mark.at === r.data.updated_at) useCloud = false;  // account unchanged since last save: browser is newer
    else useCloud = (await choose(r.data.updated_at)) === "cloud";
    if (useCloud) { put(KEY, cloud); lastUp = cloud; put(MARK, JSON.stringify({ uid: user.id, h: h(cloud), at: r.data.updated_at })); st.savedAt = r.data.updated_at; return true; }
    else { lastUp = null; put(MARK, JSON.stringify({ uid: user.id, h: h(local), at: r.data.updated_at })); } // keep this browser: its next save replaces the account copy without asking again
  }
  async function upload(str) {
    if (!user || busy) return;
    var obj; try { obj = JSON.parse(str); } catch (e) { return; }
    if (str.length > 400000) { st.error = "Your plan is too large to save to your account."; return; }
    busy = true;
    try {
      // two devices: if another device saved since this browser last synced, ask before replacing its copy
      var m = mark();
      if (m && m.uid === user.id && m.at) {
        var c = await sb.from(TABLE).select("data,updated_at").eq("user_id", user.id).maybeSingle();
        if (!c.error && c.data && c.data.updated_at !== m.at) {
          var cs = JSON.stringify(c.data.data);
          if (same(cs, str)) { lastUp = str; st.savedAt = c.data.updated_at; put(MARK, JSON.stringify({ uid: user.id, h: h(str), at: c.data.updated_at })); return; }
          stopSync();
          var pick = await choose(c.data.updated_at, 1);
          if (pick === "cloud") { window.VM_HOLD_SAVE = 1; put(KEY, cs); lastUp = cs; put(MARK, JSON.stringify({ uid: user.id, h: h(cs), at: c.data.updated_at })); location.reload(); return; }
          startSync();
        }
      }
      var r = await sb.from(TABLE).upsert({ user_id: user.id, data: obj, schema_version: +obj.v || 8 }, { onConflict: "user_id" }).select("updated_at").single();
      if (r.error) { st.error = "Could not save to your account just now. Changes are kept in this browser."; return; }
      lastUp = str; st.error = ""; st.savedAt = r.data.updated_at;
      put(MARK, JSON.stringify({ uid: user.id, h: h(str), at: r.data.updated_at }));
    } finally { busy = false; }
  }
  function mark() { try { return JSON.parse(get(MARK) || "null"); } catch (e) { return null; } }
  // back on this tab: if this browser has no unsaved changes and another device saved since, load that copy
  async function freshen() {
    if (!user || busy) return;
    var m = mark(), cur = get(KEY);
    if (!m || m.uid !== user.id || !m.at || !cur || h(cur) !== m.h) return;
    var c = await sb.from(TABLE).select("data,updated_at").eq("user_id", user.id).maybeSingle();
    if (c.error || !c.data || c.data.updated_at === m.at) return;
    var cs = JSON.stringify(c.data.data);
    if (cs === cur || h(get(KEY) || "") !== m.h) return;
    window.VM_HOLD_SAVE = 1; put(KEY, cs); lastUp = cs; put(MARK, JSON.stringify({ uid: user.id, h: h(cs), at: c.data.updated_at })); location.reload();
  }
  function tick() { var cur = get(KEY); if (user && cur && cur !== lastUp && !same(cur, lastUp)) upload(cur); }
  function startSync() {
    if (!user || timer || preparing) return;
    timer = setInterval(tick, 4000);
    if (!startSync.on) { startSync.on = 1; document.addEventListener("visibilitychange", function () { if (!timer) return; document.visibilityState === "hidden" ? tick() : freshen(); }); }
    setTimeout(tick, 1500);
  }
  function stopSync() { clearInterval(timer); timer = 0; }
  function btn(label, attrs, ghost, danger) { return '<button type="button" class="btn sm' + (ghost ? " ghost" : "") + (danger ? " danger" : "") + '" ' + attrs + ">" + label + "</button>"; }
  function render(el) {
    if (!el) return;
    if (!user) {
      el.innerHTML = '<p style="margin:0 0 6px"><b>You are using the planner as a guest.</b></p>' +
        '<p class="small" style="margin:0 0 12px">Your plan is saved in this browser only. Sign in to save it to your VybeMoney account and use it on your phone and laptop. It is the same account as the rest of VybeMoney, with Google, email and password, or an email link.</p>' +
        '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm" href="' + AUTH + '">Sign in</a><a class="btn sm ghost" href="' + AUTH + '&tab=signup">Create an account</a>' + (el.id === "vmAcctSet" ? "" : '<button type="button" class="btn sm ghost" data-close>Continue as guest</button>') + '</div>' +
        '<p class="small" style="margin:12px 0 0">When you sign in, the plan in this browser is saved to your account. Never your card numbers: the planner does not ask for them.</p>';
      return;
    }
    el.innerHTML = '<p style="margin:0 0 6px"><b>Signed in as ' + esc(st.email || "your VybeMoney account") + "</b></p>" +
      (st.note ? '<p class="small" style="margin:0 0 6px">' + esc(st.note) + "</p>" : "") +
      '<p class="small" style="margin:0 0 12px">Your cards, spends, reminders, vouchers and settings are saved to your account, where only you can read them' + (st.savedAt ? ". Last saved " + esc(when(st.savedAt)) : "") + ".</p>" +
      (st.error ? '<p class="small warn-t" style="margin:0 0 12px">' + esc(st.error) + "</p>" : "") +
      '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap" data-acct-row>' + btn("Sign out", "data-acct-out", true) + '<span style="flex:1 1 12px"></span>' + btn("Delete my saved copy", "data-acct-del", true, true) + "</div>" +
      '<p class="small" style="margin:12px 0 0">Signing out here also signs you out of VybeMoney in this browser. Your plan stays in this browser.</p>';
    el.onclick = async function (e) {
      if (e.target.closest("[data-acct-out]")) { await sb.auth.signOut(); try { localStorage.removeItem(MARK); } catch (x) {} location.reload(); return; }
      if (e.target.closest("[data-acct-del]")) {
        var row = el.querySelector("[data-acct-row]");
        row.innerHTML = '<span class="small" style="flex-basis:100%">Delete the copy saved in your account? The copy in this browser stays. This cannot be undone.</span>' + btn("Yes, delete it", "data-acct-del-yes", false, true) + btn("Cancel", "data-acct-cancel", true);
        return;
      }
      if (e.target.closest("[data-acct-cancel]")) { render(el); return; }
      if (e.target.closest("[data-acct-del-yes]")) {
        stopSync();
        var r = await sb.from(TABLE).delete().eq("user_id", user.id);
        try { localStorage.removeItem(MARK); } catch (x) {}
        st.note = r.error ? "" : "The copy in your account is deleted. New changes are not saved to your account until you reload the planner.";
        st.error = r.error ? "Could not delete it just now. Please try again." : ""; st.savedAt = "";
        render(el);
      }
    };
  }
  window.VM_ACCOUNT = { prepare: prepare, startSync: startSync, render: function (el) { var c = window.VM_SB_CFG; if (c && !sb) { client(c); sb.auth.getSession().then(function (r) { user = r.data.session && r.data.session.user; st.signedIn = !!user; st.email = user ? user.email || "" : ""; pub(); render(el); }); } else render(el); }, state: function () { return st; } };
})();
