# El Berrinche Restaurante · Landing page

Landing page gastronómica de **El Berrinche Restaurante** (La Esperanza, Trujillo, La Libertad, Perú).
Funciona como presentación del restaurante, carta digital interactiva (carta blanca y carta general),
vitrina de promociones, guía de sus dos sedes y canal de contacto por WhatsApp.

No tiene reservas, pagos, carrito ni pedidos automáticos: toda la conversión va por WhatsApp.

---

## 1. Estructura de carpetas

```
el-berrinche/
├── index.html                 Página completa (HTML semántico, SEO, datos estructurados)
├── README.md
├── css/
│   ├── estilos.css            Paleta, tipografía y estilos de todas las secciones (móvil primero)
│   ├── animaciones.css        Animaciones, reveal on scroll y prefers-reduced-motion
│   └── responsive.css         Ajustes para tablet y escritorio
├── js/
│   ├── data/
│   │   ├── config.js          WhatsApp, horarios de las cartas, redes sociales y sedes
│   │   └── cartas.js          Productos y precios de ambas cartas + promociones
│   ├── horarios.js            Hora de Lima (America/Lima) y carta vigente
│   ├── whatsapp.js            Enlaces wa.me con mensajes personalizados
│   ├── carta.js               Selector de cartas, categorías y productos
│   ├── sedes.js               Selector de sedes
│   ├── menu.js                Cabecera sticky y menú móvil
│   └── main.js                Promociones, galería/lightbox, animaciones
└── assets/img/
    ├── logo/                  Logotipo, favicons e imagen para redes (Open Graph)
    ├── galeria/               Fotos reales del restaurante
    └── platos/                Fotos de platos y bebidas
```

## 2. Tecnologías

- HTML5, CSS3 y JavaScript puro (sin frameworks, sin compilación, sin npm).
- Google Fonts por CDN: **Saira Condensed** (titulares), **Barlow** (texto) e **Instrument Serif** (acentos).
  Si no hay internet, la página usa tipografías del sistema y sigue funcionando.
- Iconos SVG propios incluidos dentro de `index.html` (no dependen de ninguna librería).
- No se usan otras librerías externas.

## 3. Cómo ejecutar la página

Opción rápida: abrir `index.html` con doble clic en el navegador.

Opción recomendada (servidor estático local), desde la carpeta del proyecto:

```
python -m http.server 8080
```

Luego abrir `http://localhost:8080`. Para publicarla, subir la carpeta completa a cualquier
hosting estático (Netlify, Vercel, GitHub Pages, cPanel, etc.).

## 4. Cómo modificar productos y precios

Todo está en `js/data/cartas.js`, separado por carta (`blanca` y `general`) y por categoría:

```js
{ nombre: 'Ceviche simple', precio: 28, img: IMG + 'ceviche.webp' }
```

- `precio`: número en soles (se muestra como `S/ 28.00`).
- `desc` (opcional): descripción corta.
- `tag` (opcional): etiqueta, por ejemplo `'Promo'` o `'Show del chef'`.
- `img` (opcional): foto. Si no tiene foto, el producto aparece como fila tipográfica.
- Para agregar un producto, copia una línea dentro de la categoría correcta.
  **No pongas un producto de una carta dentro de la otra.**
- Para agregar una categoría, copia un bloque `{ id: '...', nombre: '...', items: [ ... ] }`.
  El `id` debe ser único dentro de esa carta, sin espacios ni tildes.

Los platos destacados (sección "Platos que roban miradas") están escritos en `index.html`:
si cambias un precio en la carta, actualízalo también ahí.

## 5. Cómo cambiar fotografías

1. Copia la nueva foto en `assets/img/platos/` o `assets/img/galeria/` (formato `.webp` o `.jpg`,
   de preferencia de 1200 px de ancho como máximo).
2. Cambia la ruta en `js/data/cartas.js` (fotos de la carta) o en `index.html` (hero, galería,
   destacados, nosotros, CTA final).
3. Escribe un texto alternativo (`alt`) que describa la foto.

