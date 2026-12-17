// Todo el contenido del sitio se edita en este archivo.
// Los valores vacíos ('') se completan cuando el sello los confirme: lo que está vacío no se muestra.

// Fondo continuo: si cargás un video (ej. 'img/fondo.mp4', grabado en un show), se reproduce detrás de todo el sitio.
export const background = {
  video: '',
  word: '99 RECORDS',
};

// Barra de plataformas del sello (debajo del banner principal).
export const platforms = {
  youtube: 'https://www.youtube.com/@live.99records',
  spotify: 'https://open.spotify.com/user/315tbkk2zgyvapr6whik22q5dmf4',
  beatport: '',
  applemusic: '',
  instagram: 'https://www.instagram.com/ninetynine.records/',
  tiktok: '',
};

// Lanzamiento del mes. Para cambiarlo, se reemplazan estos datos.
export const releaseOfMonth = {
  title: 'Primer lanzamiento',
  artist: 'Adelina Sofía',
  catalog: '99R001',
  date: 'Próximamente',
  description: 'El primer release de 99 Records, con dirección creativa de Adelina Sofía.',
  cover: '',            // ej: 'img/releases/99R001.jpg'
  spotifyEmbed: '',     // ej: 'https://open.spotify.com/embed/track/XXXX'
  links: { spotify: '', beatport: '', applemusic: '', bandcamp: '', youtube: '' },
};

// Artists support: videos de artistas tocando tracks del sello en vivo.
// youtube: ID del video (lo que va después de watch?v=), o video: archivo mp4 propio (ej. 'videos/support1.mp4').
// link: opcional, para un video de Instagram o TikTok (se abre aparte).
export const supports = [
  { artist: 'Artista a confirmar', track: 'Track 99R001', event: 'Club / festival · Ciudad', youtube: '', video: '', link: '' },
  { artist: 'Artista a confirmar', track: 'Track 99R001', event: 'Club / festival · Ciudad', youtube: '', video: '', link: '' },
  { artist: 'Artista a confirmar', track: 'Track 99R001', event: 'Club / festival · Ciudad', youtube: '', video: '', link: '' },
];

// Support by: sponsors del sello. logo: archivo en img/sponsors/ (PNG con fondo transparente).
export const sponsors = [
  { name: 'Tu marca acá', logo: '', url: '' },
  { name: 'Tu marca acá', logo: '', url: '' },
  { name: 'Tu marca acá', logo: '', url: '' },
  { name: 'Tu marca acá', logo: '', url: '' },
];

// Shop: cada producto va atado a un lanzamiento (drop).
// type: 'remera' | 'anillo' | 'collar' | 'accesorio'  (define el dibujo si no hay foto)
// buyUrl: link al checkout (Tiendanube, Shopify, Mercado Pago, etc.). Vacío = "Próximamente".
export const shop = [
  { name: 'Remera 99R001', drop: 'Drop 99R001', type: 'remera', price: '', photo: '', buyUrl: '' },
  { name: 'Anillo Halo', drop: 'Drop 99R001', type: 'anillo', price: '', photo: '', buyUrl: '' },
  { name: 'Collar Cruz', drop: 'Drop 99R001', type: 'collar', price: '', photo: '', buyUrl: '' },
  { name: 'Bandana Rave', drop: 'Drop 99R001', type: 'accesorio', price: '', photo: '', buyUrl: '' },
];

// Items de la sección About.
export const aboutItems = [
  { title: 'Sin etiquetas', text: 'Indie Dance, House, Techno, Minimal y Electro. Elegimos por groove, carácter y originalidad.' },
  { title: 'A&R a mano', text: 'Curaduría de Adelina Sofía y acompañamiento artístico en cada lanzamiento.' },
  { title: 'Mastering propio', text: 'Cada release pasa por nuestro estudio con estándares profesionales.' },
  { title: 'Más que música', text: 'Drops de ropa y accesorios por lanzamiento, showcases y, más adelante, ediciones físicas.' },
];

export const team = [
  { name: 'Adelina Sofía Locicero', role: 'Founder & Creative Director · A&R' },
  { name: 'Juan Francisco Ríos', role: 'Label Manager' },
  { name: 'Santiago', role: 'Head of Audio & Mastering' },
];

// Mails del dominio 99records.art (se completan cuando estén creados).
export const emails = {
  info: '',   // ej: 'info@99records.art'
  demos: '',  // ej: 'demos@99records.art'
};

// Destinos de los formularios (servicio de formularios y de newsletter).
export const forms = {
  demoEndpoint: '',
  newsletterEndpoint: '',
};
