/* 
   Source unique de vérité du portfolio.
   Tout le contenu (projets, technos, parcours, formation, profil)
   vit ici, en français et en anglais.
    */

export type Locale = "fr" | "en";
export type Texte = Record<Locale, string>;

export type Domaine = "Full-Stack" | "IA" | "GIS" | "Data" | "Mobile";
export type Niveau = "expert" | "advanced" | "intermediate";

export interface Visuel {
  src: string;
  alt: Texte;
  largeur: number;
  hauteur: number;
}

/** Un libellé traduit, ou un nom propre identique dans les deux langues. */
export type Libelle = string | Texte;

/**
 * Schéma de principe : les étapes d'un projet, de gauche à droite.
 * Construit uniquement à partir des descriptions du projet.
 */
export interface EtapeSchema {
  titre: Libelle;
  elements: Libelle[];
}

export interface Projet {
  id: string;
  numero: number; // ordre d'affichage (01, 02...), du plus récent au plus ancien (date de début)
  vedette?: boolean; // mis en avant en tête de l'accueil (projets avec visuels)
  // Position sur l'atlas des projets, en % : x suit le temps (2024 → 2026), y le domaine principal.
  coordonnee?: { x: number; y: number };
  titre: Texte;
  annee: number;
  periode: Texte;
  contexte: Texte; // structure / client
  categorie: Texte;
  domaines: Domaine[];
  stack: string[]; // technos utilisées
  description: Texte;
  probleme: Texte; // 1-2 phrases
  gesteTechnique: Texte; // 1-2 phrases
  resultat: Texte; // 1-2 phrases
  pointsCles: Texte[];
  visuels: Visuel[];
  schema: EtapeSchema[];
  // Champs d'étude de cas : affichés seulement s'ils sont renseignés.
  role?: Texte; // « Mon rôle »
  metriques?: { valeur: string; label: Texte }[]; // résultats chiffrés
  aRefaire?: Texte; // « Ce que je referais autrement »
  fonctionnalites?: Texte[]; // liste détaillée, affichée sur la fiche si renseignée
  lienRepo?: string;
  lienDemo?: string;
}

export interface GroupeTechno {
  categorie: Texte; // ex: "Langages", "Frameworks", "IA & Data", "SIG"
  note?: Texte;
  items: string[];
}

export interface Experience {
  id: string;
  periode: Texte;
  structure: Texte;
  role: Texte;
  description: Texte;
  stack: string[];
  enCours?: boolean;
  personnel?: boolean; // projet personnel : pas une structure, exclu du compte des structures
  projets: string[]; // ids de projets liés
}

export interface Formation {
  id: string;
  periode: Texte;
  titre: Texte;
  institution: Texte;
  type: Texte;
  certificat?: string; // chemin du PDF dans /public
}

/*  Profil  */

export const profil = {
  nom: "O’Nell Luciano Rasamiarison",
  lignesNom: ["O’Nell", "Luciano", "Rasamiarison"],
  initiales: "O.L.R.",
  email: "rasamiarisonluciano@gmail.com",
  github: "https://github.com/ONell-Luciano",
  githubLabel: "github.com/ONell-Luciano",
  cv: "/cv/CV.pdf",
  cvNomFichier: "CV_ONell_Luciano_Rasamiarison.pdf",
  fuseau: "Indian/Antananarivo",
  role: { fr: "Lead Developer", en: "Lead Developer" } as Texte,
  discipline: { fr: "Full-Stack · IA · Data · SIG", en: "Full-Stack · AI · Data · GIS" } as Texte,
  localisation: { fr: "Fianarantsoa, Madagascar", en: "Fianarantsoa, Madagascar" } as Texte,
  coordonnees: "21°27′S · 47°05′E",
  fuseauLabel: "UTC+3",
  // Phrase de positionnement du hero : ce que je fais, concrètement.
  positionnement: {
    fr: "J'assemble web, données et cartographie : applications mobiles hors-ligne, plateformes SIG, pipelines NLP.",
    en: "I bring web, data and mapping together: offline-first mobile apps, GIS platforms, NLP pipelines.",
  } as Texte,
  disponibilite: {
    fr: "Disponible — remote & relocalisation",
    en: "Available — remote & relocation",
  } as Texte,
  accroche: {
    fr: "Je conçois des logiciels pour résoudre de vrais problèmes.",
    en: "I build software that solves real problems.",
  } as Texte,
  statement: {
    fr: "Je développe des logiciels robustes pour répondre aux défis complexes.",
    en: "Engineering robust software for complex real-world challenges.",
  } as Texte,
  description: {
    fr: "Lead developer full-stack, spécialisé dans la création d'applications web modernes, de systèmes intelligents, de solutions orientées données et d'expériences géospatiales interactives.",
    en: "Full-stack lead developer focused on building modern web applications, intelligent systems, data-driven solutions and interactive geospatial experiences.",
  } as Texte,
  // Les *mots* entre astérisques sont composés en italique.
  manifeste: {
    fr: [
      "Je conçois des logiciels pour des problèmes *réels* :",
      "des cartes qui éclairent l’agriculture malgache,",
      "des modèles qui lisent *entre les lignes*,",
      "des plannings qui *s’écrivent seuls*.",
    ],
    en: [
      "I build software for *real* problems:",
      "maps that inform Malagasy agriculture,",
      "models that read *between the lines*,",
      "schedules that *write themselves*.",
    ],
  } as Record<Locale, string[]>,
  anneesExperience: "4+", // conservé, plus affiché : les chiffres visibles sont calculés depuis le parcours
  ambition: {
    fr: "Je conçois et développe des systèmes modernes qui transforment des idées en produits numériques fiables.",
    en: "I design and build modern systems that turn ideas into dependable digital products.",
  } as Texte,
  competences: [
    {
      titre: { fr: "Full-Stack", en: "Full-Stack" },
      texte: { fr: "Applications web ultra-réactives & API robustes", en: "High-performance web apps & robust APIs" },
    },
    {
      titre: { fr: "IA / NLP", en: "AI / NLP" },
      texte: { fr: "Traitement du langage naturel & modèles LLM", en: "Natural language processing & LLM pipelines" },
    },
    {
      titre: { fr: "Data & Analytics", en: "Data & Analytics" },
      texte: { fr: "Analyse décisionnelle & workflows ETL", en: "Decision-support analytics & ETL workflows" },
    },
    {
      titre: { fr: "Systèmes géospatiaux", en: "Geospatial systems" },
      texte: { fr: "Cartographie interactive, GeoJSON & PostGIS", en: "Interactive mapping, GeoJSON & PostGIS" },
    },
  ] as { titre: Texte; texte: Texte }[],
  vision: {
    fr: "Des plateformes géospatiales complexes aux architectures IA scalables.",
    en: "From complex geospatial platforms to scalable AI-driven architectures.",
  } as Texte,
  softSkills: [
    { fr: "Apprentissage continu rapide", en: "Fast continuous learning" },
    { fr: "Curiosité et vision business", en: "Curiosity & business acumen" },
    { fr: "Grande adaptabilité culturelle & technique", en: "High cultural & technical adaptability" },
    { fr: "Communication claire & synthétique", en: "Clear & concise communication" },
    { fr: "Rigueur et gestion du temps", en: "Rigor & time management" },
    { fr: "Esprit d'initiative & autonomie", en: "Proactive initiative & ownership" },
  ] as Texte[],
  langues: {
    fr: "Français (courant) · Anglais (avancé) · Allemand (notions)",
    en: "French (fluent) · English (advanced) · German (basic)",
  } as Texte,
};

export const domaineLabel: Record<Domaine, Texte> = {
  "Full-Stack": { fr: "Full-Stack", en: "Full-Stack" },
  IA: { fr: "IA", en: "AI" },
  GIS: { fr: "SIG", en: "GIS" },
  Data: { fr: "Data", en: "Data" },
  Mobile: { fr: "Mobile", en: "Mobile" },
};

/**
 * Teinte de chaque domaine sur l'atlas (points et légende).
 * Les valeurs vivent dans globals.css (--dom-*) : une par thème, clair et sombre.
 */
export const domainesCouleurs: Record<Domaine, string> = {
  "Full-Stack": "var(--dom-full-stack)", // cobalt (le terracotta reste l'accent neutre du site)
  IA: "var(--dom-ia)", // sauge
  GIS: "var(--dom-gis)", // ocre
  Data: "var(--dom-data)", // ardoise
  Mobile: "var(--dom-mobile)", // aubergine
};

/*  Disciplines  */

export type MotifDiscipline = "neurones" | "donnees" | "pile" | "relief";

export interface Discipline {
  domaine: Domaine;
  competence: { titre: Texte; texte: Texte }; // reprise de profil.competences
  titreLong: Record<Locale, [string, string]>; // titre monumental, sur deux lignes
  fantome: Texte; // mot géant en arrière-plan
  motif: MotifDiscipline;
  technos: string[]; // toujours 4 : aucune discipline n'en montre plus qu'une autre
  projets: string[]; // toujours 3 ids
}

/**
 * Les quatre disciplines, à poids strictement égal :
 * même structure, même nombre de technos (4) et de projets (3),
 * même durée d'affichage dans le carrousel.
 */
export const disciplines: Discipline[] = [
  {
    domaine: "IA",
    competence: profil.competences[1],
    titreLong: { fr: ["Intelligence", "Artificielle"], en: ["Artificial", "Intelligence"] },
    fantome: { fr: "Neurones", en: "Neurons" },
    motif: "neurones",
    technos: ["PyTorch", "BERT & LLM Pipelines", "MindSpore", "LLM"],
    projets: ["nlp", "agrivision", "hotelEco"],
  },
  {
    domaine: "Data",
    competence: profil.competences[2],
    titreLong: { fr: ["Data &", "Analytics"], en: ["Data &", "Analytics"] },
    fantome: { fr: "Signal", en: "Signal" },
    motif: "donnees",
    technos: ["Power BI / DAX", "ETL & Web Scraping", "Python", "SQL / PL-SQL"],
    projets: ["sage100", "data", "stock"],
  },
  {
    domaine: "Full-Stack",
    competence: profil.competences[0],
    titreLong: { fr: ["Ingénierie", "Full-Stack"], en: ["Full-Stack", "Engineering"] },
    fantome: { fr: "Systèmes", en: "Systems" },
    motif: "pile",
    technos: ["React / Next.js", "Node.js / Express", "Spring Boot", "FastAPI"],
    projets: ["routeMada", "construction", "currency"],
  },
  {
    domaine: "GIS",
    competence: profil.competences[3],
    titreLong: { fr: ["Systèmes", "Géospatiaux"], en: ["Geospatial", "Systems"] },
    fantome: { fr: "Territoire", en: "Territory" },
    motif: "relief",
    technos: ["PostgreSQL & PostGIS", "Leaflet.js", "OpenStreetMap API", "GeoJSON"],
    projets: ["agrivision", "webMapping", "cci"],
  },
];

