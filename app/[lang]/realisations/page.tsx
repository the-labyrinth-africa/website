import type { Metadata } from "next";
import ContactSection from "../_components/ContactSection";
import type { Locale } from "../dictionaries";
import ProjectGrid from "./ProjectGrid";

export async function generateMetadata({ params }: PageProps<"/[lang]/realisations">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Selected Projects - The Labyrinth" : "Nos réalisations - The Labyrinth",
    description: lang === "en"
      ? "Mobile apps, business software and digital products by The Labyrinth."
      : "Applications mobiles, logiciels métier et produits numériques réalisés par The Labyrinth.",
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/realisations">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";
  const copy = lang === "fr"
    ? {
        title: "Des idées devenues réelles.",
        intro: "Du mobile au Web3, en passant par les outils métier, voici quelques produits auxquels nous avons contribué.",
      }
    : {
        title: "Ideas made real.",
        intro: "From mobile apps to Web3 and business tools, here are some of the products we have helped build.",
      };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">
      <div className="grid items-end gap-6 pb-10 pt-10 sm:pt-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <h1 className="type-display">{copy.title}</h1>
        <p className="max-w-xl type-body-lg text-on-surface-variant">{copy.intro}</p>
      </div>
      <ProjectGrid lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