> Importante: las fotos de `assets/img/platos/` se recortaron de las cartas oficiales del restaurante
> y tienen baja resolución. Se recomienda reemplazarlas por fotografías propias en alta calidad.
> Las fotos de `assets/img/galeria/` son publicaciones reales del restaurante.

## 6. Cómo actualizar promociones

Al final de `js/data/cartas.js`, en `window.BERRINCHE.promociones`:

```js
{
  id: 'happy-hour',
  nombre: 'Happy Hour 2x30',          // se usa en el mensaje de WhatsApp
  carta: 'Carta blanca',
  titulo: 'Happy Hour',
  precios: [ { etiqueta: 'Happy Hour', valor: '2x30' } ],
  detalle: 'Texto corto',
  img: 'assets/img/galeria/margarita-azul-salon.webp'
}
```

Solo publica promociones reales, con sus precios y condiciones originales. Las promociones
actuales son las que aparecen impresas en las cartas: Promoción Berrinche de cócteles clásicos
(1 x S/ 20 · 2 x S/ 30), Happy Hour 2x30, Trío (S/ 45) y Dúo (S/ 30).

## 7. Cómo modificar los horarios de las cartas

En `js/data/config.js`:

```js
horarios: {
  blanca:  { inicio: 10, fin: 16, texto: '10:00 a. m. – 4:00 p. m.' },
  general: { inicio: 16, fin: 10, texto: '4:00 p. m. – 10:00 a. m.' }
}
```

La carta blanca se muestra cuando la hora de Lima está entre `inicio` (incluida) y `fin` (excluida);
el resto del tiempo se muestra la carta general. La hora se calcula siempre con la zona
`America/Lima`, aunque el visitante tenga otra zona horaria en su dispositivo.
Si cambias las horas, actualiza también los textos visibles en `index.html`
(selector de cartas y footer) y el texto `Desde las ...` en `js/carta.js`.

Si el visitante elige otra carta manualmente, la página recuerda su elección mientras navega
(sessionStorage) y le ofrece "Volver a la carta de este horario".

## 8. Cómo actualizar los datos de las sedes

En `js/data/config.js`, lista `sedes`: nombre, dirección, referencia, zona, enlace de Google Maps
(`mapa`) y mensaje de WhatsApp. El pie de página (`index.html`, sección FOOTER) y los datos
estructurados del `<head>` también incluyen las direcciones: actualízalos si cambian.

No se usan coordenadas: el botón "Cómo llegar" abre el enlace oficial de Google Maps de cada sede.

## 9. Cómo modificar el número de WhatsApp

En `js/data/config.js`:

```js
whatsapp: '51981157142',        // 51 (Perú) + número, sin espacios ni "+"
whatsappVisible: '981 157 142'  // como se muestra en pantalla
```

Todos los botones (flotante, hero, promociones, productos, sedes, CTA y footer) usan este número.
Actualiza también `telephone` en los datos estructurados del `<head>` de `index.html`.

## 10. Accesibilidad, SEO y rendimiento

- HTML semántico, enlace "Saltar al contenido", foco visible, menú y pestañas operables con teclado.
- Respeta `prefers-reduced-motion` (desactiva animaciones).
- Meta title/description, Open Graph, favicon y datos estructurados `Restaurant` solo con información
  verificada (sin coordenadas, valoraciones ni horarios por sede).
- Imágenes en WebP con `loading="lazy"` fuera del primer pantallazo.
- Antes de publicar en un dominio, cambia las rutas de `og:image` por la URL absoluta
  (por ejemplo `https://tudominio.pe/assets/img/logo/og-image.jpg`).

## Datos por confirmar con el restaurante

- **Número de WhatsApp:** la página usa el 981 157 142 indicado en el encargo; las cartas impresas
  muestran el 923 095 096.
- **Dirección de la sede La Esperanza:** se tomó la referencia impresa en la carta blanca
  ("Arévalo, entre La Cahuide y Mercado Acomimar").
- **Happy Hour 2x30:** la carta no indica qué bebidas ni qué horario incluye.
- Horarios, promociones y disponibilidad de cada sede.
