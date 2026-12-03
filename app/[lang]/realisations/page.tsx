import type { Metadata } from "next";
import Image from "next/image";
import InteriorHeader from "../_components/InteriorHeader";
import ContactSection from "../_components/ContactSection";
import SiteFooter from "../_components/SiteFooter";
import type { Locale } from "../dictionaries";

type Project = {
  name: string;
  category: { fr: string; en: string };
  description: { fr: string; en: string };
  skills: { fr: string[]; en: string[] };
  image?: string;
  imageFit?: "cover" | "contain";
  imageBackground?: "dark" | "light";
  imageAlt?: { fr: string; en: string };
  links?: { label: string; url: string }[];
};

const projects: Project[] = [
  {
    name: "Sparkline Groupe",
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
    links: [{ label: "Visiter le site", url: "https://www.sparklinegroupe.com" }],
  },
  {
    name: "Voix de Femme",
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
    links: [{ label: "Visiter le site", url: "https://voixdefemme.org/" }],
  },
  {
    name: "Ayou Consult",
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
    links: [{ label: "Visiter le site", url: "https://ayouconsult.com/" }],
  },
  {
    name: "Nature Saine",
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
    links: [{ label: "Visiter le site", url: "https://natursaine.com" }],
  },
  {
    name: "Multilives",
    category: { fr: "Streaming · Application mobile", en: "Streaming · Mobile app" },
    description: {
      fr: "Une application Android qui diffuse un même direct sur Facebook, YouTube et Twitch. Elle s’appuie sur le protocole RTMP et l’intégration des API de chaque plateforme.",
      en: "An Android app that streams one live video to Facebook, YouTube and Twitch. It uses RTMP and integrates each platform’s APIs.",
    },
    skills: { fr: ["Android", "RTMP", "Diffusion en direct"], en: ["Android", "RTMP", "Live streaming"] },
    image: "/portfolio/projects/multilives.webp",
    imageAlt: { fr: "Écrans de l’application Multilives", en: "Multilives app screens" },
    links: [{ label: "Voir la démonstration", url: "https://www.youtube.com/watch?v=hiYTwSdGY1c" }],
  },
  {
    name: "Lebonrdv",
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
    category: { fr: "Web3 · Jeu mobile", en: "Web3 · Mobile game" },
    description: {
      fr: "Un univers cyber-manga où le jeu et les déplacements peuvent rapporter des récompenses. Les joueurs collectionnent des personnages NFT, les font évoluer et les échangent sur une place de marché dédiée.",
      en: "A cyber-manga world where playing and moving can earn rewards. Players collect NFT characters, level them up and trade them in a dedicated marketplace.",
    },
    skills: { fr: ["Web3", "NFT", "Play & earn", "Move & earn"], en: ["Web3", "NFTs", "Play & earn", "Move & earn"] },
    image: "/portfolio/projects/03.webp",
    imageAlt: { fr: "Interface de création de l’application Oyabun", en: "Oyabun app design and development" },
    links: [
      { label: "Site du projet", url: "https://oyabun.io/" },
      { label: "Vidéo", url: "https://www.youtube.com/shorts/D__-9nFXEQ8" },
    ],
  },
  {
    name: "Côte d’Ivoire Identité",
    category: { fr: "Services publics · Identité numérique", en: "Public services · Digital identity" },
    description: {
      fr: "Une application qui regroupe les documents d’identité au format numérique et facilite la génération de démarches administratives comme un certificat de résidence ou une preuve de vie.",
      en: "An app that brings identity documents together digitally and makes it easier to obtain administrative documents such as a residence certificate or proof of life.",
    },
    skills: { fr: ["Android", "Identité numérique", "Services administratifs"], en: ["Android", "Digital identity", "Public services"] },
    image: "/portfolio/projects/04.webp",
    imageAlt: { fr: "Écran de l’application Côte d’Ivoire Identité", en: "Côte d’Ivoire Identité app screen" },
    links: [
      { label: "identite.ci", url: "https://identite.ci" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.asernum.ci_identite" },
    ],
  },
  {
    name: "Enrôlement District & Carte Pro",
    category: { fr: "Biométrie · Applications Android", en: "Biometrics · Android apps" },
    description: {
      fr: "Deux applications d’enrôlement biométrique pour les employés du District d’Abidjan et les professionnels. Elles fonctionnent avec des terminaux équipés de lecteurs d’empreintes et de reconnaissance faciale.",
      en: "Two biometric enrollment apps for Abidjan District employees and professionals, built for devices with fingerprint readers and facial recognition.",
    },
    skills: { fr: ["Android natif", "Kotlin", "Empreinte digitale", "Reconnaissance faciale"], en: ["Native Android", "Kotlin", "Fingerprint", "Face recognition"] },
    image: "/portfolio/projects/05.webp",
    imageAlt: { fr: "Écran de l’application d’enrôlement biométrique", en: "Biometric enrollment app screen" },
    links: [{ label: "identite.ci", url: "https://identite.ci" }],
  },
  {
    name: "Fitfit Caisse",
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
    category: { fr: "Human Design · Application mobile", en: "Human Design · Mobile app" },
    description: {
      fr: "Une application qui génère une bodygraph à partir des informations de naissance, explique le profil Human Design et répond à des questions personnalisées.",
      en: "An app that creates a personal bodygraph from birth details, explains a Human Design profile and answers tailored questions.",
    },
    skills: { fr: ["Web", "Android", "iOS", "Human Design"], en: ["Web", "Android", "iOS", "Human Design"] },
    image: "/portfolio/projects/09.webp",
    imageAlt: { fr: "Écran d’accueil de l’application ORIA", en: "ORIA app welcome screen" },
    links: [
      { label: "Site du projet", url: "https://oriaapp.com" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.globodai.oriaapp" },
      { label: "App Store", url: "https://apps.apple.com/es/app/oria-human-design/id6740399945" },
    ],
  },
  {
    name: "Ovestiaire",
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
    category: { fr: "Photos & vidéos · Application mobile", en: "Photos & video · Mobile app" },
    description: {
      fr: "Des albums privés pour partager photos, vidéos et commentaires avec ses proches. Les souvenirs sont organisés par événement et restent accessibles uniquement aux personnes invitées.",
      en: "Private albums for sharing photos, videos and comments with family and friends. Memories are organized by event and visible only to invited members.",
    },
    skills: { fr: ["Android", "iOS", "Albums privés", "Partage sécurisé"], en: ["Android", "iOS", "Private albums", "Secure sharing"] },
    image: "/portfolio/projects/12.webp",
    imageFit: "contain",
    imageAlt: { fr: "Écrans de l’application Wiizzo", en: "Wiizzo app screens" },
    links: [
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.globodai.us&hl=fr" },
      { label: "App Store", url: "https://apps.apple.com/us/app/wiizzo/id1556858267" },
    ],
  },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/realisations">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Selected Projects - The Labyrinth" : "Nos réalisations - The Labyrinth",
    description: lang === "en"
      ? "Mobile apps, business software and digital products from Modeste Kouadio's portfolio."
      : "Applications mobiles, logiciels métier et produits numériques issus du portfolio de Modeste Kouadio.",
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/realisations">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";
  const copy = lang === "fr"
    ? {
        eyebrow: "02 — Nos réalisations",
        title: <>Des idées<br /><span className="text-[#EFBF04]">devenues réelles.</span></>,
        intro: "Du mobile au Web3, en passant par les outils métier, voici quelques produits auxquels nous avons contribué.",
        count: "projets présentés",
        project: "Projet",
      }
    : {
        eyebrow: "02 — Selected work",
        title: <>Ideas made<br /><span className="text-[#EFBF04]">real.</span></>,
        intro: "From mobile apps to Web3 and business tools, here are some of the products we have helped build.",
        count: "projects presented",
        project: "Project",
      };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <main className="relative flex-1">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(239,191,4,0.12),transparent_36%)]" />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:72px_72px]" />
        <InteriorHeader lang={lang} />
        <section className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:px-12">
          <div className="grid items-end gap-10 border-b border-white/15 pb-12 sm:gap-14 sm:pb-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-7 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#EFBF04] sm:text-xs"><span className="h-px w-8 bg-[#EFBF04]" />{copy.eyebrow}</p>
              <h1 className="font-mono text-4xl font-medium uppercase leading-[1.14] tracking-[-0.06em] sm:text-6xl lg:text-7xl">{copy.title}</h1>
            </div>
            <div className="max-w-lg lg:justify-self-end">
              <p className="text-base leading-8 text-zinc-300 sm:text-lg sm:leading-9">{copy.intro}</p>
              <div className="mt-8 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:text-xs"><span className="text-3xl font-light tracking-tight text-white">{String(projects.length).padStart(2, "0")}</span><span className="h-px w-10 bg-[#EFBF04]" />{copy.count}</div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {projects.map((project, index) => (
              <article key={project.name} className="group flex min-w-0 flex-col overflow-hidden border border-white/10 bg-[#080808]/90 transition-colors duration-300 hover:border-[#EFBF04]/50">
                <div className={`relative flex aspect-[1.48] items-center justify-center overflow-hidden ${project.imageBackground === "light" ? "bg-white" : "bg-[#111]"}`}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt?.[lang] ?? project.name}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={project.imageFit === "contain"
                        ? `object-contain ${project.imageBackground === "light" ? "p-7" : "p-2"}`
                        : "object-cover transition duration-500 group-hover:scale-[1.03]"}
                    />
                  ) : (
                    <div aria-label={project.imageAlt?.[lang] ?? project.name} className="text-center font-mono">
                      <span className="block text-4xl font-semibold tracking-[0.18em] text-[#EFBF04]">AYOU</span>
                      <span className="mt-2 block text-[10px] uppercase tracking-[0.35em] text-zinc-400">Consult</span>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#EFBF04] backdrop-blur">{String(index + 1).padStart(2, "0")} / {copy.project}</span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-mono text-[9px] uppercase leading-5 tracking-[0.15em] text-zinc-500">{project.category[lang]}</p>
                  <h2 className="mt-3 text-xl font-medium tracking-tight text-white sm:text-2xl">{project.name}</h2>
                  <p className="mt-4 flex-1 text-sm leading-7 text-zinc-400">{project.description[lang]}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={lang === "fr" ? "Technologies et domaines" : "Technologies and areas"}>
                    {project.skills[lang].map((skill) => (
                      <li key={skill} className="border border-white/10 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-zinc-400">{skill}</li>
                    ))}
                  </ul>
                  {project.links && (
                    <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4">
                      {project.links.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.1em] text-white transition hover:text-[#EFBF04]">
                          {link.label}<span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <ContactSection lang={lang} />
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
