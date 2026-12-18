/* =========================================================
   main.js · Promociones, animaciones, galería y utilidades
   ========================================================= */
(function () {
  'use strict';
  var B = window.BERRINCHE;
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Promociones (desde js/data/cartas.js) ---------- */
  var contPromos = document.querySelector('[data-promos]');
  if (contPromos) {
    contPromos.innerHTML = B.promociones.map(function (p, i) {
      var precios = p.precios.map(function (x) {
        return '<div class="promo__precio"><small>' + esc(x.etiqueta) + '</small><strong>' + esc(x.valor) + '</strong></div>';
      }).join('');
      return '<article class="promo promo--' + (i + 1) + ' reveal" id="promo-' + p.id + '">' +
        '<figure class="promo__media"><img src="' + esc(p.img) + '" alt="' + esc(p.titulo) + ' en El Berrinche" loading="lazy" decoding="async"></figure>' +
        '<div class="promo__cuerpo">' +
        '<p class="promo__carta">' + esc(p.carta) + '</p>' +
        '<h3 class="promo__titulo">' + esc(p.titulo) + (p.subtitulo ? '<span>' + esc(p.subtitulo) + '</span>' : '') + '</h3>' +
        '<div class="promo__precios">' + precios + '</div>' +
        '<p class="promo__detalle">' + esc(p.detalle) + '</p>' +
        '<a class="btn btn--promo" data-wa="promocion" data-wa-nombre="' + esc(p.nombre) + '">' +
        '<svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg>Pedir información</a>' +
        '</div></article>';
    }).join('');
  }

  /* ---------- Redes y WhatsApp ---------- */
  document.querySelectorAll('[data-red]').forEach(function (a) {
    var red = B.config.redes[a.getAttribute('data-red')];
    if (!red) return;
    a.href = red.url;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  document.querySelectorAll('[data-wa-visible]').forEach(function (el) {
    el.textContent = B.config.whatsappVisible;
  });
  B.whatsapp.preparar(document);

  /* ---------- Año del copyright ---------- */
  var anio = document.querySelector('[data-anio]');
  if (anio) anio.textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */
  var revelables = document.querySelectorAll('.reveal');
  if (reducido || !('IntersectionObserver' in window)) {
    revelables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revelables.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Profundidad sutil en el hero (solo puntero fino) ---------- */
  var hero = document.querySelector('.hero');
  if (hero && !reducido && window.matchMedia('(pointer: fine)').matches) {
    var capas = hero.querySelectorAll('[data-depth]');
    var raf = null;
    hero.addEventListener('pointermove', function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        capas.forEach(function (c) {
          var d = parseFloat(c.getAttribute('data-depth'));
          c.style.setProperty('--px', (x * d).toFixed(1) + 'px');
          c.style.setProperty('--py', (y * d).toFixed(1) + 'px');
        });
        raf = null;
      });
    });
  }

  /* ---------- Galería con lightbox ---------- */
  var dlg = document.getElementById('lightbox');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (dlg && items.length && typeof dlg.showModal === 'function') {
    var img = dlg.querySelector('img');
    var cap = dlg.querySelector('figcaption');
    var actual = 0;
    function ver(i) {
      actual = (i + items.length) % items.length;
      var it = items[actual];
      var im = it.querySelector('img');
      img.src = im.currentSrc || im.src;
      img.alt = im.alt;
      cap.textContent = it.getAttribute('data-caption') || im.alt;
    }
    items.forEach(function (it, i) {
      it.addEventListener('click', function () { ver(i); dlg.showModal(); document.body.classList.add('sin-scroll'); });
    });
    dlg.querySelector('[data-lb-cerrar]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-lb-prev]').addEventListener('click', function () { ver(actual - 1); });
    dlg.querySelector('[data-lb-next]').addEventListener('click', function () { ver(actual + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') ver(actual + 1);
      if (e.key === 'ArrowLeft') ver(actual - 1);
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { document.body.classList.remove('sin-scroll'); });
  }
})();
