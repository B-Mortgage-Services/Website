/**
 * Cloudflare Turnstile captcha for the enquiry forms.
 *
 * Nothing loads from Cloudflare until someone starts using a form. Each form
 * holds an empty <div data-bms-captcha></div>, and its submit handler asks for
 * a token:
 *
 *   BMSCaptcha.getToken(form).then(function (token) { ... });
 *
 * Tokens work once, so call BMSCaptcha.reset(form) after a failed send.
 * The site key comes from turnstileSiteKey in hugo.toml.
 */
(function () {
  'use strict';

  var SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  var WAIT_MS = 60000;
  var loading = null;
  var MESSAGE = 'The security check didn’t load. Please try again, or call 01452 925209.';

  function siteKey() {
    var meta = document.querySelector('meta[name="turnstile-site-key"]');
    return meta ? meta.content : '';
  }

  function load() {
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = SCRIPT;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { loading = null; s.remove(); reject(new Error(MESSAGE)); };
      document.head.appendChild(s);
    });
    return loading;
  }

  function render(form) {
    var box = form.querySelector('[data-bms-captcha]');
    if (!box) return Promise.reject(new Error(MESSAGE));
    return load().then(function () {
      if (box.bmsWidget === undefined) {
        box.bmsWidget = window.turnstile.render(box, {
          sitekey: siteKey(),
          size: 'flexible',
          'response-field': false
        });
      }
      return box.bmsWidget;
    });
  }

  // First focus in a form is the cue. Works for forms added to the page later.
  document.addEventListener('focusin', function (e) {
    var form = e.target.closest && e.target.closest('form');
    if (form && form.querySelector('[data-bms-captcha]')) render(form).catch(function () {});
  });

  window.BMSCaptcha = {
    /** Resolves with a token once the visitor has passed the check. */
    getToken: function (form) {
      return render(form).then(function (id) {
        return new Promise(function (resolve, reject) {
          var started = Date.now();
          (function poll() {
            var token = window.turnstile.getResponse(id);
            if (token) return resolve(token);
            if (Date.now() - started > WAIT_MS) return reject(new Error('Please complete the security check, then try again.'));
            setTimeout(poll, 200);
          })();
        });
      });
    },
    reset: function (form) {
      var box = form.querySelector('[data-bms-captcha]');
      if (box && box.bmsWidget !== undefined && window.turnstile) window.turnstile.reset(box.bmsWidget);
    }
  };
})();
