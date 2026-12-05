/* ============================================================
   Castilliai site settings: edit this one file.
   ============================================================ */
window.CASTILLIAI_CONFIG = {
  // MTD Software Compare site. Pages now link to this URL in the HTML.
  // If any leftover [data-mtd-link] placeholders remain, this still switches them on.
  // While this is "[MTD SITE LINK]" (or empty), those placeholders show "Launching soon".
  MTD_SITE_URL: "https://mtdsoftwarecompare.co.uk/",

  // Contact email shown across the site (every link marked data-contact).
  CONTACT_EMAIL: "help@mtdsoftwarecompare.co.uk",

  // Compliance toolkit waitlist. POSTs to the Brevo (sibforms) form for the
  // "CastilliAI Waitlist" list. The HTML form action uses the same URL. Fields
  // sent are EMAIL, the email_address_check honeypot (must be empty) and locale.
  WAITLIST_ENDPOINT: "https://9a975f8c.sibforms.com/serve/MUIFAAXl3phYZ5lV2xMqjYNNc3J8F-_Nv5zQasztNeWAtPF83R0nFoq_EQIDhlVGvPlsMJ1jczD8dvlx48MTUHXTr0QIbiJU2INIJ0DBVMozC64MzSHrAEbJ20g-X7MtDDIElQMUopXJYy3HXcqLtjsCe23TbT9aH2aKuUk25EcfR3OVrxh3RuBqvMZ0oI7_Kd42i-gt_TOpdA8LzA==",

  // Compliance toolkit "Buy" buttons. PLACEHOLDERS: paste each Stripe Payment
  // Link here when it exists (e.g. "https://buy.stripe.com/..."). While a value
  // is empty, its Buy button goes to the waitlist section (#waitlist).
  BUY_URL_FULL_TOOLKIT: "https://buy.stripe.com/7sYaEY4OO5Ec6RUcOx0VO00",   // Full toolkit: £120 early bird to 31 Jan 2027, then £199
  BUY_URL_LETTERS_PACK: "https://buy.stripe.com/3cIdRaepo1nW4JM3dX0VO01"    // Letters-only pack: £85
};

(function () {
  var C = window.CASTILLIAI_CONFIG;
  function ready(fn){ if(document.readyState!=='loading'){fn();} else {document.addEventListener('DOMContentLoaded',fn);} }
  ready(function () {
    // Mobile menu
    var btn = document.querySelector('.menu-btn'), links = document.querySelector('.nav-links');
    if (btn && links) btn.addEventListener('click', function(){ var o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); btn.textContent = o ? 'Close' : 'Menu'; });
    // Contact email
    document.querySelectorAll('[data-contact]').forEach(function (a) {
      var subj = a.getAttribute('data-subject');
      a.href = 'mailto:' + C.CONTACT_EMAIL + (subj ? '?subject=' + encodeURIComponent(subj) : '');
      if (a.hasAttribute('data-show-email')) a.textContent = C.CONTACT_EMAIL;
    });
    // MTD link
    var live = C.MTD_SITE_URL && C.MTD_SITE_URL.indexOf('[') !== 0;
    document.querySelectorAll('[data-mtd-link]').forEach(function (a) {
      if (live) { a.href = C.MTD_SITE_URL; a.classList.remove('disabled'); a.removeAttribute('aria-disabled'); a.textContent = a.getAttribute('data-live-text') || 'Visit MTD Software Compare'; }
    });
    document.querySelectorAll('[data-mtd-status]').forEach(function (el) { if (live) el.textContent = 'Live now'; });
    // Toolkit Buy buttons (data-buy="full" | "letters")
    var buyUrls = { full: C.BUY_URL_FULL_TOOLKIT, letters: C.BUY_URL_LETTERS_PACK }, anyLive = false;
    document.querySelectorAll('[data-buy]').forEach(function (a) {
      var u = buyUrls[a.getAttribute('data-buy')];
      if (u && /^https:\/\//.test(u)) { anyLive = true; a.href = u; a.rel = 'noopener'; if (a.getAttribute('data-live-text')) a.textContent = a.getAttribute('data-live-text'); }
    });
    if (anyLive) document.querySelectorAll('[data-buy-pending]').forEach(function (el) { el.hidden = true; });
    // Waitlist form
    var form = document.getElementById('waitlist-form');
    if (!form) return;
    var status = document.getElementById('wl-status');
    function say(m, e) { status.textContent = m; status.className = 'form-status' + (e ? ' err' : ''); }
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var hp = form.querySelector('[name="email_address_check"]');
      if (hp && hp.value) return; // Brevo honeypot
      if (!form.checkValidity()) {
        say('Please enter a valid work email and tick the consent box.', true);
        var bad = form.querySelector(':invalid'); if (bad) bad.focus(); return;
      }
      var endpoint = C.WAITLIST_ENDPOINT || form.getAttribute('action');
      if (!endpoint) {
        say('Online sign-up isn’t switched on yet, so your details haven’t been sent. Please use the “Prefer email?” link below to get updates.', true);
        return;
      }
      say('Sending…');
      var body = new URLSearchParams();
      body.set('EMAIL', form.EMAIL.value);
      body.set('email_address_check', '');
      body.set('locale', (form.locale && form.locale.value) || 'en');
      fetch(endpoint, {
        method: 'POST',
        body: body.toString(),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8', 'Accept': 'application/json' }
      })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Thanks, you’re on the CastilliAI waitlist. Please check your inbox and confirm by email to complete sign-up.'); })
        .catch(function () {
          // Native POST still works if fetch or CORS fails.
          form.submit();
        });
    });
  });
})();
