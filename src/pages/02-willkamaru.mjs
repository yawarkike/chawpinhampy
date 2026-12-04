import { url, pageHero, waButton, divider, chakana } from '../components.mjs';

const masters = ['don Cicilio Huallpa', 'Florentino Solís', 'Alberto Huallpa', 'Eusebia Ccacasto', 'Leoncia Apaza'];

const T = {
  es: {
    title: 'Willkamaru Huallpa',
    description: 'Willkamaru Huallpa, Wak’a Kamayuq y Altomisayuq del Cusco, guardián de los antiguos oráculos andinos y del linaje Huallpa.',
    eyebrow: 'Wak’a Kamayuq · Cusco, Perú',
    intro: 'Guardián de los antiguos oráculos andinos y voz de las Wak’as.',
    crumbs: [['/', 'Inicio']],
    who: [
      'Desde las tierras altas del Cusco, Willkamaru Huallpa, Wak’a Kamayuq, también conocido como Altomisayuq, es un guardián devoto de los antiguos oráculos andinos. Lleva la profunda sabiduría del Tawantinsuyu y honra su llamado como voz de las Wak’as, los lugares sagrados y los espíritus de los Andes.',
      'Lleva con orgullo el título ancestral de Wak’a Kamayuq, que en otro tiempo ostentaron quienes tenían la responsabilidad sagrada de cuidar los oráculos andinos. Hoy continúa este legado y comparte las antiguas enseñanzas y ceremonias transmitidas por generaciones para proteger, sanar y guiar.',
    ],
    guardianTitle: 'El guardián de los oráculos andinos',
    guardianQuote: 'De lejos puedo parecer un hermano andino más. Pero si te acercas, verás que llevo la profunda sabiduría del Tawantinsuyu.',
    guardian: [
      'Soy un peregrino dedicado a la montaña; canto antiguas canciones para agradecer a los espíritus de la montaña.',
      'La misión de mi vida es llevar la voz de las Wak’as y llevar con orgullo el nombre de Wak’a Kamayuq. Este antiguo título lo ostentaron los funcionarios responsables de los oráculos andinos, quienes sufrieron persecución durante la época virreinal por sus deberes sagrados.',
    ],
    rayoTitle: 'Elegido por el rayo',
    rayo: [
      'Cuando yo tenía 2 años, estando con mi madre en la cabaña de Kiñua Pata, en Quisinsaya (Cusco), nos alcanzó el rayo cuatro veces. Aunque debí morir ese día, estaba destinado a convertirme en Wak’a Kamayuq, sacerdote de la tradición inca.',
      'Sobrevivir a la energía del rayo fue una señal de mi destino. Ahora comparto la sabiduría de mi tradición andina con cientos de personas: limpiezas, ofrendas, curaciones con cantos, ceremonias de agua, sanación de Paqarina, lectura de coca e iniciaciones (Qarpay), para que puedan sostener la sabiduría y las técnicas de curación.',
    ],
    linajeTitle: 'El linaje Huallpa',
    linaje: [
      'Hemos guardado la sabiduría ancestral. Durante miles de años, nosotros hemos representado en la tierra el amor de la Pachamama y de los Apus.',
      'Soy Altomisayuq: hablo con la tierra, el cielo, los animales y las montañas. Tengo la capacidad energética de reprogramar el cuerpo con mi intención, mis palabras y el tono de mi voz; canto y comparto la sabiduría milenaria del Tawantinsuyu.',
      'Lo hago conectándome con la frecuencia de la tierra y con los espacios multidimensionales sagrados, para entrar en la totalidad de las posibilidades. Añay, urpillay sunqollay.',
    ],
    signature: 'Willkamaru Huallpa',
    sigLine: 'Tradición Watay Puncho · Cusco, Perú',
    mastersTitle: 'Maestros que le confiaron este legado',
    mastersNote: 'y muchos otros curanderos respetados de su familia.',
    ctaTitle: 'Camina con Willkamaru',
    cta: 'Escríbele para una lectura de coca, una ceremonia o para conocer las iniciaciones.',
    ctaWa: 'Escribir por WhatsApp',
    ctaMsg: 'Hola Willkamaru, quiero información para trabajar contigo.',
    ctaSchool: 'Ver la escuela',
    altHero: 'Willkamaru Huallpa con su poncho ceremonial en Killarumiyoq',
    altDespacho: 'Willkamaru Huallpa preparando un despacho, una ofrenda a la Pachamama',
    altHermano: 'Willkamaru Huallpa sonriendo junto a una laguna de altura',
    altRayo: 'Willkamaru Huallpa de espaldas, alzando su vara ceremonial hacia los Apus',
  },
  en: {
    title: 'Willkamaru Huallpa',
    description: 'Willkamaru Huallpa, Wak’a Kamayuq and Altomisayuq from Cusco, guardian of the ancient Andean oracles and of the Huallpa lineage.',
    intro: 'Guardian of the ancient Andean oracles and voice of the Wak’as.',
    crumbs: [['/en/', 'Home']],
    who: [
      'From the highlands of Cusco, Willkamaru Huallpa, Wak’a Kamayuq, also known as Altomisayuq, is a devoted guardian of the ancient Andean oracles. He carries the deep wisdom of the Tawantinsuyu and honors his calling as the voice of the Wak’as, the sacred places and the spirits of the Andes.',
      'He proudly carries the ancestral title of Wak’a Kamayuq, once held by those entrusted with the sacred duty of caring for the Andean oracles. Today he continues this legacy, sharing the ancient teachings and ceremonies handed down through generations to protect, heal and guide.',
    ],
    guardianTitle: 'The guardian of the Andean oracles',
    guardianQuote: 'From afar I may look like just another Andean brother. But if you come closer, you will see that I carry the deep wisdom of the Tawantinsuyu.',
    guardian: [
      'I am a pilgrim devoted to the mountain; I sing ancient songs to thank the spirits of the mountain.',
      'The mission of my life is to carry the voice of the Wak’as and to proudly bear the name of Wak’a Kamayuq. This ancient title was held by the officials responsible for the Andean oracles, who were persecuted during the colonial era for their sacred duties.',
    ],
    rayoTitle: 'Chosen by lightning',
    rayo: [
      'When I was 2 years old, I was with my mother in the hut at Kiñua Pata, in Quisinsaya (Cusco), when lightning struck us four times. Although I should have died that day, I was destined to become a Wak’a Kamayuq, a priest of the Inca tradition.',
      'Surviving the energy of the lightning was a sign of my destiny. Today I share the wisdom of my Andean tradition with hundreds of people: cleansings, offerings, healing through song, water ceremonies, Paqarina healing, coca reading and initiations (Qarpay), so that they too can hold this wisdom and these healing techniques.',
    ],
    linajeTitle: 'The Huallpa lineage',
    linaje: [
      'We have kept the ancestral wisdom. For thousands of years, we have represented on earth the love of Pachamama and of the Apus.',
      'I am Altomisayuq: I speak with the earth, the sky, the animals and the mountains. I have the energetic ability to reprogram the body through my intention, my words and the tone of my voice; I sing and share the ancient wisdom of the Tawantinsuyu.',
      'I do this by connecting with the frequency of the earth and with sacred multidimensional spaces, to enter the totality of possibilities. Añay, urpillay sunqollay.',
    ],
    signature: 'Willkamaru Huallpa',
    sigLine: 'Watay Puncho tradition · Cusco, Peru',
    mastersTitle: 'Masters who entrusted him with this legacy',
    mastersNote: 'and many other respected healers of his family.',
    ctaTitle: 'Walk with Willkamaru',
    cta: 'Write to him for a coca reading, a ceremony, or to learn about the initiations.',
    ctaWa: 'Message on WhatsApp',
    ctaMsg: 'Hello Willkamaru, I would like information about working with you.',
    ctaSchool: 'See the school',
    altHero: 'Willkamaru Huallpa in his ceremonial poncho at Killarumiyoq',
    altDespacho: 'Willkamaru Huallpa preparing a despacho, an offering to Pachamama',
    altHermano: 'Willkamaru Huallpa smiling beside a high mountain lagoon',
    altRayo: 'Willkamaru Huallpa seen from behind, raising his ceremonial staff toward the Apus',
  },
};

