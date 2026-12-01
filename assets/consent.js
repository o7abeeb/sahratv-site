// Google Consent Mode v2 + Tag Manager. Analytics stays off until the visitor accepts;
// the choice is kept in localStorage and can be changed from the footer link (#consent).
(function () {
  var GTM = 'GTM-NQCXNPL8', KEY = 'sahra-consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: saved === 'yes' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    wait_for_update: 500,
  });
  gtag('set', 'ads_data_redaction', true);

  // GTM loads either way; with consent denied Google tags send no cookies (cookieless pings only).
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
  document.head.appendChild(s);

  var ar = (document.documentElement.lang || 'ar').slice(0, 2) === 'ar';
  var T = ar
    ? { msg: 'نستخدم ملفات تعريف الارتباط لتحليل زيارات الموقع وتحسينه. لا نستخدمها للإعلانات.', yes: 'موافق', no: 'رفض', more: 'سياسة الخصوصية', href: '/privacy/' }
    : { msg: 'We use cookies to understand site traffic and improve it. Never for ads.', yes: 'Accept', no: 'Decline', more: 'Privacy policy', href: '/en/privacy/' };

  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v === 'yes' ? 'granted' : 'denied' });
    var b = document.getElementById('consent-bar');
    if (b) b.remove();
  }
  function show() {
    if (document.getElementById('consent-bar')) return;
    var b = document.createElement('div');
    b.id = 'consent-bar'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite');
    b.innerHTML = '<p>' + T.msg + ' <a href="' + T.href + '">' + T.more + '</a></p>'
      + '<div><button type="button" class="btn btn-sm" data-c="no">' + T.no + '</button>'
      + '<button type="button" class="btn btn-primary btn-sm" data-c="yes">' + T.yes + '</button></div>';
    b.addEventListener('click', function (e) { var c = e.target.getAttribute && e.target.getAttribute('data-c'); if (c) choose(c); });
    document.body.appendChild(b);
  }
  function init() {
    if (!saved) show();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href="#consent"]');
      if (a) { e.preventDefault(); show(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
