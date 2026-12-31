// Contenu de la page Expérience et des pages de détail : tout se modifie ici.
//
// - L'ordre de la liste ci-dessous est l'ordre d'affichage sur le site.
// - Un champ vide ("" ou []) n'est pas affiché : remplis-le pour faire apparaître le bloc.
// - Un texte à traduire s'écrit { fr: "…", en: "…" }. Remplis toujours les deux langues
//   (npm test signale les oublis).
// - slug : fin de l'adresse de la page (/experience/<slug>). Le changer casse les liens partagés.
// - structureType : "company" (Entreprise) ou "org" (Organisme).
// - Bloc 4 : « challenge » + « solution » pour un poste de développeur,
//   « program » pour un poste de formateur (« Programme et pédagogie »).
// - screenshots : dépose les images dans public/experiences/ puis ajoute
//   { src: "/experiences/mon-image.png", alt: { fr: "…", en: "…" } }.

export const experiences = [
  {
    slug: "siga",
    company: "SIGA",
    structureType: "company",
    title: {
      fr: "Junior Developer & System Engineer",
      en: "Junior Developer & System Engineer",
    },
    summary: {
      fr: "Conception et maintenance de la plateforme olosuite.com",
      en: "Designing and maintaining the olosuite.com platform",
    },
    period: { fr: "2026 — Présent", en: "2026 — Present" },
    location: { fr: "", en: "" },
    contract: { fr: "", en: "" },
    context: {
      fr: "Olo suite est une plateforme SaaS d'intelligence augmentée.",
      en: "Olo suite is a SaaS platform for augmented intelligence.",
    },
    missions: {
      fr: ["Conception de la plateforme olosuite.com", "Maintenance de la plateforme"],
      en: ["Designing the olosuite.com platform", "Maintaining the platform"],
    },
    challenge: { fr: "", en: "" },
    solution: { fr: "", en: "" },
    results: { fr: [], en: [] },
    technologies: [],
    website: "https://olosuite.com/",
    screenshots: [],
    learnings: { fr: [], en: [] },
  },
  {
    slug: "peautau-beton-senegal",
    company: "Peautau Béton Sénégal",
    structureType: "company",
    title: { fr: "Mission freelance", en: "Freelance Mission" },
    summary: {
      fr: "Conception et maintenance d'une plateforme interne de gestion de la production",
      en: "Designing and maintaining an internal production management platform",
    },
    period: { fr: "2026", en: "2026" },
    location: { fr: "", en: "" },
    contract: { fr: "Freelance", en: "Freelance" },
    context: { fr: "", en: "" },
    missions: {
      fr: [
        "Conception d'une plateforme interne de gestion de la production",
        "Maintenance de la plateforme",
      ],
      en: [
        "Designing an internal production management platform",
        "Maintaining the platform",
      ],
    },
    challenge: { fr: "", en: "" },
    solution: { fr: "", en: "" },
    results: { fr: [], en: [] },
    technologies: [],
    website: "",
    screenshots: [],
    learnings: { fr: [], en: [] },
  },
  {
    slug: "itcs-group",
    company: "ITCS Group",
    structureType: "company",
    title: { fr: "Software Engineer", en: "Software Engineer" },
    summary: {
      fr: "Conception et maintenance d'applications web internes, automatisation de processus métier et support technique aux équipes",
      en: "Designing and maintaining internal web applications, automating business processes, and providing technical support to teams",
    },
    period: { fr: "2025 — 2026", en: "2025 — 2026" },
    location: { fr: "", en: "" },
    contract: { fr: "", en: "" },
    context: {
      fr: "Applications web internes, automatisation de processus métier et support technique aux équipes.",
      en: "Internal web applications, business process automation, and technical support for teams.",
    },
    missions: {
      fr: [
        "Conception et réalisation d'une application web mobile-first avec Angular",
        "Mise en place de services d'autorisation et de contrôle d'accès basés sur les rôles utilisateurs",
        "Intégration d'un système de géolocalisation et de création d'adresses",
        "Conception et développement d'un serveur en C#",
        "Création d'une application native avec Kotlin",
      ],
      en: [
        "Designing and building a mobile-first web application with Angular",
        "Setting up authorization services and role-based access control",
        "Integrating a geolocation and address creation system",
        "Designing and developing a server in C#",
        "Creating a native application with Kotlin",
      ],
    },
    challenge: { fr: "", en: "" },
    solution: { fr: "", en: "" },
    results: { fr: [], en: [] },
    technologies: ["Angular", "C#", "Kotlin"],
    website: "",
    screenshots: [],
    learnings: { fr: [], en: [] },
  },
  {
    slug: "simplon-guinee",
    company: "Simplon Guinée",
    structureType: "company",
    title: { fr: "Formateur en développement web", en: "Web Development Trainer" },
    summary: {
      fr: "Formation de nouveaux apprenants aux fondamentaux du développement web et mobile (HTML, CSS, JavaScript, React)",
      en: "Training new learners in web and mobile development fundamentals (HTML, CSS, JavaScript, React)",
    },
    period: { fr: "2025", en: "2025" },
    location: { fr: "", en: "" },
    contract: { fr: "", en: "" },
    context: { fr: "", en: "" },
    missions: {
      fr: ["Formation de nouveaux apprenants aux fondamentaux du développement web et mobile"],
      en: ["Training new learners in web and mobile development fundamentals"],
    },
    program: {
      fr: ["Fondamentaux du web et du mobile : HTML, CSS, JavaScript, React"],
      en: ["Web and mobile fundamentals: HTML, CSS, JavaScript, React"],
    },
    results: { fr: [], en: [] },
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    website: "",
    screenshots: [],
    learnings: { fr: [], en: [] },
  },
  {
    slug: "ansuten",
    company: "ANSUTEN",
    structureType: "org",
    title: { fr: "Formateur en développement web", en: "Web Development Trainer" },
    summary: {
      fr: "Formation des apprenants aux fondamentaux du développement backend",
      en: "Training learners in backend development fundamentals",
    },
    period: { fr: "Octobre 2025", en: "October 2025" },
    location: { fr: "", en: "" },
    contract: { fr: "", en: "" },
    context: {
      fr: "Programme RCUN (ANSUTEN), consacré au renforcement de capacités.",
      en: "RCUN program (ANSUTEN), dedicated to capacity building.",
    },
    missions: {
      fr: [
        "Formation des apprenants aux fondamentaux du développement backend",
        "Formation aux technologies front-end et aux outils professionnels",
        "Encadrement de projets pratiques",
      ],
      en: [
        "Training learners in backend development fundamentals",
        "Training in front-end technologies and professional tools",
        "Supervising hands-on projects",
      ],
    },
    program: {
      fr: [
        "Front-end : JavaScript, React, Tailwind CSS",
        "Back-end : initiation à Node.js et MongoDB",
        "Outils professionnels : GitHub, Postman, Figma, WordPress, Firebase",
        "Projets pratiques favorisant l'autonomie et la mise en œuvre des compétences acquises",
      ],
      en: [
        "Front-end: JavaScript, React, Tailwind CSS",
        "Back-end: introduction to Node.js and MongoDB",
        "Professional tools: GitHub, Postman, Figma, WordPress, Firebase",
        "Hands-on projects encouraging autonomy and the use of newly acquired skills",
      ],
    },
    results: { fr: [], en: [] },
    technologies: [
      "JavaScript", "React", "Tailwind CSS", "Node.js", "MongoDB",
      "GitHub", "Postman", "Figma", "WordPress", "Firebase",
    ],
    website: "",
    screenshots: [],
    learnings: { fr: [], en: [] },
  },
];

export const experiencePath = (experience) => `/experience/${experience.slug}`;
