import { url, pageHero, waButton, divider, chakana, placeCards } from '../components.mjs';

const T = {
  es: {
    title: 'Medicina sagrada Wachuma',
    description: 'La Wachuma o San Pedro, planta maestra de los Andes. Qué es, para quién son las ceremonias, preparación y contraindicaciones.',
    eyebrow: 'Medicina sagrada',
    h1: 'Wachuma, el cactus sagrado que abre puertas',
    intro: 'En los Andes del Tawantinsuyu, la cultura Chavín descubrió esta medicina hace 3000 años y la dejó como herencia a la humanidad.',
    crumbs: [['/', 'Inicio']],
    whatTitle: '¿Qué es la Wachuma o San Pedro?',
    what: [
      'La cualidad principal de esta planta es que nos refresca la memoria, activa nuestros sueños y, a través de ellos, nos enseña y nos muestra muchas cosas para el Buen Vivir.',
      'La Wachuma o Hawjari, más conocida como San Pedro (nombre científico <em>Trichocereus pachanoi</em> o <em>Echinopsis pachanoi</em>), es un cactus que crece en los Andes. Por miles de años ha guiado a nuestros ancestros, recordándoles su esencia y su conexión permanente con los Apus y la Pachamama, y enseñándoles a curar ancestralmente cuerpo, mente y espíritu. Hoy la humanidad está en crisis y la naturaleza está reaccionando. Es urgente abrir nuestros corazones y elevar nuestra conciencia para seguir evolucionando, y las plantas maestras como la Wachuma son una excelente ayuda en este proceso.',
      'Todas las enfermedades físicas tienen su origen en aspectos espirituales, emocionales y mentales. Cuando llegamos al fondo de lo que estamos guardando y nos está enfermando, empieza también nuestra sanación física. Así recordamos quiénes somos en esencia y aprendemos a usar nuestra energía y todos nuestros recursos de manera más consciente y con mejores resultados en nuestras vidas.',
    ],
    quote: 'La medicina nos da la conciencia para conocer aquello que necesitamos sanar, nos ayuda a conocernos mejor y a conectar con nuestro corazón.',
    guides: [
      'Los guías espirituales, Paqos y Wak’a Kamayuq de hoy, acompañamos con el abuelo Wachuma a las personas para sanar su linaje femenino y masculino.',
      'El abuelo y la abuela Wachuma, “el cactus sagrado que abre puertas”, nos ayudan a abrir el camino interior con su poder solar, donde se encuentra el núcleo de nuestra existencia y desde donde podemos transformar nuestra vida. Esta medicina se ha tomado durante miles de años para expandir el sentir y sanar nuestras emociones y relaciones.',
    ],
    forTitle: '¿Para quién son estas ceremonias?',
    forText: 'Para personas que buscan sanar algún proceso interno emocional, físico, psicológico o energético. Es una excelente ayuda para quienes desean dejar algún vicio o apego, encontrar su propósito, superar un bloqueo o estancamiento en su vida, o simplemente conocerse más a sí mismos.',
    careTitle: 'Antes de caminar con la medicina',
    care: 'Tu bienestar es lo primero. Antes de cada caminata te pediremos responder un breve cuestionario de salud y te enviaremos por WhatsApp las indicaciones de preparación.',
    contraTitle: 'La Wachuma no es recomendable si:',
    contra: [
      'Tomas antidepresivos u otros medicamentos psiquiátricos (por ejemplo, ISRS o IMAO).',
      'Tienes problemas cardíacos o presión arterial alta.',
      'Estás embarazada o en periodo de lactancia.',
      'Tienes antecedentes personales o familiares de psicosis o trastorno bipolar.',
    ],
    contraNote: 'Si tienes dudas sobre tu caso, escríbenos antes de reservar y consulta con tu médico.',
    bookNote: 'Las caminatas con Wachuma se reservan solo por WhatsApp. No se cobran en línea.',
    walksTitle: 'Caminatas con Wachuma',
    walksIntro: 'Elige el lugar sagrado donde quieres caminar con la medicina.',
    ctaWa: 'Preguntar por WhatsApp',
    ctaMsg: 'Hola, quiero información sobre las caminatas con Wachuma.',
    ctaWalks: 'Ver las caminatas',
  },
  en: {
    title: 'Sacred medicine Wachuma',
    description: 'Wachuma or San Pedro, master plant of the Andes. What it is, who the ceremonies are for, preparation and contraindications.',
    eyebrow: 'Sacred medicine',
    h1: 'Wachuma, the sacred cactus that opens doors',
    intro: 'In the Andes of the Tawantinsuyu, the Chavín culture discovered this medicine 3,000 years ago and left it as a legacy to humanity.',
    crumbs: [['/en/', 'Home']],
    whatTitle: 'What is Wachuma, or San Pedro?',
    what: [
      'The main quality of this plant is that it refreshes our memory and awakens our dreams, and through them it teaches us and shows us many things for Buen Vivir, living well.',
      'Wachuma or Hawjari, better known as San Pedro (scientific name <em>Trichocereus pachanoi</em> or <em>Echinopsis pachanoi</em>), is a cactus that grows in the Andes. For thousands of years it has guided our ancestors, reminding them of their essence and their lasting connection with the Apus and Pachamama, and teaching them the ancestral ways of healing body, mind and spirit. Today humanity is in crisis and nature is reacting. We urgently need to open our hearts and raise our consciousness in order to keep evolving, and master plants such as Wachuma are a great help in this process.',
      'Every physical illness has its origin in spiritual, emotional and mental aspects. When we reach the root of what we are holding on to and what is making us ill, our physical healing begins as well. In this way we remember who we are in essence, and we learn to use our energy and all our resources more consciously and with better results in our lives.',
    ],
    quote: 'The medicine gives us the awareness to recognize what we need to heal, helps us know ourselves better and connect with our heart.',
    guides: [
      'Today’s spiritual guides, Paqos and Wak’a Kamayuq, accompany people with grandfather Wachuma to heal their feminine and masculine lineage.',
      'Grandfather and grandmother Wachuma, “the sacred cactus that opens doors”, help us open the inner path with their solar power, where the core of our existence lies and from where we can transform our lives. This medicine has been taken for thousands of years to expand our feeling and to heal our emotions and relationships.',
    ],
    forTitle: 'Who are these ceremonies for?',
    forText: 'For people who wish to heal an inner process, whether emotional, physical, psychological or energetic. It is a great help for those who want to let go of an addiction or attachment, find their purpose, move through a block or a stuck period in their life, or simply get to know themselves better.',
    careTitle: 'Before walking with the medicine',
    care: 'Your wellbeing comes first. Before each walk we will ask you to fill in a short health questionnaire, and we will send you the preparation guidelines on WhatsApp.',
    contraTitle: 'Wachuma is not recommended if you:',
    contra: [
      'Take antidepressants or other psychiatric medication (for example SSRIs or MAOIs).',
      'Have heart problems or high blood pressure.',
      'Are pregnant or breastfeeding.',
      'Have a personal or family history of psychosis or bipolar disorder.',
    ],
    contraNote: 'If you are unsure about your situation, write to us before booking and check with your doctor.',
    bookNote: 'Wachuma walks are booked only through WhatsApp. There is no online payment.',
    walksTitle: 'Walks with Wachuma',
    walksIntro: 'Choose the sacred place where you would like to walk with the medicine.',
    ctaWa: 'Ask on WhatsApp',
    ctaMsg: 'Hello, I would like information about the Wachuma walks.',
    ctaWalks: 'See the walks',
  },
};

