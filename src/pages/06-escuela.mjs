import { url, wa, site, pageHero, waButton, divider, chakana } from '../components.mjs';

const principles = [
  ['Kawsay', 'Reconozco mi sagrado existir.', 'I recognize my sacred existence.'],
  ['Anyay', 'Reconozco mi verdad y la tuya.', 'I recognize my truth and yours.'],
  ['Munay', 'El poder del amor y la unidad.', 'The power of love and unity.'],
  ['Llank’ay', 'El poder de crear sincronicidades.', 'The power to create synchronicities.'],
  ['Yachay', 'Dar sentido al vivir diario.', 'Giving meaning to daily life.'],
  ['Ayni', 'Todo es reciprocidad: dar y recibir.', 'Everything is reciprocity: giving and receiving.'],
  ['Kawsay Pacha', 'Comprensión del universo.', 'Understanding the universe.'],
  ['Reqch’ariy', 'Despertar la conciencia.', 'Awakening consciousness.'],
  ['Qhaway', 'Ser observador.', 'Being an observer.'],
  ['Pampachakuy', 'Disculparse y deshacer la hucha.', 'Apologizing and undoing hucha.'],
  ['Huawanakuy', 'Crianza mutua entre la naturaleza y el ser humano.', 'Mutual nurturing between nature and human beings.'],
  ['Qespichiy', 'Liberarse de la hucha.', 'Freeing oneself from hucha.'],
  ['Taq kay', 'Estar en paz.', 'Being at peace.'],
  ['Ch’in kay', 'Estar en silencio.', 'Being in silence.'],
  ['Willka kay', 'Estar en estado sagrado.', 'Being in a sacred state.'],
  ['Manqos wasi', 'El cuerpo sagrado.', 'The sacred body.'],
  ['Phukuy', 'Soplar el K’intu.', 'Blowing on the K’intu.'],
  ['Samay', 'Dar aliento: la energía de lo sutil y lo sagrado.', 'Giving breath: the energy of the subtle and the sacred.'],
  ['Senq’ay', 'Respirar la energía pura de lo sagrado.', 'Breathing the pure energy of the sacred.'],
  ['Sami', 'La energía pura y fina del cosmos.', 'The pure, fine energy of the cosmos.'],
];

