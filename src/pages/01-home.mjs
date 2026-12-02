import { url, wa, site, ausangatePicture, waButton, divider, chakana, placeCards, shopIcon } from '../components.mjs';
import { services } from '../services.mjs';

const T = {
  es: {
    title: 'La medicina del centro',
    description: 'Chawpin Hampy: sanación andina con Willkamaru Huallpa, Wak’a Kamayuq del Cusco. Caminatas con Wachuma, Inka Medicina y Escuela Inca Paqo.',
    heroAlt: 'El nevado Ausangate y su laguna turquesa, en el Cusco',
    eyebrow: 'Sabiduría ancestral de los Andes',
    subtitle: 'La medicina del centro',
    intro: 'En quechua, chawpi es el centro y hampi es la medicina. Chawpi es el punto de encuentro entre fuerzas, mundos y dimensiones; hampi es el remedio que cura. Chawpin Hampy es la medicina que nos devuelve al equilibrio, guiada por la sabiduría ancestral de los Andes.',
    btnWalks: 'Conoce las caminatas',
    btnWa: 'Escríbenos por WhatsApp',
    trust: 'Linaje Huallpa · Wak’a Kamayuq · Cusco, Perú',
    aboutEyebrow: 'Willkamaru Huallpa',
    aboutTitle: 'La antigua sabiduría de los Andes',
    about: [
      'Desde muy pequeño fue elegido por el rayo. Willkamaru Huallpa aprendió de sus abuelos el arte y las obras de un Wak’a Kamayuq, un sanador tradicional andino.',
      'Maestros de su familia, como don Cicilio Huallpa, Florentino Solís, Alberto Huallpa, Eusebia Ccacasto, Leoncia Apaza y muchos otros curanderos respetados, le han confiado este legado.',
      'En el programa Hampeq, Willkamaru compartirá con nosotros su experiencia y sus prácticas para que conectemos con la sabiduría y las tradiciones andinas. A través de historias, conceptos, rituales y ofrendas, caminaremos hacia la sanación interior, conectando con quienes nos dan nuestros dones y talentos: nuestros ancestros y las fuerzas de la naturaleza que nos sostienen.',
    ],
    aboutBtn: 'Conoce a Willkamaru',
    portrait: 'Elegido por el rayo',
    pathEyebrow: 'Tu camino',
    pathTitle: '¿En qué parte de tu camino estás?',
    pathIntro: 'Cada persona llega en un momento distinto. Estos son los pasos que suelen seguir quienes caminan con nosotros.',
    steps: [
      ['Lectura de coca', 'Kuka Qhaway', 'Empieza escuchando lo que la Mama Coca tiene para decirte.', 'medicina', 'Ver servicio'],
      ['Limpieza', 'Hucha Pichay', 'Suelta la energía pesada que no te deja avanzar.', 'medicina', 'Ver limpiezas'],
      ['Wachuma', 'Caminata con medicina', 'Camina con el abuelo Wachuma hacia tu centro.', 'caminatas', 'Ver caminatas'],
      ['Qarpay', 'Iniciación', 'Recibe la iniciación de las Wak’as y despierta tu semilla de luz.', 'escuela', 'Ver iniciaciones'],
      ['Escuela', 'Inca Paqo', 'Aprende las técnicas andinas para sanarte y acompañar a otros.', 'escuela', 'Ver escuela'],
    ],
    walksEyebrow: 'Medicina sagrada Wachuma',
    walksTitle: 'Caminatas con Wachuma',
    walksIntro: 'Caminamos con el abuelo Wachuma hacia lugares sagrados del Cusco, donde las Wak’as y los Apus nos acompañan en el camino interior.',
    nextLabel: 'Próxima caminata a Huchuy Qosqo:',
    nextBtn: 'Reservar esta fecha',
    walksBtn: 'Ver todas las caminatas',
    medEyebrow: 'Inka Medicina',
    medTitle: 'Ceremonias y sanación andina',
    medIntro: 'Lecturas, ofrendas, limpiezas y recuperación del alma, con técnicas transmitidas por el linaje Huallpa.',
    readMore: 'Leer más',
    book: 'Reservar',
    bookMsg: (n) => `Hola, quiero reservar ${n}.`,
    medBtn: 'Ver Inka Medicina',
    valuesEyebrow: 'Los códigos del Tawantinsuyu',
    valuesTitle: 'Tres principios que guían el camino',
    values: [
      ['Ayni', 'Todo es reciprocidad: dar y recibir.'],
      ['Munay', 'El poder del amor y la unidad.'],
      ['Yachay', 'Dar sentido al vivir diario.'],
    ],
    schoolEyebrow: 'Inca Paqo Training School',
    schoolTitle: 'Escuela y Qarpay',
    school: 'Las iniciaciones están dirigidas a quienes sienten en lo profundo de su corazón el llamado ancestral a acercarse de forma responsable, comprometida y respetuosa a estos saberes mágicos y místicos; a quienes desean comenzar a caminar la senda iniciática, o simplemente conocer nuestras culturas andinas milenarias y sus prácticas.',
    schoolBtn: 'Conoce la escuela',
    aulaBtn: 'Entrar al aula en línea',
    shopEyebrow: 'Tienda',
    shopTitle: 'Instrumentos y tejidos de los Andes',
    shopIntro: 'Chumpi Khuyas, Illas, textiles y bolsos hechos por manos andinas.',
    shopCats: [['Chumpi Khuyas', 'Piedras sagradas para la sanación.'], ['Ponchos y textiles', 'Tejidos de comunidades del Cusco.'], ['Bolsos', 'Hechos a mano con diseños de pallay.'], ['Misha e Illas', 'Instrumentos del Paqo.']],
    shopBtn: 'Ir a la tienda',
    ctaTitle: 'Da el primer paso',
    cta: 'Escríbenos por WhatsApp y cuéntanos qué buscas. Te responderemos con calma y te ayudaremos a encontrar la medicina que necesitas en este momento.',
  },
  en: {
    title: 'The medicine of the center',
    description: 'Chawpin Hampy: Andean healing with Willkamaru Huallpa, Wak’a Kamayuq from Cusco. Wachuma walks, Inka Medicine and the Inca Paqo Training School.',
    heroAlt: 'Ausangate mountain and its turquoise lagoon, in Cusco',
    eyebrow: 'Ancestral wisdom of the Andes',
    subtitle: 'The medicine of the center',
    intro: 'In Quechua, chawpi is the center and hampi is medicine. Chawpi is the meeting point between forces, worlds and dimensions; hampi is the remedy that heals. Chawpin Hampy is the medicine that brings us back into balance, guided by the ancestral wisdom of the Andes.',
    btnWalks: 'Explore the walks',
    btnWa: 'Message us on WhatsApp',
    trust: 'Huallpa lineage · Wak’a Kamayuq · Cusco, Peru',
    aboutEyebrow: 'Willkamaru Huallpa',
    aboutTitle: 'The ancient wisdom of the Andes',
    about: [
      'Chosen by lightning as a small child, Willkamaru Huallpa learned from his grandparents the art and the work of a Wak’a Kamayuq, a traditional Andean healer.',
      'Masters of his family, such as don Cicilio Huallpa, Florentino Solís, Alberto Huallpa, Eusebia Ccacasto, Leoncia Apaza and many other respected healers, have entrusted him with this legacy.',
      'In the Hampeq program, Willkamaru will share his experience and his practices with us so that we can connect with Andean wisdom and traditions. Through stories, teachings, rituals and offerings, we will walk toward inner healing, connecting with those who give us our gifts and talents: our ancestors and the forces of nature that sustain us.',
    ],
    aboutBtn: 'Meet Willkamaru',
    portrait: 'Chosen by lightning',
    pathEyebrow: 'Your path',
    pathTitle: 'Where are you on your path?',
    pathIntro: 'Everyone arrives at a different moment. These are the steps most people take when they walk with us.',
    steps: [
      ['Coca reading', 'Kuka Qhaway', 'Begin by listening to what Mama Coca has to tell you.', 'medicina', 'See the reading'],
      ['Cleansing', 'Hucha Pichay', 'Release the heavy energy that keeps you from moving forward.', 'medicina', 'See cleansings'],
      ['Wachuma', 'Medicine walk', 'Walk with grandfather Wachuma toward your center.', 'caminatas', 'See the walks'],
      ['Qarpay', 'Initiation', 'Receive the initiation of the Wak’as and awaken your seed of light.', 'escuela', 'See initiations'],
      ['School', 'Inca Paqo', 'Learn Andean techniques to heal yourself and accompany others.', 'escuela', 'See the school'],
    ],
    walksEyebrow: 'Sacred medicine Wachuma',
    walksTitle: 'Walks with Wachuma',
    walksIntro: 'We walk with grandfather Wachuma to sacred places around Cusco, where the Wak’as and the Apus accompany us on the inner path.',
    nextLabel: 'Next walk to Huchuy Qosqo:',
    nextBtn: 'Book this date',
    walksBtn: 'See all walks',
    medEyebrow: 'Inka Medicine',
    medTitle: 'Andean ceremonies and healing',
    medIntro: 'Readings, offerings, cleansings and soul retrieval, with techniques handed down by the Huallpa lineage.',
    readMore: 'Read more',
    book: 'Book',
    bookMsg: (n) => `Hello, I would like to book ${n}.`,
    medBtn: 'See Inka Medicine',
    valuesEyebrow: 'The codes of the Tawantinsuyu',
    valuesTitle: 'Three principles that guide the path',
    values: [
      ['Ayni', 'Everything is reciprocity: giving and receiving.'],
      ['Munay', 'The power of love and unity.'],
      ['Yachay', 'Giving meaning to daily life.'],
    ],
    schoolEyebrow: 'Inca Paqo Training School',
    schoolTitle: 'School and Qarpay',
    school: 'The initiations are for those who feel, deep in their hearts, the ancestral call to approach this magical and mystical knowledge in a responsible, committed and respectful way; for those who wish to begin walking the path of initiation, or simply to get to know our ancient Andean cultures and their practices.',
    schoolBtn: 'Explore the school',
    aulaBtn: 'Enter the online classroom',
    shopEyebrow: 'Shop',
    shopTitle: 'Instruments and textiles from the Andes',
    shopIntro: 'Chumpi Khuyas, Illas, textiles and bags made by Andean hands.',
    shopCats: [['Chumpi Khuyas', 'Sacred stones for healing.'], ['Ponchos and textiles', 'Weavings from communities around Cusco.'], ['Bags', 'Handmade with pallay designs.'], ['Misha and Illas', 'Instruments of the Paqo.']],
    shopBtn: 'Visit the shop',
    ctaTitle: 'Take the first step',
    cta: 'Message us on WhatsApp and tell us what you are looking for. We will answer calmly and help you find the medicine you need right now.',
  },
};

