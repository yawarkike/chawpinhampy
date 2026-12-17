import { W } from '../wachuma.mjs';
import { url, wa, pageHero, waButton, divider, chakana, placeCards, ausangatePicture } from '../components.mjs';

// Textos de los lugares: borradores (propuesta) hasta tener los textos de Willkamaru.
const P = {
  huchuy: {
    es: {
      name: 'Huchuy Qosqo', meaning: 'El pequeño Cusco', art: 'art-huchuy',
      intro: 'Caminata con Wachuma hacia un antiguo centro inca que mira al Valle Sagrado.',
      text: [
        'Huchuy Qosqo significa “el pequeño Cusco”. Es un antiguo sitio inca en lo alto del Valle Sagrado, con terrazas, muros de piedra y una vista abierta a los Apus nevados.',
        'Caminamos con el abuelo Wachuma desde el amanecer, en silencio y en ceremonia, dejando que la medicina y la montaña nos muestren lo que necesitamos ver. Willkamaru guía el camino con cantos, ofrendas y la lectura de la hoja de coca.',
      ],
      dates: 'Primer y tercer viernes de cada mes',
      calendarTitle: 'Próximas fechas',
      calendarIntro: 'Elige una fecha y se abrirá WhatsApp con tu mensaje listo para enviar.',
    },
    en: {
      name: 'Huchuy Qosqo', meaning: 'Little Cusco', art: 'art-huchuy',
      intro: 'A Wachuma hike to an ancient Inca center overlooking the Sacred Valley.',
      text: [
        'Huchuy Qosqo means “little Cusco”. It is an ancient Inca site high above the Sacred Valley, with terraces, stone walls and a wide view of the snow-capped Apus.',
        'We walk with grandfather Wachuma from early morning, in silence and in ceremony, letting the medicine and the mountain show us what we need to see. Willkamaru guides the way with songs, offerings and the reading of the coca leaves.',
      ],
      dates: 'First and third Friday of every month',
      calendarTitle: 'Upcoming dates',
      calendarIntro: 'Choose a date and WhatsApp will open with your message ready to send.',
    },
  },
  killarumiyoq: {
    es: {
      name: 'Killarumiyoq', meaning: 'La piedra de la luna', art: 'art-killa',
      intro: 'Caminata con Wachuma a un santuario de piedra dedicado a la Mama Killa.',
      text: [
        'Killarumiyoq significa “donde está la piedra de la luna”. Es un santuario de rocas talladas en la provincia de Anta, en el Cusco, ligado a la energía femenina de la Mama Killa, la madre luna.',
        'Es un lugar para sanar el linaje femenino, escuchar la intuición y reconciliarnos con nuestros ciclos, acompañados por la medicina Wachuma.',
      ],
    },
    en: {
      name: 'Killarumiyoq', meaning: 'The stone of the moon', art: 'art-killa',
      intro: 'A Wachuma hike to a stone sanctuary dedicated to Mama Killa.',
      text: [
        'Killarumiyoq means “where the stone of the moon is”. It is a sanctuary of carved rocks in the province of Anta, Cusco, linked to the feminine energy of Mama Killa, mother moon.',
        'It is a place to heal the feminine lineage, listen to our intuition and make peace with our cycles, accompanied by the Wachuma medicine.',
      ],
    },
  },
  kinsa: {
    es: {
      name: 'Kinsa Ccocha', meaning: 'Las tres lagunas', art: 'art-kinsa',
      intro: 'Caminata con Wachuma hacia tres lagunas de altura en las montañas del Cusco.',
      text: [
        'Kinsa Ccocha significa “tres lagunas”. Sus aguas de altura, de color turquesa, son un espacio de limpieza y de renovación.',
        'Caminamos con la medicina hasta las lagunas para hacer ofrendas al agua, soltar lo que pesa y volver a fluir.',
      ],
    },
    en: {
      name: 'Kinsa Ccocha', meaning: 'The three lagoons', art: 'art-kinsa',
      intro: 'A Wachuma hike to three high-altitude lagoons in the mountains of Cusco.',
      text: [
        'Kinsa Ccocha means “three lagoons”. Their turquoise high-mountain waters are a place of cleansing and renewal.',
        'We walk with the medicine to the lagoons to make offerings to the water, let go of what weighs on us and begin to flow again.',
      ],
    },
  },
  ausangate: {
    es: {
      name: 'Ausangate', meaning: 'El Apu mayor del Cusco', photo: true,
      intro: 'Caminata con Wachuma a los pies del Apu más venerado del sur andino.',
      text: [
        'El Apu Ausangate, de 6384 metros, es la montaña más sagrada del Cusco. Sus nieves alimentan lagunas turquesa y ríos que dan vida a los valles, y cada año miles de peregrinos llegan a sus faldas en la fiesta del Qoyllur Rit’i.',
        'Caminar con la Wachuma frente al Ausangate es pedir permiso al Apu, ofrecerle nuestro agradecimiento y recibir su fuerza para volver al centro.',
      ],
    },
    en: {
      name: 'Ausangate', meaning: 'The great Apu of Cusco', photo: true,
      intro: 'A Wachuma hike at the foot of the most revered Apu of the southern Andes.',
      text: [
        'Apu Ausangate, at 6,384 meters, is the most sacred mountain of Cusco. Its snows feed turquoise lagoons and rivers that give life to the valleys, and every year thousands of pilgrims come to its slopes for the Qoyllur Rit’i festival.',
        'Walking with Wachuma before Ausangate is asking the Apu for permission, offering our gratitude and receiving its strength to return to our center.',
      ],
    },
  },
};

