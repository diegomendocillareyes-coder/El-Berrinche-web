/* =========================================================
   whatsapp.js · Enlaces de WhatsApp con mensajes personalizados
   Cualquier elemento <a data-wa="..."> recibe su enlace:
     data-wa="general"
     data-wa="plato"  data-wa-nombre="Ceviche simple" data-wa-carta="Carta blanca"
     data-wa-text="Texto libre ya armado"  (promociones y sedes)
   ========================================================= */
(function () {
  'use strict';
  var cfg = window.BERRINCHE.config;

  var mensajes = {
    general: function () {
      return 'Hola, El Berrinche. Quisiera hacer una consulta.';
    },
    plato: function (nombre, carta) {
      return 'Hola, El Berrinche. Quisiera consultar sobre ' + nombre + ' de la ' + carta +
        '. ¿Me podrían brindar más información?';
    },
    promocion: function (nombre) {
      return 'Hola, El Berrinche. Quisiera información sobre la promoción ' + nombre + '.';
    }
  };

  function enlace(texto) {
    return 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(texto);
  }

  function textoDe(el) {
    var tipo = el.getAttribute('data-wa');
    if (el.hasAttribute('data-wa-text')) return el.getAttribute('data-wa-text');
    if (tipo === 'plato') return mensajes.plato(el.getAttribute('data-wa-nombre'), el.getAttribute('data-wa-carta'));
    if (tipo === 'promocion') return mensajes.promocion(el.getAttribute('data-wa-nombre'));
    return mensajes.general();
  }

  /* Prepara todos los enlaces presentes (y los que se agreguen luego). */
  function preparar(raiz) {
    (raiz || document).querySelectorAll('a[data-wa]').forEach(function (a) {
      a.href = enlace(textoDe(a));
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  window.BERRINCHE.whatsapp = { enlace: enlace, mensajes: mensajes, preparar: preparar };
})();