const build = (lang) => {
  const c = T[lang];
  return {
    title: c.title,
    description: c.description,
    body: `
${pageHero({ eyebrow: c.eyebrow, title: c.h1, intro: c.intro, crumbs: c.crumbs, variant: 'green' })}

<section class="section">
  <div class="wrap narrow reveal">
    <h2>${c.whatTitle}</h2>
    ${divider()}
    ${c.what.map((p) => `<p>${p}</p>`).join('')}
  </div>
</section>

<section class="section section-wachuma">
  <div class="wrap narrow reveal">
    ${chakana('chakana big')}
    <blockquote class="quote" style="color:#F5F1E3">${c.quote}</blockquote>
    ${c.guides.map((p) => `<p>${p}</p>`).join('')}
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="reveal">
      <h2>${c.forTitle}</h2>
      ${divider()}
      <p class="lead">${c.forText}</p>
      <p><strong>${c.bookNote}</strong></p>
      <div class="actions">${waButton(c.ctaWa, c.ctaMsg)}</div>
    </div>
    <div class="notice reveal">
      <h3>${c.careTitle}</h3>
      <p>${c.care}</p>
      <p><strong>${c.contraTitle}</strong></p>
      <ul>${c.contra.map((x) => `<li>${x}</li>`).join('')}</ul>
      <p class="muted" style="margin-top:1rem;margin-bottom:0">${c.contraNote}</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head reveal">
      <h2>${c.walksTitle}</h2>
      <p>${c.walksIntro}</p>
    </div>
    ${placeCards(lang)}
  </div>
</section>`,
  };
};

export default { key: 'wachuma', es: build('es'), en: build('en') };