const build = (lang) => {
  const c = T[lang];
  return {
    title: c.title,
    description: c.description,
    body: `
<section class="hero">
  ${ausangatePicture(c.heroAlt, { eager: true })}
  <div class="wrap hero-content">
    <p class="eyebrow">${c.eyebrow}</p>
    <h1>Chawpin Hampy</h1>
    <p class="subtitle">${c.subtitle}</p>
    <p class="intro">${c.intro}</p>
    <div class="actions">
      <a class="btn btn-primary" href="${url(lang, 'caminatas')}">${c.btnWalks}</a>
      ${waButton(c.btnWa, '', 'btn-light')}
    </div>
    <p class="trust">${c.trust}</p>
  </div>
</section>

<section class="section">
  <div class="wrap split wide-left">
    <div class="reveal">
      <p class="eyebrow">${c.aboutEyebrow}</p>
      <h2>${c.aboutTitle}</h2>
      ${divider()}
      ${c.about.map((p) => `<p>${p}</p>`).join('')}
      <div class="actions"><a class="btn btn-ghost" href="${url(lang, 'willkamaru')}">${c.aboutBtn}</a></div>
    </div>
    <div class="portrait-placeholder reveal">
      <div>${chakana()}<p>${c.portrait}</p></div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head center reveal">
      <p class="eyebrow">${c.pathEyebrow}</p>
      <h2>${c.pathTitle}</h2>
      <p>${c.pathIntro}</p>
    </div>
    <ol class="path">
      ${c.steps.map(([name, q, text, key, link], i) => `
      <li class="reveal">
        <span class="num">0${i + 1}</span>
        <h3>${name}</h3>
        <span class="q">${q}</span>
        <p>${text}</p>
        <a href="${url(lang, key)}">${link} →</a>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.walksEyebrow}</p>
      <h2>${c.walksTitle}</h2>
      <p>${c.walksIntro}</p>
      <div class="next-date" data-next-wrap>${c.nextLabel} <span data-next-date></span> <a data-next-link href="${wa()}">${c.nextBtn} →</a></div>
    </div>
    ${placeCards(lang)}
    <div class="actions"><a class="btn btn-ghost" href="${url(lang, 'caminatas')}">${c.walksBtn}</a></div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.medEyebrow}</p>
      <h2>${c.medTitle}</h2>
      <p>${c.medIntro}</p>
    </div>
    <div class="grid grid-3">
      ${services.map((s) => `
      <article class="card service reveal">
        <p class="q-name">${s.q.toUpperCase()}</p>
        <h3>${s[lang].name}</h3>
        <p>${s[lang].short}</p>
        <div class="actions">
          <a class="btn btn-sm btn-primary" href="${wa(c.bookMsg(`${s.q} (${s[lang].name})`))}">${c.book}</a>
          <a class="btn btn-sm btn-ghost" href="${url(lang, 'medicina')}#${s.id}">${c.readMore}</a>
        </div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="wrap">
    <div class="section-head center reveal">
      <p class="eyebrow">${c.valuesEyebrow}</p>
      <h2>${c.valuesTitle}</h2>
    </div>
    <div class="grid grid-3">
      ${c.values.map(([q, m]) => `<div class="card value-card reveal">${chakana()}<p class="q-name">${q}</p><p>${m}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="frame reveal"><img src="/assets/img/ausangate-hero-3x2-1024.webp" alt="" decoding="async" width="1024" height="683"></div>
    <div class="reveal">
      <p class="eyebrow">${c.schoolEyebrow}</p>
      <h2>${c.schoolTitle}</h2>
      ${divider()}
      <p>${c.school}</p>
      <div class="actions">
        <a class="btn btn-primary" href="${url(lang, 'escuela')}">${c.schoolBtn}</a>
        <a class="btn btn-ghost" href="${site.aula}">${c.aulaBtn}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.shopEyebrow}</p>
      <h2>${c.shopTitle}</h2>
      <p>${c.shopIntro}</p>
    </div>
    <div class="grid grid-4">
      ${c.shopCats.map(([n, d]) => `<a class="card shop-card reveal" href="${site.tienda}">${shopIcon}<h3>${n}</h3><p class="muted">${d}</p></a>`).join('')}
    </div>
    <div class="actions"><a class="btn btn-primary" href="${site.tienda}">${c.shopBtn}</a></div>
  </div>
</section>

<section class="section section-dark cta">
  <div class="wrap narrow reveal">
    ${chakana('chakana big')}
    <h2>${c.ctaTitle}</h2>
    <p>${c.cta}</p>
    <div class="actions">${waButton(c.btnWa, '', 'btn-laguna')}</div>
  </div>
</section>`,
  };
};

export default { key: 'home', es: build('es'), en: build('en') };
