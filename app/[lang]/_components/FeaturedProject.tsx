import Image from "next/image";
import type { Locale } from "../dictionaries";
import type { Project } from "../realisations/projects";
import ButtonLink from "./Button";

export default function FeaturedProject({ project, lang, as: Heading = "h2", priority }: { project: Project; lang: Locale; as?: "h2" | "h3"; priority?: boolean }) {
  return (
    <article className="grid overflow-hidden rounded-[2rem] bg-surface-container-high lg:grid-cols-[1.2fr_1fr]">
      <div className="relative aspect-[1.48] lg:aspect-auto lg:min-h-[26rem]">
        <Image src={project.image} alt={project.imageAlt[lang]} fill priority={priority} sizes="(min-width: 1024px) 680px, 100vw" className="object-cover object-[70%_50%]" />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <Heading className="type-headline">{project.name}</Heading>
        <p className="mt-2 text-sm text-on-surface-variant">{project.category[lang]}</p>
        <p className="mt-5 type-body text-on-surface-variant">{project.description[lang]}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {project.links?.map((link, index) => (
            <ButtonLink key={link.url} href={link.url} variant={index === 0 ? "filled" : "outlined"}>{link.label[lang]}</ButtonLink>
          ))}
        </div>
      </div>
    </article>
  );
}
