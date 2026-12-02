import { url, wa, site, pageHero, waButton, divider } from '../components.mjs';

const T = {
  es: {
    title: 'Contacto',
    description: 'Escríbenos por WhatsApp para reservar caminatas con Wachuma, ceremonias de Inka Medicina o iniciaciones en Cusco, Perú.',
    eyebrow: 'Cusco, Perú',
    intro: 'La forma más rápida de reservar o resolver tus dudas es por WhatsApp.',
    crumbs: [['/', 'Inicio']],
    waTitle: 'WhatsApp',
    waText: 'Cuéntanos qué te interesa: una caminata, una ceremonia, una lectura de coca o las iniciaciones. Te responderemos lo antes posible.',
    waBtn: 'Escribir por WhatsApp',
    waMsg: 'Hola, quiero información sobre Chawpin Hampy.',
    emailTitle: 'Correo',
    whereTitle: 'Dónde estamos',
    where: 'Trabajamos en Cusco y en los lugares sagrados de sus alrededores. El punto de encuentro de cada caminata o ceremonia se confirma al reservar.',
    mapTitle: 'Mapa de Cusco',
  },
  en: {
    title: 'Contact',
    description: 'Message us on WhatsApp to book Wachuma walks, Inka Medicine ceremonies or initiations in Cusco, Peru.',
    eyebrow: 'Cusco, Peru',
    intro: 'The quickest way to book or ask a question is on WhatsApp.',
    crumbs: [['/en/', 'Home']],
    waTitle: 'WhatsApp',
    waText: 'Tell us what you are interested in: a walk, a ceremony, a coca reading or the initiations. We will get back to you as soon as we can.',
    waBtn: 'Message on WhatsApp',
    waMsg: 'Hello, I would like information about Chawpin Hampy.',
    emailTitle: 'Email',
    whereTitle: 'Where we are',
    where: 'We work in Cusco and at the sacred places around it. The meeting point for each walk or ceremony is confirmed when you book.',
    mapTitle: 'Map of Cusco',
  },
};

const build = (lang) => {
  const c = T[lang];
  return {
    title: c.title,
    description: c.description,
    body: `
${pageHero({ eyebrow: c.eyebrow, title: c.title, intro: c.intro, crumbs: c.crumbs })}

<section class="section">
  <div class="wrap split">
    <div class="reveal">
      <h2>${c.waTitle}</h2>
      ${divider()}
      <p class="lead">${c.waText}</p>
      <div class="actions">${waButton(c.waBtn, c.waMsg)}</div>
      ${site.email ? `<h3 style="margin-top:2.5rem">${c.emailTitle}</h3><p><a href="mailto:${site.email}">${site.email}</a></p>` : ''}
      ${site.instagram ? `<p><a href="${site.instagram}" rel="noopener">Instagram</a></p>` : ''}
      <h3 style="margin-top:2.5rem">${c.whereTitle}</h3>
      <p>${c.where}</p>
    </div>
    <iframe class="map reveal" title="${c.mapTitle}" src="https://www.google.com/maps?q=Cusco,+Peru&z=12&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>
</section>`,
  };
};

export default { key: 'contacto', es: build('es'), en: build('en') };
