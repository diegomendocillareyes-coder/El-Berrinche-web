/* =========================================================
   carta.js · Carta digital interactiva
   - Muestra al inicio la carta vigente según la hora de Lima.
   - Si el visitante elige otra carta, se respeta su elección
     durante la navegación (sessionStorage).
   - Filtros por categoría, sin mezclar productos entre cartas.
   ========================================================= */
(function () {
  'use strict';
  var B = window.BERRINCHE;
  var cartas = B.cartas;
  var cfg = B.config;
  var CLAVE = 'berrinche:carta-elegida';

  var seccion = document.getElementById('carta');
  if (!seccion) return;
  var botones = seccion.querySelectorAll('[data-carta-btn]');
  var reloj = seccion.querySelector('[data-carta-reloj]');
  var volver = seccion.querySelector('[data-carta-volver]');
  var cats = seccion.querySelector('[data-carta-cats]');
  var cuerpo = seccion.querySelector('[data-carta-body]');

  var estado = { carta: null, filtro: 'todo', manual: false };

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function precio(n) { return 'S/ ' + Number(n).toFixed(2); }

  function leerEleccion() {
    try { return sessionStorage.getItem(CLAVE); } catch (e) { return null; }
  }
  function guardarEleccion(v) {
    try { v ? sessionStorage.setItem(CLAVE, v) : sessionStorage.removeItem(CLAVE); } catch (e) { /* modo privado */ }
  }

  /* ---------- Producto ---------- */
  function htmlProducto(p, carta) {
    var tags = p.tag ? '<span class="plato__tag">' + esc(p.tag) + '</span>' : '';
    var desc = p.desc ? '<p class="plato__desc">' + esc(p.desc) + '</p>' : '';
    var wa = '<a class="plato__wa" data-wa="plato" data-wa-nombre="' + esc(p.nombre) +
      '" data-wa-carta="' + esc(carta.nombre) + '" aria-label="Consultar ' + esc(p.nombre) +
      ' por WhatsApp"><svg class="ico" aria-hidden="true"><use href="#i-whatsapp"></use></svg><span>Consultar</span></a>';

    if (p.img) {
      return '<article class="plato plato--foto">' +
        '<figure class="plato__media"><img src="' + esc(p.img) + '" alt="' + esc(p.nombre) +
        ' — ' + esc(carta.nombre) + ' de El Berrinche" loading="lazy" decoding="async" width="400" height="400"></figure>' +
        '<div class="plato__info">' + tags +
        '<h4 class="plato__nombre">' + esc(p.nombre) + '</h4>' + desc +
        '<div class="plato__pie"><span class="plato__precio">' + precio(p.precio) + '</span>' + wa + '</div>' +
        '</div></article>';
    }
    return '<article class="plato plato--fila">' +
      '<div class="plato__linea"><h4 class="plato__nombre">' + esc(p.nombre) + '</h4>' +
      '<span class="plato__puntos" aria-hidden="true"></span>' +
      '<span class="plato__precio">' + precio(p.precio) + '</span></div>' +
      (tags || desc ? '<div class="plato__extra">' + tags + desc + '</div>' : '') + wa +
      '</article>';
  }

  /* ---------- Render de la carta completa ---------- */
  function render() {
    var carta = cartas[estado.carta];
    seccion.setAttribute('data-carta', carta.id);

    botones.forEach(function (b) {
      var activo = b.getAttribute('data-carta-btn') === carta.id;
      b.classList.toggle('is-active', activo);
      b.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });

    /* Chips de categorías */
    var chips = ['<button type="button" class="chip" data-cat="todo">Toda la carta</button>'];
    carta.categorias.forEach(function (c) {
      chips.push('<button type="button" class="chip" data-cat="' + c.id + '">' + esc(c.nombre) +
        ' <small>' + c.items.length + '</small></button>');
    });
    cats.innerHTML = chips.join('');

    /* Categorías y productos */
    var html = carta.categorias.map(function (c) {
      var conFoto = c.items.filter(function (p) { return p.img; });
      var sinFoto = c.items.filter(function (p) { return !p.img; });
      var variante = 'cat--f' + Math.min(conFoto.length, 3);
      return '<section class="cat ' + variante + '" data-cat-id="' + c.id + '" aria-labelledby="cat-' + carta.id + '-' + c.id + '">' +
        '<header class="cat__head"><h3 class="cat__titulo" id="cat-' + carta.id + '-' + c.id + '">' + esc(c.nombre) + '</h3>' +
        (c.nota ? '<p class="cat__nota">' + esc(c.nota) + '</p>' : '') + '</header><div class="cat__body">' +
        (conFoto.length ? '<div class="cat__fotos">' + conFoto.map(function (p) { return htmlProducto(p, carta); }).join('') + '</div>' : '') +
        (sinFoto.length ? '<div class="cat__lista">' + sinFoto.map(function (p) { return htmlProducto(p, carta); }).join('') + '</div>' : '') +
        '</div></section>';
    }).join('');

    cuerpo.classList.remove('is-entering');
    cuerpo.innerHTML = html;
    void cuerpo.offsetWidth; /* reinicia la animación */
    cuerpo.classList.add('is-entering');

    B.whatsapp.preparar(cuerpo);
    aplicarFiltro(estado.filtro, false);
    actualizarReloj();
  }

  /* ---------- Filtros ---------- */
  function aplicarFiltro(id, animar) {
    var carta = cartas[estado.carta];
    var existe = id === 'todo' || carta.categorias.some(function (c) { return c.id === id; });
    estado.filtro = existe ? id : 'todo';

    cats.querySelectorAll('.chip').forEach(function (ch) {
      var act = ch.getAttribute('data-cat') === estado.filtro;
      ch.classList.toggle('is-active', act);
      ch.setAttribute('aria-pressed', act ? 'true' : 'false');
      if (act && animar) ch.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    cuerpo.querySelectorAll('.cat').forEach(function (s) {
      s.hidden = !(estado.filtro === 'todo' || s.getAttribute('data-cat-id') === estado.filtro);
    });
    if (animar) {
      cuerpo.classList.remove('is-entering');
      void cuerpo.offsetWidth;
      cuerpo.classList.add('is-entering');
    }
  }

  /* ---------- Disponibilidad en tiempo real ---------- */
  function actualizarReloj() {
    var vigente = B.horarios.cartaVigente();
    var hora = B.horarios.horaTexto();
    botones.forEach(function (b) {
      var id = b.getAttribute('data-carta-btn');
      var est = b.querySelector('[data-carta-estado]');
      if (!est) return;
      var ahora = id === vigente;
      est.textContent = ahora ? 'Disponible ahora' : 'Desde las ' + (id === 'blanca' ? '10:00 a. m.' : '4:00 p. m.');
      b.classList.toggle('is-now', ahora);
    });
    if (reloj) {
      reloj.innerHTML = 'Son las <strong>' + hora + '</strong> en Trujillo · Ahora se sirve la <strong>' +
        esc(cartas[vigente].nombre.toLowerCase()) + '</strong>';
    }
    if (volver) volver.hidden = estado.carta === vigente;
    document.querySelectorAll('[data-carta-hoy]').forEach(function (el) {
      el.textContent = cartas[vigente].nombre + ' disponible ahora';
    });
  }

  function elegir(id, manual) {
    if (!cartas[id]) return;
    if (id === estado.carta) return;
    estado.carta = id;
    estado.filtro = 'todo';
    if (manual) {
      estado.manual = true;
      guardarEleccion(id === B.horarios.cartaVigente() ? null : id);
    }
    render();
  }

  /* ---------- Eventos ---------- */
  botones.forEach(function (b) {
    b.addEventListener('click', function () { elegir(b.getAttribute('data-carta-btn'), true); });
  });
  cats.addEventListener('click', function (e) {
    var ch = e.target.closest('.chip');
    if (ch) aplicarFiltro(ch.getAttribute('data-cat'), true);
  });
  if (volver) {
    volver.addEventListener('click', function () {
      guardarEleccion(null);
      estado.manual = false;
      elegir(B.horarios.cartaVigente(), false);
    });
  }
  /* Enlaces externos que abren una carta concreta: <a data-abrir-carta="general"> */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-abrir-carta]');
    if (!a) return;
    var id = a.getAttribute('data-abrir-carta');
    elegir(id, true);
    var cat = a.getAttribute('data-abrir-cat');
    if (cat) aplicarFiltro(cat, false);
  });

  /* ---------- Inicio ---------- */
  var elegida = leerEleccion();
  estado.carta = (elegida && cartas[elegida]) ? elegida : B.horarios.cartaVigente();
  estado.manual = !!elegida;
  render();
  setInterval(actualizarReloj, 30000);

  B.carta = { elegir: elegir, filtrar: aplicarFiltro };
})();
