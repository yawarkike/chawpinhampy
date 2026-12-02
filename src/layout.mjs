import { site, routes, url, wa } from './config.mjs';

const ui = {
  es: {
    nav: [
      ['home', 'Inicio'], ['willkamaru', 'Willkamaru'], ['wachuma', 'Wachuma'],
      ['caminatas', 'Caminatas'], ['medicina', 'Inka Medicina'], ['escuela', 'Escuela'],
    ],
    tienda: 'Tienda',
    book: 'Reservar por WhatsApp',
    bookShort: 'Reservar',
    hello: 'Hola, quiero información sobre Chawpin Hampy.',
    menu: 'Menú',
    close: 'Cerrar',
    skip: 'Saltar al contenido',
    other: 'English',
    otherCode: 'EN',
    tagline: 'La medicina del centro. La medicina que nos devuelve al equilibrio.',
    explore: 'Explora',
    contact: 'Contacto',
    location: 'Cusco, Perú',
    aula: 'Aula en línea',
    rights: 'Todos los derechos reservados.',
    waFloat: 'Escríbenos por WhatsApp',
  },
  en: {
    nav: [
      ['home', 'Home'], ['willkamaru', 'Willkamaru'], ['wachuma', 'Wachuma'],
      ['caminatas', 'Walks'], ['medicina', 'Inka Medicine'], ['escuela', 'School'],
    ],
    tienda: 'Shop',
    book: 'Book on WhatsApp',
    bookShort: 'Book',
    hello: 'Hello, I would like information about Chawpin Hampy.',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    other: 'Español',
    otherCode: 'ES',
    tagline: 'The medicine of the center. The medicine that brings us back into balance.',
    explore: 'Explore',
    contact: 'Contact',
    location: 'Cusco, Peru',
    aula: 'Online classroom',
    rights: 'All rights reserved.',
    waFloat: 'Message us on WhatsApp',
  },
};

export const t = (lang) => ui[lang];

// Chakana (cruz andina) para separadores y adornos.
export const chakana = (cls = 'chakana') => `<svg class="${cls}" viewBox="0 0 60 60" aria-hidden="true"><path d="M22 2h16v8h8v12h12v16H46v12h-8v8H22v-8h-8V38H2V22h12V10h8z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="30" cy="30" r="6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

export const divider = () => `<div class="divider" aria-hidden="true"><span></span>${chakana()}<span></span></div>`;

const waIcon = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3.2 29l7.3-1.9c1.8 1 3.8 1.5 5.9 1.5 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.3c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.5 10.5 0 0 1-1.6-5.6C5.2 9.8 10 5.1 16 5.1s10.7 4.7 10.7 10.6S21.9 26.3 16 26.3zm5.9-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5s.3-1.3.2-1.5c0-.1-.3-.2-.6-.3z"/></svg>`;
export const waIconSvg = waIcon;

export function page({ lang, key, title, description, body, bodyClass = '' }) {
  const u = ui[lang];
  const other = lang === 'es' ? 'en' : 'es';
  const path = routes[key][lang];
  const fullTitle = key === 'home' ? `${site.name} · ${title}` : `${title} · ${site.name}`;
  const navItems = u.nav.map(([k, label]) =>
    `<li><a href="${url(lang, k)}"${k === key || (key !== 'home' && k !== 'home' && routes[key][lang].startsWith(routes[k][lang])) ? ' aria-current="page"' : ''}>${label}</a></li>`
  ).join('') + `<li><a href="${site.tienda}">${u.tienda}</a></li>`;

  const social = [
    site.instagram && `<a href="${site.instagram}" rel="noopener">Instagram</a>`,
    site.facebook && `<a href="${site.facebook}" rel="noopener">Facebook</a>`,
  ].filter(Boolean).join(' · ');

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${site.domain}${path}">
<link rel="alternate" hreflang="es" href="${site.domain}${routes[key].es}">
<link rel="alternate" hreflang="en" href="${site.domain}${routes[key].en}">
<link rel="alternate" hreflang="x-default" href="${site.domain}${routes[key].es}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${site.domain}/assets/img/og-ausangate.jpg">
<meta property="og:locale" content="${lang === 'es' ? 'es_PE' : 'en_US'}">
<meta name="theme-color" content="#1E2A2F">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Mulish:ital,wght@0,400;0,600;0,700;1,400&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${BUILD_ID}">
</head>
<body class="${bodyClass}" data-lang="${lang}" data-wa="${site.whatsapp}">
<a class="skip" href="#main">${u.skip}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${url(lang, 'home')}">${chakana('brand-mark')}<span>Chawpin Hampy</span></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="nav" data-open="${u.menu}" data-close="${u.close}"><span class="bars" aria-hidden="true"></span><span class="label">${u.menu}</span></button>
    <nav id="nav" class="site-nav" aria-label="${u.menu}">
      <ul>${navItems}</ul>
      <div class="nav-actions">
        <a class="btn btn-sm btn-primary" href="${wa(u.hello)}">${u.book}</a>
        <a class="lang" href="${routes[key][other]}" hreflang="${other}" lang="${other}" title="${u.other}">${u.otherCode}</a>
      </div>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="pallay" aria-hidden="true"></div>
  <div class="wrap footer-grid">
    <div>
      <a class="brand brand-footer" href="${url(lang, 'home')}">${chakana('brand-mark')}<span>Chawpin Hampy</span></a>
      <p class="muted">${u.tagline}</p>
      <p class="muted">Willkamaru Huallpa · Wak’a Kamayuq<br>${u.location}</p>
    </div>
    <div>
      <h2 class="footer-h">${u.explore}</h2>
      <ul class="footer-links">
        ${u.nav.slice(1).map(([k, label]) => `<li><a href="${url(lang, k)}">${label}</a></li>`).join('')}
        <li><a href="${site.tienda}">${u.tienda}</a></li>
        <li><a href="${site.aula}">${u.aula}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-h">${u.contact}</h2>
      <ul class="footer-links">
        <li><a href="${wa(u.hello)}">WhatsApp</a></li>
        ${site.email ? `<li><a href="mailto:${site.email}">${site.email}</a></li>` : ''}
        <li><a href="${url(lang, 'contacto')}">${u.contact}</a></li>
      </ul>
      ${social ? `<p>${social}</p>` : ''}
    </div>
  </div>
  <div class="wrap footer-bottom">
    <p>© <span data-year></span> Chawpin Hampy. ${u.rights}</p>
    <p><a href="${routes[key][other]}" hreflang="${other}" lang="${other}">${u.other}</a></p>
  </div>
</footer>
<a class="wa-float" href="${wa(u.hello)}" aria-label="${u.waFloat}">${waIcon}</a>
<script src="/assets/js/site.js?v=${BUILD_ID}" defer></script>
</body>
</html>
`;
}

export const BUILD_ID = Date.now().toString(36);
