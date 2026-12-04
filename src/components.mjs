import { url, wa, site } from './config.mjs';
import { chakana, divider, waIconSvg } from './layout.mjs';

export { chakana, divider };

// Foto del Ausangate con versión vertical en móvil.
export const ausangatePicture = (alt, { eager = false, crop = '16x9' } = {}) => `<picture>
  <source media="(max-width: 700px) and (orientation: portrait)" type="image/webp" srcset="/assets/img/ausangate-movil-vertical-640.webp 640w, /assets/img/ausangate-movil-vertical-1024.webp 1024w" sizes="100vw">
  <source type="image/webp" srcset="/assets/img/ausangate-hero-${crop}-640.webp 640w, /assets/img/ausangate-hero-${crop}-1024.webp 1024w" sizes="100vw">
  <img src="/assets/img/og-ausangate.jpg" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="1024" height="576">
</picture>`;

export const waButton = (label, text, cls = 'btn-laguna') =>
  `<a class="btn ${cls}" href="${wa(text)}">${waIconSvg}${label}</a>`;

export const pageHero = ({ eyebrow, title, intro, crumbs = [], photo = false, variant = 'plain', alt = '', image = null, actions = '' }) => `
<section class="page-hero ${photo || image ? '' : variant}${image ? ' zoom-out' : ''}${image && image.cls ? ' ' + image.cls : ''}">
  ${image ? `<picture><img src="${image.src}" alt="${alt}" fetchpriority="high" decoding="async" style="object-position:${image.pos || '50% 50%'}"></picture>` : photo ? ausangatePicture(alt, { eager: true, crop: '3x2' }) : ''}
  <div class="wrap">
    ${crumbs.length ? `<p class="breadcrumb">${crumbs.map(([href, label]) => `<a href="${href}">${label}</a>`).join(' / ')}</p>` : ''}
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${intro ? `<p class="hero-intro">${intro}</p>` : ''}
    ${actions ? `<div class="actions">${actions}</div>` : ''}
  </div>
</section>`;

// Lugares de caminata (compartido por inicio y caminatas)
export const places = {
  es: [
    { key: 'huchuy', name: 'Huchuy Qosqo', meaning: 'El pequeño Cusco', img: '/assets/img/huchuy-qosqo-640.webp', tag: 'Primer y tercer viernes', tagCls: 'oro' },
    { key: 'killarumiyoq', name: 'Killarumiyoq', meaning: 'La piedra de la luna', img: '/assets/img/killarumiyoq-arco-640.webp', tag: 'Bajo consulta' },
    { key: 'kinsa', name: 'Kinsa Ccocha', meaning: 'Las tres lagunas', img: '/assets/img/kinsa-ccocha.webp', tag: 'Bajo consulta' },
    { key: 'ausangate', name: 'Ausangate', meaning: 'El Apu mayor del Cusco', img: '/assets/img/ausangate-hero-3x2-640.webp', tag: 'Bajo consulta' },
  ],
  en: [
    { key: 'huchuy', name: 'Huchuy Qosqo', meaning: 'Little Cusco', img: '/assets/img/huchuy-qosqo-640.webp', tag: '1st and 3rd Friday', tagCls: 'oro' },
    { key: 'killarumiyoq', name: 'Killarumiyoq', meaning: 'The stone of the moon', img: '/assets/img/killarumiyoq-arco-640.webp', tag: 'On request' },
    { key: 'kinsa', name: 'Kinsa Ccocha', meaning: 'The three lagoons', img: '/assets/img/kinsa-ccocha.webp', tag: 'On request' },
    { key: 'ausangate', name: 'Ausangate', meaning: 'The great Apu of Cusco', img: '/assets/img/ausangate-hero-3x2-640.webp', tag: 'On request' },
  ],
};

export const placeCards = (lang) => `<div class="grid grid-4">${places[lang].map((p) => `
  <a class="place-card" href="${url(lang, p.key)}">
    <div class="bg"><img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async"></div>
    <div class="body">
      <span class="tag ${p.tagCls || ''}">${p.tag}</span>
      <h3>${p.name}</h3>
      <p class="meaning">${p.meaning}</p>
      <span class="more">${lang === 'es' ? 'Ver caminata →' : 'See the hike →'}</span>
    </div>
  </a>`).join('')}
</div>`;

export const shopIcon = `<svg class="icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M10 16h28l-3 24H13z M18 16v-3a6 6 0 0 1 12 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

export { site, url, wa };
