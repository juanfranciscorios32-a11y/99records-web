import { releases, artists, team, social, forms } from './data.js';

const $ = (sel) => document.querySelector(sel);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LABELS = { spotify: 'Spotify', beatport: 'Beatport', bandcamp: 'Bandcamp', soundcloud: 'SoundCloud', instagram: 'Instagram' };

const linkList = (links = {}) =>
  Object.entries(LABELS)
    .filter(([k]) => k in links)
    .map(([k, label]) => `<a href="${esc(links[k] || '#')}" target="_blank" rel="noopener">${label}</a>`)
    .join('');

function renderReleases() {
  $('#rels').innerHTML = releases.map((r) => `
    <article>
      <div class="art${r.featured ? ' new' : ''}">${r.cover ? `<img src="${esc(r.cover)}" alt="${esc(r.title)}">` : esc(r.catalog.slice(-3))}</div>
      <h3>${esc(r.title)}</h3>
      <small>${esc(r.artist)} · ${esc(r.catalog)} · ${esc(r.date)}</small>
      <div class="links">${linkList(Object.keys(r.links).length ? r.links : { spotify: '', beatport: '', bandcamp: '' })}</div>
    </article>`).join('');
}

function renderArtists() {
  $('#roster').innerHTML = artists.map((a) => a ? `
    <div class="artist">
      <div class="ph">${esc(a.name)}</div>
      <div class="t">${esc(a.bio)}</div>
    </div>` : `
    <div class="artist"><div class="ph empty">Próximo artista</div><div class="t">A sumar cuando se firme</div></div>`).join('');
}

function renderTeam() {
  $('#team').innerHTML = team.map((p) => `<li><b>${esc(p.name)}</b><span>${esc(p.role)}</span></li>`).join('');
}

function renderSocial() {
  $('#social').innerHTML = Object.entries(social)
    .map(([k, url]) => `<a href="${esc(url || '#')}" target="_blank" rel="noopener">${LABELS[k] || esc(k)}</a>`)
    .join('');
}

async function send(endpoint, data) {
  if (!endpoint) return 'preview';
  const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error(res.status);
  return 'sent';
}

function hookForm(formId, outId, endpoint, okMsg) {
  const form = document.getElementById(formId);
  const out = document.getElementById(outId);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    if (!fields.every((f) => f.checkValidity())) { out.textContent = 'Revisá los campos marcados.'; return; }
    const data = Object.fromEntries(fields.map((f) => [f.id, f.value.trim()]));
    out.textContent = 'Enviando…';
    try {
      const r = await send(endpoint, data);
      out.textContent = r === 'sent' ? okMsg : 'Vista previa: el formulario se conecta en la etapa 4.';
      if (r === 'sent') form.reset();
    } catch {
      out.textContent = 'No se pudo enviar. Probá de nuevo en un rato.';
    }
  });
}

renderReleases();
renderArtists();
renderTeam();
renderSocial();
hookForm('demoForm', 'demoOk', forms.demoEndpoint, '¡Gracias! Recibimos tu demo.');
hookForm('newsForm', 'newsOk', forms.newsletterEndpoint, 'Listo, ya estás suscripto.');