const PHOTOS = {
  huchuy: { src: '/assets/img/huchuy-qosqo-1400.webp', pos: '50% 50%' },
  killarumiyoq: { src: '/assets/img/killarumiyoq-arco-720.webp', pos: '50% 40%' },
  kinsa: { src: '/assets/img/kinsa-ccocha.webp', pos: '50% 55%' },
  ausangate: { src: '/assets/img/ausangate-hero-3x2-1024.webp', pos: '50% 35%' },
};

const L = {
  es: {
    home: 'Inicio', walks: 'Caminatas con Wachuma',
    title: 'Caminatas con Wachuma',
    seoTitle: 'Caminatas con Wachuma (San Pedro) en Cusco',
    placeSeo: (n) => `${n}: caminata con Wachuma en Cusco`,
    descSuffix: 'Con Willkamaru Huallpa, en el Cusco. Reserva por WhatsApp.',
    placesTitle: 'Lugares sagrados',
    heroAlt: 'Un cactus Wachuma en una ladera, frente a las montañas del Cusco al amanecer',
    flowerAlt: 'Flores blancas de la Wachuma abiertas bajo el cielo azul',
    description: 'Caminatas con la medicina Wachuma a lugares sagrados del Cusco: Huchuy Qosqo, Killarumiyoq, Kinsa Ccocha y Ausangate.',
    eyebrow: 'Medicina sagrada Wachuma',
    intro: 'Caminamos con el abuelo Wachuma hacia lugares sagrados del Cusco, donde las Wak’as y los Apus nos acompañan en el camino interior.',
    huchuyTitle: 'Huchuy Qosqo: primer y tercer viernes de cada mes',
    huchuyText: 'La caminata a Huchuy Qosqo tiene fechas fijas. Elige una fecha y reserva por WhatsApp.',
    otherTitle: 'Caminatas grupales o privadas',
    otherText: 'Killarumiyoq, Kinsa Ccocha y Ausangate se organizan bajo consulta, en grupo o de forma privada.',
    ask: 'Pregunta por caminatas grupales o privadas',
    askMsg: (n) => `Hola, quiero información sobre caminatas grupales o privadas a ${n}.`,
    bookMsg: 'Hola, quiero reservar la caminata a Huchuy Qosqo.',
    book: 'Reservar por WhatsApp',
    otherPlaces: 'Killarumiyoq, Kinsa Ccocha o Ausangate',
    when: 'Fechas', booking: 'Reserva', bookingVal: 'Solo por WhatsApp', onRequest: 'Bajo consulta', medicine: 'Medicina', group: 'Modalidad', groupVal: 'Grupal o privada',
    others: 'Otras caminatas',
    aboutWachuma: 'Sobre la Wachuma',
    soon: 'Pronto añadiremos fotos, el itinerario del día, la duración y qué llevar.',
  },
  en: {
    home: 'Home', walks: 'Wachuma Hikes',
    title: 'Wachuma Hikes',
    seoTitle: 'Wachuma (San Pedro) Ceremony Hikes in Cusco',
    placeSeo: (n) => `${n}: Wachuma Hike in Cusco, Peru`,
    descSuffix: 'With Willkamaru Huallpa in Cusco, Peru. Book on WhatsApp.',
    placesTitle: 'Sacred places',
    heroAlt: 'A Wachuma cactus on a hillside facing the mountains of Cusco at dawn',
    flowerAlt: 'White Wachuma flowers open against a blue sky',
    description: 'Hikes with the Wachuma medicine to sacred places around Cusco: Huchuy Qosqo, Killarumiyoq, Kinsa Ccocha and Ausangate.',
    eyebrow: 'Sacred medicine Wachuma',
    intro: 'We walk with grandfather Wachuma to sacred places around Cusco, where the Wak’as and the Apus accompany us on the inner path.',
    huchuyTitle: 'Huchuy Qosqo: first and third Friday of every month',
    huchuyText: 'The hike to Huchuy Qosqo has fixed dates. Choose a date and book on WhatsApp.',
    otherTitle: 'Group or private hikes',
    otherText: 'Killarumiyoq, Kinsa Ccocha and Ausangate are arranged on request, as a group or privately.',
    ask: 'Ask about group or private hikes',
    askMsg: (n) => `Hello, I would like information about group or private hikes to ${n}.`,
    bookMsg: 'Hello, I would like to book the Huchuy Qosqo hike.',
    book: 'Book on WhatsApp',
    otherPlaces: 'Killarumiyoq, Kinsa Ccocha or Ausangate',
    when: 'Dates', booking: 'Booking', bookingVal: 'WhatsApp only', onRequest: 'On request', medicine: 'Medicine', group: 'Format', groupVal: 'Group or private',
    others: 'Other hikes',
    aboutWachuma: 'About Wachuma',
    soon: 'Photos, the day’s itinerary, duration and what to bring are coming soon.',
  },
};

