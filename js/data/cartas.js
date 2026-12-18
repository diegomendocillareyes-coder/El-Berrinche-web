/* =========================================================
   EL BERRINCHE · Cartas
   Datos transcritos de las cartas oficiales del restaurante.
   - Cada carta tiene categorías; cada categoría, productos.
   - precio: número en soles (S/). Para cambiar un precio, edita el número.
   - img: ruta opcional de la foto. Si no hay foto, el producto se muestra
     como fila tipográfica (no se usan fotos de relleno).
   - desc: descripción opcional, tal como figura en la carta.
   - tag: etiqueta opcional (ej. "Promo", "Show del chef").
   NO mezclar productos entre cartas.
   ========================================================= */
window.BERRINCHE = window.BERRINCHE || {};

var IMG = 'assets/img/platos/';

window.BERRINCHE.cartas = {

  /* ---------------------------------------------------------
     CARTA BLANCA · 10:00 a. m. – 4:00 p. m.
     --------------------------------------------------------- */
  blanca: {
    id: 'blanca',
    nombre: 'Carta blanca',
    resumen: 'Cevichería, sudados, arroces y platos criollos',
    categorias: [
      {
        id: 'ceviches', nombre: 'Ceviches',
        items: [
          { nombre: 'Ceviche simple', precio: 28, img: IMG + 'ceviche.webp' },
          { nombre: 'Ceviche mixto', precio: 30 },
          { nombre: 'Causa acevichada', precio: 28 }
        ]
      },
      {
        id: 'chicharrones', nombre: 'Chicharrones',
        items: [
          { nombre: 'Chicharrón de pescado', precio: 28 },
          { nombre: 'Chicharrón de langostinos', precio: 35 },
          { nombre: 'Chicharrón mixto', precio: 32, img: IMG + 'chicharron-mixto.webp' }
        ]
      },
      {
        id: 'sudados', nombre: 'Sudados y chupes',
        items: [
          { nombre: 'Sudado de pescado', precio: 28 },
          { nombre: 'Parihuela', precio: 32, img: IMG + 'sudado.webp' },
          { nombre: 'Chupe de pescado', precio: 32 },
          { nombre: 'Chupe de langostinos', precio: 32 },
          { nombre: 'Chupe de cangrejos', precio: 35 }
        ]
      },
      {
        id: 'arroces', nombre: 'Arroces',
        items: [
          { nombre: 'Arroz con mariscos', precio: 29, img: IMG + 'arroz-con-mariscos.webp' },
          { nombre: 'Arroz chaufa de mariscos', precio: 29 },
          { nombre: 'Tacu tacu en salsa de mariscos', precio: 32 }
        ]
      },
      {
        id: 'combos', nombre: 'Leches, dúos y tríos',
        items: [
          { nombre: 'Leche de tigre', precio: 16 },
          { nombre: 'Combinado', precio: 13 },
          { nombre: 'Dúos', precio: 30, desc: 'Arma tu dúo.', tag: 'Para compartir' },
          { nombre: 'Tríos', precio: 45, desc: 'Cevi simple, chicharrón de pescado y arroz con mariscos.', tag: 'Para compartir' }
        ]
      },
      {
        id: 'criollos', nombre: 'Platos criollos',
        items: [
          { nombre: 'Pato guisado', precio: 29 },
          { nombre: 'Arroz con pato', precio: 29, img: IMG + 'arroz-con-pato.webp' },
          { nombre: 'Tacu tacu con pato', precio: 32 },
          { nombre: 'Cabrito a la norteña', precio: 29, img: IMG + 'cabrito.webp' },
          { nombre: 'Tacu tacu con cabrito', precio: 32 },
          { nombre: 'Lomito saltado', precio: 25, img: IMG + 'lomito-saltado-criollo.webp' },
          { nombre: 'Tacu tacu con lomito saltado', precio: 29, img: IMG + 'tacu-tacu.webp' },
          { nombre: 'Causa con lomito saltado', precio: 28 }
        ]
      },
      {
        id: 'bebidas', nombre: 'Bebidas',
        items: [
          { nombre: 'Limonada (1 litro)', precio: 14, img: IMG + 'limonada.webp' },
          { nombre: 'Chicha morada (1 litro)', precio: 14 },
          { nombre: 'Maracuyá (1 litro)', precio: 14 },
          { nombre: 'Limonada frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Chicha morada frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Maracuyá frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Limonada cherry', precio: 15 },
          { nombre: 'Limonada cielo', precio: 15 },
          { nombre: 'Limonada cherry frozen', precio: 17, tag: 'Frozen' },
          { nombre: 'Limonada cielo frozen', precio: 17, tag: 'Frozen' }
        ]
      },
      {
        id: 'gaseosas', nombre: 'Gaseosas',
        items: [
          { nombre: 'Coca Cola 500 ml', precio: 6 },
          { nombre: 'Inca Kola 500 ml', precio: 6 },
          { nombre: 'Coca Cola 1 litro', precio: 10 },
          { nombre: 'Inca Kola 1 litro', precio: 10 }
        ]
      },
      {
        id: 'cervezas', nombre: 'Cervezas',
        nota: 'Happy Hour 2x30 — consulta por WhatsApp qué bebidas aplican.',
        items: [
          { nombre: 'Cusqueña Trigo 620 ml', precio: 12 },
          { nombre: 'Cusqueña Negra 620 ml', precio: 12 },
          { nombre: 'Pilsen Callao 620 ml', precio: 12 },
          { nombre: 'Pilsen Trujillo 620 ml', precio: 12 },
          { nombre: 'Corona 355 ml', precio: 10 },
          { nombre: 'Stella 355 ml', precio: 10 }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------
     CARTA GENERAL · 4:00 p. m. – 10:00 a. m.
     --------------------------------------------------------- */
  general: {
    id: 'general',
    nombre: 'Carta general',
    resumen: 'Alitas, platos a la carta, pastas y coctelería',
    categorias: [
      {
        id: 'alitas', nombre: 'Alitas',
        nota: 'Sabores: BBQ, búfalo picante, broaster, parrillera, acevichada y maracuyá.',
        items: [
          { nombre: 'Gustito', precio: 18, desc: '5 alas · 1 sabor.' },
          { nombre: 'Comelona', precio: 32, desc: '10 alas · 2 sabores.' },
          { nombre: 'Berrinchoza', precio: 56, desc: '20 alas · 4 sabores.', tag: 'Para compartir', img: 'assets/img/galeria/alitas-cuatro-sabores.webp' }
        ]
      },
      {
        id: 'tequenos', nombre: 'Tequeños',
        items: [
          { nombre: 'Tequeños (8 unidades)', precio: 18, desc: 'Jamón, queso y salsa guacamole.' }
        ]
      },
      {
        id: 'a-la-carta', nombre: 'Platos a la carta',
        items: [
          { nombre: 'Lomito saltado', precio: 22, img: IMG + 'lomito-saltado.webp' },
          { nombre: 'Pollo saltado', precio: 19 },
          { nombre: 'Chaufa de pollo', precio: 19 },
          { nombre: 'Chaufa de carne', precio: 22 },
          { nombre: 'Chaufa Berrinche', precio: 25, desc: 'Cerdo, pollo y carne.', tag: 'De la casa' },
          { nombre: 'Chuleta', precio: 21, desc: 'Papas fritas y ensalada.' },
          { nombre: 'Churrasco', precio: 21, desc: 'Papas fritas y ensalada.' },
          { nombre: 'Pollo a la parrilla', precio: 21, desc: 'Papas fritas y ensalada.' }
        ]
      },
      {
        id: 'pastas', nombre: 'Pastas',
        items: [
          { nombre: 'Tallarines al pesto', precio: 25, desc: 'Con chuleta, churrasco o pollo.' },
          { nombre: 'Tallarines a la huancaína', precio: 25, desc: 'Con chuleta, churrasco o pollo.' },
          { nombre: 'Tallarines a lo Alfredo', precio: 25, desc: 'Con chuleta, churrasco o pollo.' },
          { nombre: 'Tallarín saltado de pollo', precio: 19 },
          { nombre: 'Tallarín saltado de carne', precio: 21 }
        ]
      },
      {
        id: 'chef', nombre: 'Especialidad del chef',
        items: [
          { nombre: 'Pulpo a la parrilla', precio: 49, desc: 'Show del chef.', tag: 'Show del chef', img: IMG + 'pulpo.webp' },
          { nombre: 'Lomo fino al vino tinto', precio: 49, desc: 'Show del chef.', tag: 'Show del chef' },
          { nombre: 'Cordón bleu de pollo', precio: 45, desc: 'Pechuga de pollo enrollada con jamón y queso, bañada en salsa madre.', tag: 'Especialidad' }
        ]
      },
      {
        id: 'ninos', nombre: 'Carta para niños',
        items: [
          { nombre: 'Chicharrón de pollo', precio: 18, desc: 'Papas fritas y tártara.' },
          { nombre: 'Nuggets de pollo', precio: 18, desc: 'Papas fritas y tártara.', img: IMG + 'nuggets.webp' }
        ]
      },
      {
        id: 'cocteles-clasicos', nombre: 'Cócteles clásicos',
        nota: 'Promoción Berrinche: 1 cóctel S/ 20.00 · 2 cócteles S/ 30.00',
        items: [
          { nombre: 'Pisco sour o maracuyá sour', precio: 20, tag: 'Promo', img: IMG + 'cocteles-clasicos.webp' },
          { nombre: 'Chilcano clásico de limón o maracuyá', precio: 20, tag: 'Promo' },
          { nombre: 'Mojito de limón o de maracuyá', precio: 20, tag: 'Promo' },
          { nombre: 'Cuba libre', precio: 20, tag: 'Promo' },
          { nombre: 'Piña colada', precio: 20, tag: 'Promo' },
          { nombre: 'Daiquiri de limón o durazno', precio: 20, tag: 'Promo' },
          { nombre: 'Cóctel de algarrobina', precio: 20, tag: 'Promo' },
          { nombre: 'Primavera', precio: 20, tag: 'Promo' },
          { nombre: 'Tequila sunrise', precio: 20, tag: 'Promo' },
          { nombre: 'Margarita', precio: 20, tag: 'Promo', img: IMG + 'margarita-blue.webp' },
          { nombre: 'Machupicchu', precio: 20, tag: 'Promo' }
        ]
      },
      {
        id: 'cocteles-autor', nombre: 'Cócteles de autor',
        items: [
          { nombre: 'Cóctel Berrinche', precio: 33, desc: 'El cóctel de la casa, servido con una catarata de fuego.', tag: 'De la casa' },
          { nombre: 'Cofre del amor', precio: 33, desc: 'Llega dentro de un cofre lleno de humo.' },
          { nombre: 'Super Saiyajin Blue', precio: 33, desc: 'Ingredientes que encienden tu energía hasta un estado celestial.' },
          { nombre: 'Directo a la vena', precio: 33, desc: 'La “dosis” que recomienda el doctor barman.', img: IMG + 'directo-a-la-vena.webp' }
        ]
      },
      {
        id: 'cocteles-carta', nombre: 'Cócteles de carta',
        items: [
          { nombre: 'Gin tonic / Pink', precio: 25, img: IMG + 'gin-tonic.webp' },
          { nombre: 'Negroni', precio: 25, img: IMG + 'negroni.webp' },
          { nombre: 'Orgasmo', precio: 25 },
          { nombre: 'Aperol Spritz', precio: 25 },
          { nombre: 'Apple Martini', precio: 25 },
          { nombre: 'Moscow Mule', precio: 25 },
          { nombre: 'Mojito Corona', precio: 25 },
          { nombre: 'Paloma', precio: 25 }
        ]
      },
      {
        id: 'mocktails', nombre: 'Mocktails',
        nota: 'Cócteles sin alcohol.',
        items: [
          { nombre: 'Coco loco', precio: 18, desc: 'Maracuyá, crema de coco y soda.' },
          { nombre: 'Qué piña', precio: 18, desc: 'Piña, sirope y soda.' },
          { nombre: 'Eclipse', precio: 18, desc: 'Jamaica, naranja y sirope.' }
        ]
      },
      {
        id: 'bebidas', nombre: 'Bebidas',
        items: [
          { nombre: 'Limonada (1 litro)', precio: 14 },
          { nombre: 'Chicha morada (1 litro)', precio: 14 },
          { nombre: 'Maracuyá (1 litro)', precio: 14, img: IMG + 'maracuya.webp' },
          { nombre: 'Limonada frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Chicha morada frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Maracuyá frozen (1 litro)', precio: 16, tag: 'Frozen' },
          { nombre: 'Limonada cherry', precio: 15 },
          { nombre: 'Limonada cielo', precio: 15 },
          { nombre: 'Cherry frozen (1 litro)', precio: 17, tag: 'Frozen' },
          { nombre: 'Cielo frozen (1 litro)', precio: 17, tag: 'Frozen' }
        ]
      },
      {
        id: 'gaseosas', nombre: 'Gaseosas',
        items: [
          { nombre: 'Coca Cola 500 ml', precio: 6 },
          { nombre: 'Inca Kola 500 ml', precio: 6 },
          { nombre: 'Coca Cola 1 litro', precio: 10 },
          { nombre: 'Inca Kola 1 litro', precio: 10 }
        ]
      },
      {
        id: 'cervezas', nombre: 'Cervezas',
        items: [
          { nombre: 'Cusqueña Trigo 620 ml', precio: 12 },
          { nombre: 'Cusqueña Negra 620 ml', precio: 12 },
          { nombre: 'Pilsen Callao 620 ml', precio: 12 },
          { nombre: 'Pilsen Trujillo 620 ml', precio: 12 },
          { nombre: 'Corona 355 ml', precio: 10 },
          { nombre: 'Stella 330 ml', precio: 10 }
        ]
      },
      {
        id: 'vinos', nombre: 'Vinos y sangrías',
        items: [
          { nombre: 'Sangría española', precio: 44, desc: 'Vino tinto, pisco, naranja y goma.' },
          { nombre: 'Sangría Berrinche', precio: 49, desc: 'Vino blanco, soda, limón, licor, durazno, goma y mix de frutos rojos.', tag: 'De la casa' },
          { nombre: 'Casillero del Diablo', precio: 50 },
          { nombre: 'Vino Tabernero', precio: 35 },
          { nombre: 'Queirolo Rosé', precio: 35 }
        ]
      }
    ]
  }
};

/* =========================================================
   PROMOCIONES (solo las publicadas en las cartas oficiales)
   ========================================================= */
window.BERRINCHE.promociones = [
  {
    id: 'promo-berrinche',
    nombre: 'Berrinche de cócteles clásicos',
    carta: 'Carta general',
    titulo: 'Promoción Berrinche',
    subtitulo: 'Cócteles clásicos',
    precios: [ { etiqueta: '1 cóctel', valor: 'S/ 20' }, { etiqueta: '2 cócteles', valor: 'S/ 30' } ],
    detalle: 'Pisco sour, chilcano, mojito, cuba libre, piña colada, daiquiri, algarrobina, primavera, tequila sunrise, margarita y machupicchu.',
    img: 'assets/img/platos/cocteles-clasicos.webp'
  },
  {
    id: 'happy-hour',
    nombre: 'Happy Hour 2x30',
    carta: 'Carta blanca',
    titulo: 'Happy Hour',
    precios: [ { etiqueta: 'Happy Hour', valor: '2x30' } ],
    detalle: 'Publicado en la carta blanca. Escríbenos y te contamos qué bebidas incluye.',
    img: 'assets/img/galeria/margarita-azul-salon.webp'
  },
  {
    id: 'trio',
    nombre: 'Trío marino',
    carta: 'Carta blanca',
    titulo: 'Trío marino',
    precios: [ { etiqueta: 'Trío', valor: 'S/ 45' } ],
    detalle: 'Cevi simple, chicharrón de pescado y arroz con mariscos.',
    img: 'assets/img/platos/arroz-con-mariscos.webp'
  },
  {
    id: 'duo',
    nombre: 'Arma tu dúo',
    carta: 'Carta blanca',
    titulo: 'Arma tu dúo',
    precios: [ { etiqueta: 'Dúo', valor: 'S/ 30' } ],
    detalle: 'Arma tu dúo con la carta blanca. Pregúntanos por las combinaciones.',
    img: 'assets/img/platos/ceviche.webp'
  }
];