const T = {
  es: {
    title: 'Escuela Inca Paqo',
    seoTitle: 'Escuela Inca Paqo: iniciaciones andinas en Cusco',
    description: 'Inca Paqo Training School: Qarpay, iniciaciones de las Wak’as, Chumpi Khuyas, talleres y los principios del Tawantinsuyu con Willkamaru Huallpa.',
    eyebrow: 'Inca Paqo Training School',
    heroAlt: 'Siete Chumpi Khuyas, piedras sagradas talladas, sobre una manta andina',
    intro: 'Iniciaciones y enseñanzas del linaje Huallpa para quienes sienten el llamado de la sabiduría andina.',
    crumbs: [],
    qarpayTitle: 'Qarpay: las iniciaciones',
    qarpay: [
      'Las iniciaciones están dirigidas a quienes sienten en lo profundo de su corazón el llamado ancestral a acercarse de forma responsable, comprometida y respetuosa a estos saberes mágicos y místicos; a quienes desean comenzar a caminar la senda iniciática, o simplemente conocer nuestras culturas andinas milenarias y sus prácticas.',
      'El Qarpay es un conjunto de iniciaciones que empiezan con instrucciones y procedimientos ancestrales que te convertirán en sanador o sanadora caminante de la senda de la sabiduría andina, hasta alcanzar el grado de Paqo oferente, sanador y custodio de la sabiduría ancestral de la familia Huallpa a lo largo de los siglos.',
    ],
    wakasTitle: 'Las iniciaciones de las Wak’as',
    wakas: [
      'En la tradición andina, los ritos iniciáticos marcan el paso de un nivel de conciencia a otro. La conciencia y la percepción ordinarias del ser humano, que no ven más allá de sus propios deseos y preocupaciones, dan paso a una conciencia y una percepción extraordinarias que empiezan a percibir otra realidad.',
      'Desde la tradición Watay Puncho hemos abierto al mundo las iniciaciones para las personas que sienten el llamado desde su corazón (sunqo pacha) a aprender y compartir las sabidurías ancestrales de los Andes.',
      'Iniciamos (Paqo, Hampikamayuq, Ichuri Hampiq, Yatiri) para que cada persona sea primero sanadora de sí misma, vaya entendiendo qué es la sanación y luego comparta las técnicas andinas. El sanador sostiene la energía de la Pachamama, despierta la semilla del Enqa en cada corazón y va sembrando la conciencia solar (Enqa Muju Tarpuy). Las iniciaciones nos permiten sanarnos a nosotros mismos.',
    ],
    qarpayBtn: 'Preguntar por el Qarpay',
    qarpayMsg: 'Hola, quiero información sobre el Qarpay y las iniciaciones.',
    khuyaEyebrow: 'Instrumentos del Paqo',
    khuyaAlt: 'Siete Chumpi Khuyas sobre una faja tejida andina',
    khuyaTitle: 'Chumpi Khuya Rumis de Hiwaya',
    khuya: [
      'Las Chumpi Khuyas son piedras sagradas de los Andes que forman parte de los instrumentos del sanador y la sanadora (Paqo); las utilizamos para canalizar la fuerza vital. Con ellas limpiamos (pichay) y abrimos los puntos energéticos (ñawi kichay) y extraemos las energías pesadas (hucha); luego hacemos el Away, T’ikachiy, Saminchay y Wisq’ayapuy.',
      'Las conexiones vienen directamente de las Wak’as (montañas sagradas) y de sus fuerzas vivientes. Las Khuyas son entregadas al linaje por las Wak’as del Tawantinsuyu, y luego el linaje las entrega a los iniciados, hombres y mujeres.',
    ],
    khuyaFaq: [
      ['¿Qué es la sanación inka con Chumpi Khuya Rumi?', 'Las Chumpi Khuyas son piedras portadoras de un poder energético (kallpa) de las Wak’as, tocadas especialmente por el Padre Sol y la Madre Luna. Los Paqos del linaje entregamos con mucho Munay (amor incondicional) las Khuyas andinas a los iniciados (Yachay Qallariq o Riqch’ariq), hombres y mujeres, para que sostengan las energías de los Apus y de la Pachamama. El Wak’a Kamayuq transmite el poder (hampi kallpa) del Munay de las Wak’as por medio de las Khuyas, Illas, Enqas y Antawaras andinas, y lo entrega con una intención y cantos sagrados (Willka Takis).'],
      ['¿Qué es un Wak’a Kamayuq?', 'Es un sanador que tiene conexión con las Wak’as y conversa con los espíritus de las montañas y la Pachamama. Usamos las Chumpi Khuyas en terapias de sanación, colocándolas en puntos energéticos específicos del cuerpo para equilibrar y armonizar el flujo de energía. También las usamos en rituales y ceremonias.'],
    ],
    workshopsTitle: 'Talleres y temas de la escuela',
    workshops: [
      'Chumpi Khuyas: uso en sanación',
      'Limpiezas andinas y baños florales en casa con plantas andinas',
      'Nuna Ajayu Wahay (recuperación del ánima)',
      'Manejo de la Misha andina (Khuya Khipu, Illa Q’epi): cómo integrar las Khuyas y las Illas',
      'Significados de la Mama Coca',
      'Qué es la Paqarina (fuente de la vida)',
      'Qué son los animales de poder',
    ],
    workshopsBtn: 'Preguntar por los talleres',
    workshopsMsg: 'Hola, quiero información sobre los talleres de la escuela.',
    principlesEyebrow: 'Los códigos del Tawantinsuyu',
    principlesTitle: 'Los principios que guían la enseñanza',
  },
  en: {
    title: 'Inca Paqo School',
    seoTitle: 'Inca Paqo School: Andean Initiations in Cusco',
    description: 'Inca Paqo Training School: Qarpay, initiations of the Wak’as, Chumpi Khuyas, workshops and the principles of the Tawantinsuyu with Willkamaru Huallpa.',
    eyebrow: 'Inca Paqo Training School',
    heroAlt: 'Seven Chumpi Khuyas, carved sacred stones, on an Andean cloth',
    intro: 'Initiations and teachings of the Huallpa lineage for those who feel the call of Andean wisdom.',
    crumbs: [],
    qarpayTitle: 'Qarpay: the initiations',
    qarpay: [
      'The initiations are for those who feel, deep in their hearts, the ancestral call to approach this magical and mystical knowledge in a responsible, committed and respectful way; for those who wish to begin walking the path of initiation, or simply to get to know our ancient Andean cultures and their practices.',
      'Qarpay is a series of initiations that begins with ancestral instructions and procedures, through which you become a healer who walks the path of Andean wisdom, until you reach the degree of Paqo: an offering-maker, healer and keeper of the ancestral wisdom held by the Huallpa family over the centuries.',
    ],
    wakasTitle: 'The initiations of the Wak’as',
    wakas: [
      'In the Andean tradition, rites of initiation mark the passage from one level of consciousness to another. Ordinary human awareness and perception, which do not see beyond their own desires and worries, give way to an extraordinary awareness and perception that begin to sense another reality.',
      'From the Watay Puncho tradition we have opened the initiations to the world, for people who feel the call from their heart (sunqo pacha) to learn and share the ancestral wisdom of the Andes.',
      'We initiate (Paqo, Hampikamayuq, Ichuri Hampiq, Yatiri) so that each person first becomes their own healer, gradually understands what healing is, and then shares the Andean techniques. The healer holds the energy of Pachamama, awakens the seed of Enqa in every heart and sows solar consciousness (Enqa Muju Tarpuy). The initiations allow us to heal ourselves.',
    ],
    qarpayBtn: 'Ask about Qarpay',
    qarpayMsg: 'Hello, I would like information about Qarpay and the initiations.',
    khuyaEyebrow: 'Instruments of the Paqo',
    khuyaAlt: 'Seven Chumpi Khuyas laid on a woven Andean sash',
    khuyaTitle: 'Chumpi Khuya Rumis of Hiwaya',
    khuya: [
      'Chumpi Khuyas are sacred stones of the Andes and part of the healer’s (Paqo’s) instruments; we use them to channel life force. With them we cleanse (pichay), open the energy points (ñawi kichay) and draw out heavy energies (hucha); then we perform Away, T’ikachiy, Saminchay and Wisq’ayapuy.',
      'The connections come directly from the Wak’as (sacred mountains) and their living forces. The Khuyas are given to the lineage by the Wak’as of the Tawantinsuyu, and the lineage then passes them on to the initiates, men and women.',
    ],
    khuyaFaq: [
      ['What is Inka healing with Chumpi Khuya Rumi?', 'Chumpi Khuyas are stones that carry an energetic power (kallpa) from the Wak’as, especially touched by Father Sun and Mother Moon. With great Munay (unconditional love), the Paqos of the lineage give the Andean Khuyas to initiates (Yachay Qallariq or Riqch’ariq), men and women, so that they can hold the energies of the Apus and Pachamama. The Wak’a Kamayuq transmits the power (hampi kallpa) of the Munay of the Wak’as through the Andean Khuyas, Illas, Enqas and Antawaras, and gives it with intention and sacred songs (Willka Takis).'],
      ['What is a Wak’a Kamayuq?', 'A healer who is connected with the Wak’as and speaks with the spirits of the mountains and with Pachamama. We use the Chumpi Khuyas in healing therapies, placing them on specific energy points of the body to balance and harmonize the flow of energy. We also use them in rituals and ceremonies.'],
    ],
    workshopsTitle: 'Workshops and school topics',
    workshops: [
      'Chumpi Khuyas: their use in healing',
      'Andean cleansings and flower baths at home with Andean plants',
      'Nuna Ajayu Wahay (soul retrieval)',
      'Working with the Andean Misha (Khuya Khipu, Illa Q’epi): how to integrate the Khuyas and the Illas',
      'The meanings of Mama Coca',
      'What the Paqarina is (the source of life)',
      'What power animals are',
    ],
    workshopsBtn: 'Ask about the workshops',
    workshopsMsg: 'Hello, I would like information about the school workshops.',
    principlesEyebrow: 'The codes of the Tawantinsuyu',
    principlesTitle: 'The principles that guide the teachings',
  },
};

