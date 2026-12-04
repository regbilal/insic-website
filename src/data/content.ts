export const ASSETS = "https://insiconsulting.com";

export const contact = {
  email: "contact@insiconsulting.com",
  phoneFix: "+212539324232",
  phoneMob: "+212667325757",
  phoneFixDisplay: "+(212) 539 32 42 32",
  phoneMobDisplay: "+(212) 667 32 57 57",
  address: "Sat village, Roa Offices N° 2, Tanger - Maroc",
  mapsUrl: "https://maps.app.goo.gl/WgFAKVQDyaAaR6LPA",
  whatsapp: "https://wa.me/212667325757",
  whatsappAlt: "https://wa.me/212644830627",
};

export const social = {
  facebook: "https://www.facebook.com/institut.de.neurosciences.et.coaching/",
  instagram: "https://www.instagram.com/insic.coaching/?hl=en",
  linkedin: "https://www.linkedin.com/company/insiconsulting/",
};

export const nav = [
  { label: "Accueil", href: "#top" },
  { label: "Formations", href: "#formations" },
  { label: "Coaching", href: "#coaching" },
  { label: "À Propos", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  tagline: "L'expertise scientifique au service de la transformation humaine.",
  filmVideo: `${ASSETS}/formation-video.mp4`,
  background:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069",
};

export const about = {
  title: "Institut de Neurosciences et de Coaching",
  paragraphs: [
    "Depuis plus de 15 ans, l'INSIC s'impose comme une référence au Maroc dans l'accompagnement des professionnels, des familles et des institutions. Spécialisé en coaching, formation et consulting, notre cabinet place l'humain au cœur de sa démarche en alliant rigueur scientifique, profondeur psychologique et impact durable.",
    "Au-delà de cette expertise pédagogique, l'INSIC se déploie aujourd'hui en tant que groupe structuré, véritable incubateur de projets innovants dédiés au développement humain et organisationnel. À travers son écosystème diversifié — incluant Tanger Team Building, NeuralBox, Leaderscamp, Opool et Conceptify — le groupe conçoit des solutions créatives qui fusionnent expertise scientifique et innovation terrain.",
    "Chaque entité de ce réseau répond à une mission complémentaire : renforcer la cohésion des équipes, stimuler le leadership et façonner des environnements résilients, performants et profondément centrés sur l'épanouissement professionnel, personnel et familial.",
  ],
  quote: "Le coaching, c'est l'art de révéler le potentiel humain.",
  quoteAuthor: "Mr. Abdessamad Ouchitachne",
  image: `${ASSETS}/pics/about.jpg`,
};

export const ecosystem = [
  {
    name: "Team Building Tanger",
    logo: `${ASSETS}/group/TBT.webp`,
    href: "https://teambuildingtanger.com",
    description: "Événements corporate",
  },
  {
    name: "NeuralBox",
    logo: `${ASSETS}/group/neuralbox.png`,
    href: "https://neuralbox.ma",
    description: "Neurosciences éducatives",
  },
  {
    name: "Conceptify",
    logo: `${ASSETS}/group/conceptify.png`,
    href: "https://conceptify.ma",
    description: "Agence com & marketing",
  },
  {
    name: "O'pool",
    logo: `${ASSETS}/group/opool.png`,
    href: "https://opool.ma",
    description: "École de natation",
  },
  {
    name: "Leaders Camp",
    logo: `${ASSETS}/group/LC.png`,
    href: "https://leaderscamp.ma",
    description: "Colonie SOFT SKILLS",
  },
];

export const clients = [
  "yazaki.png",
  "aptiv.png",
  "marjane.jpg",
  "ocp.png",
  "daher.png",
  "nestle.png",
  "investorama.png",
  "amanah.png",
  "mentorclass.webp",
  "armani.PNG",
  "sjl.PNG",
  "socodam.PNG",
].map((file) => ({
  name: file.split(".")[0],
  logo: `${ASSETS}/clients/${file}`,
}));

export const director = {
  name: "Abdessamad Ouchitachne",
  role: "Président de l'écosystème INSIC",
  badge: "Directeur Général du Groupe",
  image: `${ASSETS}/director-pic.jpg`,
  credentials: [
    "Master Coach & Consultant senior MSRH",
    "Professeur universitaire",
    "Doctorant en performance et MSRH",
    "Master en coaching exécutif",
    "Master en Management stratégique RH",
    "Master en Management de la qualité QHSE",
  ],
  entities: ecosystem.map((e) => e.name),
};

export const masterCoach = {
  headline: "Forger les leaders de demain",
  title: "Master Coach",
  category: "Certification Elite",
  intro:
    "La Formation Master Coach est une expérience immersive dans le métier du coaching.",
  description: `Elle ne se limite pas à un contenu théorique, mais vous offre un véritable parcours de transformation, professionnel et personnel, à travers lequel vous vivez le métier de coach dans toutes ses dimensions et vous vous préparez à l'incarner pleinement avec confiance, compétence et impact réel.

Pendant douze mois, vous vous engagez dans une expérience d'apprentissage exceptionnelle, basée sur des ateliers pratiques, des simulations de séances de coaching individuelles, l'étude de cas réels, ainsi qu'une approche fondée sur les neurosciences et l'application de protocoles et d'outils scientifiquement validés.`,
  image: `${ASSETS}/pics/master-coach.jpg`,
  video: `${ASSETS}/formation-video.mp4`,
  brochure: `${ASSETS}/Brochure.pdf`,
  highlights: [
    { label: "Certification", value: "Diplôme Master Coach" },
    { label: "Excellence", value: "Accompagnement à vie" },
    { label: "Expertise", value: "5 Spécialités" },
  ],
  stats: [
    "18 Modules",
    "12 Mois",
    "Blended Learning",
    "1 mois de stage",
    "Mallette du coach",
    "Cours enregistrés",
  ],
  commitments: [
    {
      title: "5 spécialités intégrées",
      desc: "Coaching de vie, Coaching professionnel, Coaching scolaire, Coaching de couple, Coaching d'orientation académique et professionnelle",
    },
    {
      title: "Stage immersif",
      desc: "1 mois de stage au sein de l'INSIC, avec une possibilité de recrutement pour les meilleurs profils.",
    },
    {
      title: "Contenu scientifique",
      desc: "Un contenu basé sur les neurosciences, la psychologie et des protocoles de coaching pratiques et scientifiquement validés.",
    },
    {
      title: "Parcours progressif",
      desc: "Un parcours de 12 mois, structuré en 18 modules progressifs, en Blended Learning (présentiel + distanciel).",
    },
    {
      title: "Pratique supervisée",
      desc: "Dès la 16ᵉ séance, vous pouvez commencer à pratiquer le coaching en appliquant nos protocoles, sous la supervision et l'accompagnement du Coach Abdessamad.",
    },
    {
      title: "Accompagnement à vie",
      desc: "Après la formation, vous bénéficiez d'un accompagnement à vie pour créer et développer votre cabinet de coaching.",
    },
    {
      title: "Mallette du coach",
      desc: "Une mallette complète du coach : protocoles, tests, outils et supports pratiques pour exceller dans vos séances.",
    },
    {
      title: "Évaluation complète",
      desc: "Évaluation complète : projet de fin de formation et examen final pour attester vos acquis.",
    },
  ],
};

export const testimonials = [
  `${ASSETS}/videos/temoin/1.mp4`,
  `${ASSETS}/videos/temoin/2.mp4`,
  `${ASSETS}/videos/temoin/3.mp4`,
  `${ASSETS}/videos/temoin/4.mp4`,
  `${ASSETS}/videos/temoin/5.MP4`,
  `${ASSETS}/videos/temoin/6.MP4`,
];

export const coachingServices = [
  {
    title: "Coaching de familles",
    subtitle: "Pour maman, papa, enfants et adolescents.",
    features: [
      "Eduquer des futurs leaders",
      "Le système éducatif convenable",
      "Gérer les conflits et les problèmes",
      "Renforcer les relations et la communication",
      "Retrouver l'équilibre (soi, couple, famille, travail)",
      "Comprendre le développement et la psychologie de l'enfant",
      "Favoriser l'autonomie et la responsabilité",
      "Développer des compétences parentales",
      "Eduquer avec bienveillance et respect",
      "L'éducation et la discipline positive",
      "Gérer le comportement",
      "Gérer le temps d'écran",
    ],
  },
  {
    title: "Coaching exécutif",
    subtitle: "Pour dirigeants et cadres supérieurs.",
    features: [
      "Les compétences stratégiques",
      "Les capacités de prise de décision",
      "Le leadership et l'influence",
      "La performance des équipes",
      "La prise de parole en public et la communication",
      "La gestion du changement organisationnel",
      "La gestion de la pression et du stress",
      "Le coaching en crise",
    ],
  },
  {
    title: "Hypnothérapie",
    subtitle:
      "Éveillez votre inconscient, devenez l'architecte de votre réussite.",
    features: [
      "Réduire le stress et l'anxiété",
      "Faciliter le processus de deuil",
      "Améliorer la confiance en soi",
      "Faciliter la gestion de la douleur",
      "Surmonter les phobies et les peurs",
      "Cultiver la résilience face aux pertes",
      "Transformer les souvenirs douloureux",
      "Apaiser les traumatismes émotionnels",
      "Modifier les comportements indésirables",
      "Faciliter les changements comportementaux",
      "Retrouver un sentiment de sécurité après un choc",
      "Traiter les addictions (drogues, cigarette, écrans...)",
    ],
  },
  {
    title: "Coaching de couple",
    subtitle: "Ensemble, pour bâtir une relation épanouissante !",
    features: [
      "Retrouver l'harmonie, l'équilibre et l'intimité",
      "Prévenir ou accompagner le divorce",
      "Surmonter la dépression prénatale et post-partum",
      "Gérer les transitions de vie : mariage, parentalité, crises...",
      "Améliorer la communication",
      "Résoudre les conflits",
      "Renforcer la confiance en la guidance parentale",
    ],
  },
  {
    title: "Coaching d'orientation",
    subtitle: "Donnez un sens à votre avenir, choisissez avec confiance.",
    features: [
      "Explorer les intérêts pour guider les choix",
      "Clarifier les objectifs pour une trajectoire cohérente",
      "Soutenir la prise de décision avec une vue des options",
      "Renforcer la motivation et l'autonomie",
      "Optimiser la gestion du temps",
      "Maîtriser le stress lié aux décisions",
      "Renforcer la confiance en soi",
    ],
  },
  {
    title: "Life Coaching",
    subtitle:
      "Pour les personnes souhaitant évoluer, retrouver du sens et atteindre leurs objectifs personnels.",
    features: [
      "Clarifier sa vision de vie et ses priorités",
      "Définir des objectifs personnels et professionnels alignés",
      "Renforcer la confiance en soi et l'estime de soi",
      "Dépasser les blocages et les croyances limitantes",
      "Développer la motivation et la discipline personnelle",
      "Améliorer l'équilibre de vie (personnel, professionnel, relationnel)",
      "Gérer les périodes de transition et les changements de vie",
      "Développer son potentiel et ses talents",
      "Renforcer la résilience face aux défis",
    ],
  },
];

export const galleryVideos = [
  `${ASSETS}/videos/gallery/TBT2.mp4`,
  `${ASSETS}/videos/gallery/opool.mp4`,
  `${ASSETS}/videos/gallery/neuralbox.mp4`,
  `${ASSETS}/videos/gallery/TBT.mp4`,
  `${ASSETS}/videos/gallery/LC.mp4`,
  `${ASSETS}/videos/gallery/TBT3.mp4`,
  `${ASSETS}/videos/gallery/TBT4.mp4`,
  `${ASSETS}/videos/gallery/TBT5.mp4`,
];