// Contenido del sitio. Para sumar un lanzamiento, artista o red, se edita solo este archivo.
// Los valores marcados como provisorios se reemplazan cuando el sello los confirme.

export const releases = [
  {
    title: 'Primer lanzamiento',       // provisorio
    artist: 'Adelina Sofía',
    catalog: '99R001',
    date: 'Fecha a confirmar',
    cover: '',                         // ej: 'img/99R001.jpg'
    featured: true,
    links: { spotify: '', beatport: '', bandcamp: '' },
  },
  { title: 'Próximo release', artist: 'Artista a confirmar', catalog: '99R002', date: '—', links: {} },
  { title: 'Próximo release', artist: 'Artista a confirmar', catalog: '99R003', date: '—', links: {} },
];

export const artists = [
  { name: 'Adelina Sofía', bio: 'DJ y productora · Founder', photo: '', links: {} },
  // Lugares libres para próximos fichajes
  null,
  null,
];

export const team = [
  { name: 'Adelina Sofía Locicero', role: 'Founder y Creative Director, A&R' },
  { name: 'Juan Francisco Ríos', role: 'Label Manager' },
  { name: 'Santiago', role: 'Mastering' },
];

export const social = {
  instagram: '',
  spotify: '',
  soundcloud: '',
  bandcamp: '',
  beatport: '',
};

// Destinos de los formularios (se completan en la etapa 4 con el dominio y el mail).
export const forms = {
  demoEndpoint: '',       // ej: URL de Formspree o similar que reenvía a demos@...
  newsletterEndpoint: '', // ej: URL de Brevo/Mailchimp
};
