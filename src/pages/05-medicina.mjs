import { url, wa, pageHero, waButton, divider, chakana } from '../components.mjs';
import { services } from '../services.mjs';

const T = {
  es: {
    title: 'Inka Medicina',
    description: 'Lectura de coca, ofrendas a la Pachamama, ceremonias de prosperidad, recuperación del alma, limpiezas espirituales y Sami con Willkamaru Huallpa.',
    eyebrow: 'Ceremonias y sanación andina',
    intro: 'Lecturas, ofrendas, limpiezas y recuperación del alma, con técnicas transmitidas por el linaje Huallpa.',
    crumbs: [['/', 'Inicio']],
    book: 'Reservar por WhatsApp',
    bookMsg: (n) => `Hola, quiero reservar ${n}.`,
    samiEyebrow: 'Sami',
    samiTitle: 'Restablece tu energía',
    samiLead: '¿Tu día se repite en el mismo patrón mental? Vueltas y vueltas.',
    sami: [
      'Si no has resuelto esa constante, te vas a dormir con un pensamiento que se convierte en un patrón pesado, que te agota y bloquea tu energía, tu concentración y tu creatividad. A esta energía pesada la llamamos hucha.',
      'Sami es la forma de canalizar la energía viva de diferentes fuentes, con la técnica correcta, para incorporarla en tu espacio o esfera energética, que en el entendimiento cósmico andino llamamos Poqpo, y así RESTABLECER tu energía innata original.',
      'El cosmos andino nos ofrece muchas posibilidades de RECONEXIÓN con la fuente primordial, con técnicas 100 % andinas para reconfigurarnos desde el subconsciente o ánima. La medicina del espíritu.',
    ],
    terms: [
      ['Sami', 'En el cosmos andino, Sami es la energía limpia y fina que podemos incorporar con la técnica correcta a nuestra burbuja energética, el Poqpo, conectándonos con fuentes de energía (Apus, Pachamama y el cosmos vivo) a través de una intención clara que viaja en forma de líneas taquiónicas o Seq’es.'],
      ['Saminchakuy', 'Es canalizar un torrente de energía directamente del cosmos o Hanan Pacha, que toca nuestra burbuja energética y empuja o barre la energía densa o hucha de nuestro espacio energético.'],
      ['Saywachakuy', 'Es una columna de energía magnética y física que proviene de la tierra y toca nuestro Poqpo o espacio cuántico personal para restablecer nuestro flujo energético innato y original.'],
    ],
    benefitsTitle: 'Beneficios',
    benefits: [
      'Canalizar y recibir energía cósmica solar en nuestra burbuja energética nos limpia de la acumulación de energía pesada o hucha (estrés, rabia, culpa, juicio, desorden) y nos da claridad y enfoque. Despertamos y soltamos el peso para volver a nuestros dones innatos e intuitivos, y confiamos en el proceso de la realidad que creamos.',
      'Recibir energía magnética de la tierra nos aporta electrones y activa la oxitocina, la creatividad, la inspiración, las decisiones, la determinación y la responsabilidad de lo que atraemos magnéticamente. Nos convertimos en una columna de energía de ambas fuentes, cielo y tierra, que se entrelazan y activan una frecuencia de atracción desde la reciprocidad abundante en las distintas áreas de nuestra vida.',
    ],
    samiBook: 'Reservar una sesión de Sami',
    samiMsg: 'Hola, quiero reservar una sesión de Sami.',
    ctaTitle: '¿No sabes por dónde empezar?',
    cta: 'Muchas personas empiezan con una lectura de la hoja de coca. Escríbenos y te orientamos.',
    ctaWa: 'Escribir por WhatsApp',
    ctaMsg: 'Hola, quiero orientación para elegir una ceremonia o sanación.',
  },
  en: {
    title: 'Inka Medicine',
    description: 'Coca leaf reading, offerings to Pachamama, prosperity ceremonies, soul retrieval, spiritual cleansings and Sami with Willkamaru Huallpa.',
    eyebrow: 'Andean ceremonies and healing',
    intro: 'Readings, offerings, cleansings and soul retrieval, with techniques handed down by the Huallpa lineage.',
    crumbs: [['/en/', 'Home']],
    book: 'Book on WhatsApp',
    bookMsg: (n) => `Hello, I would like to book ${n}.`,
    samiEyebrow: 'Sami',
    samiTitle: 'Restore your energy',
    samiLead: 'Does your day repeat the same mental pattern? Round and round.',
    sami: [
      'If that loop stays unresolved, you go to sleep with a thought that turns into a heavy pattern, one that drains you and blocks your energy, your focus and your creativity. We call this heavy energy hucha.',
      'Sami is the way of channeling living energy from different sources, with the right technique, and bringing it into your energetic space or sphere, which in the Andean understanding of the cosmos we call Poqpo, in order to RESTORE your original, innate energy.',
      'The Andean cosmos offers us many ways to RECONNECT with the primordial source, with 100% Andean techniques that reshape us from the subconscious, the ánima. The medicine of the spirit.',
    ],
    terms: [
      ['Sami', 'In the Andean cosmos, Sami is the clean, fine energy that we can bring into our energy bubble, the Poqpo, with the right technique, connecting with sources of energy (the Apus, Pachamama and the living cosmos) through a clear intention that travels as tachyonic lines, or Seq’es.'],
      ['Saminchakuy', 'Channeling a stream of energy directly from the cosmos, or Hanan Pacha, which touches our energy bubble and pushes or sweeps the dense energy, hucha, out of our energetic space.'],
      ['Saywachakuy', 'A column of magnetic and physical energy that rises from the earth and touches our Poqpo, our personal quantum space, to restore our original, innate energy flow.'],
    ],
    benefitsTitle: 'Benefits',
    benefits: [
      'Channeling and receiving solar cosmic energy into our energy bubble clears the build-up of heavy energy, hucha (stress, anger, guilt, judgment, disorder), and gives us clarity and focus. We wake up and release the weight to return to our innate, intuitive gifts, and we trust the process of the reality we create.',
      'Receiving magnetic energy from the earth gives us electrons and activates oxytocin, creativity, inspiration, decision-making, determination and responsibility for what we magnetically attract. We become a column of energy from both sources, sky and earth, which intertwine and activate a frequency of attraction rooted in abundant reciprocity across the different areas of our life.',
    ],
    samiBook: 'Book a Sami session',
    samiMsg: 'Hello, I would like to book a Sami session.',
    ctaTitle: 'Not sure where to begin?',
    cta: 'Many people start with a coca leaf reading. Write to us and we will guide you.',
    ctaWa: 'Message on WhatsApp',
    ctaMsg: 'Hello, I would like guidance choosing a ceremony or healing.',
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
  <div class="wrap">
    <div class="grid grid-2">
      ${services.map((s) => `
      <article class="card service reveal" id="${s.id}">
        <p class="q-name">${s.q.toUpperCase()}</p>
        <h3>${s[lang].name}</h3>
        <p>${s[lang].full}</p>
        <div class="actions">${waButton(c.book, c.bookMsg(`${s.q} (${s[lang].name})`), 'btn-sm btn-primary')}</div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="section-tight" id="sami">
  <div class="wrap">
    <div class="sami reveal">
      <p class="eyebrow">${c.samiEyebrow}</p>
      <h2>${c.samiTitle}</h2>
      <p class="lead" style="font-family:var(--f-title);font-style:italic;font-size:1.5rem;color:#F3E3C2">${c.samiLead}</p>
      ${c.sami.map((p) => `<p>${p}</p>`).join('')}
      <dl>${c.terms.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <h3>${c.benefitsTitle}</h3>
      ${c.benefits.map((p) => `<p>${p}</p>`).join('')}
      <div class="actions">${waButton(c.samiBook, c.samiMsg)}</div>
    </div>
  </div>
</section>

<section class="section cta">
  <div class="wrap narrow reveal">
    ${chakana('chakana big')}
    <h2>${c.ctaTitle}</h2>
    <p>${c.cta}</p>
    <div class="actions">${waButton(c.ctaWa, c.ctaMsg)}</div>
  </div>
</section>`,
  };
};

export default { key: 'medicina', es: build('es'), en: build('en') };
