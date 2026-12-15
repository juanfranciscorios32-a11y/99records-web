import { background, platforms, releaseOfMonth as rel, shop, aboutItems, team, emails, forms } from './data.js';

const $ = (sel) => document.querySelector(sel);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAMES = { youtube: 'YouTube', spotify: 'Spotify', beatport: 'Beatport', applemusic: 'Apple Music', instagram: 'Instagram', tiktok: 'TikTok', bandcamp: 'Bandcamp' };
const ext = (url) => `href="${esc(url || '#')}"${url ? ' target="_blank" rel="noopener"' : ''}`;

// Dibujos de línea para productos sin foto.
const ICONS = {
  remera: '<svg viewBox="0 0 100 100"><path d="M35 15 20 22 8 40l14 8 6-9v48h44V39l6 9 14-8-12-18-15-7c-2 7-8 11-15 11s-13-4-15-11Z"/></svg>',
  anillo: '<svg viewBox="0 0 100 100"><circle cx="50" cy="58" r="26"/><circle cx="50" cy="58" r="19"/><path d="m42 28 8-14 8 14-8 6Z"/></svg>',
  collar: '<svg viewBox="0 0 100 100"><path d="M18 12c0 34 14 52 32 52s32-18 32-52"/><path d="M50 64v26M42 72h16"/></svg>',
  accesorio: '<svg viewBox="0 0 100 100"><path d="M12 30h76L50 82Z"/><path d="M30 30l20 30 20-30"/></svg>',
};

function renderBackground() {
  $('#bgWord').innerHTML = Array.from({ length: 8 }, () => `<span>${esc(background.word)}</span>`).join('');
  if (background.video) {
    const v = $('#bgVideo');
    v.src = background.video;
    v.hidden = false;
  }
  // Parallax suave del fondo según el scroll.
  const root = document.documentElement;
  const top = $('.top');
  const onScroll = () => {
    const max = root.scrollHeight - innerHeight || 1;
    root.style.setProperty('--p', (scrollY / max).toFixed(4));
    top.classList.toggle('show', scrollY > innerHeight * 0.8);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function renderPlatforms() {
  $('#platforms').innerHTML = Object.entries(platforms)
    .map(([k, url]) => `<a ${ext(url)}><span>${NAMES[k]}</span> ↗</a>`)
    .join('');
}

function renderRelease() {
  const links = Object.entries(rel.links).filter(([, u]) => u)
    .map(([k, u]) => `<a ${ext(u)}>${NAMES[k] || esc(k)}</a>`).join('');
  $('#release').innerHTML = `
    <div class="cover">${rel.cover ? `<img src="${esc(rel.cover)}" alt="Arte de ${esc(rel.title)}">` : '<img class="ph" src="img/isologo.png" alt="">'}</div>
    <div>
      <div class="meta">${esc(rel.catalog)} · ${esc(rel.date)}</div>
      <h3>${esc(rel.title)}</h3>
      <p class="by">${esc(rel.artist)}</p>
      ${rel.description ? `<p class="desc">${esc(rel.description)}</p>` : ''}
      ${rel.spotifyEmbed ? `<iframe src="${esc(rel.spotifyEmbed)}" loading="lazy" allow="encrypted-media" title="Escuchar ${esc(rel.title)}"></iframe>` : ''}
      <div class="pills">${links || '<span>Links disponibles el día del lanzamiento</span>'}</div>
    </div>`;
}

function renderShop() {
  $('#drops').innerHTML = shop.map((p) => `
    <article class="item">
      <div class="pic">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" loading="lazy">` : ICONS[p.type] || ICONS.accesorio}</div>
      <div class="info">
        <span class="drop">${esc(p.drop)}</span>
        <h3>${esc(p.name)}</h3>
        <div class="row">
          <span class="price">${esc(p.price) || 'Precio a confirmar'}</span>
          <a class="buy${p.buyUrl ? '' : ' off'}" ${ext(p.buyUrl)}>${p.buyUrl ? 'Comprar' : 'Próximamente'}</a>
        </div>
      </div>
    </article>`).join('');
}

function renderAbout() {
  $('#items').innerHTML = aboutItems.map((i) => `<div><b>${esc(i.title)}</b><span>${esc(i.text)}</span></div>`).join('');
  $('#team').innerHTML = team.map((p) => `<li><b>${esc(p.name)}</b><span>${esc(p.role)}</span></li>`).join('');
}

function renderContact() {
  const m = [emails.info && `Contacto: <a href="mailto:${esc(emails.info)}">${esc(emails.info)}</a>`, emails.demos && `Demos: <a href="mailto:${esc(emails.demos)}">${esc(emails.demos)}</a>`].filter(Boolean);
  $('#mails').innerHTML = m.join('<br>');
  $('#year').textContent = new Date().getFullYear();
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
      out.textContent = r === 'sent' ? okMsg : 'El formulario todavía no está conectado. Muy pronto vas a poder enviarlo desde acá.';
      if (r === 'sent') form.reset();
    } catch {
      out.textContent = 'No se pudo enviar. Probá de nuevo en un rato.';
    }
  });
}

renderBackground();
renderPlatforms();
renderRelease();
renderShop();
renderAbout();
renderContact();
hookForm('demoForm', 'demoOk', forms.demoEndpoint, '¡Gracias! Recibimos tu demo.');
hookForm('newsForm', 'newsOk', forms.newsletterEndpoint, 'Listo, ya estás suscripto.');
