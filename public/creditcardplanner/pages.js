// Card guide and "best" pages (audit 13 Dec, #5): count Apply and "try it on my spends" clicks, with the card id only.
// No amounts, no inputs: these pages have none.
(function () {
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-apply],[data-try]');
    if (!a || typeof window.gtag !== 'function') return;
    var id = a.getAttribute('data-apply') || a.getAttribute('data-try') || '';
    if (!/^[A-Za-z0-9_-]{1,40}$/.test(id)) id = 'other';
    window.gtag('event', a.hasAttribute('data-apply') ? 'vm_apply' : 'vm_page_try', { card_id: id, surface: location.pathname.indexOf('/best/') >= 0 ? 'best_page' : 'card_page' });
  }, true);
})();
// 13 Dec issue audit (9): the footer notice and its "Turn it off" use the same opt-out as the planner (analytics.js
// reads vm-noga before loading Google's tag). Turning it off also stops this visit's tag at once.
(function () {
  function paint() {
    var off = false; try { off = localStorage.getItem('vm-noga') === '1'; } catch (e) {}
    document.querySelectorAll('[data-noga]').forEach(function (b) { b.textContent = off ? 'Turn it back on' : 'Turn it off'; b.setAttribute('aria-pressed', String(off)); });
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-noga]');
    if (!b) return;
    var off = false; try { off = localStorage.getItem('vm-noga') === '1'; off ? localStorage.removeItem('vm-noga') : localStorage.setItem('vm-noga', '1'); } catch (e) {}
    var id = (document.querySelector('script[data-measurement-id]') || {}).getAttribute ? document.querySelector('script[data-measurement-id]').getAttribute('data-measurement-id') : '';
    if (id) window['ga-disable-' + id] = !off;
    paint();
  });
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', paint) : paint();
})();
