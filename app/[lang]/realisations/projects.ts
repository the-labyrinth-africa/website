export type ProjectKind = "web" | "mobile" | "business";

type Localized<T = string> = { fr: T; en: T };

export type Project = {
  name: string;
  kinds: ProjectKind[];
  category: Localized;
  description: Localized;
  skills: Localized<string[]>;
  image: string;
  imageFit?: "cover" | "contain";
  imageBackground?: "dark" | "light";
  imageAlt: Localized;
  links?: { label: Localized; url: string }[];
};

export const yua: Project = {
  name: "Yua",
  kinds: ["mobile"],
  category: { fr: "Finance collective · Application mobile", en: "Group finance · Mobile app" },
  description: {
    fr: "Notre application pour les tontines, mutuelles et associations. Chaque cotisation et chaque retrait s’affiche en direct dans le groupe, comme un message : tout le monde voit qui, combien, quand et pourquoi.",
    en: "Our app for savings circles, mutual funds and associations. Every contribution and withdrawal appears live in the group, like a message, so everyone sees who, how much, when and why.",
  },
  skills: { fr: ["Android", "iOS", "Mobile Money", "Temps réel"], en: ["Android", "iOS", "Mobile Money", "Real time"] },
  image: "/portfolio/projects/yua.webp",
  imageAlt: { fr: "Écran d’un groupe dans l’application Yua, avec le solde et les cotisations", en: "A group in the Yua app, showing its balance and contributions" },
  links: [
    { label: { fr: "Découvrir Yua", en: "Discover Yua" }, url: "https://www.yua-app.io" },
    { label: { fr: "App Store", en: "App Store" }, url: "https://apps.apple.com/app/id6848147918" },
    { label: { fr: "Google Play", en: "Google Play" }, url: "https://play.google.com/store/apps/details?id=africa.thelabyrinth.yua" },
  ],
};