const build = (lang) => {
  const c = T[lang];
  return {
    title: c.title,
    description: c.description,
    body: `
${pageHero({ title: 'Willkamaru Huallpa', intro: c.intro, crumbs: c.crumbs, alt: c.altHero, image: { src: '/assets/img/wk-hero-1200.webp', pos: '55% 35%' } })}

<section class="section">
  <div class="wrap split wide-left">
    <div class="reveal">
      ${divider()}
      ${c.who.map((p) => `<p class="lead">${p}</p>`).join('')}
    </div>
    <figure class="frame portrait zoom-out reveal"><img src="/assets/img/wk-despacho-800.webp" alt="${c.altDespacho}" loading="lazy" decoding="async" style="object-position:50% 30%"></figure>
  </div>
</section>

<section class="section section-dark">
  <div class="wrap split">
    <figure class="frame portrait zoom-out reveal"><img src="/assets/img/wk-hermano-800.webp" alt="${c.altHermano}" loading="lazy" decoding="async" style="object-position:50% 30%"></figure>
    <div class="reveal">
    <p class="eyebrow">Wak’a Kamayuq</p>
    <h2>${c.guardianTitle}</h2>
    <blockquote class="quote">${c.guardianQuote}</blockquote>
    ${c.guardian.map((p) => `<p>${p}</p>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split wide-left">
    <div class="reveal">
      <h2>${c.rayoTitle}</h2>
      ${divider()}
      ${c.rayo.map((p) => `<p>${p}</p>`).join('')}
    </div>
    <figure class="frame portrait zoom-out reveal"><img src="/assets/img/wk-rayo-720.webp" alt="${c.altRayo}" loading="lazy" decoding="async" style="object-position:50% 35%"></figure>
  </div>
  <div class="wrap narrow">
    <div class="reveal" style="margin-top:4rem">
      <h2>${c.linajeTitle}</h2>
      ${divider()}
      ${c.linaje.map((p) => `<p>${p}</p>`).join('')}
      <p class="signature">${c.signature}</p>
      <p class="muted">${c.sigLine}</p>
    </div>
  </div>
</section>

<section class="section-tight section-alt">
  <div class="wrap narrow reveal">
    <h3>${c.mastersTitle}</h3>
    <ul class="masters">${masters.map((m) => `<li>${m}</li>`).join('')}</ul>
    <p class="muted" style="margin-top:1rem">${c.mastersNote}</p>
  </div>
</section>

<section class="section section-dark cta">
  <div class="wrap narrow reveal">
    ${chakana('chakana big')}
    <h2>${c.ctaTitle}</h2>
    <p>${c.cta}</p>
    <div class="actions">
      ${waButton(c.ctaWa, c.ctaMsg)}
      <a class="btn btn-ghost" href="${url(lang, 'escuela')}">${c.ctaSchool}</a>
    </div>
  </div>
</section>`,
  };
};

export default { key: 'willkamaru', es: build('es'), en: build('en') };
