// Standalone document: the main React site's tracking does not run here.
// Measurement IDs are public; never send planner state or financial inputs.
(function () {
  var script = document.currentScript;
  var measurementId = script && script.getAttribute('data-measurement-id');
  if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId) || window.vybePlannerAnalyticsStarted) return;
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
  gtag('config', measurementId, {
    page_location: window.location.origin + window.location.pathname,
    page_referrer: referrer,
    page_title: 'Credit Card Planner · VybeMoney',
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  // GA4 enhanced measurement handles history navigation; do not duplicate page views.
  var googleScript = document.createElement('script');
  googleScript.async = true;
  googleScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(googleScript);
})();