/*  Projets  */

/*
   Les fiches restent volontairement sommaires : elles disent *quoi*,
   jamais *comment* (pas d'architecture, de règles métier, de protocoles
   ni de chiffres internes), pour ne pas exposer les projets à la copie.
*/
export const projets: Projet[] = ([
  {
    id: "maso",
    numero: 2,
    coordonnee: { x: 97, y: 80 },
    vedette: true,
    titre: { fr: "Maso", en: "Maso" },
    annee: 2026,
    periode: { fr: "Depuis oct. 2026 · En cours", en: "Since Oct. 2026 · Ongoing" },
    contexte: {
      fr: "Proposé au MFG et à Madagascar National Parks",
      en: "Proposed to MFG and Madagascar National Parks",
    },
    categorie: { fr: "SIG · Conservation · Mobile hors ligne", en: "GIS · Conservation · Offline mobile" },
    domaines: ["GIS", "Full-Stack", "Mobile", "Data"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "TanStack Query",
      "Leaflet",
      "Recharts",
      "Express 5",
      "Zod",
      "Swagger",
      "Prisma",
      "PostgreSQL / PostGIS",
      "JWT",
      "Flutter",
      "SQLite",
      "Docker",
    ],
    description: {
      fr: "Plateforme de surveillance de la forêt, proposée au Madagascar Fauna and Flora Group (MFG) et à Madagascar National Parks (MNP), qui gèrent la Réserve naturelle intégrale de Betampona et le Parc Ivoloina : chaque observation de terrain, même faite sans réseau, rejoint une carte commune et indique où agir en premier.",
      en: "A forest monitoring platform, proposed to the Madagascar Fauna and Flora Group (MFG) and Madagascar National Parks (MNP), who manage the Betampona Strict Nature Reserve and Parc Ivoloina: every field observation, even one made offline, joins a shared map and shows where to act first.",
    },
    probleme: {
      fr: "Faune, pressions humaines et plantes invasives sont relevées sur le terrain, souvent sans réseau, puis restent éparpillées : difficile de savoir où intervenir en priorité.",
      en: "Wildlife, human pressures and invasive plants are recorded in the field, often with no network, then stay scattered: it is hard to know where to step in first.",
    },
    gesteTechnique: {
      fr: "Une application mobile qui fonctionne hors ligne et une plateforme web cartographique, réunies autour d'une même base géographique, avec une exploitation avancée des données météorologiques.",
      en: "An offline-first mobile app and a web mapping platform, built around a single geographic database, with advanced use of weather data.",
    },
    resultat: {
      fr: "Une vue commune de l'état de la forêt pour les équipes de terrain, les coordinateurs et les chercheurs, avec des priorités d'action expliquées.",
      en: "A shared view of the forest's condition for field teams, coordinators and researchers, with explained action priorities.",
    },
    role: {
      fr: "Initiative personnelle : conception du projet, proposition aux deux organisations, développement full-stack et mobile.",
      en: "Personal initiative: project design, proposal to both organisations, full-stack and mobile development.",
    },
    pointsCles: [
      { fr: "Saisie de terrain hors ligne, synchronisée au retour du réseau", en: "Offline field data entry, synced once back online" },
      { fr: "Carte commune : faune, flore, pressions humaines, invasives", en: "Shared map: wildlife, flora, human pressures, invasives" },
      { fr: "Priorités d'intervention et suivi des foyers d'invasives", en: "Intervention priorities and invasive outbreak tracking" },
      { fr: "Alertes envoyées aux patrouilles", en: "Alerts sent to patrols" },
      { fr: "Traitement avancé des données météorologiques", en: "Advanced weather data processing" },
      { fr: "Validation des données et protection des espèces sensibles", en: "Data validation and protection of sensitive species" },
      { fr: "Interface en malgache, français et anglais", en: "Interface in Malagasy, French and English" },
    ],
    visuels: [
      {
        src: "/projets/MASO/login_page.png",
        alt: {
          fr: "Page de connexion de Maso, « l'œil sur la forêt »",
          en: "Maso sign-in page, “an eye on the forest”",
        },
        largeur: 1100,
        hauteur: 562,
      },
      {
        src: "/projets/MASO/Dashboard.png",
        alt: {
          fr: "Tableau de bord de surveillance de la forêt, avec filtres et carte de Betampona et Ivoloina",
          en: "Forest monitoring dashboard, with filters and a map of Betampona and Ivoloina",
        },
        largeur: 1100,
        hauteur: 562,
      },
      {
        src: "/projets/MASO/profile.png",
        alt: {
          fr: "Page de profil et préférences de l'utilisateur",
          en: "User profile and preferences page",
        },
        largeur: 1100,
        hauteur: 562,
      },
    ],
    schema: [
      { titre: { fr: "Observer", en: "Observe" }, elements: [{ fr: "Terrain, même hors ligne", en: "Field, even offline" }] },
      { titre: { fr: "Valider", en: "Validate" }, elements: [{ fr: "Données vérifiées", en: "Verified data" }] },
      { titre: { fr: "Cartographier", en: "Map" }, elements: [{ fr: "Carte commune", en: "Shared map" }, { fr: "Météo", en: "Weather" }] },
      { titre: { fr: "Agir", en: "Act" }, elements: [{ fr: "Priorités · alertes", en: "Priorities · alerts" }] },
    ],
  },
  {
    id: "agrivision",
    numero: 3,
    coordonnee: { x: 96, y: 72 },
    vedette: true,
    titre: { fr: "AgriVision", en: "AgriVision" },
    annee: 2026,
    periode: { fr: "Depuis oct. 2026 · En cours", en: "Since Oct. 2026 · Ongoing" },
    contexte: { fr: "TANJAKAI Madagascar", en: "TANJAKAI Madagascar" },
    categorie: { fr: "SIG · IA · Biosécurité agricole", en: "GIS · AI · Agricultural biosecurity" },
    domaines: ["GIS", "IA", "Full-Stack", "Mobile"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "TanStack Query",
      "Zustand",
      "Leaflet",
      "Recharts",
      "Framer Motion",
      "Express 5",
      "Zod",
      "Swagger",
      "Prisma",
      "PostgreSQL / PostGIS",
      "JWT",
      "Computer vision",
      "Flutter",
      "SQLite",
    ],
    description: {
      fr: "Plateforme de biosécurité agricole pour Madagascar : détection précoce et suivi des maladies des cultures, du terrain jusqu'à l'aide à la décision.",
      en: "An agricultural biosecurity platform for Madagascar: early detection and monitoring of crop diseases, from the field to decision support.",
    },
    probleme: {
      fr: "Le réseau agricole malgache manque d'un outil unique pour repérer, suivre et traiter les maladies des cultures.",
      en: "Madagascar's agricultural network lacks a single tool to spot, track and treat crop diseases.",
    },
    gesteTechnique: {
      fr: "Une plateforme web et mobile qui associe intelligence artificielle, cartographie et exploitation avancée des données météorologiques.",
      en: "A web and mobile platform combining artificial intelligence, mapping and advanced use of weather data.",
    },
    resultat: {
      fr: "Un outil de surveillance des cultures pensé aussi bien pour les techniciens de terrain que pour les décideurs.",
      en: "A crop surveillance tool designed for field technicians and decision-makers alike.",
    },
    role: {
      fr: "Développement full-stack, application mobile et modèles d'IA.",
      en: "Full-stack development, mobile app and AI models.",
    },
    pointsCles: [
      { fr: "Diagnostic des cultures assisté par IA", en: "AI-assisted crop diagnosis" },
      { fr: "Cartographie des risques", en: "Risk mapping" },
      { fr: "Traitement avancé des données météorologiques", en: "Advanced weather data processing" },
      { fr: "Tableau de bord d'aide à la décision", en: "Decision-support dashboard" },
      { fr: "Accès sécurisé par rôles", en: "Secure role-based access" },
    ],
    visuels: [
      {
        src: "/projets/agrivision/agrivision0.png",
        alt: {
          fr: "Page d'accueil d'AgriVision, avec un aperçu illustratif du tableau de bord national",
          en: "AgriVision home page, with an illustrative preview of the national dashboard",
        },
        largeur: 1100,
        hauteur: 507,
      },
      {
        src: "/projets/agrivision/agrivision1.png",
        alt: {
          fr: "Fonctionnement en trois temps : observer, analyser, agir",
          en: "How it works in three steps: observe, analyse, act",
        },
        largeur: 1100,
        hauteur: 504,
      },
      {
        src: "/projets/agrivision/agrivision2.png",
        alt: {
          fr: "Accès à l'espace sécurisé de la plateforme",
          en: "Access to the platform's secure area",
        },
        largeur: 1100,
        hauteur: 514,
      },
    ],
    schema: [
      { titre: { fr: "Observer", en: "Observe" }, elements: [{ fr: "Terrain", en: "Field" }] },
      { titre: { fr: "Analyser", en: "Analyse" }, elements: [{ fr: "IA", en: "AI" }, { fr: "Météo", en: "Weather" }] },
      { titre: { fr: "Cartographier", en: "Map" }, elements: [{ fr: "Carte des risques", en: "Risk map" }] },
      { titre: { fr: "Agir", en: "Act" }, elements: [{ fr: "Aide à la décision", en: "Decision support" }] },
    ],
  },
  {
    id: "routeMada",
    numero: 4,
    coordonnee: { x: 93, y: 55 },
    vedette: true,
    titre: { fr: "RouteMada Live", en: "RouteMada Live" },
    annee: 2026,
    periode: { fr: "Sept. 2026 – Oct. 2026", en: "Sep. 2026 – Oct. 2026" },
    contexte: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    categorie: { fr: "Full-Stack · Temps réel · Java", en: "Full-Stack · Real-time · Java" },
    domaines: ["Full-Stack"],
    stack: ["Java 25", "Jakarta Servlet 6", "JAX-WS", "JAXB", "Maven", "Jetty 12 / Tomcat 10", "Tailwind CSS", "JavaScript", "Leaflet"],
    description: {
      fr: "Plateforme de réservation de taxis-brousse à Madagascar, où plusieurs canaux de vente partagent les mêmes places en temps réel.",
      en: "A taxi-brousse booking platform for Madagascar, where several sales channels share the same seats in real time.",
    },
    probleme: {
      fr: "Plusieurs canaux vendent les mêmes places au même moment : aucune ne doit être vendue deux fois.",
      en: "Several channels sell the same seats at the same time: none may be sold twice.",
    },
    gesteTechnique: {
      fr: "Une application Java sans framework qui synchronise ses canaux de vente en temps réel.",
      en: "A framework-free Java application that keeps its sales channels in sync in real time.",
    },
    resultat: {
      fr: "Des réservations cohérentes, visibles instantanément sur tous les canaux.",
      en: "Consistent bookings, instantly visible on every channel.",
    },
    pointsCles: [
      { fr: "Synchronisation temps réel entre canaux de vente", en: "Real-time sync across sales channels" },
      { fr: "Réservation, paiement simulé et billet électronique", en: "Booking, simulated payment and e-ticket" },
      { fr: "Suivi du trajet sur carte", en: "Trip tracking on a map" },
      { fr: "Espace de gestion pour les agences", en: "Back office for agencies" },
    ],
    visuels: [
      {
        src: "/projets/route-mada/route-mada0.png",
        alt: { fr: "Accueil : recherche de trajets en taxi-brousse", en: "Home page: taxi-brousse trip search" },
        largeur: 1100,
        hauteur: 546,
      },
      {
        src: "/projets/route-mada/route-mada2.png",
        alt: {
          fr: "Plan des sièges en temps réel, synchronisé avec le guichet",
          en: "Real-time seat map, synced with the ticket office",
        },
        largeur: 1009,
        hauteur: 570,
      },
      {
        src: "/projets/route-mada/route-mada1.png",
        alt: { fr: "Résultats de recherche avec filtres et tri", en: "Search results with filters and sorting" },
        largeur: 1034,
        hauteur: 630,
      },
      {
        src: "/projets/route-mada/route-mada3.png",
        alt: { fr: "Récapitulatif de la réservation et coordonnées du passager", en: "Booking summary and passenger details" },
        largeur: 1010,
        hauteur: 630,
      },
      {
        src: "/projets/route-mada/route-mada4.png",
        alt: { fr: "Validation du paiement MVola simulé", en: "Simulated MVola payment confirmation" },
        largeur: 385,
        hauteur: 444,
      },
      {
        src: "/projets/route-mada/route-mada5.png",
        alt: { fr: "Billet électronique confirmé avec QR code", en: "Confirmed e-ticket with QR code" },
        largeur: 1010,
        hauteur: 630,
      },
      {
        src: "/projets/route-mada/route-mada00.png",
        alt: {
          fr: "Suivi GPS du véhicule sur une carte OpenStreetMap",
          en: "Vehicle GPS tracking on an OpenStreetMap map",
        },
        largeur: 1100,
        hauteur: 555,
      },
    ],
    schema: [
      { titre: { fr: "Canaux de vente", en: "Sales channels" }, elements: [{ fr: "Web · agences · partenaires", en: "Web · agencies · partners" }] },
      { titre: { fr: "Plateforme Java", en: "Java platform" }, elements: [{ fr: "Synchronisation temps réel", en: "Real-time sync" }] },
      { titre: { fr: "Voyageur", en: "Traveller" }, elements: [{ fr: "Billet électronique", en: "E-ticket" }] },
    ],
  },
  {
    id: "webMapping",
    numero: 5,
    coordonnee: { x: 83, y: 72 },
    vedette: true,
    titre: { fr: "Cartographie web & plateforme météo", en: "Web Mapping & Weather Platform" },
    annee: 2026,
    periode: { fr: "Depuis mai 2026 · En cours", en: "Since May 2026 · Ongoing" },
    contexte: { fr: "BIONEXX · Fianarantsoa", en: "BIONEXX · Fianarantsoa" },
    categorie: { fr: "SIG · Data · IA · Agriculture", en: "GIS · Data · AI · Agriculture" },
    domaines: ["GIS", "Data", "IA"],
    stack: ["Next.js", "React", "Leaflet.js", "PostGIS", "OpenStreetMap", "OpenWeatherMap", "OpenRouteService", "LLM"],
    description: {
      fr: "Carte interactive et centre météo de Madagascar au service des activités multi-filières de Bionexx, avec des fonctionnalités avancées d'aide à la décision qui croisent les aires protégées de Madagascar, son hydrographie et des données météorologiques complètes, et un assistant IA conversationnel.",
      en: "An interactive map and weather center for Madagascar supporting Bionexx's multi-sector operations, with advanced decision-support features that combine Madagascar's protected areas, its hydrography and comprehensive weather data, plus a conversational AI assistant.",
    },
    probleme: {
      fr: "Des données agricoles multi-filières à rendre lisibles, et un besoin de suivi météo adapté à Madagascar.",
      en: "Multi-sector agricultural data to make legible, and a need for weather monitoring suited to Madagascar.",
    },
    gesteTechnique: {
      fr: "Une cartographie web multi-couches où aires protégées, hydrographie et données météorologiques sont combinées pour éclairer les décisions, avec une heatmap des activités des filières développée de zéro, dans une même application que l'on peut interroger en langage naturel.",
      en: "Multi-layer web mapping where protected areas, hydrography and weather data are combined to inform decisions, with a from-scratch heatmap of sector activities, in a single application that can be queried in natural language.",
    },
    resultat: {
      fr: "Un outil d'aide à la décision pour les activités de Bionexx, appuyé sur des données environnementales et météorologiques croisées.",
      en: "A decision-support tool for Bionexx's operations, built on combined environmental and weather data.",
    },
    pointsCles: [
      { fr: "Cartographie interactive multi-couches", en: "Interactive multi-layer mapping" },
      {
        fr: "Aide à la décision avancée : aires protégées, hydrographie et météo combinées",
        en: "Advanced decision support: protected areas, hydrography and weather combined",
      },
      { fr: "Aires protégées et hydrographie de Madagascar", en: "Madagascar's protected areas and hydrography" },
      { fr: "Données des établissements d'éducation de Madagascar", en: "Data on Madagascar's educational institutions" },
      {
        fr: "Heatmap des activités des filières de Bionexx, développée de zéro",
        en: "Heatmap of Bionexx's sector activities, built from scratch",
      },
      { fr: "Centre météo complet pour l'agriculture", en: "Comprehensive weather center for agriculture" },
      { fr: "Assistant IA conversationnel intégré à la plateforme", en: "Conversational AI assistant built into the platform" },
    ],
    visuels: [
      {
        src: "/projets/web-mapping/map/Carte0.png",
        alt: { fr: "Interface de cartographie web interactive", en: "Interactive web mapping interface" },
        largeur: 1100,
        hauteur: 545,
      },
      {
        src: "/projets/web-mapping/meteo/meteo0.png",
        alt: { fr: "Interface du centre météo avancé", en: "Advanced weather center interface" },
        largeur: 1100,
        hauteur: 546,
      },
      {
        src: "/projets/web-mapping/meteo/meteo1.png",
        alt: { fr: "Visualisation des données météo", en: "Weather data visualization interface" },
        largeur: 1100,
        hauteur: 551,
      },
    ],
    schema: [
      {
        titre: { fr: "Sources", en: "Sources" },
        elements: [
          { fr: "Données agricoles · météo", en: "Agricultural · weather data" },
          { fr: "Aires protégées · hydrographie", en: "Protected areas · hydrography" },
          { fr: "Établissements d'éducation", en: "Educational institutions" },
        ],
      },
      {
        titre: { fr: "Application web", en: "Web app" },
        elements: [
          { fr: "Carte · centre météo", en: "Map · weather center" },
          { fr: "Assistant IA", en: "AI assistant" },
        ],
      },
      { titre: { fr: "Usage", en: "Use" }, elements: [{ fr: "Aide à la décision", en: "Decision support" }] },
    ],
  },
  {
    id: "construction",
    numero: 7,
    coordonnee: { x: 64, y: 55 },
    vedette: true,
    titre: { fr: "Système de planification de chantier", en: "Construction Planning System" },
    annee: 2025,
    periode: { fr: "Sept. 2025 – Déc. 2025", en: "Sep. 2025 – Dec. 2025" },
    contexte: { fr: "TITAN Construction · Fianarantsoa", en: "TITAN Construction · Fianarantsoa" },
    categorie: { fr: "Full-Stack · Optimisation", en: "Full-Stack · Optimization" },
    domaines: ["Full-Stack", "Data"],
    stack: ["FastAPI", "Python", "React", "PostgreSQL", "Scheduling"],
    description: {
      fr: "Générateur automatique de plannings de chantier, avec visualisation des tâches.",
      en: "An automatic construction schedule generator, with task visualization.",
    },
    probleme: {
      fr: "Planifier un chantier à la main prend du temps et s'adapte mal aux changements.",
      en: "Planning a construction site by hand is slow and copes poorly with change.",
    },
    gesteTechnique: {
      fr: "Une API Python et un tableau de bord React avec vue Gantt.",
      en: "A Python API and a React dashboard with a Gantt view.",
    },
    resultat: {
      fr: "Des plannings générés automatiquement et suivis visuellement.",
      en: "Schedules generated automatically and tracked visually.",
    },
    pointsCles: [
      { fr: "Génération automatique de plannings", en: "Automatic schedule generation" },
      { fr: "Vue Gantt interactive", en: "Interactive Gantt view" },
      { fr: "Suivi des tâches", en: "Task tracking" },
    ],
    visuels: [
      {
        src: "/projets/titan/Titan0.png",
        alt: { fr: "Tableau de bord de planification de chantier", en: "Construction planning dashboard" },
        largeur: 781,
        hauteur: 404,
      },
      {
        src: "/projets/titan/Titan1.png",
        alt: { fr: "Vue Gantt du planning de chantier", en: "Construction schedule Gantt view" },
        largeur: 788,
        hauteur: 332,
      },
      {
        src: "/projets/titan/Titan2.png",
        alt: { fr: "Vue par section du planning", en: "Construction planning section view" },
        largeur: 785,
        hauteur: 297,
      },
    ],
    schema: [
      { titre: { fr: "Entrée", en: "Input" }, elements: [{ fr: "Tâches du chantier", en: "Site tasks" }] },
      { titre: { fr: "Planification", en: "Planning" }, elements: [{ fr: "Génération automatique", en: "Automatic generation" }] },
      { titre: { fr: "Restitution", en: "Output" }, elements: [{ fr: "Vue Gantt", en: "Gantt view" }] },
    ],
  },
  {
    id: "nlp",
    numero: 8,
    coordonnee: { x: 53, y: 20 },
    vedette: true,
    titre: { fr: "NLP augmenté par LLM", en: "Enhanced NLP with LLM" },
    annee: 2025,
    periode: { fr: "Juin 2025 – Déc. 2025", en: "Jun. 2025 – Dec. 2025" },
    contexte: { fr: "IDEA Academy · En ligne", en: "IDEA Academy · Online" },
    categorie: { fr: "IA · NLP", en: "AI · NLP" },
    domaines: ["IA", "Data"],
    stack: ["Python", "BERT", "LLMs", "NLP", "Dashboarding"],
    description: {
      fr: "Analyse automatique des retours étudiants par NLP et LLM, avec un tableau de bord.",
      en: "Automated analysis of student feedback using NLP and LLMs, with a dashboard.",
    },
    probleme: {
      fr: "Les retours étudiants en texte libre sont trop nombreux pour être lus un à un.",
      en: "Free-text student feedback is too abundant to read one by one.",
    },
    gesteTechnique: {
      fr: "Une approche hybride mêlant modèles de langage classiques et LLM.",
      en: "A hybrid approach mixing classical language models and LLMs.",
    },
    resultat: {
      fr: "Des retours transformés en indicateurs exploitables.",
      en: "Feedback turned into actionable indicators.",
    },
    pointsCles: [
      { fr: "Analyse de sentiments", en: "Sentiment analysis" },
      { fr: "Extraction de thématiques", en: "Topic extraction" },
      { fr: "Tableau de bord de restitution", en: "Reporting dashboard" },
    ],
    visuels: [
      {
        src: "/projets/nlp-llm/nlp0.png",
        alt: { fr: "Interface d'analyse NLP et LLM", en: "NLP and LLM analysis interface" },
        largeur: 927,
        hauteur: 420,
      },
      {
        src: "/projets/nlp-llm/nlp1.png",
        alt: { fr: "Résultats de l'analyse de sentiments", en: "Sentiment analysis results" },
        largeur: 925,
        hauteur: 459,
      },
      {
        src: "/projets/nlp-llm/nlp2.png",
        alt: { fr: "Dashboard de visualisation des données NLP", en: "NLP data visualization dashboard" },
        largeur: 923,
        hauteur: 448,
      },
    ],
    schema: [
      { titre: { fr: "Entrée", en: "Input" }, elements: [{ fr: "Retours étudiants", en: "Student feedback" }] },
      { titre: { fr: "Analyse", en: "Analysis" }, elements: ["NLP · LLM"] },
      { titre: { fr: "Restitution", en: "Output" }, elements: [{ fr: "Tableau de bord", en: "Dashboard" }] },
    ],
  },
  {
    id: "hotelEco",
    numero: 1,
    vedette: true,
    coordonnee: { x: 97, y: 46 },
    titre: { fr: "HotelEco 3D", en: "HotelEco 3D" },
    annee: 2026,
    periode: { fr: "Depuis nov. 2026 · En cours", en: "Since Nov. 2026 · Ongoing" },
    contexte: { fr: "Projet personnel", en: "Personal project" },
    categorie: { fr: "Full-Stack · 3D · IA · Gestion hôtelière", en: "Full-Stack · 3D · AI · Hotel management" },
    domaines: ["Full-Stack", "IA", "Data"],
    stack: [
      "React 19",
      "TypeScript",
      "Three.js",
      "Zustand",
      "React Router",
      "Recharts",
      "LLM",
      "Vite",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Zod",
      "Vitest",
      "Playwright",
    ],
    description: {
      fr: "Application de gestion hôtelière construite autour d'une maquette 3D interactive de l'établissement, avec suivi énergétique, bilan économique par chambre et un assistant IA.",
      en: "A hotel management application built around an interactive 3D model of the property, with energy monitoring, per-room economics and an AI assistant.",
    },
    probleme: {
      fr: "Exploitation, énergie et rentabilité d'un hôtel sont suivies dans des outils séparés, sans vue d'ensemble du bâtiment.",
      en: "A hotel's operations, energy and profitability are tracked in separate tools, with no overall view of the building.",
    },
    gesteTechnique: {
      fr: "Une application web full-stack dont l'interface principale est une maquette 3D de l'hôtel, générée à partir de ses données. Un assistant IA met ces données en mots : il ne décide rien et ne modifie rien.",
      en: "A full-stack web application whose main interface is a 3D model of the hotel, generated from its data. An AI assistant puts that data into words: it decides nothing and changes nothing.",
    },
    resultat: {
      fr: "Un seul outil pour piloter l'hôtel, où chaque valeur affichée indique si elle est mesurée, estimée ou simulée.",
      en: "A single tool to run the hotel, where every displayed value states whether it is measured, estimated or simulated.",
    },
    role: {
      fr: "Conception et développement full-stack, de la 3D à l'API, intégration de l'IA comprise.",
      en: "Full-stack design and development, from the 3D layer to the API, AI integration included.",
    },
    pointsCles: [
      { fr: "Maquette 3D interactive de l'hôtel", en: "Interactive 3D model of the hotel" },
      { fr: "Réservations, facturation, ménage et maintenance", en: "Bookings, invoicing, housekeeping and maintenance" },
      { fr: "Suivi énergétique et prévisions", en: "Energy monitoring and forecasts" },
      { fr: "Bilan économique par chambre", en: "Per-room economics" },
      { fr: "Point du jour rédigé par l'IA : priorités de la réception", en: "AI-written daily briefing: front-desk priorities" },
      { fr: "Analyse énergétique expliquée par l'IA", en: "AI-explained energy analysis" },
      { fr: "IA encadrée : aucune donnée personnelle transmise, usage limité", en: "Guarded AI: no personal data shared, usage capped" },
      { fr: "Multi-établissements et accès par rôles", en: "Multi-property, role-based access" },
    ],
    visuels: [
      {
        src: "/projets/Hotel3D/Hotel3D_0.png",
        alt: {
          fr: "Page d'accueil de HotelEco 3D avec formulaire de connexion",
          en: "HotelEco 3D landing page with sign-in form",
        },
        largeur: 1100,
        hauteur: 514,
      },
      {
        src: "/projets/Hotel3D/Hotel3D.png",
        alt: {
          fr: "Vue 3D et exploitation de l'hôtel avec indicateurs de synthèse",
          en: "3D view and operations of the hotel with summary indicators",
        },
        largeur: 1100,
        hauteur: 564,
      },
    ],
    schema: [
      { titre: { fr: "Données", en: "Data" }, elements: [{ fr: "Plan de l'hôtel", en: "Hotel layout" }] },
      { titre: { fr: "Maquette 3D", en: "3D model" }, elements: [{ fr: "Vue interactive", en: "Interactive view" }] },
      {
        titre: { fr: "Exploitation", en: "Operations" },
        elements: [{ fr: "Réservations · ménage · maintenance", en: "Bookings · housekeeping · maintenance" }],
      },
      {
        titre: { fr: "Pilotage", en: "Steering" },
        elements: [
          { fr: "Énergie · rentabilité", en: "Energy · profitability" },
          { fr: "Synthèses IA", en: "AI summaries" },
        ],
      },
    ],
  },
  {
    id: "currency",
    numero: 10,
    coordonnee: { x: 40, y: 59 },
    titre: { fr: "Currency Track", en: "Currency Track" },
    annee: 2025,
    periode: { fr: "Mai 2025 – Juin 2025", en: "May 2025 – Jun. 2025" },
    contexte: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    categorie: { fr: "Application web", en: "Web Application" },
    domaines: ["Full-Stack"],
    stack: ["Next.js", "TypeScript", "NextAuth", "Prisma", "PostgreSQL", "Recharts"],
    description: {
      fr: "Application web de suivi des devises, avec alertes et graphiques.",
      en: "A currency tracking web application, with alerts and charts.",
    },
    probleme: {
      fr: "Suivre les devises demande des données à jour et des alertes au bon moment.",
      en: "Tracking currencies requires up-to-date data and timely alerts.",
    },
    gesteTechnique: {
      fr: "Une application Next.js avec authentification et base de données.",
      en: "A Next.js application with authentication and a database.",
    },
    resultat: {
      fr: "Un suivi des devises personnalisé et sécurisé.",
      en: "Personalised, secure currency tracking.",
    },
    pointsCles: [
      { fr: "Graphiques de suivi des devises", en: "Currency tracking charts" },
      { fr: "Alertes personnalisées", en: "Custom alerts" },
      { fr: "Accès sécurisé", en: "Secure access" },
    ],
    visuels: [],
    schema: [
      { titre: { fr: "Utilisateur", en: "User" }, elements: [{ fr: "Connexion", en: "Sign-in" }] },
      { titre: { fr: "Application", en: "Application" }, elements: [{ fr: "Graphiques · alertes", en: "Charts · alerts" }] },
      { titre: { fr: "Données", en: "Data" }, elements: [{ fr: "Base de données", en: "Database" }] },
    ],
  },
  {
    id: "stock",
    numero: 6,
    coordonnee: { x: 78, y: 37 },
    titre: { fr: "Gestion de stock intelligente", en: "Intelligent Stock Management" },
    annee: 2026,
    periode: { fr: "Avr. 2026 – Mai 2026", en: "Apr. 2026 – May 2026" },
    contexte: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    categorie: { fr: "Optimisation · Aide à la décision", en: "Optimization · Decision Support" },
    domaines: ["Data"],
    stack: ["Python", "Streamlit", "Wilson model", "EOQ", "Data Analysis"],
    description: {
      fr: "Outil d'aide à la décision pour optimiser le réapprovisionnement des stocks.",
      en: "A decision-support tool for optimizing stock replenishment.",
    },
    probleme: {
      fr: "Commander trop coûte en stockage, commander trop peu coûte en ruptures.",
      en: "Ordering too much costs storage, ordering too little costs stock-outs.",
    },
    gesteTechnique: {
      fr: "Un modèle d'optimisation des commandes dans une interface interactive.",
      en: "An order optimization model inside an interactive interface.",
    },
    resultat: {
      fr: "Des indicateurs clairs pour décider quand et combien commander.",
      en: "Clear indicators for deciding when and how much to order.",
    },
    pointsCles: [
      { fr: "Quantité économique de commande", en: "Economic order quantity" },
      { fr: "Indicateurs de stock", en: "Stock indicators" },
      { fr: "Interface interactive", en: "Interactive interface" },
    ],
    visuels: [],
    schema: [
      { titre: { fr: "Entrée", en: "Input" }, elements: [{ fr: "Données de stock", en: "Stock data" }] },
      { titre: { fr: "Modèle", en: "Model" }, elements: ["EOQ"] },
      { titre: { fr: "Restitution", en: "Output" }, elements: [{ fr: "Indicateurs", en: "Indicators" }] },
    ],
  },
  {
    id: "transaction",
    numero: 11,
    coordonnee: { x: 30, y: 54 },
    titre: { fr: "Plateforme web de transactions en ligne", en: "Online Transaction Web Platform" },
    annee: 2025,
    periode: { fr: "Avr. 2025 – Mai 2025", en: "Apr. 2025 – May 2025" },
    contexte: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    categorie: { fr: "Full-Stack · REST Backend · Spring Boot", en: "Full-Stack · REST Backend · Spring Boot" },
    domaines: ["Full-Stack"],
    stack: ["Spring Boot", "Java", "REST API", "PostgreSQL", "Spring Security", "JPA / Hibernate"],
    description: {
      fr: "Plateforme web de transactions en ligne : utilisateurs, comptes et opérations financières.",
      en: "An online transaction web platform: users, accounts and financial operations.",
    },
    probleme: {
      fr: "Des opérations financières qui doivent rester cohérentes et sécurisées.",
      en: "Financial operations that must remain consistent and secure.",
    },
    gesteTechnique: {
      fr: "Un backend REST Spring Boot sécurisé.",
      en: "A secure Spring Boot REST backend.",
    },
    resultat: {
      fr: "Une plateforme transactionnelle fiable.",
      en: "A reliable transactional platform.",
    },
    pointsCles: [
      { fr: "API REST", en: "REST API" },
      { fr: "Sécurité et validation des données", en: "Security and data validation" },
      { fr: "Cohérence transactionnelle", en: "Transactional consistency" },
    ],
    visuels: [],
    schema: [
      { titre: { fr: "Client", en: "Client" }, elements: [{ fr: "Requêtes", en: "Requests" }] },
      { titre: { fr: "Backend", en: "Backend" }, elements: ["Spring Boot"] },
      { titre: { fr: "Données", en: "Data" }, elements: [{ fr: "Base de données", en: "Database" }] },
    ],
  },
  {
    id: "sage100",
    numero: 12,
    coordonnee: { x: 27, y: 40 },
    vedette: true,
    titre: { fr: "SagePilot · Sage 100", en: "SagePilot · Sage 100" },
    annee: 2025,
    periode: { fr: "Depuis mars 2025 · En cours", en: "Since Mar. 2025 · Ongoing" },
    contexte: { fr: "Projet personnel", en: "Personal project" },
    categorie: {
      fr: "Data · Administration BDD · Reporting",
      en: "Data · Database administration · Reporting",
    },
    domaines: ["Data", "Full-Stack"],
    stack: [
      "PHP 8.3",
      "SQL Server 2022",
      "T-SQL",
      "Chart.js",
      "Dompdf",
      "PHPMailer",
      "PHPUnit",
      "PHPStan",
      "Docker",
      "Power BI",
    ],
    description: {
      fr: "Application d'administration, de supervision et de reporting d'une base de gestion commerciale de type Sage 100 sur SQL Server, des sauvegardes jusqu'au rapport mensuel du directeur financier.",
      en: "An administration, monitoring and reporting application for a Sage 100-style sales management database on SQL Server, from backups to the CFO's monthly report.",
    },
    probleme: {
      fr: "Une base de gestion commerciale doit rester sauvegardée, saine et sécurisée, tout en donnant chaque mois des chiffres fiables à la direction.",
      en: "A sales management database must stay backed up, healthy and secure, while giving management reliable figures every month.",
    },
    gesteTechnique: {
      fr: "Une application PHP orientée objet qui ne passe que par des procédures stockées T-SQL, avec des droits SQL réduits au strict minimum.",
      en: "An object-oriented PHP application that goes only through T-SQL stored procedures, with SQL permissions kept to the bare minimum.",
    },
    resultat: {
      fr: "Un seul outil pour l'administrateur et le contrôle de gestion : restauration testée, tableaux de bord vivants, rapport CFO envoyé tout seul.",
      en: "A single tool for the administrator and financial control: tested restores, live dashboards, a CFO report that sends itself.",
    },
    role: {
      fr: "Conception et développement complets : schéma de démonstration, couche T-SQL, application, sécurité et documentation.",
      en: "End-to-end design and development: demo schema, T-SQL layer, application, security and documentation.",
    },
    metriques: [
      { valeur: "3,6 s", label: { fr: "Temps de restauration mesuré", en: "Measured restore time" } },
      { valeur: "−98 %", label: { fr: "Lectures après optimisation", en: "Reads after optimisation" } },
      { valeur: "76", label: { fr: "Procédures stockées", en: "Stored procedures" } },
      { valeur: "53", label: { fr: "Tests automatisés", en: "Automated tests" } },
    ],
    pointsCles: [
      { fr: "Sauvegardes vérifiées et restauration testée", en: "Verified backups and tested restores" },
      { fr: "Santé de la base : index, volumétrie, requêtes coûteuses", en: "Database health: indexes, size, costly queries" },
      { fr: "Tableau de bord N / N-1, analyse ABC, formule de Wilson", en: "Year-on-year dashboard, ABC analysis, Wilson formula" },
      { fr: "Rapport CFO mensuel en PDF, envoyé par e-mail", en: "Monthly CFO report as PDF, sent by email" },
      { fr: "Accès par rôles et audit des modifications", en: "Role-based access and change auditing" },
      { fr: "Helpdesk multi-sites et wiki des procédures", en: "Multi-site helpdesk and procedures wiki" },
    ],
    visuels: [
      {
        src: "/projets/Sage100/sage100-tableau-de-bord.png",
        alt: {
          fr: "Tableau de bord décisionnel : chiffre d'affaires, marge et stock comparés à l'année précédente",
          en: "Decision dashboard: revenue, margin and stock compared with the previous year",
        },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-connexion.png",
        alt: { fr: "Page de connexion de SagePilot", en: "SagePilot sign-in page" },
        largeur: 1100,
        hauteur: 494,
      },
      {
        src: "/projets/Sage100/sage100-analyse-abc.png",
        alt: {
          fr: "Analyse ABC : courbe de Pareto et classement des articles par chiffre d'affaires",
          en: "ABC analysis: Pareto curve and products ranked by revenue",
        },
        largeur: 1100,
        hauteur: 569,
      },
      {
        src: "/projets/Sage100/sage100-rotation-wilson.png",
        alt: {
          fr: "Rotation du stock et quantité économique de commande (Wilson)",
          en: "Stock turnover and economic order quantity (Wilson)",
        },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-stock.png",
        alt: { fr: "État du stock par dépôt, avec alertes de réapprovisionnement", en: "Stock by warehouse, with reorder alerts" },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-fournisseurs.png",
        alt: { fr: "Délais fournisseurs : promis contre réels", en: "Supplier lead times: promised versus actual" },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-articles.png",
        alt: { fr: "Catalogue des articles", en: "Product catalogue" },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-editions-cfo.png",
        alt: {
          fr: "Éditions CFO : rapports mensuels générés et envoyés automatiquement",
          en: "CFO reports: monthly reports generated and sent automatically",
        },
        largeur: 1100,
        hauteur: 564,
      },
      {
        src: "/projets/Sage100/sage100-helpdesk.png",
        alt: { fr: "Helpdesk multi-sites et indicateurs de résolution", en: "Multi-site helpdesk and resolution metrics" },
        largeur: 1100,
        hauteur: 564,
      },
    ],
    schema: [
      { titre: { fr: "Base", en: "Database" }, elements: ["SQL Server", { fr: "Schéma Sage 100", en: "Sage 100 schema" }] },
      { titre: { fr: "Couche T-SQL", en: "T-SQL layer" }, elements: [{ fr: "Procédures · vues · triggers", en: "Procedures · views · triggers" }] },
      { titre: "Application", elements: ["PHP 8"] },
      {
        titre: { fr: "Restitution", en: "Output" },
        elements: [
          { fr: "Tableaux de bord", en: "Dashboards" },
          { fr: "Rapport CFO", en: "CFO report" },
        ],
      },
    ],
  },
  {
    id: "cci",
    numero: 13,
    coordonnee: { x: 13, y: 72 },
    titre: { fr: "Application SIG de la CCI", en: "CCI GIS Application" },
    annee: 2024,
    periode: { fr: "Sept. 2024 – Nov. 2024", en: "Sep. 2024 – Nov. 2024" },
    contexte: {
      fr: "Chambre de Commerce et d'Industrie · Fianarantsoa",
      en: "Chamber of Commerce and Industry · Fianarantsoa",
    },
    categorie: { fr: "SIG · Web Mapping · Aide à la décision", en: "GIS · Web Mapping · Decision support" },
    domaines: ["GIS", "Full-Stack", "Data"],
    stack: ["Node.js", "PostgreSQL", "PostGIS", "Leaflet.js", "GeoJSON"],
    description: {
      fr: "Amélioration d'une application SIG interactive pour la région Haute Matsiatra : affichage des différentes activités économiques sur carte pour l'aide à la décision, statistiques et heatmap des activités économiques développée de zéro.",
      en: "Improvement of an interactive GIS application for the Haute Matsiatra region: economic activities displayed on a map for decision support, statistics, and a heatmap of economic activities built from scratch.",
    },
    probleme: {
      fr: "Les activités économiques de la Haute Matsiatra étaient difficiles à lire d'un coup d'œil, et l'application cartographique devait s'enrichir sans perdre en fluidité.",
      en: "The economic activities of Haute Matsiatra were hard to read at a glance, and the mapping application had to grow richer without losing fluidity.",
    },
    gesteTechnique: {
      fr: "Cartographie web et API sur une base de données spatiale, avec des statistiques et une heatmap des activités économiques développée de zéro.",
      en: "Web mapping and an API on a spatial database, with statistics and a heatmap of economic activities built from scratch.",
    },
    resultat: {
      fr: "Une carte plus riche et plus fluide, qui aide à décider où et comment agir sur le tissu économique régional.",
      en: "A richer, smoother map that helps decide where and how to act on the regional economy.",
    },
    pointsCles: [
      {
        fr: "Activités économiques de la Haute Matsiatra sur carte, pour l'aide à la décision",
        en: "Haute Matsiatra economic activities on a map, for decision support",
      },
      { fr: "Heatmap des activités économiques, développée de zéro", en: "Heatmap of economic activities, built from scratch" },
      { fr: "Statistiques des activités économiques", en: "Economic activity statistics" },
      { fr: "Intégration de données géographiques", en: "Geographic data integration" },
      { fr: "Cartes interactives", en: "Interactive maps" },
      { fr: "Performances d'affichage", en: "Display performance" },
    ],
    visuels: [],
    schema: [
      {
        titre: { fr: "Données", en: "Data" },
        elements: [
          { fr: "Géodonnées", en: "Geodata" },
          { fr: "Activités économiques", en: "Economic activities" },
        ],
      },
      { titre: "API", elements: ["Node.js"] },
      {
        titre: { fr: "Carte", en: "Map" },
        elements: [
          { fr: "Heatmap · statistiques", en: "Heatmap · statistics" },
          { fr: "Navigation fluide", en: "Smooth navigation" },
        ],
      },
      { titre: { fr: "Usage", en: "Use" }, elements: [{ fr: "Aide à la décision", en: "Decision support" }] },
    ],
  },
  {
    id: "data",
    numero: 9,
    coordonnee: { x: 49, y: 38 },
    titre: { fr: "Classification et nettoyage de données", en: "Data Classification & Cleaning" },
    annee: 2025,
    periode: { fr: "Juin 2025 – Août 2025", en: "Jun. 2025 – Aug. 2025" },
    contexte: { fr: "IDEA Academy · Fianarantsoa", en: "IDEA Academy · Fianarantsoa" },
    categorie: { fr: "Data · Aide à la décision", en: "Data · Decision Support" },
    domaines: ["Data", "IA"],
    stack: ["Python", "Power BI", "Power Query", "DAX", "Low-code ML"],
    description: {
      fr: "Préparation et classification de données jusqu'aux tableaux de bord d'aide à la décision.",
      en: "Data preparation and classification, through to decision-support dashboards.",
    },
    probleme: {
      fr: "Des données brutes et hétérogènes ne permettent aucune décision fiable.",
      en: "Raw, heterogeneous data supports no reliable decision.",
    },
    gesteTechnique: {
      fr: "Python pour la préparation, Power BI pour l'analyse.",
      en: "Python for preparation, Power BI for analysis.",
    },
    resultat: {
      fr: "Des tableaux de bord fiables, construits sur des données propres.",
      en: "Reliable dashboards built on clean data.",
    },
    pointsCles: [
      { fr: "Nettoyage automatisé", en: "Automated cleaning" },
      { fr: "Classification", en: "Classification" },
      { fr: "Tableaux de bord décisionnels", en: "Decision dashboards" },
    ],
    visuels: [],
    schema: [
      { titre: { fr: "Entrée", en: "Input" }, elements: [{ fr: "Données brutes", en: "Raw data" }] },
      { titre: { fr: "Préparation", en: "Preparation" }, elements: ["Python"] },
      { titre: { fr: "Restitution", en: "Output" }, elements: ["Power BI"] },
    ],
  },
] satisfies Projet[]).sort((a, b) => a.numero - b.numero);

