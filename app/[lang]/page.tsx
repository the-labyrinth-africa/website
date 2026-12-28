import Image from "next/image";
import ButtonLink from "./_components/Button";
import ContactSection from "./_components/ContactSection";
import FeaturedProject from "./_components/FeaturedProject";
import Icon, { type IconName } from "./_components/Icon";
import { LabyrinthMark } from "./_components/Logo";
import { dictionaries, type Locale } from "./dictionaries";
import { projects, yua } from "./realisations/projects";

const copyByLocale = {
  fr: {
    heroTitle: "Livre des solutions.",
    heroText: "Nous transformons les défis métier en produits numériques clairs, intelligents et conçus pour durer.",
    exploreServices: "Découvrir nos services",
    exploreWork: "Voir nos réalisations",
    visualLabel: "Le labyrinthe, jamais une impasse.",
    servicesTitle: "Du sens dans chaque système.",
    servicesIntro: "De la première idée à l’outil en production, nous rapprochons la technologie des vrais besoins.",
    engineering: "Ingénierie logicielle",
    engineeringText: "Applications Web, mobiles et desktop, API et logiciels métier conçus autour de vos usages.",
    data: "Applications data-driven",
    dataText: "Des données transformées en décisions : tableaux de bord, statistiques en temps réel, prédictions et recommandations.",
    strategy: "Stratégie & automatisation",
    strategyText: "Conseil numérique, intégration d’outils et automatisation des processus pour libérer du temps et de la valeur.",
    more: "Explorer l’offre",
    projectsTitle: "Des idées en mouvement.",
    allProjects: "Parcourir les réalisations",
    productsTitle: "Nos produits",
    teamTitle: "Une équipe qui pense et construit.",
    contactTitle: "Votre prochain projet commence ici.",
    contactText: "Parlons de vos objectifs, de vos données et de ce que la technologie peut rendre possible.",
  },
  en: {
    heroTitle: "We design solutions.",
    heroText: "We turn business challenges into clear, intelligent digital products built to last.",
    exploreServices: "Explore our services",
    exploreWork: "View selected work",
    visualLabel: "The labyrinth, never a dead end.",
    servicesTitle: "Meaning in every system.",
    servicesIntro: "From the first idea to a tool in production, we bring technology closer to real needs.",
    engineering: "Software engineering",
    engineeringText: "Web, mobile and desktop applications, APIs and business software shaped around how you work.",
    data: "Data-driven applications",
    dataText: "Turn data into decisions with dashboards, real-time statistics, predictions and recommendations.",
    strategy: "Strategy & automation",
    strategyText: "Digital consulting, connected tools and automated workflows that unlock time and value.",
    more: "Explore our services",
    projectsTitle: "Ideas in motion.",
    allProjects: "Explore all projects",
    productsTitle: "Our products",
    teamTitle: "A team that thinks and builds.",
    contactTitle: "Your next project starts here.",
    contactText: "Tell us about your goals, your data and what technology could make possible.",
  },
};

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";
  const dict = dictionaries[lang]();
  const copy = copyByLocale[lang];

  const services: { icon: IconName; title: string; text: string; tone: string }[] = [
    { icon: "code", title: copy.engineering, text: copy.engineeringText, tone: "bg-primary-container text-on-primary-container" },
    { icon: "data", title: copy.data, text: copy.dataText, tone: "bg-tertiary-container text-on-tertiary-container" },
    { icon: "automation", title: copy.strategy, text: copy.strategyText, tone: "bg-surface-container-highest text-on-surface" },
  ];

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">
      <section className="pb-8 pt-10 sm:pt-14">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <h1 className="type-display">{copy.heroTitle}</h1>
          <div>
            <p className="max-w-xl type-body-lg text-on-surface-variant">{copy.heroText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/${lang}/services`}>{copy.exploreServices}</ButtonLink>
              <ButtonLink href={`/${lang}/realisations`} variant="outlined">{copy.exploreWork}</ButtonLink>
            </div>
          </div>
        </div>
        <LabyrinthMark label={copy.visualLabel} className="mt-10 h-auto w-full sm:mt-14" />
      </section>

      <section className="py-16 sm:py-24">
        <div className="grid items-end gap-5 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <h2 className="type-headline">{copy.servicesTitle}</h2>
          <p className="max-w-xl type-body-lg text-on-surface-variant">{copy.servicesIntro}</p>
        </div>
        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className={`flex flex-col rounded-[2rem] p-7 sm:p-8 lg:min-h-80 ${service.tone}`}>
              <Icon name={service.icon} className="size-10" />
              <h3 className="mt-10 type-title lg:mt-auto">{service.title}</h3>
              <p className="mt-3 type-body">{service.text}</p>
            </article>
          ))}
        </div>
        <ButtonLink href={`/${lang}/services`} variant="tonal" className="mt-6">
          {copy.more}<Icon name="arrow" className="size-5" />
        </ButtonLink>
      </section>

      <section className="py-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <h2 className="type-headline">{copy.projectsTitle}</h2>
          <ButtonLink href={`/${lang}/realisations`} variant="tonal">
            {copy.allProjects}<Icon name="arrow" className="size-5" />
          </ButtonLink>
        </div>
        <FeaturedProject project={yua} lang={lang} as="h3" />
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {dict.works.map((work) => {
            const logo = projects.find((project) => project.name === work.name)?.image;
            return (
              <li key={work.name}>
                <a href={work.url} target="_blank" rel="noopener noreferrer" className="state flex items-center gap-4 rounded-3xl bg-surface-container-low p-4 pr-6">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-white">
                    {logo && <Image src={logo} alt="" fill sizes="64px" className="object-contain p-1" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block type-title">{work.name}</span>
                    <span className="block text-sm text-on-surface-variant">{work.type}</span>
                  </span>
                  <Icon name="open" className="size-5 text-on-surface-variant" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="grid gap-12 pt-16 sm:pt-24 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <h2 className="type-headline">{copy.teamTitle}</h2>
          <ul className="mt-8 space-y-6">
            {dict.team.map((member) => (
              <li key={member.name} className="flex items-center gap-4">
                <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-secondary-container font-semibold text-on-secondary-container">
                  {member.name.split(" ").map((part) => part[0]).join("")}
                </span>
                <span>
                  <span className="block font-semibold">{member.name}</span>
                  <span className="block text-sm leading-6 text-on-surface-variant">{member.role}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="type-title">{copy.productsTitle}</h2>
          <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant">
            {dict.products.map((product) => (
              <li key={product.name} className="flex items-baseline justify-between py-4">
                <span className="text-2xl font-semibold">{product.name}</span>
                <span className="text-sm text-on-surface-variant">{product.type}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection lang={lang} title={copy.contactTitle} intro={copy.contactText} />
    </main>
  );
}