const overview = (lang) => {
  const c = L[lang];
  const w = W[lang];
  return {
    title: c.title,
    seoTitle: c.seoTitle,
    description: c.description,
    body: `
${pageHero({ eyebrow: c.eyebrow, title: c.title, intro: w.intro, alt: c.heroAlt, image: { src: '/assets/img/wachuma-paisaje-1376.webp', pos: '30% 50%' } })}

<section class="section" id="wachuma">
  <div class="wrap split wide-left">
    <div class="reveal">
      <h2>${w.whatTitle}</h2>
      ${divider()}
      ${w.what.map((p) => `<p>${p}</p>`).join('')}
    </div>
    <figure class="frame portrait zoom-out reveal"><img src="/assets/img/wachuma-flor-789.webp" alt="${c.flowerAlt}" loading="lazy" decoding="async" style="object-position:50% 35%"></figure>
  </div>
</section>

<section class="section section-wachuma">
  <div class="wrap narrow reveal">
    ${chakana('chakana big')}
    <blockquote class="quote" style="color:#F5F1E3">${w.quote}</blockquote>
    ${w.guides.map((p) => `<p>${p}</p>`).join('')}
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="reveal">
      <h2>${w.forTitle}</h2>
      ${divider()}
      <p class="lead">${w.forText}</p>
      <p><strong>${w.bookNote}</strong></p>
      <div class="actions">${waButton(w.ctaWa, w.ctaMsg)}</div>
    </div>
    <div class="notice reveal">
      <h3>${w.careTitle}</h3>
      <p>${w.care}</p>
      <p><strong>${w.contraTitle}</strong></p>
      <ul>${w.contra.map((x) => `<li>${x}</li>`).join('')}</ul>
      <p class="muted" style="margin-top:1rem;margin-bottom:0">${w.contraNote}</p>
    </div>
  </div>
</section>

<section class="section section-alt" id="lugares">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.eyebrow}</p>
      <h2>${c.placesTitle}</h2>
      <p>${c.intro}</p>
    </div>
    ${placeCards(lang)}
  </div>
</section>

<section class="section" id="fechas">
  <div class="wrap">
    <div class="section-head reveal">
      <h2>${c.huchuyTitle}</h2>
      <p>${c.huchuyText}</p>
    </div>
    <div class="calendar" data-calendar data-months="3"></div>
  </div>
</section>

<section class="section section-dark">
  <div class="wrap narrow center reveal">
    ${chakana('chakana big')}
    <h2>${c.otherTitle}</h2>
    <p>${c.otherText}</p>
    <div class="actions">${waButton(c.ask, c.askMsg(c.otherPlaces))}</div>
  </div>
</section>`,
  };
};

