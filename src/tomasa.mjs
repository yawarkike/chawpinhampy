// Iniciación con Tomasa Huallpa (texto de Tomasa; inglés traducido por Claude).
// Se muestra en Inka Medicina (#tomasa) y como tarjeta en el inicio.
import { url, wa, waButton } from './components.mjs';

const nustas = [
  ['Mama Aqlla', 'base, raíz, seguridad', 'base, root, security'],
  ['Ñusta Waman Tiqlla', 'fluidez, curación de emociones', 'flow, healing of emotions'],
  ['Ñusta Saqapana', 'el aire claro de intuición y visión', 'the clear air of intuition and vision'],
  ['Ñusta K’inchu', 'corazón abierto y amor activo', 'an open heart and active love'],
  ['Ñusta Uray mujuni', 'feminidad lúcida y sagrada', 'lucid, sacred femininity'],
  ['Ñusta Inti Pallay lliqlla', 'muerte ritual, renacimiento interior', 'ritual death, inner rebirth'],
  ['Ñust’a Qhapa Ch’iqa', 'la integración y armonización de los seis en uno', 'the integration and harmonizing of the six into one'],
  ['Ñust’a panti k’anti', 'la creatividad, la integración, el puente en los cuatro espacios (pacha) y lo multidimensional', 'creativity, integration, the bridge across the four spaces (pacha) and the multidimensional'],
  ['Mama K’uychi', 'el puente multidimensional y los fractales', 'the multidimensional bridge and the fractals'],
  ['Ñust’a Killarumiyuq', 'la que sostiene la sanación del útero', 'she who holds the healing of the womb'],
  ['Ñust’a Willaqota', 'la que guía la energía y la luz', 'she who guides energy and light'],
  ['Mama Qoto', 'la que anuncia la profecía y las manifestaciones de energías', 'she who announces prophecy and the manifestations of energies'],
  ['Mama Qollqa', 'la que almacena la sabiduría y las semillas', 'she who stores wisdom and seeds'],
  ['Mama Ayawaska', 'la que inicia en las plantas maestras', 'she who initiates into the master plants'],
  ['Ñust’a Killa yaya', 'la que inicia abuelas lunares y guardianas del universo', 'she who initiates lunar grandmothers and guardians of the universe'],
  ['Ñust’a Ch’ayña', 'la que inicia en cantos de medicina', 'she who initiates into medicine songs'],
];