/*  Technologies  */

// Ordre de saisie libre : `technologies` (plus bas) trie chaque famille par niveau.
const familles: GroupeTechno[] = [
  {
    categorie: { fr: "Langages", en: "Languages" },
    items: ["Python", "TypeScript", "JavaScript", "Java", "PHP", "C / C++ / C#", "SQL / PL-SQL"],
  },
  {
    categorie: { fr: "Frameworks & APIs", en: "Frameworks & APIs" },
    items: [
      "React / Next.js",
      "Node.js / Express",
      "FastAPI",
      "Spring Boot",
      "Flutter",
      "Leaflet.js",
      "Streamlit",
    ],
  },
  {
    categorie: { fr: "Écosystème JavaScript", en: "JavaScript ecosystem" },
    items: [
      "NestJS",
      "Prisma",
      "Three.js",
      "Vite",
      "TanStack Query",
      "Zustand",
      "Zod",
      "Framer Motion",
      "Vitest",
      "Playwright",
    ],
  },
  {
    categorie: { fr: "IA & analyse des données", en: "AI & data analysis" },
    items: [
      "PyTorch",
      "BERT & LLM Pipelines",
      "MindSpore",
      "Power BI / DAX",
      "Power Query",
      "ETL & Web Scraping",
      "Classification",
      "Automatisation du nettoyage des données",
      "Visualisation des données",
    ],
  },
  {
    categorie: { fr: "SIG & cartographie", en: "GIS & mapping" },
    items: [
      "PostgreSQL & PostGIS",
      "QGIS",
      "OpenStreetMap API",
      "GeoJSON",
      "Analyse spatiale",
      "Cartographie thématique",
      "Production d'atlas",
    ],
  },
  {
    categorie: { fr: "Collecte de données & terrain", en: "Data collection & fieldwork" },
    items: [
      "KoboToolbox",
      "QField",
      "Relevés GPS",
      "Collecte mobile",
      "Géoréférencement",
      "Vérification et intégration de données géographiques",
    ],
  },
  {
    categorie: { fr: "Télédétection & environnement", en: "Remote sensing & environment" },
    items: [
      "Copernicus Browser",
      "Sentinel-2",
      "ESA SNAP",
      "Calcul du NDVI",
      "Analyse multitemporelle",
      "Détection des changements d'occupation du sol",
      "NASA FIRMS",
      "Global Forest Watch",
    ],
  },
  {
    categorie: { fr: "Bases de données", en: "Databases" },
    items: [
      "SQL Server & T-SQL",
      "SQLite",
      "MySQL",
      "Oracle 19c & APEX",
      "Structuration des bases de données",
      "Nettoyage et validation des données",
      "Contrôle de cohérence et dédoublonnage",
      "Mise à jour et archivage des données",
    ],
  },
  {
    categorie: { fr: "Outils Microsoft", en: "Microsoft tools" },
    items: ["Excel", "Access", "Word", "PowerPoint", "Outlook", "Teams", "SharePoint", "Power Automate"],
  },
  {
    categorie: { fr: "Outils & DevOps", en: "Tools & DevOps" },
    items: ["Docker", "Git / GitHub", "Linux / Unix", "ESP32 / IoT"],
  },
  {
    categorie: { fr: "Écosystème projets", en: "Project ecosystem" },
    note: {
      fr: "Langages, librairies et services employés dans les projets.",
      en: "Languages, libraries and services used across projects.",
    },
    items: [
      "Dart",
      "NextAuth",
      "Recharts",
      "Spring Security",
      "JPA / Hibernate",
      "OpenWeatherMap API",
      "OpenRouteService API",
      "Jakarta EE (Servlets)",
      "JAX-WS / SOAP",
      "JAXB",
      "Maven",
      "Jetty / Tomcat",
      "Tailwind CSS",
      "Swagger / OpenAPI",
      "JWT",
      "LLM",
      "Drizzle ORM",
      "React Router",
      "Chart.js",
      "Dompdf",
      "PHPMailer",
      "PHPUnit",
      "PHPStan",
    ],
  },
];

