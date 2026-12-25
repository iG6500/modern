/* Lead küldés: FormSubmit (e-mail továbbítás). Siker esetén cb(true), minden más esetben cb(false). */
window.MKLead = (function () {
  'use strict';
  var ENDPOINT = 'https://formsubmit.co/ajax/modern.konstrukt@gmail.com';
  var TIMEOUT = 15000;
  /* beviteli érték tisztítása: vezérlőkarakterek és HTML-jelek ki, hossz korlátozva */
  function clean(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f<>]/g, ' ').trim().slice(0, max || 120); }
  function tracking() {
    var o = {}, q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'].forEach(function (k) { if (q.get(k)) o[k] = clean(q.get(k), 200); });
    if (document.referrer) o.referrer = clean(document.referrer, 200);
    return o;
  }
  return {
    send: function (data, cb) {
      var payload = { _template: 'table' }, done = false;
      Object.keys(data).forEach(function (k) { payload[k] = clean(data[k]); });
      payload._subject = 'Új ajánlatkérés – ' + payload.tipus + ' – ' + payload.telefon;
      Object.assign(payload, tracking());
      function finish(ok) {
        if (done) return; done = true; clearTimeout(timer);
        if (ok) {
          (window.dataLayer = window.dataLayer || []).push({ event: 'generate_lead', lead_type: payload.tipus });
          /* Meta Pixel „Lead”: csak sikeres első beküldésnél és marketing-hozzájárulással (az fbq addig nem létezik). Személyes adatot nem küldünk. */
          if (window.fbq && /telefonszám/.test(payload.forras || '')) { try { window.fbq('track', 'Lead'); } catch (e) {} }
        }
        cb(ok);
      }
      var timer = setTimeout(function () { finish(false); }, TIMEOUT);
      fetch(ENDPOINT, { method: 'POST', referrerPolicy: 'strict-origin-when-cross-origin', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
        /* a FormSubmit hiba esetén is adhat 200-at, ezért a válasz tartalma dönt */
        .then(function (r) { return r.json().then(function (j) { finish(r.ok && String(j.success) === 'true'); }); })
        .catch(function () { finish(false); });
    }
  };
})();
