/* Google sends the person back here after the Gmail consent screen (18 Dec). The access token arrives in the address
   fragment, which never reaches any server. It is checked against the state saved before leaving, kept for this tab only,
   wiped from the address bar, and the person goes straight back to the planner, which reads Gmail and hands the access back. */
(function () {
  var p = new URLSearchParams(location.hash.slice(1)), st = null, ret = "/creditcardplanner/#track";
  try { st = sessionStorage.getItem("vm_gstate"); ret = sessionStorage.getItem("vm_gret") || ret; sessionStorage.removeItem("vm_gstate"); sessionStorage.removeItem("vm_gret"); } catch (e) {}
  if (!/^\/creditcardplanner\/[^\/\\]*([?#]|$)/.test(ret)) ret = "/creditcardplanner/#track";
  try {
    if (p.get("access_token") && st && p.get("state") === st) sessionStorage.setItem("vm_gtok", JSON.stringify({ t: p.get("access_token"), x: Date.now() + Math.min(3600, +p.get("expires_in") || 3000) * 1000 - 60000 }));
    else sessionStorage.setItem("vm_gerr", p.get("error") === "access_denied" ? "denied" : "failed");
  } catch (e) {}
  try { history.replaceState(null, "", location.pathname); } catch (e) {}
  location.replace(ret);
})();