const T = {
  es: {
    eyebrow: 'Iniciación femenina · Killarumiyoq',
    title: 'Iniciación bajo la vista de la luna',
    sub: 'Con Tomasa Huallpa y su hijo Willkamaru',
    intro: [
      'En Killarumiyoq, el lugar donde la piedra lunar late todavía bajo los escalones de aquellos que recuerdan, se recibe una transmisión sagrada, directamente desde los corazones de los Andes vivos.',
      'Soy Tomasa Huallpa. Mi hijo Willkamaru y yo, guardianes de la medicina femenina, abrimos las puertas de dos iniciaciones fundamentales de la tradición Watay Puncho: Ñusta Karpay y Paqo Karpay.',
      'En la línea de sanadoras, transmito esta iniciación con humildad, fuerza silenciosa y claridad, llamando no a los títulos, sino al servicio.',
    ],
    altTomasa: 'Tomasa Huallpa con su ropa tradicional, sentada entre las piedras de Killarumiyoq con sus mantas tejidas',
    nustaTitle: 'Ñusta Karpay',
    nusta: 'Es el regreso a la matriz sagrada de la energía femenina. Una transmisión ofrecida en nombre de las 16 Ñusta, las Princesas de los Andes: seres arquetípicos que viven en el agua, el aire, la tierra y la luz, cada una con una faceta de poder suave, regenerativo y creativo. Estas son:',
    nustaEnd: 'Esta iniciación no es solo para las mujeres: es una llave universal, un despertar de la gentileza consciente dentro de cada ser.',
    paqoTitle: 'Paqo Karpay',
    paqo: [
      'Paqo es la iniciación por el camino de quien trabaja con la energía de la Tierra y con los espíritus vivos de la naturaleza. “Pampa”, el campo abierto de la realidad; “illayuq”, el que lleva el poder, el altar viviente de la tradición. Es el reconocimiento de quien se convierte en un puente entre mundos: entre lo visible y lo invisible, entre las personas y las fuerzas sagradas, entre lo que es y lo que ha de ser.',
      'Paqo no quiere decir conducir. Significa caminar junto a un corazón puro y una respuesta viva al llamado de las montañas, del agua, el fuego, el viento y la Tierra viva, la Pachamama.',
    ],
    closing: 'En Killarumiyoq, estas dos iniciaciones se encuentran bajo la protección de la Madre Killa, no como rituales, sino como actos vivos de despertar y recuerdo.',
    points: [
      'Recibes no solo una enseñanza, sino una huella en tu alma.',
      'Aprendes no solo a llamar energías, sino a vivirlas en cada gesto.',
      'No eres solo testigo: eres llamada a convertirte en portadora de luz, en un mundo que anhela lo sagrado vivido, no solo hablado.',
    ],
    altCeremonia: 'Tomasa Huallpa guiando a un grupo que extiende las manos sobre una ofrenda en una ceremonia andina',
    book: 'Reservar por WhatsApp',
    msg: 'Hola, quiero información sobre la iniciación con Tomasa Huallpa en Killarumiyoq.',
    card: { q: 'Ñusta Karpay', name: 'Iniciación con Tomasa Huallpa', short: 'La madre de Willkamaru transmite en Killarumiyoq las iniciaciones Ñusta Karpay y Paqo Karpay, el regreso a la energía femenina.' },
  },
  en: {
    eyebrow: 'Feminine initiation · Killarumiyoq',
    title: 'Initiation under the gaze of the moon',
    sub: 'With Tomasa Huallpa and her son Willkamaru',
    intro: [
      'In Killarumiyoq, the place where the moon stone still beats beneath the steps of those who remember, a sacred transmission is received, straight from the hearts of the living Andes.',
      'I am Tomasa Huallpa. My son Willkamaru and I, guardians of feminine medicine, open the doors to two essential initiations of the Watay Puncho tradition: Ñusta Karpay and Paqo Karpay.',
      'In the line of women healers, I pass on this initiation with humility, quiet strength and clarity, calling not to titles, but to service.',
    ],
    altTomasa: 'Tomasa Huallpa in traditional dress, seated among the stones of Killarumiyoq with her woven cloths',
    nustaTitle: 'Ñusta Karpay',
    nusta: 'A return to the sacred womb of feminine energy. A transmission offered in the name of the 16 Ñusta, the Princesses of the Andes: archetypal beings who live in water, air, earth and light, each one holding a facet of gentle, regenerative and creative power. They are:',
    nustaEnd: 'This initiation is not only for women: it is a universal key, an awakening of conscious gentleness within every being.',
    paqoTitle: 'Paqo Karpay',
    paqo: [
      'Paqo is the initiation on the path of those who work with the energy of the Earth and with the living spirits of nature. “Pampa”, the open field of reality; “illayuq”, the one who carries the power, the living altar of the tradition. It recognizes someone who becomes a bridge between worlds: between the visible and the invisible, between people and sacred forces, between what is and what is yet to be.',
      'Paqo does not mean to lead. It means walking with a pure heart and a living answer to the call of the mountains, of water, fire, wind and the living Earth, Pachamama.',
    ],
    closing: 'In Killarumiyoq, these two initiations meet under the protection of Mother Killa, the moon, not as rituals but as living acts of awakening and remembrance.',
    points: [
      'You receive not just a teaching, but an imprint on your soul.',
      'You learn not only to call in energies, but to live them in every gesture.',
      'You are not just a witness: you are called to become, in turn, a bearer of light, in a world that longs for the sacred to be lived, not only spoken.',
    ],
    altCeremonia: 'Tomasa Huallpa guiding a group holding their hands over an offering during an Andean ceremony',
    book: 'Book on WhatsApp',
    msg: 'Hello, I would like information about the initiation with Tomasa Huallpa in Killarumiyoq.',
    card: { q: 'Ñusta Karpay', name: 'Initiation with Tomasa Huallpa', short: 'Willkamaru’s mother passes on the Ñusta Karpay and Paqo Karpay initiations in Killarumiyoq, a return to feminine energy.' },
  },
};

export const tomasaCard = (lang) => ({ id: 'tomasa', ...T[lang].card, msg: T[lang].msg });

export const tomasaSection = (lang) => {
  const c = T[lang];
  const i = lang === 'es' ? 1 : 2;
  return `
<section class="section section-alt" id="tomasa">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="eyebrow">${c.eyebrow}</p>
      <h2>${c.title}</h2>
      <p class="tomasa-sub">${c.sub}</p>
    </div>
    <div class="split wide-left">
      <div class="prose reveal">${c.intro.map((p) => `<p>${p}</p>`).join('')}</div>
      <figure class="frame portrait zoom-out reveal"><img src="/assets/img/tomasa-huallpa-800.webp" alt="${c.altTomasa}" loading="lazy" decoding="async" style="object-position:50% 20%"></figure>
    </div>
    <div class="nusta reveal">
      <h3>${c.nustaTitle}</h3>
      <p>${c.nusta}</p>
      <ol class="nustas">${nustas.map((n) => `<li><strong>${n[0]}</strong> · ${n[i]}</li>`).join('')}</ol>
      <p>${c.nustaEnd}</p>
    </div>
    <div class="split">
      <figure class="frame portrait zoom-out reveal"><img src="/assets/img/tomasa-ceremonia-800.webp" alt="${c.altCeremonia}" loading="lazy" decoding="async" style="object-position:50% 45%"></figure>
      <div class="prose reveal">
        <h3>${c.paqoTitle}</h3>
        ${c.paqo.map((p) => `<p>${p}</p>`).join('')}
        <p><em>${c.closing}</em></p>
        <ul class="tomasa-points">${c.points.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="actions">${waButton(c.book, c.msg, 'btn-primary')}</div>
      </div>
    </div>
  </div>
</section>`;
};

export { url, wa };
