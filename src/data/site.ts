// Single source of truth for organization facts and bilingual copy.
// Facts below come from the current site (everychildsjourney.org, Dec 2026).
// Anything marked TODO needs confirmation from the foundation before launch.

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const ORG = {
  name: "Every Child's Journey Foundation",
  legalName: "Every Child's Journey Foundation, Inc.",
  ein: '39-4355181',
  floridaReg: 'CH80469',
  email: 'contact@everychildsjourney.org',
  phone: '+1-305-400-1640',
  phoneDisplay: '(305) 400-1640',
  address: { street: '3210 SW 65th Ave', city: 'Miami', region: 'FL', zip: '33155', country: 'US' },
  url: 'https://www.everychildsjourney.org',
  // Current donation route. TODO: replace with on-site Zeffy form once the account exists.
  paypal: 'https://www.paypal.com/donate/?hosted_button_id=DBPPBZDFY5KU8',
  social: {
    instagram: 'https://www.instagram.com/everychildsjourney',
    facebook: 'https://www.facebook.com/people/Every-Childs-Journey-Foundation/61583886964554/',
    linkedin: 'https://www.linkedin.com/company/everychildsjourney',
    youtube: 'https://www.youtube.com/@EveryChildsJourney',
    candid: 'https://app.candid.org/profile/16421275/every-childs-journey-foundation-inc-39-4355181',
    giveMiamiDay: 'https://www.givemiamiday.org/organization/Every-Childs-Journey-Foundation',
  },
};

export type Program = {
  slug: string;
  icon: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
};

export const PROGRAMS: Program[] = [
  {
    slug: 'supplemental-scholarships',
    icon: '🎓',
    title: { en: 'Supplemental Scholarships', es: 'Becas suplementarias' },
    summary: {
      en: 'We close the tuition gap that state or private scholarships leave, so families facing hardship can reach the right school.',
      es: 'Cubrimos la diferencia de matrícula que dejan las becas estatales o privadas, para que las familias con dificultades lleguen a la escuela adecuada.',
    },
  },
  {
    slug: 'therapy-grants',
    icon: '🧩',
    title: { en: 'Grants for Therapy & Specialized Services', es: 'Ayudas para terapias y servicios especializados' },
    summary: {
      en: 'Speech, occupational and behavioral therapy, psychological support and access to specialized schools suited to each child.',
      es: 'Terapia del habla, ocupacional y conductual, apoyo psicológico y acceso a escuelas especializadas según cada niño.',
    },
  },
  {
    slug: 'music-therapy',
    icon: '🎻',
    title: { en: 'Music Therapy & Youth Philharmonics', es: 'Musicoterapia y Filarmónica Juvenil' },
    summary: {
      en: 'Music therapy, instruments and youth orchestra opportunities for children with unique abilities or emotional challenges.',
      es: 'Musicoterapia, instrumentos y orquesta juvenil para niños con habilidades únicas o desafíos emocionales.',
    },
  },
  {
    slug: 'technology-learning',
    icon: '💡',
    title: { en: 'Technology & Learning Materials', es: 'Tecnología y materiales de aprendizaje' },
    summary: {
      en: 'Adaptive technology, assistive devices and essential materials for under-resourced classrooms.',
      es: 'Tecnología adaptativa, dispositivos de asistencia y materiales esenciales para aulas con pocos recursos.',
    },
  },
  {
    slug: 'enrichment-scholarships',
    icon: '🎨',
    title: { en: 'Enrichment Program Scholarships', es: 'Becas de enriquecimiento' },
    summary: {
      en: 'Art, music and sports for children from low-income families, to build creativity, confidence and friendships.',
      es: 'Arte, música y deporte para niños de familias de bajos ingresos, para crecer en creatividad, confianza y amistad.',
    },
  },
  {
    slug: 'school-agency-support',
    icon: '🏫',
    title: { en: 'School & Agency Support', es: 'Apoyo a escuelas y organizaciones' },
    summary: {
      en: 'Grants, professional development and resources for schools and agencies committed to individualized education.',
      es: 'Fondos, capacitación y recursos para escuelas y organizaciones comprometidas con la educación individualizada.',
    },
  },
  {
    slug: 'parent-workshops',
    icon: '🤝',
    title: { en: 'Parent Workshops', es: 'Talleres para padres' },
    summary: {
      en: 'Helping families navigate educational and therapeutic systems and become confident advocates for their children.',
      es: 'Ayudamos a las familias a moverse en los sistemas educativos y terapéuticos y a defender con confianza a sus hijos.',
    },
  },
  {
    slug: 'group-home',
    icon: '🏡',
    title: { en: 'Our Future Group Home', es: 'Nuestro futuro Hogar Familiar' },
    summary: {
      en: 'Coming soon: a family-style home with shelter, education and support for children from infancy to age 13 who have no stable family.',
      es: 'Próximamente: un hogar de estilo familiar con techo, educación y apoyo para niños de 0 a 13 años sin una familia estable.',
    },
  },
];