export const niveaux: Record<string, Niveau> = {
  Python: "expert",
  TypeScript: "expert",
  JavaScript: "expert",
  Java: "intermediate",
  PHP: "expert",
  "C / C++ / C#": "expert",
  "SQL / PL-SQL": "expert",
  "React / Next.js": "expert",
  "Node.js / Express": "expert",
  FastAPI: "expert",
  NestJS: "expert",
  Prisma: "expert",
  "Three.js": "expert",
  Vite: "expert",
  "TanStack Query": "expert",
  Zustand: "expert",
  Zod: "expert",
  "Framer Motion": "expert",
  Vitest: "expert",
  Playwright: "expert",
  "Spring Boot": "intermediate",
  Flutter: "advanced",
  "Leaflet.js": "expert",
  Streamlit: "advanced",
  PyTorch: "advanced",
  "BERT & LLM Pipelines": "advanced",
  MindSpore: "intermediate",
  "Power BI / DAX": "expert",
  "ETL & Web Scraping": "advanced",
  "Power Query": "advanced",
  Classification: "advanced",
  "Automatisation du nettoyage des données": "advanced",
  "Visualisation des données": "advanced",
  "PostgreSQL & PostGIS": "expert",
  "SQL Server & T-SQL": "intermediate",
  SQLite: "expert",
  MySQL: "expert",
  "Oracle 19c & APEX": "intermediate",
  "OpenStreetMap API": "expert",
  GeoJSON: "advanced",
  "Analyse spatiale": "advanced",
  "Cartographie thématique": "advanced",
  "Production d'atlas": "advanced",
  QField: "advanced",
  "Relevés GPS": "advanced",
  "Collecte mobile": "advanced",
  Géoréférencement: "advanced",
  "Vérification et intégration de données géographiques": "advanced",
  "Copernicus Browser": "advanced",
  "Sentinel-2": "advanced",
  "ESA SNAP": "advanced",
  "Calcul du NDVI": "advanced",
  "Analyse multitemporelle": "advanced",
  "Détection des changements d'occupation du sol": "advanced",
  "NASA FIRMS": "advanced",
  "Global Forest Watch": "advanced",
  "Structuration des bases de données": "advanced",
  "Nettoyage et validation des données": "advanced",
  "Contrôle de cohérence et dédoublonnage": "advanced",
  "Mise à jour et archivage des données": "advanced",
  Docker: "expert",
  "Git / GitHub": "expert",
  "Linux / Unix": "advanced",
  "ESP32 / IoT": "intermediate",
  QGIS: "expert",
  KoboToolbox: "expert",
  Excel: "expert",
  Access: "expert",
  Word: "expert",
  PowerPoint: "expert",
  Outlook: "expert",
  Teams: "expert",
  SharePoint: "expert",
  "Power Automate": "advanced",
};