const placePage = (key) => (lang) => {
  const c = L[lang];
  const p = P[key][lang];
  const isHuchuy = key === 'huchuy';
  const facts = isHuchuy
    ? [[c.when, p.dates], [c.booking, c.bookingVal], [c.medicine, 'Wachuma']]
    : [[c.when, c.onRequest], [c.group, c.groupVal], [c.booking, c.bookingVal], [c.medicine, 'Wachuma']];
  const others = Object.keys(P).filter((k) => k !== key);
  return {
    title: `${p.name} · ${c.title}`,
    seoTitle: c.placeSeo(p.name),
    name: p.name,
    description: `${p.intro} ${c.descSuffix}`,
    body: `
<section class="page-hero">
  <picture><img src="${PHOTOS[key].src}" alt="${p.name}" fetchpriority="high" decoding="async" style="object-position:${PHOTOS[key].pos}"></picture>
  <div class="wrap">
    <p class="breadcrumb"><a href="${url(lang, 'caminatas')}">${c.walks}</a></p>
    <p class="eyebrow">${p.meaning}</p><h1>${p.name}</h1><p>${p.intro}</p>
  </div>
</section>

<section class="section">
  <div class="wrap narrow reveal">
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    ${divider()}
    ${p.text.map((t) => `<p class="lead">${t}</p>`).join('')}
    <p class="muted">${c.soon}</p>
    <div class="actions">
      ${isHuchuy ? waButton(c.book, c.bookMsg) : waButton(c.ask, c.askMsg(p.name))}
      <a class="btn btn-ghost" href="${url(lang, 'caminatas')}#wachuma">${c.aboutWachuma}</a>
    </div>
  </div>
</section>

${isHuchuy ? `
<section class="section section-alt">
  <div class="wrap">
    <div class="section-head reveal"><h2>${p.calendarTitle}</h2><p>${p.calendarIntro}</p></div>
    <div class="calendar" data-calendar data-months="3"></div>
  </div>
</section>` : ''}

<section class="section-tight">
  <div class="wrap">
    <h2 class="reveal">${c.others}</h2>
    <div class="grid grid-3">
      ${others.map((k) => `<a class="card shop-card reveal" href="${url(lang, k)}"><h3>${P[k][lang].name}</h3><p class="muted">${P[k][lang].meaning}</p></a>`).join('')}
    </div>
  </div>
</section>`,
  };
};

const pages = [{ key: 'caminatas', es: overview('es'), en: overview('en') }];
for (const key of Object.keys(P)) {
  const f = placePage(key);
  pages.push({ key, es: f('es'), en: f('en') });
}
export default pages;
