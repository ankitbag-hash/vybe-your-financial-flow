/* Google sends the person back here after the Gmail consent screen (18 Dec). The access token arrives in the address
   fragment, which never reaches any server. It is checked against the state saved before leaving and handed to the planner
   through localStorage for at most a few minutes: an installed app on a phone opens Google in a separate in-app tab, so the
   planner that reads it may be in that tab or back in the app. The planner removes it as soon as it reads it, and the
   address bar is wiped here. */
(function () {
  var p = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search), st = null, ls = null, ret = "/creditcardplanner/#cards";
  try { st = sessionStorage.getItem("vm_gstate"); ret = sessionStorage.getItem("vm_gret") || ret; sessionStorage.removeItem("vm_gstate"); sessionStorage.removeItem("vm_gret"); } catch (e) {}
  try { ls = JSON.parse(localStorage.getItem("vm_gstate") || "null"); localStorage.removeItem("vm_gstate"); } catch (e) {}
  ls && ls.r && !st && (ret = ls.r);
  if (!/^\/creditcardplanner\/[^\/\\]*([?#]|$)/.test(ret)) ret = "/creditcardplanner/#cards";
  // 18 Dec (.9): a daily update asks Google for no screen at all; if Google needs the person, the planner just shows its button.
  var quiet = !!(ls && ls.q);
  var got = p.get("state"), tok = p.get("access_token"), err = p.get("error") || q.get("error");
  var okState = !!got && (got === st || !!(ls && ls.s === got && Date.now() - ls.t < 9e5));
  try {
    if (tok && okState) localStorage.setItem("vm_gtok", JSON.stringify({ t: tok, x: Date.now() + Math.min(3600, +p.get("expires_in") || 3000) * 1000 - 60000, at: Date.now(), q: quiet ? 1 : 0 }));
    else localStorage.setItem("vm_gerr", JSON.stringify({ c: err === "access_denied" ? "denied" : err ? "google-" + String(err).replace(/[^a-z_]/gi, "").slice(0, 30) : !got && !tok ? "empty" : !okState ? (st || ls ? "state" : "nostate") : "notoken", t: Date.now(), q: quiet ? 1 : 0 }));
  } catch (e) {}
  try { history.replaceState(null, "", location.pathname); } catch (e) {}
  location.replace(ret);
})();
