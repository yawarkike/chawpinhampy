# Chawpin Hampy · chawpinhampy.com

Sitio principal de Chawpin Hampy, con Willkamaru Huallpa (Wak’a Kamayuq).
Bilingüe: español en `/` e inglés en `/en/`.

La tienda (`tienda.chawpinhampy.com`) y el aula (`aula.chawpinhampy.com`) son instalaciones de WordPress aparte; este sitio solo enlaza a ellas.

## Cómo está hecho

Es un sitio estático (HTML, CSS y un poco de JavaScript), sin dependencias.

| Carpeta / archivo | Qué contiene |
|---|---|
| `src/config.mjs` | WhatsApp, correo, redes y direcciones de tienda y aula |
| `src/pages/` | Una página por archivo, con los textos en español e inglés |
| `src/services.mjs` | Los servicios de Inka Medicina (se usan en inicio y en su página) |
| `src/layout.mjs` | Cabecera, menú y pie de página |
| `assets/css/site.css` | Colores, tipografías y diseño |
| `assets/js/site.js` | Menú móvil y calendario de Huchuy Qosqo (1.º y 3.º viernes, se calcula solo) |
| `assets/img/` | Fotos en WebP |
| `public/` | `.htaccess` y favicon, se copian tal cual |

Para generar el sitio en tu computadora: `node src/build.mjs` (crea la carpeta `dist/`).
Para verlo: `npx serve dist` o `python3 -m http.server -d dist`.

## Cómo se publica

1. Cada vez que se sube un cambio a la rama `main`, GitHub Actions genera el sitio y lo guarda en la rama `hostinger`.
2. Hostinger (hPanel → Avanzado → GIT) descarga la rama `hostinger` en `public_html`.
3. Con la implementación automática activada (webhook), Hostinger se actualiza solo en cuanto cambia la rama `hostinger`.

## SEO (Google)

- Cada página tiene título, descripción, canonical, versiones ES/EN (hreflang), Open Graph y datos estructurados (schema.org) generados en `src/layout.mjs`.
- `seoTitle` en una página cambia solo el título que ve Google, no el de la portada.
- `sitemap.xml` y `robots.txt` se generan solos al publicar.
- Para Google Search Console: pega el código de verificación en `googleVerification` de `src/config.mjs` (o verifica por DNS en Hostinger) y envía `https://chawpinhampy.com/sitemap.xml`.

## Pendiente

- Número de WhatsApp, correo e Instagram en `src/config.mjs`.
- Fotos de Willkamaru y de cada lugar de caminata (hoy hay ilustraciones de colores).
- Textos, precios, duración y qué llevar de cada caminata.
- Precios de los servicios y texto de "Limpieza con plantas andinas".
- Respuestas a las preguntas frecuentes del Qarpay.
- Testimonios y el regalo gratuito (guía de baño floral).
