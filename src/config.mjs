// Datos generales del sitio. Cambia aquí y se actualiza en todas las páginas.

export const site = {
  name: 'Chawpin Hampy',
  domain: 'https://chawpinhampy.com',

  // Número de WhatsApp con código de país, solo dígitos (ej. Perú: 51 + 9 dígitos).
  // Mientras esté vacío, los botones abren WhatsApp sin destinatario.
  whatsapp: '51997196756',

  // Déjalos vacíos para que no aparezcan.
  email: '',
  instagram: '', // ej. 'https://instagram.com/chawpinhampy'
  facebook: '',

  // Código de verificación de Google Search Console (método "Etiqueta HTML").
  // Pega aquí solo el valor de content="...", ej. 'abc123XYZ'. Vacío = no se agrega.
  googleVerification: '_ZfKqU9-EBKa2kZbGrqydkCgWUR-mSCg3CewUVIf5iM',

  // Segunda etapa: tienda.chawpinhampy.com y aula.chawpinhampy.com (aún sin enlaces en el sitio).
};

// Rutas de cada página en cada idioma.
export const routes = {
  home:         { es: '/',                          en: '/en/' },
  willkamaru:   { es: '/willkamaru/',               en: '/en/willkamaru/' },
  caminatas:    { es: '/caminatas/',                en: '/en/wachuma-hikes/' },
  huchuy:       { es: '/caminatas/huchuy-qosqo/',   en: '/en/wachuma-hikes/huchuy-qosqo/' },
  killarumiyoq: { es: '/caminatas/killarumiyoq/',   en: '/en/wachuma-hikes/killarumiyoq/' },
  kinsa:        { es: '/caminatas/kinsa-ccocha/',   en: '/en/wachuma-hikes/kinsa-ccocha/' },
  ausangate:    { es: '/caminatas/ausangate/',      en: '/en/wachuma-hikes/ausangate/' },
  medicina:     { es: '/inka-medicina/',            en: '/en/inka-medicine/' },
  escuela:      { es: '/escuela/',                  en: '/en/school/' },
  contacto:     { es: '/contacto/',                 en: '/en/contact/' },
};

export const url = (lang, key) => routes[key][lang];

export const wa = (text = '') => {
  const t = text ? `text=${encodeURIComponent(text)}` : '';
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}${t ? '?' + t : ''}`
    : `https://wa.me/${t ? '?' + t : ''}`;
};