const build = (lang) => {
  const c = T[lang];
  return {
    title: c.title,
    seoTitle: c.seoTitle,
    description: c.description,
    body: `
${pageHero({ eyebrow: c.eyebrow, title: c.title, intro: c.intro, crumbs: c.crumbs, alt: c.heroAlt, image: { src: '/assets/img/escuela-chumpis-1376.webp', pos: '50% 50%' } })}

<section class="section">
  <div class="wrap split">
    <div class="reveal">
      <h2>${c.qarpayTitle}</h2>
      ${divider()}
      ${c.qarpay.map((p) => `<p>${p}</p>`).join('')}
      <div class="actions">${waButton(c.qarpayBtn, c.qarpayMsg)}</div>
    </div>
    <div class="reveal">
      <h2>${c.wakasTitle}</h2>
      ${divider()}
      ${c.wakas.map((p) => `<p>${p}</p>`).join('')}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.principlesEyebrow}</p>
      <h2>${c.principlesTitle}</h2>
    </div>
    <div class="principles">
      ${principles.map(([q, es, en]) => `<div class="principle reveal"><b>${q}</b><span>${lang === 'es' ? es : en}</span></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split wide-left khuya-split">
    <div>
    <div class="reveal">
      <p class="eyebrow">${c.khuyaEyebrow}</p>
      <h2>${c.khuyaTitle}</h2>
      ${divider()}
      ${c.khuya.map((p) => `<p>${p}</p>`).join('')}
    </div>
    <div class="accordion reveal" style="margin-top:2rem">
      ${c.khuyaFaq.map(([q, a]) => `<details><summary>${q}</summary><div class="panel"><p>${a}</p></div></details>`).join('')}
    </div>
    </div>
    <figure class="frame tall zoom-out reveal"><img src="/assets/img/chumpi-tejido-672.webp" alt="${c.khuyaAlt}" loading="lazy" decoding="async"></figure>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap narrow">
    <div class="reveal">
      <h2>${c.workshopsTitle}</h2>
      ${divider()}
      <ul class="clean">${c.workshops.map((w) => `<li>${w}</li>`).join('')}</ul>
      <div class="actions">${waButton(c.workshopsBtn, c.workshopsMsg)}</div>
    </div>
  </div>
</section>`,
  };
};

export default { key: 'escuela', es: build('es'), en: build('en') };