// Donation tiers. TODO: confirm real cost-per-outcome figures with the foundation before launch.
export const TIERS = [
  { amount: 25, en: 'Learning materials for one child', es: 'Materiales de aprendizaje para un niño' },
  { amount: 50, en: 'Toward one music therapy session', es: 'Ayuda para una sesión de musicoterapia' },
  { amount: 100, en: 'Toward a month of enrichment classes', es: 'Ayuda para un mes de clases de enriquecimiento' },
  { amount: 250, en: 'Toward closing a scholarship gap', es: 'Ayuda para cerrar la brecha de una beca' },
];

export const T = {
  en: {
    langName: 'English',
    otherLang: 'Español',
    skip: 'Skip to main content',
    nav: { home: 'Home', programs: 'Programs', impact: 'Impact', ai: 'How we use AI', donate: 'Donate' },
    tagline: 'No child should be defined by their challenges.',
    heroTitle: 'Every child deserves a path built for them.',
    heroBody:
      'We fund therapies, scholarships, music and learning tools so children with unique abilities and children facing hardship in Miami can thrive on their own journey.',
    heroCta: 'Give today',
    heroCta2: 'Find support for your family',
    trust: '501(c)(3) nonprofit · EIN 39-4355181 · Donations are tax-deductible',
    programsTitle: 'What your gift makes possible',
    programsAll: 'See all programs',
    impactTitle: 'Our impact',
    impactSoon: 'We are a young foundation. Our first impact numbers will be published here.',
    monthlyTitle: 'Become a monthly Journey Partner',
    monthlyBody: 'A steady monthly gift lets us plan therapies and scholarships months ahead.',
    newsletterTitle: 'Follow the journey',
    newsletterBody: 'One email a month with stories and news. No spam.',
    newsletterCta: 'Subscribe',
    emailLabel: 'Email address',
    donateTitle: 'Make a gift',
    donateIntro: 'Choose an amount. Every dollar goes to children’s therapies, education and enrichment.',
    once: 'One time',
    monthly: 'Monthly',
    other: 'Other amount',
    continue: 'Continue to secure payment',
    secure: 'Payments are processed securely by PayPal.',
    otherWays: 'Other ways to give',
    otherWaysList: [
      'Give Miami Day (November)',
      'Corporate partnerships and sponsorships',
      'Gifts in honor or memory of someone',
      'In-kind donations: equipment, materials, professional services',
    ],
    thanksTitle: 'Thank you!',
    thanksBody: 'Your generosity is already part of a child’s journey. A receipt will arrive by email.',
    share: 'Share with a friend',
    guideTitle: 'Journey Guide',
    guideIntro: 'Hi! I can help you find a program for your family or the best way to give. What are you looking for?',
    guidePlaceholder: 'Type your question…',
    guideSend: 'Send',
    guideNote: 'AI assistant. Do not share personal or medical information about children.',
    guideOpen: 'Ask our AI guide',
    footerAbout: 'Empowering each child’s unique journey.',
    contact: 'Contact',
    legal:
      'A copy of the official registration and financial information may be obtained from the Florida Division of Consumer Services (registration No. CH80469) by calling toll-free 1-800-435-7352 within the state. Registration does not imply endorsement, approval, or recommendation by the state.',
    offline: 'You are offline. This page will load when you reconnect.',
  },
  es: {
    langName: 'Español',
    otherLang: 'English',
    skip: 'Saltar al contenido principal',
    nav: { home: 'Inicio', programs: 'Programas', impact: 'Impacto', ai: 'Cómo usamos la IA', donate: 'Donar' },
    tagline: 'Ningún niño debe ser definido por sus desafíos.',
    heroTitle: 'Cada niño merece un camino hecho para él.',
    heroBody:
      'Financiamos terapias, becas, música y herramientas de aprendizaje para que los niños con habilidades únicas y los que enfrentan dificultades en Miami prosperen en su propio camino.',
    heroCta: 'Dona hoy',
    heroCta2: 'Busca apoyo para tu familia',
    trust: 'Organización 501(c)(3) · EIN 39-4355181 · Donaciones deducibles de impuestos',
    programsTitle: 'Lo que tu donación hace posible',
    programsAll: 'Ver todos los programas',
    impactTitle: 'Nuestro impacto',
    impactSoon: 'Somos una fundación joven. Aquí publicaremos nuestras primeras cifras de impacto.',
    monthlyTitle: 'Hazte Compañero de Viaje mensual',
    monthlyBody: 'Una donación mensual constante nos permite planificar terapias y becas con meses de anticipación.',
    newsletterTitle: 'Sigue el viaje',
    newsletterBody: 'Un correo al mes con historias y noticias. Sin spam.',
    newsletterCta: 'Suscribirme',
    emailLabel: 'Correo electrónico',
    donateTitle: 'Haz tu donación',
    donateIntro: 'Elige un monto. Cada dólar va a terapias, educación y enriquecimiento para niños.',
    once: 'Una vez',
    monthly: 'Mensual',
    other: 'Otro monto',
    continue: 'Continuar al pago seguro',
    secure: 'Los pagos se procesan de forma segura con PayPal.',
    otherWays: 'Otras formas de dar',
    otherWaysList: [
      'Give Miami Day (noviembre)',
      'Alianzas y patrocinios empresariales',
      'Donaciones en honor o en memoria de alguien',
      'Donaciones en especie: equipos, materiales, servicios profesionales',
    ],
    thanksTitle: '¡Gracias!',
    thanksBody: 'Tu generosidad ya es parte del camino de un niño. Recibirás tu recibo por correo.',
    share: 'Compártelo con un amigo',
    guideTitle: 'Journey Guide',
    guideIntro: '¡Hola! Puedo ayudarte a encontrar un programa para tu familia o la mejor forma de donar. ¿Qué buscas?',
    guidePlaceholder: 'Escribe tu pregunta…',
    guideSend: 'Enviar',
    guideNote: 'Asistente con IA. No compartas datos personales ni médicos de niños.',
    guideOpen: 'Pregunta a nuestra guía con IA',
    footerAbout: 'Impulsando el camino único de cada niño.',
    contact: 'Contacto',
    legal:
      'Puede obtener una copia del registro oficial y la información financiera en la División de Servicios al Consumidor de Florida (registro n.º CH80469) llamando gratis al 1-800-435-7352 dentro del estado. El registro no implica aval, aprobación ni recomendación del estado.',
    offline: 'Estás sin conexión. Esta página cargará cuando vuelvas a conectarte.',
  },
} as const;

export const path = (lang: Lang, p = '') => `/${lang}/${p ? p.replace(/^\/|\/$/g, '') + '/' : ''}`;
