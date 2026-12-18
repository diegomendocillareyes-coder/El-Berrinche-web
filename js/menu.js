/* =========================================================
   menu.js · Cabecera sticky y menú móvil
   ========================================================= */
(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('menu-principal');
  if (!header) return;

  /* Fondo sólido al hacer scroll */
  function alScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  alScroll();
  window.addEventListener('scroll', alScroll, { passive: true });

  if (!toggle || !nav) return;

  function abrir(si) {
    toggle.setAttribute('aria-expanded', si ? 'true' : 'false');
    toggle.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
    document.body.classList.toggle('menu-abierto', si);
  }
  toggle.addEventListener('click', function () {
    abrir(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) abrir(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-abierto')) { abrir(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 980px)').addEventListener('change', function (m) { if (m.matches) abrir(false); });

  /* Enlace activo según la sección visible */
  var enlaces = nav.querySelectorAll('a[href^="#"]');
  var mapa = {};
  enlaces.forEach(function (a) { mapa[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting && mapa[en.target.id]) {
          enlaces.forEach(function (a) { a.removeAttribute('aria-current'); });
          mapa[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(mapa).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }
})();
