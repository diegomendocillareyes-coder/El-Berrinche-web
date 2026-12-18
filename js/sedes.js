/* =========================================================
   sedes.js · Selector interactivo de las dos sedes
   Los datos viven en js/data/config.js (BERRINCHE.config.sedes).
   ========================================================= */
(function () {
  'use strict';
  var B = window.BERRINCHE;
  var sedes = B.config.sedes;
  var raiz = document.getElementById('sedes');
  if (!raiz) return;

  var tabs = raiz.querySelectorAll('[data-sede-tab]');
  var panel = raiz.querySelector('[data-sede-panel]');
  var campos = {
    numero: raiz.querySelector('[data-sede="numero"]'),
    nombre: raiz.querySelector('[data-sede="nombre"]'),
    direccion: raiz.querySelector('[data-sede="direccion"]'),
    referencia: raiz.querySelector('[data-sede="referencia"]'),
    zona: raiz.querySelector('[data-sede="zona"]'),
    mapa: raiz.querySelector('[data-sede="mapa"]'),
    wa: raiz.querySelector('[data-sede="wa"]')
  };

  function mostrar(id, enfocar) {
    var s = sedes.filter(function (x) { return x.id === id; })[0];
    if (!s) return;
    tabs.forEach(function (t) {
      var act = t.getAttribute('data-sede-tab') === id;
      t.setAttribute('aria-selected', act ? 'true' : 'false');
      t.tabIndex = act ? 0 : -1;
      if (act && enfocar) t.focus();
    });
    panel.setAttribute('aria-labelledby', 'tab-sede-' + id);
    panel.setAttribute('data-sede-activa', id);
    panel.classList.remove('is-swap');
    void panel.offsetWidth;
    panel.classList.add('is-swap');

    campos.numero.textContent = s.numero;
    campos.nombre.textContent = s.nombre;
    campos.direccion.textContent = s.direccion;
    campos.referencia.textContent = s.referencia;
    campos.zona.textContent = s.zona;
    campos.mapa.href = s.mapa;
    campos.mapa.setAttribute('aria-label', 'Cómo llegar a la sede ' + s.nombre + ' en Google Maps');
    campos.wa.setAttribute('data-wa-text', s.mensaje);
    campos.wa.setAttribute('aria-label', 'Consultar por WhatsApp sobre la sede ' + s.nombre);
    B.whatsapp.preparar(panel);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { mostrar(t.getAttribute('data-sede-tab')); });
    /* Navegación con flechas, patrón de pestañas accesible */
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      var sig = tabs[(i + ((e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : tabs.length - 1)) % tabs.length];
      mostrar(sig.getAttribute('data-sede-tab'), true);
    });
  });

  mostrar(sedes[0].id);
})();
