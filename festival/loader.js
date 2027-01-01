/* Ananda Sambhuti Festival 2027. Tilda block T123 holds only:
     <div id="asj-festival"></div>
     <script src="https://ferbdi.github.io/asj-files/festival/loader.js"></script>
   The page lives in a shadow root, so Tilda styles and page styles do not touch each other.
   English only. Registrations go to the request script, which creates a lead in Kommo. */
(function () {
  if (window.ASJ_FESTIVAL) return; window.ASJ_FESTIVAL = 1;
  var V = '85976f46', ENDPOINT = "https://script.google.com/macros/s/AKfycbwMOYnW0wFMvf6LygSGaKhbFZAsJzHievESLWXVjZ9_CZhKN4a7S6zCtIiHMCJ2SWn4Zg/exec", FORM = {"url": "https://docs.google.com/forms/d/e/1FAIpQLSfQLunamgx_0bGUm656360dbgUmuTAk3f5xwrdhDA4YoaLAXQ/formResponse", "fields": {"name": "entry.1413761167", "phone": "entry.1577690758", "email": "entry.611460613", "city": "entry.1845657724", "people": "entry.768586232", "room": "entry.761932863", "acharya": "entry.798853922", "message": "entry.762362515", "lang": "entry.428855702"}};
  var me = document.currentScript, BASE = me.src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var host = document.getElementById('asj-festival');
  if (!host) { host = document.createElement('div'); host.id = 'asj-festival'; me.parentNode.insertBefore(host, me); }
  host.style.cssText = 'display:block;min-height:100vh;background:#a3c3dd';
  var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  function link(rel, href, x) { var l = document.createElement('link'); l.rel = rel; l.href = href; if (x) l.crossOrigin = ''; document.head.appendChild(l); }
  link('preconnect', 'https://fonts.gstatic.com', 1);
  link('stylesheet', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Prata&display=swap');
  var L = { bad: 'Please fill in the marked fields.', mail: 'Please check the email address.', net: 'The registration was not sent. Check your internet and try again, or write to us on WhatsApp.', wait: 'Sending…' };
  function get(f) { return fetch(BASE + f + '?v=' + V).then(function (r) { if (!r.ok) throw new Error(f + ' ' + r.status); return r.text(); }); }
  Promise.all([get('festival.css'), get('page.html')]).then(function (a) {
    root.innerHTML = '<style>' + a[0] + '</style>' + a[1].replace(/((?:src|srcset)=")img\//g, '$1' + BASE + 'img/');
    wire();
    if (/^#register$/.test(location.hash)) go();
  }).catch(function (e) {
    root.innerHTML = '<p style="font:16px/1.5 sans-serif;padding:40px 20px;text-align:center">The page did not load. Please refresh it.</p>';
    if (window.console) console.error('asj-festival', e);
  });

  function $(s) { return root.querySelector(s); }
  function go() { var t = $('#register'); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  function wire() {
    [].forEach.call(root.querySelectorAll('a[href="#register"]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(); }); });
    var chat = $('.as-chat'), box = $('.as-chatbox');
    chat.addEventListener('click', function () { box.hidden = !box.hidden; chat.setAttribute('aria-expanded', String(!box.hidden)); });
    var f = $('form'), err = $('.err'), btn = f.querySelector('button'), label = btn.textContent;
    function say(m) { err.textContent = m; err.classList.toggle('on', !!m); }
    f.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); say('');
      var first = null, mail = f.elements.email;
      [].forEach.call(f.querySelectorAll('[required]'), function (x) { var ok = !!x.value.trim(); if (ok) x.removeAttribute('aria-invalid'); else { x.setAttribute('aria-invalid', 'true'); first = first || x; } });
      if (first) { say(L.bad); first.focus(); return; }
      if (!/^\S+@\S+\.\S{2,}$/.test(mail.value.trim())) { mail.setAttribute('aria-invalid', 'true'); say(L.mail); mail.focus(); return; }
      if (f.elements.website.value) { done(); return; }
      var v = function (n) { return f.elements[n].value.trim(); }, d = { form: 'festival2027', lang: 'en', page: location.href.slice(0, 300), referrer: document.referrer, sent_at: new Date().toISOString(), contact: v('phone'), utm: {} };
      ['name', 'city', 'email', 'people', 'room', 'acharya', 'message'].forEach(function (n) { d[n] = v(n); });
      new URLSearchParams(location.search).forEach(function (x, k) { if (/^utm_|^fbclid$/.test(k)) d.utm[k] = x.slice(0, 200); });
      btn.disabled = true; btn.textContent = L.wait;
      if (!ENDPOINT) { // until the Kommo script is ready: the registrations sheet
        var b = new URLSearchParams(); d.phone = d.contact; d.lang = 'EN';
        Object.keys(FORM.fields).forEach(function (n) { b.append(FORM.fields[n], d[n]); });
        fetch(FORM.url, { method: 'POST', mode: 'no-cors', body: b }).then(done, function () { btn.disabled = false; btn.textContent = label; say(L.net); });
        return;
      }
      // text/plain: no preflight, the script answers {ok:true}
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'not saved'); done(); })
        .catch(function () { btn.disabled = false; btn.textContent = label; say(L.net); });
    });
    function done() { f.hidden = true; var ok = $('.f-ok'); ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'center' }); }
  }
})();
