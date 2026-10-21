import type { Metadata } from "next";
import Image from "next/image";
import InteriorHeader from "../_components/InteriorHeader";
import ContactSection from "../_components/ContactSection";
import SiteFooter from "../_components/SiteFooter";
import type { Locale } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/realisations">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Selected Projects - The Labyrinth" : "Nos réalisations - The Labyrinth",
    description: lang === "en" ? "Websites and digital projects delivered for our clients." : "Les sites et projets numériques réalisés pour nos clients.",
  };
}

const projects = [
  {
    name: "Sparkline Groupe",
    logo: "/client-logos/sparkline-groupe.png",
    kind: { fr: "Communication & impression", en: "Communications & print" },
    description: {
      fr: "Groupe spécialisé dans la communication visuelle et les solutions d’impression personnalisées pour les entreprises et les organisations.",
      en: "A group specializing in visual communication and custom print solutions for businesses and organizations.",
    },
    url: "https://www.sparklinegroupe.com",
    action: { fr: "Visiter le site", en: "Visit website" },
  },
  {
    name: "Voix de Femme",
    logo: "/client-logos/voix-de-femme.png",
    kind: { fr: "Association", en: "Non-profit organization" },
    description: {
      fr: "Organisation engagée pour la prise de parole, la représentation et l’accompagnement des femmes.",
      en: "An organization supporting women's voices, representation and empowerment.",
    },
    url: "https://voixdefemme.org/",
    action: { fr: "Visiter le site", en: "Visit website" },
  },
  {
    name: "Nature Saine",
    logo: "/client-logos/nature-saine.jpg",
    kind: { fr: "Bien-être naturel", en: "Natural wellness" },
    description: {
      fr: "Une marque dédiée aux plantes et au bien-être au naturel.",
      en: "A brand focused on plants and natural wellbeing.",
    },
    url: "https://natursaine.com",
    action: { fr: "Visiter le site", en: "Visit website" },
  },
  {
    name: "ETAM SARL",
    logo: "/client-logos/etam.jpg",
    kind: { fr: "Électricité & ingénierie", en: "Electrical engineering" },
    description: {
      fr: "Entreprise ivoirienne intervenant dans les domaines de l’électricité, des réseaux et du génie civil.",
      en: "An Ivorian company working in electricity, networks and civil engineering.",
    },
    url: "mailto:contact@thelabyrinth.africa?subject=Acc%C3%A8s%20au%20projet%20KAyely%20Travel",
    action: { fr: "Demander l’accès au projet", en: "Request project access" },
  },
  {
    name: "Kayely Travel Tours",
    logo: "/client-logos/kayely-travel.jpeg",
    kind: { fr: "Voyage & tourisme", en: "Travel & tourism" },
    description: {
      fr: "Agence de voyage et de tourisme qui accompagne ses clients dans l’organisation de leurs déplacements et séjours.",
      en: "A travel and tourism agency helping clients plan trips and stays.",
    },
    url: "https://kayelytraveltours.com/",
    action: { fr: "Visiter le site", en: "Visit website" },
  },
] as const;

export default async function ProjectsPage({ params }: PageProps<"/[lang]/realisations">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";
  const copy = lang === "fr"
    ? { eyebrow: "02 — Nos réalisations", title: <>Des idées<br /><span className="text-[#EFBF04]">devenues réelles.</span></>, intro: "Chaque collaboration commence par une écoute attentive et se concrétise en une expérience numérique utile, pensée pour durer.", count: "05 clients accompagnés", project: "Projet client" }
    : { eyebrow: "02 — Selected work", title: <>Ideas made<br /><span className="text-[#EFBF04]">real.</span></>, intro: "Every collaboration starts with careful listening and becomes a useful digital experience, built to last.", count: "05 clients supported", project: "Client project" };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
    <main className="relative flex-1">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(239,191,4,0.12),transparent_36%)]" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:72px_72px]" />
      <InteriorHeader lang={lang} />
      <section className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
        <div className="grid items-end gap-10 border-b border-white/15 pb-12 sm:gap-14 sm:pb-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-7 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#EFBF04] sm:text-xs"><span className="h-px w-8 bg-[#EFBF04]" />{copy.eyebrow}</p>
            <h1 className="font-mono text-4xl font-medium uppercase leading-[1.14] tracking-[-0.06em] sm:text-6xl lg:text-7xl">{copy.title}</h1>
          </div>
          <div className="max-w-lg lg:justify-self-end">
            <p className="text-base leading-8 text-zinc-300 sm:text-lg sm:leading-9">{copy.intro}</p>
            <div className="mt-8 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:text-xs"><span className="text-3xl font-light tracking-tight text-white">05</span><span className="h-px w-10 bg-[#EFBF04]" />{copy.count}</div>
          </div>
        </div>
        <div className="mt-12 space-y-6 sm:mt-16 sm:space-y-8">
          {projects.map((project, index) => (
            <article key={project.name} className="group relative overflow-hidden border border-white/10 bg-[#080808]/90 transition-colors duration-300 hover:border-[#EFBF04]/50">
              <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-16 font-mono text-[180px] font-bold leading-none text-white/[0.025] sm:-right-2 sm:-top-24 sm:text-[250px]">{String(index + 1).padStart(2, "0")}</div>
              <div className={`relative flex flex-col gap-8 p-6 sm:items-center sm:gap-10 sm:p-9 lg:p-10 ${index % 2 === 1 ? "sm:flex-row-reverse" : "sm:flex-row"}`}>
              <div className="mx-auto flex h-[250px] w-[250px] max-w-full shrink-0 items-center justify-center border border-white/15 bg-white p-7 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:mx-0">
                <Image src={project.logo} alt={`Logo ${project.name}`} width={250} height={250} className="h-full w-full object-contain" sizes="250px" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col py-1 sm:py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EFBF04]">{String(index + 1).padStart(2, "0")} <span className="mx-2 text-white/30">/</span> {copy.project}</p>
                <h2 className="mt-5 text-2xl font-medium tracking-tight sm:text-3xl">{project.name}</h2>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">{project.kind[lang]}</p>
                <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">{project.description[lang]}</p>
                <a href={project.url} target={project.url.startsWith("mailto:") ? undefined : "_blank"} rel={project.url.startsWith("mailto:") ? undefined : "noopener noreferrer"} className="mt-8 inline-flex w-fit items-center gap-3 bg-white/5 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition hover:bg-[#EFBF04] hover:text-black">
                  {project.action[lang]} <span aria-hidden="true" className="text-base">↗</span>
                </a>
              </div>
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
