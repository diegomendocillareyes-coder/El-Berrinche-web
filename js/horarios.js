/* =========================================================
   horarios.js · Hora oficial de Lima y carta vigente
   Usa Intl con la zona America/Lima, así funciona igual aunque
   el dispositivo del visitante tenga otra zona horaria.
   ========================================================= */
(function () {
  'use strict';
  var cfg = window.BERRINCHE.config;

  /* Devuelve { h, m } en hora de Lima. */
  function horaLima(fecha) {
    var partes = new Intl.DateTimeFormat('es-PE', {
      timeZone: cfg.zonaHoraria,
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(fecha || new Date());
    var h = 0, m = 0;
    partes.forEach(function (p) {
      if (p.type === 'hour') h = parseInt(p.value, 10) % 24;
      if (p.type === 'minute') m = parseInt(p.value, 10);
    });
    return { h: h, m: m };
  }

  /* 'blanca' de 10:00 a 15:59; 'general' de 16:00 a 09:59. */
  function cartaVigente(fecha) {
    var h = horaLima(fecha).h;
    var b = cfg.horarios.blanca;
    return (h >= b.inicio && h < b.fin) ? 'blanca' : 'general';
  }

  /* Hora legible, ej. "2:35 p. m." */
  function horaTexto(fecha) {
    var t = horaLima(fecha);
    var sufijo = t.h < 12 ? 'a. m.' : 'p. m.';
    var h12 = t.h % 12 === 0 ? 12 : t.h % 12;
    return h12 + ':' + (t.m < 10 ? '0' : '') + t.m + ' ' + sufijo;
  }

  window.BERRINCHE.horarios = {
    horaLima: horaLima,
    cartaVigente: cartaVigente,
    horaTexto: horaTexto
  };
})();
