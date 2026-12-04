 // 29 Nov: mobile navigation patterns (tab bar, menu, top tabs, bottom sheets, swipes)
 (() => {
  const narrow = () => window.innerWidth < 960, root = document.documentElement;
  // Tab bar steps aside while the phone keyboard is open, so it never covers the field being typed in
  const vv = window.visualViewport;
  if (vv) {
   const kb = () => {
    const f = document.activeElement, typing = !!f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName) && !/^(checkbox|radio|range|button)$/.test(f.type || "");
    root.classList.toggle("kb-open", narrow() && typing && window.innerHeight - vv.height > 150);
   };
   vv.addEventListener("resize", kb);
   document.addEventListener("focusin", (() => setTimeout(kb, 250)));
   document.addEventListener("focusout", (() => setTimeout(kb, 150)));
  }
  // Menu shortcuts: close the menu, then open the chosen sheet through its usual button
  document.addEventListener("click", (ev => {
   const b = ev.target.closest && ev.target.closest("[data-mgo]");
   if (!b) return;
   const d = document.getElementById("setDlg");
   d && d.open && d.close();
   const [an, av] = b.dataset.mgo.split("=");
   setTimeout((() => {
    const x = document.createElement("button");
    x.type = "button", x.setAttribute(an, av || ""), x.style.display = "none", document.body.appendChild(x), x.click(), x.remove();
   }), 60);
  }));
  // Bottom sheets: drag the handle or the title down to close
  let dg = null;
  document.addEventListener("touchstart", (ev => {
   dg = null;
   if (!narrow() || 1 !== ev.touches.length) return;
   const h = ev.target.closest && ev.target.closest("dialog .grab, dialog .dlg-hd");
   if (!h || ev.target.closest("button,a,input,select,textarea")) return;
   const d = h.closest("dialog");
   if (!d || !d.open) return;
   dg = { d, y: ev.touches[0].clientY, dy: 0, t: Date.now() };
  }), { passive: !0 });
  document.addEventListener("touchmove", (ev => {
   if (!dg) return;
   dg.dy = Math.max(0, ev.touches[0].clientY - dg.y);
   dg.dy > 4 && (dg.d.classList.add("dragging"), dg.d.style.transform = `translateY(${dg.dy}px)`);
  }), { passive: !0 });
  const dragEnd = () => {
   if (!dg) return;
   const { d, dy, t } = dg, fast = dy / Math.max(1, Date.now() - t) > .6;
   dg = null, d.classList.remove("dragging"), d.classList.add("snap");
   if (dy > 110 || dy > 40 && fast) {
    d.style.transform = "translateY(100%)";
    setTimeout((() => { d.close(), d.style.transform = "", d.classList.remove("snap"); }), 200);
   } else d.style.transform = "", setTimeout((() => d.classList.remove("snap")), 220);
  };
  document.addEventListener("touchend", dragEnd), document.addEventListener("touchcancel", dragEnd);
  // Top tabs: a clear sideways swipe on the page moves to the next or previous tab
  const sideScroll = el => {
   for (let n = el; n && n !== document.body; n = n.parentElement) if (n.scrollWidth > n.clientWidth + 4) {
    const o = getComputedStyle(n).overflowX;
    if ("auto" === o || "scroll" === o) return !0;
   }
   return !1;
  };
  let sw = null;
  document.addEventListener("touchstart", (ev => {
   sw = null;
   if (!narrow() || 1 !== ev.touches.length) return;
   const tg = ev.target, x = ev.touches[0].clientX;
   // the screen edges belong to the phone's own Back gesture
   if (x < 28 || x > window.innerWidth - 28) return;
   if (!tg.closest || !tg.closest("#main") || tg.closest("input,select,textarea,[contenteditable],[data-noswipe],dialog,.hm-drag") || sideScroll(tg)) return;
   sw = { x, y: ev.touches[0].clientY, t: Date.now() };
  }), { passive: !0 });
  document.addEventListener("touchend", (ev => {
   if (!sw) return;
   const c = ev.changedTouches[0], dx = c.clientX - sw.x, dy = c.clientY - sw.y, dt = Date.now() - sw.t;
   if (sw = null, dt > 700 || Math.abs(dx) < 80 || Math.abs(dx) < 2.2 * Math.abs(dy)) return;
   if (window.getSelection && String(window.getSelection()).length) return;
   const v = document.querySelector("#main .view:not([hidden])");
   if (!v) return;
   let list = Array.from(v.querySelectorAll(".subnav > button[data-sub]")).filter((b => null !== b.offsetParent)), cur = -1;
   // only where the top tabs switch panels, not where they scroll to a section
   list.length && !v.querySelector("[data-mod][hidden]") && (list = []);
   if (list.length) cur = list.findIndex((b => "true" === b.getAttribute("aria-pressed")));
   else list = Array.from(v.querySelectorAll(".wsw a")).filter((b => null !== b.offsetParent)), cur = list.findIndex((b => "page" === b.getAttribute("aria-current")));
   if (list.length < 2 || cur < 0) return;
   const nx = cur + (dx < 0 ? 1 : -1);
   nx < 0 || nx >= list.length || (list[nx].click(), list[nx].scrollIntoView && list[nx].scrollIntoView({ block: "nearest", inline: "nearest" }));
  }), { passive: !0 });
 })();
 // end 29 Nov navigation
