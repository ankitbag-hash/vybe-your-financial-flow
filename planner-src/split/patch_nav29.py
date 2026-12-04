"""29 Nov: mobile navigation patterns and Hick's-law clean-up. Idempotent patch of ui.b.js, shell.html, account.js."""
import re, sys, pathlib
B = pathlib.Path(__file__).resolve().parent.parent

def sub1(s, old, new, label):
    n = s.count(old)
    if n != 1:
        if s.count(new) >= 1 and new not in ("",):
            print("skip (already):", label); return s
        sys.exit(f"pattern {label}: found {n}")
    print("ok:", label)
    return s.replace(old, new)

# ---------- ui.b.js ----------
p = B / "ui.b.js"; u = p.read_text(encoding="utf8")

# 1 Referral and non-referral cards get the same button weight (Apply looked more important than Bank site)
u = sub1(u, '`<a class="btn sm applyBtn2" href="${l(REF[e.c.id])}"', '`<a class="btn sm ghost applyBtn2" href="${l(REF[e.c.id])}"', "apply-weight")

# 2 Wallet: the eligibility check is secondary to adding cards
u = sub1(u, '<button class="btn sm${e ? " ghost" : ""}" type="button" data-eligopen>', '<button class="btn sm ghost" type="button" data-eligopen>', "elig-ghost")

# 3 Best cards: one main action; do not show setup steps that are already done
old3 = """if (!k.held.length || !CATS.some((e => fe(e.id) > 0))) return void (a.innerHTML = '<div class="sheet"><h2 class="h3">First, tell us your cards and spends</h2><p class="sub">Suggestions are based on what you already hold and what you spend, so they are only accurate once both are filled in.</p><div class="row" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px"><button class="btn" type="button" data-wizard>Quick setup</button><a class="btn ghost" href="#cards">Add cards</a><a class="btn ghost" href="#spends">Enter spends</a></div></div>' + tierBox());"""
new3 = """if (!k.held.length || !CATS.some((e => fe(e.id) > 0))) return void (a.innerHTML = CATS.some((e => fe(e.id) > 0)) ? '<div class="sheet"><h2 class="h3">Add the cards you hold</h2><p class="sub">Your spending is in. Add your cards and this shows what each card adds and which one to use where.</p><a class="btn" href="#cards" style="margin-top:12px">Add my cards</a></div>' : '<div class="sheet"><h2 class="h3">First, tell us your cards and spends</h2><p class="sub">Suggestions are based on what you already hold and what you spend, so they are only accurate once both are filled in.</p><button class="btn" type="button" data-wizard style="margin-top:12px">Quick setup</button><p class="setup-alt"><a href="#cards">Or add cards yourself</a><a href="#spends">Enter spends yourself</a></p></div>' + tierBox());"""
u = sub1(u, old3, new3, "best-setup")

# 4 Header gear becomes a menu button
old4 = u[u.index(' const Oa = \'<svg'):]
old4 = old4[:old4.index("';") + 2]
new4 = """ const Oa = '<svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';"""
if old4 != new4:
    u = u.replace(old4, new4, 1); print("ok: menu-icon")
else:
    print("skip (already): menu-icon")

# 5 Settings sheet becomes the menu: shortcuts first, then account and settings
old5 = 'e("#setIn").innerHTML = gt("setT", "Settings", "Saved in this browser, and in your VybeMoney account if you sign in.") + `\\n  <div class="stack">\\n'
new5 = 'e("#setIn").innerHTML = gt("setT", "Menu and settings", "Your account, settings and shortcuts. Saved in this browser, and in your VybeMoney account if you sign in.") + `\\n  <div class="stack">\\n    <div class="mn-go"><button type="button" data-mgo="data-alltools">${M("search")}All tools</button><button type="button" data-mgo="data-alerts">${M("bell")}Alerts</button><button type="button" data-mgo="data-ask">${M("chat")}Ask Rupi</button><button type="button" data-mgo="data-info=method">${M("shield")}How it works</button></div>\\n'
u = sub1(u, old5, new5, "menu-sheet")

# 6 Navigation behaviour module, added once at the end of the UI scope
MOD = "// 29 Nov: mobile navigation patterns"
if MOD not in u:
    js = (B / "split" / "nav29.js").read_text(encoding="utf8")
    i = u.rstrip().rfind("})();")
    u = u[:i] + js + "\n" + u[i:]
    print("ok: nav module")
else:
    # refresh the module body
    js = (B / "split" / "nav29.js").read_text(encoding="utf8")
    a = u.index(MOD)
    b = u.index("// end 29 Nov navigation", a) + len("// end 29 Nov navigation")
    u = u[:a] + js.strip("\n").lstrip() + u[b:]
    print("ok: nav module refreshed")
p.write_text(u, encoding="utf8")

# ---------- shell.html ----------
p = B / "shell.html"; s = p.read_text(encoding="utf8")
css = (B / "split" / "nav29.css").read_text(encoding="utf8").strip()
if "/* 29 Nov: mobile navigation" in s:
    a = s.index("/* 29 Nov: mobile navigation"); b = s.index("/* end 29 Nov */", a) + len("/* end 29 Nov */")
    s = s[:a] + css + "\n/* end 29 Nov */" + s[b:]; print("ok: css refreshed")
else:
    i = s.rindex("</style>")
    s = s[:i] + css + "\n/* end 29 Nov */\n" + s[i:]; print("ok: css")
n = s.count('aria-label="Settings and point values"')
s = s.replace('aria-label="Settings and point values"', 'aria-label="Menu: account, settings and shortcuts"'); print("menu labels in shell:", n)
p.write_text(s, encoding="utf8")

# ---------- account.js: no "Continue as guest" inside the menu, where people already are guests ----------
p = B / "split" / "static" / "account.js"; a = p.read_text(encoding="utf8")
old7 = """<button type="button" class="btn sm ghost" data-close>Continue as guest</button></div>' +"""
new7 = """' + (el.id === "vmAcctSet" ? "" : '<button type="button" class="btn sm ghost" data-close>Continue as guest</button>') + '</div>' +"""
a = sub1(a, old7, new7, "guest-button")
p.write_text(a, encoding="utf8")
