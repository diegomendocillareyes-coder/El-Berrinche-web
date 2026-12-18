/* =========================================================
   EL BERRINCHE · Configuración general
   Edita aquí: número de WhatsApp, redes, horarios y sedes.
   ========================================================= */
window.BERRINCHE = window.BERRINCHE || {};

window.BERRINCHE.config = {
  /* Número en formato internacional, sin "+" ni espacios (Perú = 51). */
  whatsapp: '51981157142',
  whatsappVisible: '981 157 142',

  /* Zona horaria usada para decidir qué carta mostrar. */
  zonaHoraria: 'America/Lima',

  /* Horarios de cada carta, en horas de 0 a 24 (hora de Lima).
     La carta blanca va de 10:00 a 15:59; el resto del día corresponde
     a la carta general (16:00 a 09:59 del día siguiente). */
  horarios: {
    blanca:  { inicio: 10, fin: 16, texto: '10:00 a. m. – 4:00 p. m.' },
    general: { inicio: 16, fin: 10, texto: '4:00 p. m. – 10:00 a. m.' }
  },

  redes: {
    facebook:  { url: 'https://web.facebook.com/profile.php?id=100064388305691', usuario: 'Berrinche' },
    instagram: { url: 'https://www.instagram.com/berrinche.restaurant/', usuario: '@berrinche.restaurant' },
    tiktok:    { url: 'https://www.tiktok.com/@berrinche.restaurante', usuario: '@berrinche.restaurante' }
  },

  /* Sedes. "mapa" es el enlace oficial de Google Maps (no se usan coordenadas). */
  sedes: [
    {
      id: 'natividad',
      numero: '01',
      nombre: 'Natividad',
      direccion: 'Natividad 101 con Av. Egipto',
      referencia: 'Frente al supermercado Mass',
      zona: 'La Esperanza, Trujillo, La Libertad',
      mapa: 'https://maps.app.goo.gl/nhwBdEwY6krQj1zv5',
      mensaje: 'Hola, El Berrinche. Quisiera información sobre su sede de Natividad.'
    },
    {
      id: 'la-esperanza',
      numero: '02',
      nombre: 'La Esperanza',
      direccion: 'Arévalo',
      referencia: 'Entre La Cahuide y Mercado Acomimar (según la carta oficial)',
      zona: 'La Esperanza, La Libertad 13013',
      mapa: 'https://maps.app.goo.gl/HLvYiNMPYcGGayMP9',
      mensaje: 'Hola, El Berrinche. Quisiera información sobre su sede de La Esperanza.'
    }
  ]
};