export const projects: Project[] = [
  yua,
  {
    name: "Sparkline Groupe",
    kinds: ["web"],
    category: { fr: "Site web · Communication & impression", en: "Website · Communications & print" },
    description: {
      fr: "Un site vitrine pour un groupe spécialisé dans la communication visuelle et les solutions d’impression personnalisées pour les entreprises et les organisations.",
      en: "A showcase website for a group specializing in visual communication and custom print solutions for businesses and organizations.",
    },
    skills: { fr: ["Site vitrine", "Communication visuelle", "Impression"], en: ["Showcase website", "Visual communication", "Print"] },
    image: "/client-logos/sparkline-groupe.png",
    imageFit: "contain",
    imageBackground: "light",
    imageAlt: { fr: "Logo de Sparkline Groupe", en: "Sparkline Groupe logo" },
    links: [{ label: { fr: "Visiter le site", en: "Visit the website" }, url: "https://www.sparklinegroupe.com" }],
  },
  {
    name: "Voix de Femme",
    kinds: ["web"],
    category: { fr: "Site web · Association", en: "Website · Non-profit organization" },
    description: {
      fr: "Un site pour une organisation engagée en faveur de la prise de parole, de la représentation et de l’accompagnement des femmes.",
      en: "A website for an organization supporting women's voices, representation and empowerment.",
    },
    skills: { fr: ["Site vitrine", "Association", "Engagement"], en: ["Showcase website", "Non-profit", "Advocacy"] },
    image: "/client-logos/voix-de-femme.png",
    imageFit: "contain",
    imageBackground: "light",
    imageAlt: { fr: "Logo de Voix de Femme", en: "Voix de Femme logo" },
    links: [{ label: { fr: "Visiter le site", en: "Visit the website" }, url: "https://voixdefemme.org/" }],
  },
  {
    name: "Ayou Consult",
    kinds: ["web"],
    category: { fr: "Site web · Conseil & immobilier", en: "Website · Consulting & real estate" },
    description: {
      fr: "Un site vitrine pour un cabinet ivoirien qui accompagne ses clients dans leurs projets immobiliers, d’investissement, d’études et de négoce.",
      en: "A showcase website for an Ivorian firm supporting clients with real-estate, investment, research and trade projects.",
    },
    skills: { fr: ["Site vitrine", "Conseil", "Immobilier"], en: ["Showcase website", "Consulting", "Real estate"] },
    image: "/client-logos/ayou-consult.png",
    imageFit: "contain",
    imageBackground: "light",
    imageAlt: { fr: "Logo d’Ayou Consult", en: "Ayou Consult logo" },
    links: [{ label: { fr: "Visiter le site", en: "Visit the website" }, url: "https://ayouconsult.com/" }],
  },
  {
    name: "Nature Saine",
    kinds: ["web"],
    category: { fr: "Site web · Bien-être naturel", en: "Website · Natural wellness" },
    description: {
      fr: "Un site pour une marque dédiée aux plantes et au bien-être au naturel.",
      en: "A website for a brand focused on plants and natural wellbeing.",
    },
    skills: { fr: ["Site vitrine", "Bien-être", "Produits naturels"], en: ["Showcase website", "Wellness", "Natural products"] },
    image: "/client-logos/nature-saine.jpg",
    imageFit: "contain",
    imageBackground: "light",
    imageAlt: { fr: "Logo de Nature Saine", en: "Nature Saine logo" },
    links: [{ label: { fr: "Visiter le site", en: "Visit the website" }, url: "https://natursaine.com" }],
  },
  {
    name: "Multilives",
    kinds: ["mobile"],
    category: { fr: "Streaming · Application mobile", en: "Streaming · Mobile app" },
    description: {
      fr: "Une application Android qui diffuse un même direct sur Facebook, YouTube et Twitch. Elle s’appuie sur le protocole RTMP et l’intégration des API de chaque plateforme.",
      en: "An Android app that streams one live video to Facebook, YouTube and Twitch. It uses RTMP and integrates each platform’s APIs.",
    },
    skills: { fr: ["Android", "RTMP", "Diffusion en direct"], en: ["Android", "RTMP", "Live streaming"] },
    image: "/portfolio/projects/multilives.webp",
    imageAlt: { fr: "Écrans de l’application Multilives", en: "Multilives app screens" },
    links: [{ label: { fr: "Voir la démonstration", en: "Watch the demo" }, url: "https://www.youtube.com/watch?v=hiYTwSdGY1c" }],
  },
  {
    name: "Lebonrdv",
    kinds: ["mobile", "business"],
    category: { fr: "Rénovation énergétique · Applications mobiles", en: "Energy renovation · Mobile apps" },
    description: {
      fr: "Une plateforme de rendez-vous qualifiés qui met en relation les particuliers et les entreprises de rénovation énergétique. Le projet comprend une application Android et une application iOS.",
      en: "A qualified appointment platform connecting homeowners with energy-renovation companies, delivered as Android and iOS apps.",
    },
    skills: { fr: ["Android · Kotlin", "iOS · Swift", "MDC-Android", "UIKit"], en: ["Android · Kotlin", "iOS · Swift", "MDC-Android", "UIKit"] },
    image: "/portfolio/projects/02.webp",
    imageAlt: { fr: "Maquettes des applications Lebonrdv", en: "Lebonrdv app screens" },
  },
  {
    name: "Oyabun",
    kinds: ["mobile"],
    category: { fr: "Web3 · Jeu mobile", en: "Web3 · Mobile game" },
    description: {
      fr: "Un univers cyber-manga où le jeu et les déplacements peuvent rapporter des récompenses. Les joueurs collectionnent des personnages NFT, les font évoluer et les échangent sur une place de marché dédiée.",
      en: "A cyber-manga world where playing and moving can earn rewards. Players collect NFT characters, level them up and trade them in a dedicated marketplace.",
    },
    skills: { fr: ["Web3", "NFT", "Play & earn", "Move & earn"], en: ["Web3", "NFTs", "Play & earn", "Move & earn"] },
    image: "/portfolio/projects/03.webp",
    imageAlt: { fr: "Interface de création de l’application Oyabun", en: "Oyabun app design and development" },
    links: [
      { label: { fr: "Site du projet", en: "Project website" }, url: "https://oyabun.io/" },
      { label: { fr: "Vidéo", en: "Video" }, url: "https://www.youtube.com/shorts/D__-9nFXEQ8" },
    ],
  },
  {
    name: "Fitfit Caisse",
    kinds: ["business"],
    category: { fr: "Restauration · Caisse iPad", en: "Food service · iPad point of sale" },
    description: {
      fr: "Une caisse iPad pour fast-food : prise de commande, impression des tickets et synchronisation avec une interface web. Elle comprend aussi l’historique, le point journalier, la billetterie et les remises.",
      en: "An iPad point-of-sale app for fast-food businesses, with order taking, receipt printing and web admin sync, plus order history, daily reporting, ticketing and discounts.",
    },
    skills: { fr: ["iPad", "Caisse", "Interface web", "Impression de tickets"], en: ["iPad", "Point of sale", "Web admin", "Receipt printing"] },
    image: "/portfolio/projects/07.webp",
    imageAlt: { fr: "Écrans de caisse et d’administration Fitfit", en: "Fitfit point-of-sale and admin screens" },
  },
  {
    name: "GENESE",
    kinds: ["mobile"],
    category: { fr: "Église · Application mobile", en: "Church · Mobile app" },
    description: {
      fr: "L’application de l’Église GENESE rassemble prédications, histoire de la communauté, programmes et événements. Elle permet aussi de recevoir des notifications, poser des questions et partager des témoignages.",
      en: "The GENESE Church app brings together sermons, community history, programs and events. Members can also receive notifications, ask questions and share testimonies.",
    },
    skills: { fr: ["Application mobile", "Contenus", "Notifications"], en: ["Mobile app", "Content", "Notifications"] },
    image: "/portfolio/projects/08.webp",
    imageAlt: { fr: "Aperçu de l’application GENESE", en: "GENESE app preview" },
  },
  {
    name: "ORIA (ex-CHAI)",
    kinds: ["web", "mobile"],
    category: { fr: "Human Design · Application mobile", en: "Human Design · Mobile app" },
    description: {
      fr: "Une application qui génère une bodygraph à partir des informations de naissance, explique le profil Human Design et répond à des questions personnalisées.",
      en: "An app that creates a personal bodygraph from birth details, explains a Human Design profile and answers tailored questions.",
    },
    skills: { fr: ["Web", "Android", "iOS", "Human Design"], en: ["Web", "Android", "iOS", "Human Design"] },
    image: "/portfolio/projects/09.webp",
    imageAlt: { fr: "Écran d’accueil de l’application ORIA", en: "ORIA app welcome screen" },
    links: [
      { label: { fr: "Site du projet", en: "Project website" }, url: "https://oriaapp.com" },
      { label: { fr: "Google Play", en: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.globodai.oriaapp" },
      { label: { fr: "App Store", en: "App Store" }, url: "https://apps.apple.com/es/app/oria-human-design/id6740399945" },
    ],
  },
  {
    name: "Ovestiaire",
    kinds: ["mobile"],
    category: { fr: "Sport · E-commerce", en: "Sports · E-commerce" },
    description: {
      fr: "Une boutique de sport d’occasion pour acheter et vendre maillots, balles, raquettes, chaussures et autres équipements, en leur offrant une seconde vie.",
      en: "A second-hand sports marketplace for buying and selling jerseys, balls, rackets, shoes and other equipment, giving each item another life.",
    },
    skills: { fr: ["E-commerce", "Seconde main", "Application mobile"], en: ["E-commerce", "Resale", "Mobile app"] },
    image: "/portfolio/projects/10.webp",
    imageAlt: { fr: "Aperçu de l’application Ovestiaire", en: "Ovestiaire app preview" },
  },
  {
    name: "Urbanea",
    kinds: ["mobile"],
    category: { fr: "Immobilier · Application mobile", en: "Real estate · Mobile app" },
    description: {
      fr: "Une application immobilière ivoirienne qui permet de découvrir les projets en cours, consulter les appartements disponibles et simuler une demande de prêt.",
      en: "An Ivorian real-estate app for exploring current developments, viewing available apartments and simulating a loan request.",
    },
    skills: { fr: ["Immobilier", "Simulation de prêt", "Application mobile"], en: ["Real estate", "Loan simulation", "Mobile app"] },
    image: "/portfolio/projects/11.webp",
    imageAlt: { fr: "Écrans de l’application immobilière Urbanea", en: "Urbanea real-estate app screens" },
  },
  {
    name: "Wiizzo (ex-Widuss)",
    kinds: ["mobile"],
    category: { fr: "Photos & vidéos · Application mobile", en: "Photos & video · Mobile app" },
    description: {
      fr: "Des albums privés pour partager photos, vidéos et commentaires avec ses proches. Les souvenirs sont organisés par événement et restent accessibles uniquement aux personnes invitées.",
      en: "Private albums for sharing photos, videos and comments with family and friends. Memories are organized by event and visible only to invited members.",
    },
    skills: { fr: ["Android", "iOS", "Albums privés", "Partage sécurisé"], en: ["Android", "iOS", "Private albums", "Secure sharing"] },
    image: "/portfolio/projects/12.webp",
    imageAlt: { fr: "Écrans de l’application Wiizzo", en: "Wiizzo app screens" },
    links: [
      { label: { fr: "Google Play", en: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.globodai.us&hl=fr" },
      { label: { fr: "App Store", en: "App Store" }, url: "https://apps.apple.com/us/app/wiizzo/id1556858267" },
    ],
  },
];
