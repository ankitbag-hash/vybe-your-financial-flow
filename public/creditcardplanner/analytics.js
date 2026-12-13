// Standalone document: the main React site's tracking does not run here.
// Measurement IDs are public; never send planner state or financial inputs.
(function () {
  var script = document.currentScript;
  var measurementId = script && script.getAttribute('data-measurement-id');
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId) || window.vybePlannerAnalyticsStarted) return;
  // X11 (13 Dec): a visitor who turns analytics off (footer link) gets no Google tag at all on the planner or card pages
  try { if (localStorage.getItem('vm-noga') === '1') { window['ga-disable-' + measurementId] = true; return; } } catch (_) { /* storage blocked: carry on */ }
  window.vybePlannerAnalyticsStarted = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('set', 'developer_id.dZjgwMW', true);
  gtag('js', new Date());
  var referrer = '';
  try {
    var url = new URL(document.referrer);
    referrer = url.origin + url.pathname;
  } catch (_) { /* An empty referrer is normal for direct visits. */ }
  // Campaign tags only (utm_source, utm_medium, utm_campaign, ref) are kept, so marketing links and the shared cheat
  // sheet can be counted; every other query value (the planner never puts inputs there) is dropped.
  var keep = '';
  try {
    var q = new URLSearchParams(window.location.search || ''), out = [];
    ['utm_source', 'utm_medium', 'utm_campaign', 'ref'].forEach(function (k) {
      var v = q.get(k);
      if (v && /^[A-Za-z0-9_-]{1,40}$/.test(v)) out.push(k + '=' + v);
    });
    if (out.length) keep = '?' + out.join('&');
  } catch (_) { /* no campaign tags */ }
  gtag('config', measurementId, {
    page_location: window.location.origin + window.location.pathname + keep,
    page_referrer: referrer,
    page_title: 'Credit Card Planner · VybeMoney',
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  // GA4 enhanced measurement handles history navigation; do not duplicate page views.
  // Speed: Google's 155 KB tag loads only after the page has loaded and the planner has had time to start, so it
  // never competes with the planner on a slow connection. Events queued before then are sent when it arrives.
  function load() {
    var googleScript = document.createElement('script');
    googleScript.async = true;
    googleScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    document.head.appendChild(googleScript);
  }
  function later() { setTimeout(load, 2500); }
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
})();