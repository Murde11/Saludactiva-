/* =========================================================
   SaludActiva — JavaScript principal (sin dependencias)
   - Menú móvil
   - Consentimiento de cookies + carga diferida de AdSense/GA4
   - Calculadoras de salud (IMC, calorías, proteína, agua)
   - Formulario de contacto (mailto)
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Año actual en el pie ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Menú móvil ---------- */
  var navToggle = $('.nav-toggle');
  var navLinks = $('#nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
        navToggle.focus();
      }
    });
  }

  /* ---------- Consentimiento de cookies + AdSense ---------- */
  var ADS = window.SA_ADS || { enabled: false, client: '', ga4: '' };
  var CONSENT_KEY = 'sa_consent_v1';
  var banner = $('#cookie-banner');

  function readConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function saveConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* modo privado */ }
  }
  function gtag() { window.dataLayer.push(arguments); }

  function loadTracking() {
    if (window.__saTrackingLoaded) return;
    window.__saTrackingLoaded = true;
    if (typeof window.gtag === 'function') {
      gtag('consent', 'update', {
        ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
      });
    }
    // Google Analytics 4 (opcional)
    if (ADS.ga4) {
      var ga = document.createElement('script');
      ga.async = true;
      ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ADS.ga4);
      document.head.appendChild(ga);
      gtag('js', new Date());
      gtag('config', ADS.ga4);
    }
    // Google AdSense (solo si hay un ID de editor real)
    if (ADS.enabled && ADS.client) {
      var s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADS.client);
      s.onload = function () {
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
          $$('ins.adsbygoogle').forEach(function () {
            (window.adsbygoogle = window.adsbygoogle || []).push({});
          });
        } catch (e) { /* ignorar */ }
      };
      document.head.appendChild(s);
    }
  }

  function showBanner() { if (banner) banner.classList.add('show'); }
  function hideBanner() { if (banner) banner.classList.remove('show'); }

  function applyConsent(value) {
    if (value === 'granted') { hideBanner(); loadTracking(); }
    else if (value === 'denied') { hideBanner(); }
    else { showBanner(); }
  }

  if (banner) {
    $$('[data-consent]', banner).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var value = btn.getAttribute('data-consent') === 'accept' ? 'granted' : 'denied';
        saveConsent(value);
        applyConsent(value);
      });
    });
    $$('[data-cookie-settings]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        try { localStorage.removeItem(CONSENT_KEY); } catch (e) { /* nada */ }
        // Al retirar el consentimiento se recarga la página para dejar de ejecutar scripts de seguimiento.
        window.location.reload();
      });
    });
    applyConsent(readConsent());
  }

  /* ---------- Utilidades numéricas ---------- */
  function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : NaN; }
  function fv(form, name) { var el = form.querySelector('[name="' + name + '"]'); return el ? el.value : ''; }
  function fmt(n, dec) {
    if (dec === undefined) dec = 0;
    try { return n.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
    catch (e) { return n.toFixed(dec).replace('.', ','); }
  }
  function showError(form, msg) {
    var box = $('.calc-error', form);
    if (box) { box.textContent = msg; box.classList.add('show'); }
    var res = $('.calc-result', form);
    if (res) res.classList.remove('show');
  }
  function showResult(form, html) {
    var box = $('.calc-error', form);
    if (box) box.classList.remove('show');
    var res = $('.calc-result', form);
    if (res) {
      res.innerHTML = html;
      res.classList.add('show');
      if (typeof res.scrollIntoView === 'function') res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  /* ---------- Calculadoras ---------- */
  var CALCS = {
    imc: function (f) {
      var peso = num(fv(f, 'peso')), altura = num(fv(f, 'altura'));
      if (!(peso >= 30 && peso <= 300)) return 'Introduce un peso válido entre 30 y 300 kg.';
      if (!(altura >= 100 && altura <= 250)) return 'Introduce una altura válida entre 100 y 250 cm.';
      var m = altura / 100;
      var imc = peso / (m * m);
      var cat, cls;
      if (imc < 18.5) { cat = 'Bajo peso'; cls = 'warn'; }
      else if (imc < 25) { cat = 'Peso saludable'; cls = 'ok'; }
      else if (imc < 30) { cat = 'Sobrepeso'; cls = 'warn'; }
      else if (imc < 35) { cat = 'Obesidad grado I'; cls = 'danger'; }
      else if (imc < 40) { cat = 'Obesidad grado II'; cls = 'danger'; }
      else { cat = 'Obesidad grado III'; cls = 'danger'; }
      var minW = 18.5 * m * m, maxW = 24.9 * m * m;
      showResult(f,
        '<div class="res-label">Tu índice de masa corporal</div>' +
        '<div class="res-main"><span class="res-value">' + fmt(imc, 1) + '</span><span class="res-unit">kg/m²</span>' +
        '<span class="res-badge ' + cls + '">' + cat + '</span></div>' +
        '<p>Para tu altura (' + fmt(altura, 0) + ' cm), el rango de peso asociado a un IMC saludable (18,5–24,9) está entre <strong>' +
        fmt(minW, 1) + ' kg</strong> y <strong>' + fmt(maxW, 1) + ' kg</strong>.</p>' +
        '<p>El IMC es una orientación poblacional: no distingue masa muscular de grasa ni tiene en cuenta la complexión. Si entrenas fuerza, tu IMC puede ser alto sin que tengas exceso de grasa.</p>'
      );
    },
    calorias: function (f) {
      var sexo = fv(f, 'sexo'), edad = num(fv(f, 'edad')), peso = num(fv(f, 'peso')), altura = num(fv(f, 'altura')), act = num(fv(f, 'actividad'));
      if (!(edad >= 14 && edad <= 100)) return 'Introduce una edad entre 14 y 100 años.';
      if (!(peso >= 30 && peso <= 300)) return 'Introduce un peso válido entre 30 y 300 kg.';
      if (!(altura >= 100 && altura <= 250)) return 'Introduce una altura válida entre 100 y 250 cm.';
      if (!(act >= 1.2 && act <= 1.95)) return 'Selecciona tu nivel de actividad.';
      var bmr = 10 * peso + 6.25 * altura - 5 * edad + (sexo === 'hombre' ? 5 : -161);
      var tdee = bmr * act;
      var perder = tdee * 0.8;                 // déficit ~20 %
      var ganar = tdee * 1.12;                 // superávit ~12 %
      var round10 = function (x) { return Math.round(x / 10) * 10; };
      showResult(f,
        '<div class="res-label">Gasto calórico diario estimado</div>' +
        '<div class="res-main"><span class="res-value">' + fmt(round10(tdee)) + '</span><span class="res-unit">kcal/día para mantener tu peso</span></div>' +
        '<p>Calculado con la ecuación de Mifflin-St Jeor: tu metabolismo basal (en reposo) es de unas <strong>' + fmt(round10(bmr)) + ' kcal/día</strong> y tu nivel de actividad lo multiplica por ' + fmt(act, 3).replace(/0$/, '') + '.</p>' +
        '<div class="res-grid">' +
        '<div class="res-item"><span>Perder grasa</span><strong>' + fmt(round10(perder)) + ' kcal</strong><small>déficit moderado (~20 %)</small></div>' +
        '<div class="res-item"><span>Mantener</span><strong>' + fmt(round10(tdee)) + ' kcal</strong><small>equilibrio energético</small></div>' +
        '<div class="res-item"><span>Ganar músculo</span><strong>' + fmt(round10(ganar)) + ' kcal</strong><small>superávit ligero (~12 %)</small></div>' +
        '</div>' +
        '<p>Son estimaciones: ajústalas según cómo cambie tu peso durante 2–3 semanas. No bajes de forma habitual de 1.200 kcal (mujeres) o 1.500 kcal (hombres) sin supervisión profesional.</p>'
      );
    },
    proteina: function (f) {
      var peso = num(fv(f, 'peso')), factor = fv(f, 'objetivo').split(',').map(Number);
      if (!(peso >= 30 && peso <= 300)) return 'Introduce un peso válido entre 30 y 300 kg.';
      if (factor.length < 2 || !isFinite(factor[0]) || !isFinite(factor[1])) return 'Selecciona un objetivo.';
      var low = peso * factor[0], high = peso * factor[1];
      var porComidaLow = low / 4, porComidaHigh = high / 4;
      showResult(f,
        '<div class="res-label">Tu objetivo diario de proteína</div>' +
        '<div class="res-main"><span class="res-value">' + fmt(low) + '–' + fmt(high) + '</span><span class="res-unit">g de proteína al día</span></div>' +
        '<p>Equivale a <strong>' + fmt(factor[0], 1) + '–' + fmt(factor[1], 1) + ' g por kilo</strong> de peso corporal. Repartido en 4 comidas, serían unos <strong>' +
        fmt(porComidaLow) + '–' + fmt(porComidaHigh) + ' g por comida</strong>.</p>' +
        '<div class="res-grid">' +
        '<div class="res-item"><span>Por comida (4 tomas)</span><strong>' + fmt(low / 4) + '–' + fmt(high / 4) + ' g</strong><small>reparte a lo largo del día</small></div>' +
        '<div class="res-item"><span>Por kilo de peso</span><strong>' + fmt(factor[0], 1) + '–' + fmt(factor[1], 1) + ' g/kg</strong><small>según tu objetivo</small></div>' +
        '<div class="res-item"><span>Referencia rápida</span><strong>' + fmt(peso * 2) + ' g</strong><small>2 g/kg como punto medio</small></div>' +
        '</div>' +
        '<p>Si tienes enfermedad renal, hepática o metabólica, consulta con tu médico o dietista antes de aumentar la proteína.</p>'
      );
    },
    agua: function (f) {
      var peso = num(fv(f, 'peso')), min = num(fv(f, 'ejercicio'));
      if (!(peso >= 30 && peso <= 300)) return 'Introduce un peso válido entre 30 y 300 kg.';
      if (!(min >= 0 && min <= 600)) return 'Introduce entre 0 y 600 minutos de ejercicio al día.';
      var baseLow = peso * 0.030, baseHigh = peso * 0.035;
      var extra = (min / 60) * 0.5; // ~500 ml por hora de ejercicio
      var low = baseLow + extra, high = baseHigh + extra;
      showResult(f,
        '<div class="res-label">Hidratación diaria orientativa</div>' +
        '<div class="res-main"><span class="res-value">' + fmt(low, 1) + '–' + fmt(high, 1) + '</span><span class="res-unit">litros al día</span></div>' +
        '<p>Incluye el agua de alimentos, infusiones y bebidas. La base son 30–35 ml por kilo de peso (' +
        fmt(baseLow, 1) + '–' + fmt(baseHigh, 1) + ' L) más unas 2 tazas (500 ml) extra por cada hora de ejercicio (' +
        fmt(extra, 1) + ' L para ' + fmt(min, 0) + ' min).</p>' +
        '<div class="res-grid">' +
        '<div class="res-item"><span>Vasos de 250 ml</span><strong>' + fmt(low * 4) + '–' + fmt(high * 4) + '</strong><small>repartidos en el día</small></div>' +
        '<div class="res-item"><span>Extra por ejercicio</span><strong>+' + fmt(extra, 2) + ' L</strong><small>según tus minutos de hoy</small></div>' +
        '<div class="res-item"><span>Control sencillo</span><strong>Orina clara</strong><small>y sed moderada</small></div>' +
        '</div>' +
        '<p>En clima caliente o con sudoración abundante, aumenta la cantidad y acompaña con electrolitos si el ejercicio dura más de una hora.</p>'
      );
    }
  };

  $$('form[data-calc]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fn = CALCS[form.getAttribute('data-calc')];
      if (!fn) return;
      var problem = fn(form);
      if (typeof problem === 'string') showError(form, problem);
    });
    form.addEventListener('reset', function () {
      var err = $('.calc-error', form);
      var res = $('.calc-result', form);
      if (err) err.classList.remove('show');
      if (res) res.classList.remove('show');
    });
  });

  /* ---------- Formulario de contacto (abre el cliente de correo) ---------- */
  var contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = contactForm.getAttribute('data-email') || '';
      var nombre = (fv(contactForm, 'nombre') || '').trim();
      var correo = (fv(contactForm, 'correo') || '').trim();
      var mensaje = (fv(contactForm, 'mensaje') || '').trim();
      var status = $('#form-status');
      if (!nombre || !correo || !mensaje) {
        if (status) { status.textContent = 'Completa todos los campos antes de enviar.'; status.classList.add('show'); }
        return;
      }
      var asunto = encodeURIComponent('Consulta desde SaludActiva — ' + nombre);
      var cuerpo = encodeURIComponent(mensaje + '\n\n—\n' + nombre + '\n' + correo);
      window.location.href = 'mailto:' + email + '?subject=' + asunto + '&body=' + cuerpo;
      if (status) {
        status.textContent = 'Se ha abierto tu cliente de correo con el mensaje preparado. Si no ocurre nada, escríbenos directamente a ' + email + '.';
        status.classList.add('show');
      }
    });
  }
  /* ---------- Pestañas de nivel en las disciplinas ---------- */
  (function () {
    var wrap = $('[data-level-tabs]');
    if (!wrap) return;
    var tabs = $$('[data-level-tab]');
    var panels = $$('[data-level-panel]');
    if (tabs.length < 2 || !panels.length) return;
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function panelFor(id) {
      for (var i = 0; i < panels.length; i++) if (panels[i].getAttribute('data-level-panel') === id) return panels[i];
      return null;
    }
    function activate(id, opts) {
      opts = opts || {};
      var found = false;
      tabs.forEach(function (tab) {
        var on = tab.getAttribute('data-level-tab') === id;
        if (on) found = true;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
      });
      if (!found) return false;
      panels.forEach(function (panel) {
        var on = panel.getAttribute('data-level-panel') === id;
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      });
      if (opts.updateHash && window.history) {
        var hash = '#nivel-' + id;
        if (opts.push && history.pushState) history.pushState(null, '', hash);
        else if (history.replaceState) history.replaceState(null, '', hash);
      }
      if (opts.scroll) scrollToPanel(panelFor(id));
      return true;
    }
    function scrollToPanel(panel, instant) {
      if (!panel) return;
      var header = $('.site-header');
      var offset = (header ? header.getBoundingClientRect().height : 0) + 14;
      var y = panel.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - offset;
      if (y < 0) y = 0;
      try { window.scrollTo({ top: y, behavior: reduceMotion || instant ? 'auto' : 'smooth' }); }
      catch (e) { window.scrollTo(0, y); }
    }
    function fromHash() {
      var m = /^#nivel-(.+)$/.exec(window.location.hash || '');
      if (!m) return null;
      return panelFor(m[1]) ? m[1] : null;
    }
    try {
      // Las pestañas son enlaces reales (#nivel-…): sin JS todo el contenido queda visible.
      var initial = fromHash() || tabs[0].getAttribute('data-level-tab');
      activate(initial);
      if (fromHash()) scrollToPanel(panelFor(initial), true);
      tabs.forEach(function (tab, idx) {
        tab.addEventListener('click', function (e) {
          e.preventDefault();
          activate(tab.getAttribute('data-level-tab'), { updateHash: true });
          tab.focus();
        });
        tab.addEventListener('keydown', function (e) {
          var key = e.key;
          var next = null;
          if (key === 'ArrowRight' || key === 'ArrowDown') next = tabs[(idx + 1) % tabs.length];
          else if (key === 'ArrowLeft' || key === 'ArrowUp') next = tabs[(idx - 1 + tabs.length) % tabs.length];
          else if (key === 'Home') next = tabs[0];
          else if (key === 'End') next = tabs[tabs.length - 1];
          if (!next) return;
          e.preventDefault();
          activate(next.getAttribute('data-level-tab'), { updateHash: true });
          next.focus();
        });
      });
      // Enlaces internos a un nivel (contenido, barra lateral): activan la pestaña y hacen scroll.
      document.addEventListener('click', function (e) {
        var link = e.target && e.target.closest ? e.target.closest('a[href^="#nivel-"]') : null;
        if (!link || link.hasAttribute('data-level-tab')) return;
        var m = /^#nivel-(.+)$/.exec(link.getAttribute('href') || '');
        if (!m || !panelFor(m[1])) return;
        e.preventDefault();
        activate(m[1], { updateHash: true, push: true, scroll: true });
      });
      window.addEventListener('hashchange', function () {
        var id = fromHash();
        if (id) activate(id, { scroll: true });
      });
    } catch (e) {
      // Si algo falla, mostramos todos los paneles (igual que sin JS).
      panels.forEach(function (panel) { panel.hidden = false; panel.classList.remove('is-active'); });
    }
  })();

  /* ---------- Movimiento e interfaz (progreso de lectura, revelado al scroll) ---------- */
  (function () {
    var root = document.documentElement;
    var header = $('.site-header');
    var progressBar = $('[data-read-progress]');
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function updateScrollUI() {
      var y = window.pageYOffset || root.scrollTop || 0;
      if (header) {
        if (y > 8) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      }
      if (progressBar && !reduceMotion) {
        var max = root.scrollHeight - window.innerHeight;
        var p = max > 0 ? y / max : 0;
        if (p < 0) p = 0;
        if (p > 1) p = 1;
        progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      }
    }
    var ticking = false;
    function requestScrollUI() {
      if (ticking) return;
      ticking = true;
      var raf = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); };
      raf(function () { ticking = false; updateScrollUI(); });
    }
    updateScrollUI();
    window.addEventListener('scroll', requestScrollUI, { passive: true });
    window.addEventListener('resize', requestScrollUI);
    /* Revelado de bloques al entrar en pantalla. Solo si hay movimiento permitido
       y el navegador soporta IntersectionObserver; si algo falla, todo queda visible. */
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    var SELECTOR = '.section-head, .card, .featured-card, .cat-tile, .tool-card, .cta-band, .author-box, .keypoints, .facts, .faq details, .side-card, .calc, .contact-card, .contact-aside > *, .related .card';
    var targets;
    try {
      targets = $$(SELECTOR).filter(function (el) {
        if (el.closest('.hero, .calc-result')) return false;
        var r = el.getBoundingClientRect();
        return r.top > window.innerHeight * 0.92;
      });
      if (!targets.length) return;
      root.classList.add('reveal-ready');
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          observer.unobserve(el);
          el.classList.add('is-visible');
          var delay = parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0;
          setTimeout(function () {
            el.classList.remove('reveal');
            el.classList.remove('is-visible');
            el.style.removeProperty('--reveal-delay');
          }, 760 + delay);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      targets.forEach(function (el) {
        var idx = 0;
        var parent = el.parentNode;
        if (parent && parent.children) {
          var siblings = Array.prototype.filter.call(parent.children, function (c) { return targets.indexOf(c) !== -1; });
          idx = Math.max(0, siblings.indexOf(el));
        }
        el.style.setProperty('--reveal-delay', (idx % 5) * 60 + 'ms');
        el.classList.add('reveal');
        observer.observe(el);
      });
    } catch (e) {
      root.classList.remove('reveal-ready');
      $$('.reveal').forEach(function (el) {
        el.classList.remove('reveal');
        el.classList.remove('is-visible');
        el.style.removeProperty('--reveal-delay');
      });
    }
  })();
})();
