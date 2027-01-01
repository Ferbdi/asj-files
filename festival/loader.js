/* Ananda Sambhuti Festival 2027. Tilda block T123 holds only:
     <div id="asj-festival"></div>
     <script src="https://ferbdi.github.io/asj-files/festival/loader.js"></script>
   The page lives in a shadow root, so Tilda styles and page styles do not touch each other.
   Language: ?lang=ru or ?lang=en, otherwise the browser language. */
(function () {
  if (window.ASJ_FESTIVAL) return; window.ASJ_FESTIVAL = 1;
  var V = '8b88f419', FORM = {"url": "https://docs.google.com/forms/d/e/1FAIpQLSfQLunamgx_0bGUm656360dbgUmuTAk3f5xwrdhDA4YoaLAXQ/formResponse", "fields": {"name": "entry.1413761167", "phone": "entry.1577690758", "email": "entry.611460613", "city": "entry.1845657724", "people": "entry.768586232", "room": "entry.761932863", "acharya": "entry.798853922", "message": "entry.762362515", "lang": "entry.428855702"}};
  var me = document.currentScript, BASE = me.src.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var host = document.getElementById('asj-festival');
  if (!host) { host = document.createElement('div'); host.id = 'asj-festival'; me.parentNode.insertBefore(host, me); }
  host.style.cssText = 'display:block;min-height:100vh;background:#a3c3dd';
  var root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  function link(rel, href, x) { var l = document.createElement('link'); l.rel = rel; l.href = href; if (x) l.crossOrigin = ''; document.head.appendChild(l); }
  link('preconnect', 'https://fonts.gstatic.com', 1);
  link('stylesheet', 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Prata&display=swap');
  var T = { en: { bad: 'Please fill in the marked fields.', mail: 'Please check the email address.', net: 'The registration was not sent. Check your internet and try again, or write to us on WhatsApp.', wait: 'Sending…' },
            ru: { bad: 'Заполните, пожалуйста, отмеченные поля.', mail: 'Проверьте, пожалуйста, адрес почты.', net: 'Регистрация не отправилась. Проверьте интернет и попробуйте ещё раз или напишите нам в WhatsApp.', wait: 'Отправляем…' } };
  function get(f) { return fetch(BASE + f + '?v=' + V).then(function (r) { if (!r.ok) throw new Error(f + ' ' + r.status); return r.text(); }); }
  var css = get('festival.css');
  var q = (location.search.match(/[?&]lang=(en|ru)\b/) || [])[1];
  show(q || (/^(ru|uk|be|kk)/i.test(navigator.language || '') ? 'ru' : 'en'), true);

  function show(lang, first) {
    Promise.all([css, get(lang + '.html')]).then(function (a) {
      var keep = first ? null : values();
      root.innerHTML = '<style>' + a[0] + '</style>' + a[1].replace(/((?:src|srcset)=")img\//g, '$1' + BASE + 'img/');
      document.documentElement.lang = lang;
      var t = root.querySelector('[data-title]'); if (t) document.title = t.getAttribute('data-title');
      wire(lang); if (keep) fill(keep);
      if (first && /^#register$/.test(location.hash)) go();
    }).catch(function (e) {
      root.innerHTML = '<p style="font:16px/1.5 sans-serif;padding:40px 20px;text-align:center">The page did not load. Please refresh it. Страница не загрузилась, обновите её, пожалуйста.</p>';
      if (window.console) console.error('asj-festival', e);
    });
  }
  function $(s) { return root.querySelector(s); }
  function values() { var o = {}, f = $('form'); if (f) [].forEach.call(f.elements, function (x) { if (x.name) o[x.name] = x.tagName === 'SELECT' ? x.selectedIndex : x.value; }); return o; }
  function fill(o) { var f = $('form'); Object.keys(o).forEach(function (k) { var x = f.elements[k]; if (!x) return; if (x.tagName === 'SELECT') x.selectedIndex = o[k]; else x.value = o[k]; }); }
  function go() { var t = $('#register'); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  function wire(lang) {
    var L = T[lang];
    [].forEach.call(root.querySelectorAll('a[href="#register"]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(); }); });
    [].forEach.call(root.querySelectorAll('[data-lang]'), function (a) { a.addEventListener('click', function (e) {
      e.preventDefault(); var l = a.getAttribute('data-lang'); if (l === lang) return;
      history.replaceState(null, '', location.pathname + '?lang=' + l); show(l);
    }); });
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
      if (!FORM) { say(L.net); return; }
      var d = new URLSearchParams(), v = function (n) { return f.elements[n].value.trim(); };
      Object.keys(FORM.fields).forEach(function (n) { d.append(FORM.fields[n], n === 'lang' ? lang.toUpperCase() : n === 'people' ? (f.elements.people.selectedIndex === 4 ? '5+' : v(n)) : v(n)); });
      btn.disabled = true; btn.textContent = L.wait;
      fetch(FORM.url, { method: 'POST', mode: 'no-cors', body: d }).then(done, function () { btn.disabled = false; btn.textContent = label; say(L.net); });
    });
    function done() { f.hidden = true; var ok = $('.f-ok'); ok.hidden = false; ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: 'center' }); }
  }
})();
