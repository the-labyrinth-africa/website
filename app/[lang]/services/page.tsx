import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import InteriorHeader from "../_components/InteriorHeader";
import MarkdownDocument from "../_components/MarkdownDocument";
import ContactSection from "../_components/ContactSection";
import SiteFooter from "../_components/SiteFooter";
import type { Locale } from "../dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: lang === "en" ? "Services & Pricing - The Labyrinth" : "Services & Tarifs - The Labyrinth",
    description: lang === "en" ? "Explore The Labyrinth's services, pricing and working terms." : "Découvrez les services, tarifs et conditions de The Labyrinth.",
  };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";
  const source = await readFile(path.join(process.cwd(), "catalogue.services.md"), "utf8");
  const copy = lang === "fr"
    ? { eyebrow: "01 — Services & accompagnement", title: <>Le numérique,<br /><span className="text-[#EFBF04]">à votre mesure.</span></>, intro: "Des outils utiles, des tarifs lisibles et un accompagnement adapté à votre réalité.", download: "Télécharger le catalogue", downloadNote: "Version complète · Markdown" }
    : { eyebrow: "01 — Services & consulting", title: <>Digital,<br /><span className="text-[#EFBF04]">made for you.</span></>, intro: "Useful tools, clear pricing and support shaped around your needs.", download: "Download the catalogue", downloadNote: "Full version · Markdown" };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
    <main className="relative flex-1">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_5%,rgba(239,191,4,0.12),transparent_44%)]" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.4)_1px,transparent_1px)] [background-size:72px_72px]" />
      <InteriorHeader lang={lang} />
      <section className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
        <div className="grid items-end gap-10 border-b border-white/15 pb-12 sm:gap-14 sm:pb-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-7 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#EFBF04] sm:text-xs"><span className="h-px w-8 bg-[#EFBF04]" />{copy.eyebrow}</p>
            <h1 className="font-mono text-4xl font-medium uppercase leading-[1.14] tracking-[-0.06em] sm:text-6xl lg:text-7xl">{copy.title}</h1>
          </div>
          <div className="max-w-lg pb-1 lg:justify-self-end">
            <p className="text-base leading-8 text-zinc-300 sm:text-lg sm:leading-9">{copy.intro}</p>
            <a href="/catalogue.services.md" download className="mt-8 inline-flex items-center gap-5 bg-[#EFBF04] px-5 py-4 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white sm:px-6 sm:text-xs">
              <span>{copy.download}<small className="mt-1 block font-normal normal-case tracking-normal opacity-70">{copy.downloadNote}</small></span><span aria-hidden="true" className="text-xl">↓</span>
            </a>
          </div>
        </div>
        <div className="relative mx-auto mt-14 max-w-4xl sm:mt-20">
          <span aria-hidden="true" className="absolute -left-5 top-0 hidden h-16 w-1 bg-[#EFBF04] sm:block" />
          <article className="border border-white/10 bg-[#080808]/95 px-6 py-8 shadow-[0_30px_100px_rgba(0,0,0,0.55)] sm:px-12 sm:py-14 lg:px-20 lg:py-20">
          <MarkdownDocument source={source} />
          </article>
        </div>
        <ContactSection lang={lang} />
      </section>
    </main>
    <SiteFooter lang={lang} />
    </div>
  );
}