// Chaque famille est listée du niveau le plus haut au plus bas (expert → intermédiaire),
// les outils sans niveau en dernier ; à niveau égal, par ordre alphabétique.
const rangNiveau: Record<Niveau, number> = { expert: 0, advanced: 1, intermediate: 2 };
const rang = (item: string) => (niveaux[item] ? rangNiveau[niveaux[item]] : 3);

export const technologies: GroupeTechno[] = familles.map((g) => ({
  ...g,
  items: [...g.items].sort((a, b) => rang(a) - rang(b) || a.localeCompare(b, "fr", { sensitivity: "base" })),
}));

const libellesTechnos: Record<string, Texte> = {
  "Analyse spatiale": { fr: "Analyse spatiale", en: "Spatial analysis" },
  "Cartographie thématique": { fr: "Cartographie thématique", en: "Thematic mapping" },
  "Production d'atlas": { fr: "Production d'atlas", en: "Atlas production" },
  "Relevés GPS": { fr: "Relevés GPS", en: "GPS surveying" },
  "Collecte mobile": { fr: "Collecte mobile", en: "Mobile data collection" },
  Géoréférencement: { fr: "Géoréférencement", en: "Georeferencing" },
  "Vérification et intégration de données géographiques": {
    fr: "Vérification et intégration de données géographiques",
    en: "Geographic data validation and integration",
  },
  "Calcul du NDVI": { fr: "Calcul du NDVI", en: "NDVI calculation" },
  "Analyse multitemporelle": { fr: "Analyse multitemporelle", en: "Multitemporal analysis" },
  "Détection des changements d'occupation du sol": {
    fr: "Détection des changements d'occupation du sol",
    en: "Land cover change detection",
  },
  "Structuration des bases de données": { fr: "Structuration des bases de données", en: "Database design" },
  "Nettoyage et validation des données": { fr: "Nettoyage et validation des données", en: "Data cleaning and validation" },
  "Contrôle de cohérence et dédoublonnage": { fr: "Contrôle de cohérence et dédoublonnage", en: "Consistency checks and deduplication" },
  "Mise à jour et archivage des données": { fr: "Mise à jour et archivage des données", en: "Data updates and archiving" },
  "Automatisation du nettoyage des données": { fr: "Automatisation du nettoyage des données", en: "Automated data cleaning" },
  "Visualisation des données": { fr: "Visualisation des données", en: "Data visualization" },
};

