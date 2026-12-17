// Genera el sitio estático en /dist. Uso: node src/build.mjs
import { mkdirSync, writeFileSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './layout.mjs';
import { site, routes } from './config.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const pagesDir = join(root, 'src', 'pages');
const modules = readdirSync(pagesDir).filter((f) => f.endsWith('.mjs')).sort();

let count = 0;
for (const file of modules) {
  const mod = await import(join(pagesDir, file));
  const defs = Array.isArray(mod.default) ? mod.default : [mod.default];
  for (const def of defs) {
    for (const lang of ['es', 'en']) {
      const p = def[lang];
      const path = routes[def.key][lang];
      const out = join(dist, path, 'index.html');
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, page({ lang, key: def.key, bodyClass: def.bodyClass, ...p }));
      count++;
    }
  }
}

// Archivos estáticos
cpSync(join(root, 'assets'), join(dist, 'assets'), { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true });

// Página 404 (bilingüe)
const notFound = await import(join(root, 'src', 'notfound.mjs'));
writeFileSync(join(dist, '404.html'), notFound.default());

// Sitemap, con la versión en el otro idioma de cada página (hreflang)
const today = new Date().toISOString().slice(0, 10);
const entry = (r, lang) => `  <url>
    <loc>${site.domain}${r[lang]}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="es" href="${site.domain}${r.es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${site.domain}${r.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site.domain}${r.es}"/>
  </url>`;
writeFileSync(join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  Object.values(routes).flatMap((r) => [entry(r, 'es'), entry(r, 'en')]).join('\n') + '\n</urlset>\n');
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`);

console.log(`Listo: ${count} páginas en dist/`);
