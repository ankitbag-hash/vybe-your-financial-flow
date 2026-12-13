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
