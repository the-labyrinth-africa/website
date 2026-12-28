import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ButtonLink from "../_components/Button";
import Icon from "../_components/Icon";
import MarkdownDocument, { parseCatalogue } from "../_components/MarkdownDocument";
import ContactSection from "../_components/ContactSection";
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
  const sections = parseCatalogue(source);
  const copy = lang === "fr"
    ? { title: "Le numérique, à votre mesure.", intro: "Des outils utiles, des tarifs lisibles et un accompagnement adapté à votre réalité.", download: "Télécharger le catalogue", toc: "Dans le catalogue", note: null }
    : { title: "Digital, made for you.", intro: "Useful tools, clear pricing and support shaped around your needs.", download: "Download the catalogue", toc: "In the catalogue", note: "The catalogue is available in French. Contact us for details in English." };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 sm:px-8">
      <div className="grid items-end gap-6 pb-12 pt-10 sm:pb-20 sm:pt-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <h1 className="type-display">{copy.title}</h1>
        <div>
          <p className="max-w-xl type-body-lg text-on-surface-variant">{copy.intro}</p>
          <ButtonLink href="/catalogue.services.md" download className="mt-6">
            <Icon name="download" className="size-5" />{copy.download}
          </ButtonLink>
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[18rem_minmax(0,46rem)] lg:gap-16">
        <nav aria-label={copy.toc} className="self-start lg:sticky lg:top-24">
          <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:space-y-1 lg:overflow-visible lg:p-0">
            {sections.map((section) => (
              <li key={section.id} className="shrink-0">
                <a href={`#${section.id}`} lang="fr" className="state flex min-h-10 items-center rounded-lg border border-outline-variant px-4 type-label text-on-surface-variant lg:min-h-11 lg:rounded-full lg:border-0">{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          {copy.note && <p className="mb-10 rounded-2xl bg-tertiary-container p-5 text-sm text-on-tertiary-container">{copy.note}</p>}
          <article lang="fr"><MarkdownDocument sections={sections} /></article>
        </div>
      </div>

      <ContactSection lang={lang} />
    </main>
  );
}
