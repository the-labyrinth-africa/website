import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import SiteFooter from "./_components/SiteFooter";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";
import type { Locale } from "./dictionaries";

const dictionaries = { fr, en } as const;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang: routeLang } = await params;
  const locale: Locale = routeLang === "en" ? "en" : "fr";
  const dict = dictionaries[locale];
  const copy = locale === "fr"
    ? {
        studio: "Studio numérique indépendant · Abidjan",
        navServices: "Services",
        navWork: "Réalisations",
        navContact: "Contact",
        role: "Développeur d’Apps Web & Mobiles (Android, iOS)",
        heroTitle: <>Nous dessinons<br />le <span className="text-[#EFBF04]">prochain possible.</span></>,
        heroText: "Nous transformons les défis métier en produits numériques clairs, intelligents et conçus pour durer.",
        exploreServices: "Découvrir nos services",
        exploreWork: "Voir nos réalisations",
        visualLabel: "Le labyrinthe, jamais une impasse.",
        visualSub: "Relier les idées. Faire émerger des solutions.",
        signal: "Signal",
        insight: "Intelligence",
        impact: "Impact",
        capabilities: ["Ingénierie logicielle", "Solutions pilotées par les données", "Conseil & automatisation"],
        sectionIndex: "01 / CE QUE NOUS FAISONS",
        servicesTitle: <>Du sens dans<br />chaque <span className="text-[#EFBF04]">système.</span></>,
        servicesIntro: "De la première idée à l’outil en production, nous rapprochons la technologie des vrais besoins.",
        engineering: "Ingénierie logicielle",
        engineeringText: "Applications Web, mobiles et desktop, API et logiciels métier conçus autour de vos usages.",
        data: "Applications data-driven",
        dataText: "Des données transformées en décisions : tableaux de bord, statistiques en temps réel, prédictions et recommandations.",
        strategy: "Stratégie & automatisation",
        strategyText: "Conseil numérique, intégration d’outils et automatisation des processus pour libérer du temps et de la valeur.",
        more: "Explorer l’offre",
        sectionProjects: "02 / QUELQUES PROJETS",
        projectsTitle: "Des idées en mouvement.",
        allProjects: "Parcourir les réalisations",
        productsTitle: "Nos produits",
        teamTitle: "Une équipe qui pense et construit.",
        contactEyebrow: "ET SI ON COMMENÇAIT PAR UNE CONVERSATION ?",
        contactTitle: <>Votre prochain projet<br /><span className="text-[#EFBF04]">commence ici.</span></>,
        contactText: "Parlons de vos objectifs, de vos données et de ce que la technologie peut rendre possible.",
        emailUs: "Écrire un e-mail",
        whatsappUs: "Nous écrire sur WhatsApp",
      }
    : {
        studio: "Independent digital studio · Abidjan",
        navServices: "Services",
        navWork: "Our work",
        navContact: "Contact",
        role: "Web & Mobile App Developer (Android, iOS)",
        heroTitle: <>We design<br />what comes <span className="text-[#EFBF04]">next.</span></>,
        heroText: "We turn business challenges into clear, intelligent digital products built to last.",
        exploreServices: "Explore our services",
        exploreWork: "View selected work",
        visualLabel: "The labyrinth, never a dead end.",
        visualSub: "Connect ideas. Bring solutions to light.",
        signal: "Signal",
        insight: "Intelligence",
        impact: "Impact",
        capabilities: ["Software engineering", "Data-driven solutions", "Consulting & automation"],
        sectionIndex: "01 / WHAT WE DO",
        servicesTitle: <>Meaning in<br />every <span className="text-[#EFBF04]">system.</span></>,
        servicesIntro: "From the first idea to a tool in production, we bring technology closer to real needs.",
        engineering: "Software engineering",
        engineeringText: "Web, mobile and desktop applications, APIs and business software shaped around how you work.",
        data: "Data-driven applications",
        dataText: "Turn data into decisions with dashboards, real-time statistics, predictions and recommendations.",
        strategy: "Strategy & automation",
        strategyText: "Digital consulting, connected tools and automated workflows that unlock time and value.",
        more: "Explore our services",
        sectionProjects: "02 / A FEW PROJECTS",
        projectsTitle: "Ideas in motion.",
        allProjects: "Explore all projects",
        productsTitle: "Our products",
        teamTitle: "A team that thinks and builds.",
        contactEyebrow: "WHAT IF WE STARTED WITH A CONVERSATION?",
        contactTitle: <>Your next project<br /><span className="text-[#EFBF04]">starts here.</span></>,
        contactText: "Tell us about your goals, your data and what technology could make possible.",
        emailUs: "Send us an email",
        whatsappUs: "Message us on WhatsApp",
      };

  const services = [
    { number: "01", title: copy.engineering, text: copy.engineeringText, mark: "{}" },
    { number: "02", title: copy.data, text: copy.dataText, mark: "↗" },
    { number: "03", title: copy.strategy, text: copy.strategyText, mark: "⌘" },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#050505] text-white">
      <main>
        <section className="relative isolate min-h-[88svh] overflow-hidden border-b border-white/10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_44%,rgba(255,255,255,0.1),transparent_36%),radial-gradient(ellipse_at_12%_20%,rgba(255,255,255,0.05),transparent_30%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:76px_76px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />

          <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 px-5 py-5 sm:px-8 sm:py-7 lg:px-12">
            <Link href={`/${locale}`} className="flex items-center justify-center" aria-label="The Labyrinth">
              <Image src="/logo-blanc.svg" alt="" width={72} height={72} priority className="h-14 w-14 object-contain sm:h-16 sm:w-16" />
            </Link>
            <nav aria-label={locale === "fr" ? "Navigation principale" : "Main navigation"} className="order-3 flex w-full items-stretch justify-center border-y border-white/10 py-1 md:order-none md:w-auto md:border md:border-white/15 md:bg-white/[0.025] md:p-1">
              <Link href={`/${locale}/services`} className="group flex items-center gap-1.5 border-r border-white/10 px-2 py-2 transition-colors hover:bg-[#EFBF04] hover:text-black sm:gap-2.5 sm:px-4 md:px-3 lg:px-4">
                <span className="font-mono text-[8px] tracking-wider text-[#EFBF04] transition-colors group-hover:text-black">01</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-200 transition-colors group-hover:text-black sm:text-[10px]">{copy.navServices}</span>
                <span aria-hidden="true" className="hidden text-[10px] text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black sm:inline">↗</span>
              </Link>
              <Link href={`/${locale}/realisations`} className="group flex items-center gap-1.5 border-r border-white/10 px-2 py-2 transition-colors hover:bg-[#EFBF04] hover:text-black sm:gap-2.5 sm:px-4 md:px-3 lg:px-4">
                <span className="font-mono text-[8px] tracking-wider text-[#EFBF04] transition-colors group-hover:text-black">02</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-200 transition-colors group-hover:text-black sm:text-[10px]">{copy.navWork}</span>
                <span aria-hidden="true" className="hidden text-[10px] text-zinc-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black sm:inline">↗</span>
              </Link>
              <a href="#contact" className="group flex items-center gap-1.5 bg-[#EFBF04] px-2 py-2 text-black transition-colors hover:bg-white sm:gap-2.5 sm:px-4 md:px-3 lg:px-4">
                <span className="font-mono text-[8px] tracking-wider text-black/60">03</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] sm:text-[10px]">{copy.navContact}</span>
                <span aria-hidden="true" className="text-[10px] transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
            </nav>
            <div className="ml-auto flex items-center gap-4 md:ml-0">
              <div className="hidden text-right lg:block">
                <a href={`mailto:${dict.email}`} className="block text-xs text-zinc-300 transition hover:text-white">{dict.email}</a>
                <a href={`tel:${dict.phone.replaceAll(" ", "")}`} className="mt-1 block text-xs text-zinc-500 transition hover:text-white">{dict.phone}</a>
              </div>
              <LanguageSwitcher current={locale} />
            </div>
          </header>

          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-white/10 px-5 py-3 font-mono text-[10px] tracking-wide text-zinc-300 sm:px-8 lg:hidden">
            <a href={`mailto:${dict.email}`} className="transition hover:text-white">{dict.email}</a>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <a href={`tel:${dict.phone.replaceAll(" ", "")}`} className="transition hover:text-white">{dict.phone}</a>
          </div>

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:min-h-[70svh] lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-12 lg:pt-2">
            <div className="relative z-10 max-w-3xl">
              <p className="mb-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-300 sm:text-xs">
                <span className="h-px w-9 bg-zinc-400" />
                {copy.studio}
              </p>
              <h1 className="font-mono text-[clamp(3rem,8vw,7.5rem)] font-medium uppercase leading-[0.98] tracking-[-0.09em]">
                {copy.heroTitle}
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-zinc-300 sm:mt-9 sm:text-lg sm:leading-9">
                {copy.heroText}
              </p>
              <p className="mt-5 border-l border-white/50 pl-4 font-mono text-xs uppercase leading-6 tracking-[0.09em] text-white sm:text-sm">{copy.role}</p>
              <div className="mt-9 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:items-center">
                <Link href={`/${locale}/services`} className="inline-flex min-h-12 items-center justify-center gap-5 bg-white px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.13em] text-black transition hover:bg-zinc-200">
                  {copy.exploreServices}<span aria-hidden="true" className="text-base">↗</span>
                </Link>
                <Link href={`/${locale}/realisations`} className="inline-flex min-h-12 items-center justify-center border border-white/30 px-5 font-mono text-[10px] uppercase tracking-[0.13em] text-white transition hover:border-white hover:bg-white/10">
                  {copy.exploreWork}
                </Link>
              </div>
            </div>

            <div className="relative mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center lg:justify-self-end" role="img" aria-label={copy.visualLabel}>
              <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-white/10" />
              <div aria-hidden="true" className="absolute inset-[18%] rotate-45 border border-[#EFBF04]/30" />
              <div aria-hidden="true" className="absolute inset-[29%] -rotate-12 border border-white/15" />
              <div aria-hidden="true" className="absolute left-1/2 top-[5%] h-[90%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
              <div aria-hidden="true" className="absolute left-[5%] top-1/2 h-px w-[90%] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="relative z-10 flex h-[38%] w-[38%] flex-col items-center justify-center border border-[#EFBF04]/45 bg-[#090909]/90 shadow-[0_0_90px_rgba(255,255,255,0.08)]">
                <Image src="/logo-blanc.svg" alt="The Labyrinth" width={112} height={112} className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
                <span className="mt-3 max-w-[12rem] px-2 text-center font-mono text-[9px] uppercase leading-4 tracking-[0.12em] text-zinc-300">{copy.visualLabel}</span>
              </div>

              <div className="absolute left-[4%] top-[22%] border border-white/15 bg-[#090909]/90 px-3 py-2 backdrop-blur sm:px-4 sm:py-3">
                <span className="block font-mono text-[8px] uppercase tracking-[0.17em] text-zinc-500">01 / {copy.signal}</span>
                <span className="mt-1 block text-[10px] text-white sm:text-xs">{copy.capabilities[0]}</span>
              </div>
              <div className="absolute right-[1%] top-[18%] border border-[#EFBF04]/35 bg-[#090909]/95 px-3 py-2 backdrop-blur sm:px-4 sm:py-3">
                <span className="block font-mono text-[8px] uppercase tracking-[0.17em] text-[#EFBF04]">02 / {copy.insight}</span>
                <span className="mt-1 block text-[10px] text-white sm:text-xs">{copy.capabilities[1]}</span>
              </div>
              <div className="absolute bottom-[13%] left-[14%] border border-white/15 bg-[#090909]/90 px-3 py-2 backdrop-blur sm:px-4 sm:py-3">
                <span className="block font-mono text-[8px] uppercase tracking-[0.17em] text-zinc-500">03 / {copy.impact}</span>
                <span className="mt-1 block text-[10px] text-white sm:text-xs">{copy.capabilities[2]}</span>
              </div>
              <span aria-hidden="true" className="absolute right-[20%] top-[17%] h-2 w-2 rounded-full bg-[#EFBF04] shadow-[0_0_18px_5px_rgba(255,255,255,0.45)]" />
              <span aria-hidden="true" className="absolute bottom-[19%] right-[18%] h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(255,255,255,0.4)]" />
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/10 px-5 py-4 font-mono text-[8px] uppercase tracking-[0.16em] text-zinc-600 sm:px-8 sm:text-[9px] lg:px-12">
            <span>Software · Data · Intelligence</span>
            <span>Abidjan, CI <span className="ml-2 text-[#EFBF04]">●</span></span>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-[#EFBF04] sm:text-[10px]">
                <span className="h-px w-8 bg-[#EFBF04]" />{copy.sectionIndex}
              </p>
              <h2 className="font-mono text-4xl uppercase leading-[1.04] tracking-[-0.07em] sm:text-6xl">{copy.servicesTitle}</h2>
            </div>
            <div className="lg:pt-12">
              <p className="max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg sm:leading-9">{copy.servicesIntro}</p>
              <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
                {services.map((service) => (
                  <article key={service.number} className="group min-h-64 bg-[#080808] p-5 transition-colors hover:bg-[#0d0d0d] sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[9px] tracking-[0.16em] text-[#EFBF04]">{service.number}</span>
                      <span aria-hidden="true" className="font-mono text-xl text-white/30 transition group-hover:text-[#EFBF04]">{service.mark}</span>
                    </div>
                    <h3 className="mt-12 font-mono text-sm uppercase leading-6 tracking-wide text-white sm:text-base">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-zinc-500">{service.text}</p>
                  </article>
                ))}
              </div>
              <Link href={`/${locale}/services`} className="mt-6 inline-flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 transition hover:text-[#EFBF04]">
                {copy.more}<span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#090909]">
          <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12 lg:py-28">
            <div>
              <p className="mb-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-[#EFBF04] sm:text-[10px]">
                <span className="h-px w-8 bg-[#EFBF04]" />{copy.sectionProjects}
              </p>
              <h2 className="font-mono text-4xl uppercase leading-[1.04] tracking-[-0.07em] sm:text-5xl">{copy.projectsTitle}</h2>
              <Link href={`/${locale}/realisations`} className="mt-8 inline-flex min-h-11 items-center gap-4 border border-white/20 px-4 font-mono text-[9px] uppercase tracking-[0.13em] text-white transition hover:border-[#EFBF04] hover:text-[#EFBF04]">
                {copy.allProjects}<span aria-hidden="true">↗</span>
              </Link>
              <div className="mt-14 border-t border-white/10 pt-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">{copy.productsTitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {dict.products.map((product) => (
                    <span key={product.name} className="border border-white/10 px-3 py-2 text-xs text-white">
                      {product.name}<span className="ml-2 text-zinc-600">/ {product.type}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="divide-y divide-white/10 border-y border-white/10">
                {dict.works.map((work, index) => (
                  <a key={work.name} href={work.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-5 py-5 sm:py-6">
                    <span className="flex min-w-0 items-center gap-4 sm:gap-6">
                      <span className="font-mono text-[9px] text-zinc-600">0{index + 1}</span>
                      <span className="truncate text-lg tracking-tight text-white transition group-hover:text-[#EFBF04] sm:text-2xl">{work.name}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-4">
                      <span className="hidden font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-600 sm:inline">{work.type}</span>
                      <span aria-hidden="true" className="text-lg text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EFBF04]">↗</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">{copy.teamTitle}</h3>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {dict.team.map((member) => (
                    <span key={member.name} className="text-xs text-zinc-400">{member.name}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,255,255,0.08),transparent_55%)]" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-9 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12 lg:py-32">
            <div>
              <p className="mb-6 font-mono text-[9px] uppercase tracking-[0.2em] text-[#EFBF04] sm:text-[10px]">{copy.contactEyebrow}</p>
              <h2 className="font-mono text-4xl uppercase leading-[1.04] tracking-[-0.07em] sm:text-6xl">{copy.contactTitle}</h2>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">{copy.contactText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={`mailto:${dict.email}`} className="inline-flex min-h-12 items-center justify-center gap-4 bg-[#EFBF04] px-5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white">
                {copy.emailUs}<span aria-hidden="true">↗</span>
              </a>
              <a href="https://wa.me/2250101014650" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-4 border border-white/25 px-5 font-mono text-[9px] uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white/10">
                {copy.whatsappUs}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 border-t border-white/10 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <a href={`tel:${dict.phone.replaceAll(" ", "")}`} className="transition hover:text-white">{dict.phone}</a>
            <a href={`mailto:${dict.email}`} className="transition hover:text-white">{dict.email}</a>
          </div>
        </section>
      </main>
      <SiteFooter lang={locale} />
    </div>
  );
}