export const libelleTechno = (item: string, locale: Locale) => libellesTechnos[item]?.[locale] ?? item;

export const niveauLabel: Record<Niveau, Texte> = {
  expert: { fr: "Expert", en: "Expert" },
  advanced: { fr: "Avancé", en: "Advanced" },
  intermediate: { fr: "Intermédiaire", en: "Intermediate" },
};

/*  Parcours  */

export const experiences: Experience[] = [
  {
    id: "hotelEco",
    periode: { fr: "Depuis nov. 2026 · En cours", en: "Since Nov. 2026 · Ongoing" },
    structure: { fr: "Projet personnel", en: "Personal project" },
    role: {
      fr: "HotelEco 3D · Gestion hôtelière avec maquette 3D",
      en: "HotelEco 3D · Hotel management with a 3D model",
    },
    description: {
      fr: "Application de gestion hôtelière complète, pilotée depuis une maquette 3D de l'établissement, avec suivi énergétique, bilan économique par chambre et assistant IA.",
      en: "A complete hotel management application, driven from a 3D model of the property, with energy monitoring, per-room economics and an AI assistant.",
    },
    stack: ["React", "TypeScript", "Three.js", "NestJS", "PostgreSQL", "LLM"],
    enCours: true,
    personnel: true,
    projets: ["hotelEco"],
  },
  {
    id: "maso",
    periode: { fr: "Depuis oct. 2026 · En cours", en: "Since Oct. 2026 · Ongoing" },
    structure: {
      fr: "Proposition au MFG et à Madagascar National Parks",
      en: "Proposal to MFG and Madagascar National Parks",
    },
    role: {
      fr: "Maso · Surveillance de la forêt de Betampona et d'Ivoloina",
      en: "Maso · Forest monitoring for Betampona and Ivoloina",
    },
    description: {
      fr: "Projet que j'ai proposé au Madagascar Fauna and Flora Group (MFG) et à Madagascar National Parks (MNP), qui gèrent la Réserve naturelle intégrale de Betampona et le Parc Ivoloina : plateforme web et mobile hors ligne de suivi de la faune, des pressions humaines et des plantes invasives.",
      en: "A project I proposed to the Madagascar Fauna and Flora Group (MFG) and Madagascar National Parks (MNP), who manage the Betampona Strict Nature Reserve and Parc Ivoloina: an offline-first web and mobile platform to monitor wildlife, human pressures and invasive plants.",
    },
    stack: ["Next.js", "TypeScript", "Express", "PostGIS", "Flutter"],
    enCours: true,
    personnel: true,
    projets: ["maso"],
  },
  {
    id: "agrivision",
    periode: { fr: "Depuis oct. 2026 · En cours", en: "Since Oct. 2026 · Ongoing" },
    structure: { fr: "TANJAKAI Madagascar", en: "TANJAKAI Madagascar" },
    role: {
      fr: "AgriVision · Plateforme de biosécurité agricole",
      en: "AgriVision · Agricultural biosecurity platform",
    },
    description: {
      fr: "Projet d'équipe : plateforme de détection précoce et de suivi des maladies des cultures. Développement full-stack, mobile et IA.",
      en: "Team project: a platform for early detection and monitoring of crop diseases. Full-stack, mobile and AI development.",
    },
    stack: ["Next.js", "TypeScript", "Express", "Prisma", "PostGIS"],
    enCours: true,
    projets: ["agrivision"],
  },
  {
    id: "routeMada",
    periode: { fr: "Sept. 2026 – Oct. 2026", en: "Sep. 2026 – Oct. 2026" },
    structure: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    role: {
      fr: "RouteMada Live · Réservation de taxis-brousse en temps réel",
      en: "RouteMada Live · Real-time taxi-brousse booking",
    },
    description: {
      fr: "Projet académique du module Java avancé : plateforme de réservation où plusieurs canaux de vente partagent les mêmes places en temps réel.",
      en: "Academic project for the advanced Java module: a booking platform where several sales channels share the same seats in real time.",
    },
    stack: ["Java 25", "Jakarta EE", "JAX-WS", "Sockets TCP", "Tailwind CSS"],
    projets: ["routeMada"],
  },
  {
    id: "bionexx",
    periode: { fr: "Depuis avr. 2026 · En cours", en: "Since Apr. 2026 · Ongoing" },
    structure: { fr: "BIONEXX · Fianarantsoa", en: "BIONEXX · Fianarantsoa" },
    role: {
      fr: "Carte interactive, centre météo avancé et assistant IA",
      en: "Interactive Mapping, Advanced Weather Center & AI Assistant",
    },
    description: {
      fr: "Visualisation des vastes données multi-filière de Bionexx, développement d'un centre météo avancé de Madagascar pour les études agricoles et intégration d'une IA conversationnelle à la plateforme. Heatmap des activités des filières développée de zéro, manipulation des données des établissements d'éducation de Madagascar. Collecte de données sur le terrain avec KoboToolbox.",
      en: "Visualizing extensive multi-sector Bionexx data, developing an advanced Madagascar weather center for agricultural studies and integrating conversational AI into the platform. A from-scratch heatmap of sector activities, and work with data on Madagascar's educational institutions. Field data collection with KoboToolbox.",
    },
    stack: ["Leaflet.js", "PostGIS", "OpenWeatherMap", "LLM", "KoboToolbox"],
    enCours: true,
    projets: ["webMapping", "bionexx"],
  },
  {
    id: "stock",
    periode: { fr: "Avr. 2026 – Mai 2026", en: "Apr. 2026 – May 2026" },
    structure: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    role: {
      fr: "Application de gestion de stock · Méthode Wilson",
      en: "Stock Management Application · Wilson Method",
    },
    description: {
      fr: "Création d'un système intelligent de gestion de stock avec calcul automatisé de l'EOQ, indicateurs décisionnels et interface interactive Streamlit/Python.",
      en: "Created an intelligent stock management system with automated EOQ calculations, decision indicators, and an interactive Streamlit and Python interface.",
    },
    stack: ["Python", "Streamlit", "Wilson Method", "EOQ"],
    projets: ["stock"],
  },
  {
    id: "titan",
    periode: { fr: "Sept. 2025 – Déc. 2025", en: "Sep. 2025 – Dec. 2025" },
    structure: { fr: "TITAN Construction · Fianarantsoa", en: "TITAN Construction · Fianarantsoa" },
    role: {
      fr: "Générateur automatique de planning de chantier",
      en: "Automatic Construction Schedule Generator",
    },
    description: {
      fr: "Création d'une application FastAPI, Python, React et PostgreSQL pour générer des plannings, optimiser les algorithmes d'ordonnancement et visualiser les tâches en temps réel.",
      en: "Built a FastAPI, Python, React, and PostgreSQL application to generate construction schedules, optimize scheduling algorithms, and visualize tasks in real time.",
    },
    stack: ["FastAPI", "Python", "React", "PostgreSQL"],
    projets: ["construction"],
  },
  {
    id: "nlp",
    periode: { fr: "Juin 2025 – Déc. 2025", en: "Jun. 2025 – Dec. 2025" },
    structure: { fr: "IDEA Academy · En ligne", en: "IDEA Academy · Online" },
    role: {
      fr: "Enhanced NLP with LLM · Analyse des sentiments étudiants",
      en: "Enhanced NLP with LLM · Student Sentiment Analysis",
    },
    description: {
      fr: "Conception d'un pipeline NLP combinant modèles classiques et LLM pour analyser les retours étudiants, avec dashboard de visualisation.",
      en: "Designed an NLP pipeline combining classical models and LLMs to analyze student feedback, with a visualization dashboard.",
    },
    stack: ["Python", "NLP", "BERT", "LLMs", "Data Viz"],
    projets: ["nlp"],
  },
  {
    id: "data",
    periode: { fr: "Juin 2025 – Août 2025", en: "Jun. 2025 – Aug. 2025" },
    structure: { fr: "IDEA Academy · Fianarantsoa", en: "IDEA Academy · Fianarantsoa" },
    role: { fr: "Classification et nettoyage de données", en: "Data Classification & Cleaning" },
    description: {
      fr: "Classification et nettoyage automatisé avec Python, transformations Power Query, DAX, ML low-code et dashboards interactifs d'aide à la décision.",
      en: "Automated data classification and cleaning with Python, Power Query transformations, DAX, low-code ML, and interactive decision-making dashboards.",
    },
    stack: ["Python", "Power BI", "Power Query", "DAX", "Low-code ML"],
    projets: ["data"],
  },
  {
    id: "currency",
    periode: { fr: "Mai 2025 – Juin 2025", en: "May 2025 – Jun. 2025" },
    structure: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    role: { fr: "Currency Track · Application web", en: "Currency Track · Web Application" },
    description: {
      fr: "Développement d'une application Next.js et TypeScript avec authentification sécurisée NextAuth et Prisma, alertes temps réel et graphiques dynamiques.",
      en: "Built a Next.js and TypeScript application with secure NextAuth and Prisma authentication, real-time alerts, and dynamic charts.",
    },
    stack: ["Next.js", "TypeScript", "NextAuth", "Prisma", "PostgreSQL"],
    projets: ["currency"],
  },
  {
    id: "transaction",
    periode: { fr: "Avr. 2025 – Mai 2025", en: "Apr. 2025 – May 2025" },
    structure: {
      fr: "École Nationale d'Informatique Tanambao · Fianarantsoa",
      en: "École Nationale d'Informatique Tanambao · Fianarantsoa",
    },
    role: {
      fr: "Plateforme web de transactions en ligne · Spring Boot",
      en: "Online Transaction Web Platform · Spring Boot",
    },
    description: {
      fr: "Conception et développement d’une plateforme web de transactions en ligne avec Spring Boot (architecture REST, gestion des utilisateurs, comptes et opérations financières, sécurité, validation et cohérence transactionnelle).",
      en: "Design and development of an online transaction web platform with Spring Boot (REST architecture, user/account management, financial operations, security, validation, and transactional consistency).",
    },
    stack: ["Spring Boot", "Java", "REST API", "PostgreSQL", "Spring Security"],
    projets: ["transaction"],
  },
  {
    id: "sage100",
    periode: { fr: "Depuis mars 2025 · En cours", en: "Since Mar. 2025 · Ongoing" },
    structure: { fr: "Projet personnel", en: "Personal project" },
    role: {
      fr: "SagePilot · Administration et reporting d'une base de type Sage 100",
      en: "SagePilot · Administration and reporting for a Sage 100-style database",
    },
    description: {
      fr: "Application PHP orientée objet et SQL Server : sauvegardes vérifiées et restauration testée, couche T-SQL (analyse ABC, Wilson, KPI), sécurité par rôles et rapport CFO mensuel automatique.",
      en: "An object-oriented PHP and SQL Server application: verified backups and tested restores, a T-SQL layer (ABC analysis, Wilson, KPIs), role-based security and an automatic monthly CFO report.",
    },
    stack: ["PHP 8", "SQL Server", "T-SQL", "Docker"],
    enCours: true,
    personnel: true,
    projets: ["sage100"],
  },
  {
    id: "cci",
    periode: { fr: "Sept. 2024 – Nov. 2024", en: "Sep. 2024 – Nov. 2024" },
    structure: {
      fr: "Chambre de Commerce et d'Industrie · Fianarantsoa",
      en: "Chamber of Commerce and Industry · Fianarantsoa",
    },
    role: { fr: "Développeur Web Mapping", en: "Web Mapping Developer" },
    description: {
      fr: "Amélioration d'une application SIG interactive pour la région Haute Matsiatra : affichage des activités économiques sur carte pour l'aide à la décision, statistiques et heatmap des activités économiques développée de zéro. Données GeoJSON et PostGIS, cartes Leaflet.js, API backend Node.js et optimisation des performances d'affichage et de navigation.",
      en: "Improved an interactive GIS application for the Haute Matsiatra region: economic activities displayed on a map for decision support, statistics, and a heatmap of economic activities built from scratch. GeoJSON and PostGIS data, Leaflet.js maps, Node.js backend APIs, and better display performance and navigation.",
    },
    stack: ["Node.js", "PostgreSQL", "PostGIS", "Leaflet.js", "GeoJSON"],
    projets: ["cci"],
  },
];

