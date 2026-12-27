"use client";

import Image from "next/image";
import { useState } from "react";
import FeaturedProject from "../_components/FeaturedProject";
import Icon from "../_components/Icon";
import type { Locale } from "../dictionaries";
import { projects, yua, type Project, type ProjectKind } from "./projects";

const filters: { kind: ProjectKind | null; label: Record<Locale, string> }[] = [
  { kind: null, label: { fr: "Tous", en: "All" } },
  { kind: "web", label: { fr: "Sites web", en: "Websites" } },
  { kind: "mobile", label: { fr: "Applications mobiles", en: "Mobile apps" } },
  { kind: "business", label: { fr: "Logiciels métier", en: "Business software" } },
];

function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  const contain = project.imageFit === "contain";
  return (
    <li className="flex min-w-0 flex-col overflow-hidden rounded-3xl bg-surface-container-low">
      <div className={`relative aspect-[1.48] ${project.imageBackground === "light" ? "bg-white" : "bg-surface-container-highest"}`}>
        <Image
          src={project.image}
          alt={project.imageAlt[lang]}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className={contain ? `object-contain ${project.imageBackground === "light" ? "p-8" : "p-2"}` : "object-cover"}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="type-title">{project.name}</h2>
        <p className="mt-1 text-sm text-on-surface-variant">{project.category[lang]}</p>
        <p className="mt-4 text-sm leading-6 text-on-surface-variant">{project.description[lang]}</p>
        <ul className="mb-2 mt-5 flex flex-wrap gap-2" aria-label={lang === "fr" ? "Technologies et domaines" : "Technologies and areas"}>
          {project.skills[lang].map((skill) => (
            <li key={skill} className="rounded-lg border border-outline-variant px-3 py-1.5 text-xs font-medium text-on-surface-variant">{skill}</li>
          ))}
        </ul>
        {project.links && (
          <div className="-mx-3 -mb-2 mt-auto flex flex-wrap pt-3">
            {project.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label[lang]}, ${project.name}`} className="state inline-flex min-h-11 items-center gap-2 rounded-full px-3 type-label text-primary">
                {link.label[lang]}<Icon name="open" className="size-4" />
              </a>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}

export default function ProjectGrid({ lang }: { lang: Locale }) {
  const [kind, setKind] = useState<ProjectKind | null>(null);
  const visible = kind ? projects.filter((project) => project.kinds.includes(kind)) : projects;
  const rest = visible.filter((project) => project !== yua);

  return (
    <>
      <div role="group" aria-label={lang === "fr" ? "Filtrer les projets" : "Filter projects"} className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => {
          const active = filter.kind === kind;
          return (
            <button key={filter.kind ?? "all"} type="button" aria-pressed={active} onClick={() => setKind(filter.kind)} className={`state inline-flex min-h-10 items-center gap-2 rounded-lg px-4 type-label ${active ? "bg-secondary-container text-on-secondary-container" : "border border-outline-variant text-on-surface-variant"}`}>
              {active && <Icon name="check" className="-ml-1.5 size-4.5" />}
              {filter.label[lang]}
            </button>
          );
        })}
        <p aria-live="polite" className="ml-1 text-sm text-on-surface-variant">
          {visible.length} {lang === "fr" ? (visible.length > 1 ? "projets" : "projet") : (visible.length > 1 ? "projects" : "project")}
        </p>
      </div>
      <div className="mt-6 space-y-5">
        {visible.includes(yua) && <FeaturedProject project={yua} lang={lang} priority />}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => <ProjectCard key={project.name} project={project} lang={lang} />)}
        </ul>
      </div>
    </>
  );
}
