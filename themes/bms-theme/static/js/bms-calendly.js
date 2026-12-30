/**
 * Opens Bev's Calendly booking window, loading Calendly only when asked.
 *
 * Any link with data-calendly opens its own href as a popup:
 *   <a href="https://calendly.com/…" target="_blank" rel="noopener" data-calendly>Pick a time</a>
 *
 * Without JavaScript the link opens the booking page in a new tab. If Calendly
 * is blocked, the page itself goes there.
 */
(function () {
  'use strict';

  var ASSETS = 'https://assets.calendly.com/assets/external/widget';
  var loading = null;

  function load() {
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = ASSETS + '.css';
      document.head.appendChild(css);

      var js = document.createElement('script');
      js.src = ASSETS + '.js';
      js.onload = resolve;
      js.onerror = function () { loading = null; reject(new Error('Calendly did not load')); };
      document.head.appendChild(js);
    });
    return loading;
  }

  function open(options) {
    return load().then(function () {
      window.Calendly.initPopupWidget(options);
    }).catch(function () {
      // Browsers may block a new tab this long after the click, so use this one.
      window.location.href = options.url;
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-calendly]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open({ url: link.href });
  });

  window.BMSCalendly = { open: open };
})();