/*  Formation  */

export const formations: Formation[] = [
  {
    id: "master",
    periode: { fr: "Depuis janv. 2026 · En cours", en: "Since Jan. 2026 · Ongoing" },
    titre: {
      fr: "Master en Génie Logiciel et Base de Données",
      en: "Master's in Software Engineering and Database",
    },
    institution: {
      fr: "École Nationale d'Informatique, Tanambao Fianarantsoa · 1re année achevée en déc. 2026, diplôme à l'issue de la 2e année",
      en: "École Nationale d'Informatique, Tanambao Fianarantsoa · First year completed in Dec. 2026, degree awarded after the second year",
    },
    type: { fr: "Master · M2 à venir", en: "Master's · Year 2 next" },
  },
  {
    id: "openBusiness",
    periode: { fr: "Déc. 2026", en: "Dec. 2026" },
    titre: {
      fr: "English for Business and Entrepreneurship MOOC",
      en: "English for Business and Entrepreneurship MOOC",
    },
    institution: {
      fr: "Online Professional English Network (OPEN) · Département d'État des États-Unis, FHI 360",
      en: "Online Professional English Network (OPEN) · U.S. Department of State, FHI 360",
    },
    type: { fr: "Certificat · Anglais", en: "Certificate · English" },
    certificat: "/formation/English for Business and Entrepreneurship MOOC.pdf",
  },
  {
    id: "openTourism",
    periode: { fr: "Déc. 2026", en: "Dec. 2026" },
    titre: {
      fr: "English for Tourism Professionals MOOC",
      en: "English for Tourism Professionals MOOC",
    },
    institution: {
      fr: "Online Professional English Network (OPEN) · Département d'État des États-Unis, FHI 360",
      en: "Online Professional English Network (OPEN) · U.S. Department of State, FHI 360",
    },
    type: { fr: "Certificat · Anglais", en: "Certificate · English" },
    certificat: "/formation/English for Tourism Professionals MOOC.pdf",
  },
  {
    id: "solaire",
    periode: { fr: "24 – 28 août 2026", en: "24 – 28 Aug. 2026" },
    titre: {
      fr: "Formation des formateurs en technologie solaire",
      en: "Train-the-Trainer in Solar Technology",
    },
    institution: {
      fr: "Université de Fianarantsoa · Dispositif Expert'Izy du projet TADY (diaspora malagasy), avec l'AFD et FianaraLab",
      en: "University of Fianarantsoa · Expert'Izy programme of the TADY project (Malagasy diaspora), with AFD and FianaraLab",
    },
    type: { fr: "Énergie solaire", en: "Solar energy" },
    certificat: "/formation/Solar_technology.jpg",
  },
  {
    id: "iot",
    periode: { fr: "Avr. 2026", en: "Apr. 2026" },
    titre: { fr: "Créer des solutions IoT utiles et connectées", en: "Creating Useful Connected IoT Solutions" },
    institution: {
      fr: "Orange Digital Center, Fianarantsoa · Conception microcontrôleurs ESP32 & capteurs",
      en: "Orange Digital Center, Fianarantsoa · ESP32 microcontrollers & sensor design",
    },
    type: { fr: "Hardware & IoT", en: "Hardware & IoT" },
  },
  {
    id: "bachelor",
    periode: { fr: "Obtenu le 14 janv. 2026", en: "Awarded 14 Jan. 2026" },
    titre: {
      fr: "Bachelor en Génie Logiciel et Base de Données",
      en: "Bachelor in Software Engineering and Database",
    },
    institution: {
      fr: "École Nationale d'Informatique, Tanambao Fianarantsoa",
      en: "École Nationale d'Informatique, Tanambao Fianarantsoa",
    },
    type: { fr: "Diplôme", en: "Degree" },
    certificat: "/formation/Licence_O'Nell.jpg",
  },
  {
    id: "unitarPolicy",
    periode: { fr: "Déc. 2025 – janv. 2026", en: "Dec. 2025 – Jan. 2026" },
    titre: { fr: "Green Industrial Policy", en: "Green Industrial Policy" },
    institution: {
      fr: "UNITAR, Genève · Compétitivité et transformation structurelle",
      en: "UNITAR, Geneva · Competitiveness and structural transformation",
    },
    type: { fr: "International", en: "International" },
    certificat: "/formation/Green Industrial Policy.pdf",
  },
  {
    id: "unitarEconomies",
    periode: { fr: "Nov. 2025 – janv. 2026", en: "Nov. 2025 – Jan. 2026" },
    titre: { fr: "Reshape our Economies", en: "Reshape our Economies" },
    institution: {
      fr: "UNITAR, Genève · Transformation économique inclusive et durable",
      en: "UNITAR, Geneva · Inclusive and sustainable economic transformation",
    },
    type: { fr: "International", en: "International" },
    certificat: "/formation/Reshape our economy.pdf",
  },
  {
    id: "huawei",
    periode: { fr: "Depuis juil. 2025 · En cours", en: "Since Jul. 2025 · Ongoing" },
    titre: { fr: "HCIA-IA de la Huawei ICT Academy", en: "HCIA-AI Huawei ICT Academy" },
    institution: {
      fr: "Huawei, Shenzhen, Chine · Fondamentaux de l'IA et des équipements ICT Huawei",
      en: "Huawei, Shenzhen, China · AI and Huawei ICT equipment fundamentals",
    },
    type: { fr: "Certification", en: "Certification" },
  },
  {
    id: "aws",
    periode: { fr: "Juil. 2025", en: "Jul. 2025" },
    titre: { fr: "Cloud computing · AWS Cloud Practitioner", en: "Cloud Computing · AWS Cloud Practitioner" },
    institution: {
      fr: "Orange Digital Center · Fondamentaux du cloud et architectures distribuées",
      en: "Orange Digital Center · Cloud fundamentals and distributed architectures",
    },
    type: { fr: "Certification", en: "Certification" },
  },
  {
    id: "powerBI",
    periode: { fr: "Juin – juil. 2025", en: "Jun. – Jul. 2025" },
    titre: { fr: "Analyse de données avec Power BI", en: "Data Analysis with Power BI" },
    institution: {
      fr: "École Nationale d'Informatique Tanambao, Fianarantsoa · Power BI, DAX et ML low-code",
      en: "École Nationale d'Informatique Tanambao, Fianarantsoa · Power BI, DAX and low-code ML",
    },
    type: { fr: "Formation", en: "Training" },
    certificat: "/formation/Data_analysis_certificate.jpg",
  },
  {
    id: "bac",
    periode: { fr: "Session 2022", en: "2022 session" },
    titre: {
      fr: "Baccalauréat de l'enseignement général · Série S, option D",
      en: "General Baccalaureate · Science track (S), option D",
    },
    institution: {
      fr: "Université de Fianarantsoa · Mention Bien",
      en: "University of Fianarantsoa · With honours (Bien)",
    },
    type: { fr: "Diplôme", en: "Degree" },
    certificat: "/formation/BACCALAURÉAT.jpg",
  },
];

/*  Helpers  */

export const nombreTechnos = technologies.reduce((n, g) => n + g.items.length, 0);

// Chiffres affichés : toujours calculés depuis le parcours, donc toujours vrais.
export const nombreStructures = new Set(
  experiences.filter((e) => !e.personnel).map((e) => e.structure.fr.split(" · ")[0]),
).size;
export const premiereAnnee = Math.min(
  ...experiences.flatMap((e) => (e.periode.fr.match(/\d{4}/g) ?? []).map(Number)),
);

export function libelle(l: Libelle, locale: Locale) {
  return typeof l === "string" ? l : l[locale];
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function getProjet(id: string) {
  return projets.find((p) => p.id === id);
}

export function asLocale(locale: string): Locale {
  return locale === "fr" ? "fr" : "en";
}
