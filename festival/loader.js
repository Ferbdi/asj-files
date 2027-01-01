/* Ananda Sambhuti Festival 2027. Tilda block T123 holds only:
     <div id="asj-festival"></div>
     <script src="https://ferbdi.github.io/asj-files/festival/loader.js"></script>
   The page lives in a shadow root, so Tilda styles and page styles do not touch each other.
   English only. Registrations go to the request script, which creates a lead in Kommo. */
(function () {
  if (window.ASJ_FESTIVAL) return; window.ASJ_FESTIVAL = 1;
  var V = '4333cc93', ENDPOINT = "https://script.google.com/macros/s/AKfycbwMOYnW0wFMvf6LygSGaKhbFZAsJzHievESLWXVjZ9_CZhKN4a7S6zCtIiHMCJ2SWn4Zg/exec";
  var me = document.currentScript, BASE = me.src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var host = document.getElementById('asj-festival');
  if (!host) { host = document.createElement('div'); host.id = 'asj-festival'; me.parentNode.insertBefore(host, me); }
  host.style.cssText = 'display:block;min-height:100vh;background:#a3c3dd';
  var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  function link(rel, href, x) { var l = document.createElement('link'); l.rel = rel; l.href = href; if (x) l.crossOrigin = ''; document.head.appendChild(l); }
  link('preconnect', 'https://fonts.gstatic.com', 1);
  link('stylesheet', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Prata&display=swap');
  var L = { bad: 'Please fill in the marked fields.', ch: 'Please choose where we should write to you: WhatsApp, Telegram or email.', WhatsApp: 'Please check the WhatsApp number. Write it with the country code.', Telegram: 'Please check the Telegram name or number.', Email: 'Please check the email address.', net: 'The registration was not sent. Check your internet and try again, or write to us on WhatsApp.', wait: 'Sending…' };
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

  var CH = { // what the contact field asks for, by the chosen messenger
    WhatsApp: ['Your WhatsApp number', 'With country code: +…', 'tel', 'tel', function (v) { return v.replace(/\D/g, '').length >= 8; }],
    Telegram: ['Your Telegram name or number', '@name or +…', 'text', 'off', function (v) { return /^(https?:\/\/)?(t\.me\/)?@?[a-z]\w{3,}$/i.test(v) || v.replace(/\D/g, '').length >= 8; }],
    Email: ['Your email', 'name@example.com', 'email', 'email', function (v) { return /^\S+@\S+\.\S{2,}$/.test(v); }]
  };

  function wire() {
    [].forEach.call(root.querySelectorAll('a[href="#register"]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(); }); });
    var chat = $('.as-chat'), box = $('.as-chatbox');
    chat.addEventListener('click', function () { box.hidden = !box.hidden; chat.setAttribute('aria-expanded', String(!box.hidden)); });
    var f = $('form'), err = $('.err'), btn = f.querySelector('button'), label = btn.textContent;
    function say(m) { err.textContent = m; err.classList.toggle('on', !!m); }
    f.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); say(''); });
    var box2 = $('.f-contact'), con = f.elements.contact, how = $('.f-how'), kept = {}, now = '';
    f.addEventListener('change', function (e) {
      if (e.target.name !== 'channel') return;
      if (now) kept[now] = con.value;
      now = e.target.value; var c = CH[now];
      $('.f-contact .l').textContent = c[0]; con.placeholder = c[1]; con.inputMode = c[2]; con.autocomplete = c[3]; con.value = kept[now] || '';
      box2.hidden = false; how.classList.remove('bad'); con.removeAttribute('aria-invalid'); say('');
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); say('');
      var first = null;
      [].forEach.call(f.querySelectorAll('[required]'), function (x) { var ok = !!x.value.trim(); if (ok) x.removeAttribute('aria-invalid'); else { x.setAttribute('aria-invalid', 'true'); first = first || x; } });
      how.classList.toggle('bad', !now);
      if (first) { say(L.bad); first.focus(); return; }
      if (!now) { say(L.ch); f.querySelector('[name=channel]').focus(); return; }
      if (!CH[now][4](con.value.trim())) { con.setAttribute('aria-invalid', 'true'); say(L[now]); con.focus(); return; }
      if (f.elements.website.value) { done(); return; }
      var v = function (n) { return f.elements[n].value.trim(); }, d = { form: 'festival2027', lang: 'en', page: location.href.slice(0, 300), referrer: document.referrer, sent_at: new Date().toISOString(), channel: now, contact: v('contact'), utm: {} };
      ['name', 'spiritual', 'city', 'people', 'room', 'acharya', 'message'].forEach(function (n) { d[n] = v(n); });
      new URLSearchParams(location.search).forEach(function (x, k) { if (/^utm_|^fbclid$/.test(k)) d.utm[k] = x.slice(0, 200); });
      btn.disabled = true; btn.textContent = L.wait;
      // text/plain: no preflight, the script answers {ok:true}
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
        .then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'not saved'); done(); })
        .catch(function () { btn.disabled = false; btn.textContent = label; say(L.net); });
    });
    function done() { f.hidden = true; var ok = $('.f-ok'); ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'center' }); }
  }
})();
