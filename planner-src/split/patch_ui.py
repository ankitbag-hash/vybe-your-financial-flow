# Server split patches for ui.b.js. Each replacement must match exactly once.
import re,sys
p='ui.b.js'; s=open(p,encoding='utf8').read()
def rep(a,b,count=1):
    global s
    n=s.count(a)
    if n!=count: sys.exit(f'FAIL ({n}x): {a[:90]!r}')
    s=s.replace(a,b)
# 1. le(): the optimiser search now runs on the server (window.VM_SEARCH from the page loader)
i=s.index(' function le(e) {\n  return new Promise((t => {\n   const a = function() {')
j=s.index(' let ce = null;\n function de() {')
s=s[:i]+''' function le(e) {
  // the optimiser search runs on VybeMoney's server; the page sends the plan inputs and gets ranked card sets back
  return "function" == typeof window.VM_SEARCH ? window.VM_SEARCH(e).catch((() => null)) : Promise.resolve(null);
 }
'''+s[j:]
# 2. Vs(): same for the side-by-side (basic vs optimised) comparison
i=s.index(' function Vs(e) {\n  return new Promise((t => {\n   try {\n    if (!zs) {')
j=s.index(' function Us(e) {')
s=s[:i]+''' function Vs(e) {
  return "function" == typeof window.VM_SEARCH ? window.VM_SEARCH(e).catch((() => null)) : Promise.resolve(null);
 }
'''+s[j:]
rep(' let zs = null, Gs = 0;\n const qs = new Map;\n','')
# 3. de(): no local optimiser any more. If the server could not be reached, keep the last result and say so.
rep(' function de() {\n  is = !1, V = ce ? ENG.assemble(k, ce) : ENG.optimise(k), ce = null;',
''' function de() {
  if (!ce && !lastF) {
   // first load and the server could not be reached: show the offline note, keep the page usable
   is = !1, document.body.classList.add("vm-offline");
   const n = document.getElementById("vmNet");
   n && (n.hidden = !1);
   if (!V) return;
  }
  is = !1, V = ce ? ENG.assemble(k, ce) : lastF ? ENG.assemble(k, lastF) : V, ce = null;
  document.body.classList.remove("vm-offline");''')
# 4. tierRun(): async through the server
rep('''  setTimeout((() => {
   try {
    const {T: e, spend: t} = tierSpend(a), i = ENG.optimise(Object.assign({}, k, {
     held: [],
     spend: t,
     mode: "scratch",
     max: e[3],
     sample: 0,
     stays: {}
    })), r = i.best || i, o = (r.cards || []).filter(Boolean);''',
'''  setTimeout((async () => {
   try {
    const {T: e, spend: t} = tierSpend(a), cfg = Object.assign(JSON.parse(JSON.stringify(k)), {
     held: [],
     spend: t,
     mode: "scratch",
     max: e[3],
     sample: 0,
     stays: {}
    }), f = await le(JSON.parse(JSON.stringify(cfg)));
    if (!f) return void (n.innerHTML = '<p class="small" style="margin-top:14px">Could not reach the planner server. Check your connection and try again.</p>');
    const i = ENG.assemble(cfg, f), r = i.best || i, o = (r.cards || []).filter(Boolean);''')
# 5. service worker: there is no sw.js and the planner now needs the server, so do not register one
rep(''', "serviceWorker" in navigator && "https:" === location.protocol && location.pathname.startsWith("/creditcardplanner") && addEventListener("load", (() => {
  navigator.serviceWorker.register("/creditcardplanner/sw.js", {
   scope: "/creditcardplanner/"
  }).catch((() => {}));
 }));''',';')
open(p,'w',encoding='utf8').write(s); print('ui split patches ok')
