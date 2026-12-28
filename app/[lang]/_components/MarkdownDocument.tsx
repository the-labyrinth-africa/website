import type { ReactNode } from "react";

type Block =
  | { type: "heading" | "paragraph"; text: string }
  | { type: "list" | "steps"; items: string[] };

export type CatalogueSection = { id: string; title: string; blocks: Block[] };

const isBold = (line: string) => line.startsWith("**") && line.endsWith("**");
const isBullet = (line: string) => line.startsWith("* ");
const isStep = (line: string) => /^\d+\.\s/.test(line);

/* Splits the catalogue on its "**1. Title**" lines. Anything above the first one is the cover. */
export function parseCatalogue(source: string): CatalogueSection[] {
  const lines = source.replaceAll("\\.", ".").split(/\r?\n/).map((line) => line.trim());
  const sections: CatalogueSection[] = [];
  let index = 0;

  const takeWhile = (test: (line: string) => boolean) => {
    const taken: string[] = [];
    while (index < lines.length && test(lines[index])) taken.push(lines[index++]);
    return taken;
  };

  while (index < lines.length) {
    const line = lines[index];
    const title = isBold(line) ? line.slice(2, -2) : null;

    if (title && /^\d+\.\s/.test(title)) {
      const [number] = title.split(".");
      sections.push({ id: `section-${number}`, title: title.replace(/^\d+\.\s*/, ""), blocks: [] });
      index += 1;
      continue;
    }

    const blocks = sections.at(-1)?.blocks;
    if (!line || !blocks) {
      index += 1;
    } else if (title) {
      blocks.push({ type: "heading", text: title.replace(/^\d+\.\d+\s*/, "") });
      index += 1;
    } else if (isBullet(line)) {
      blocks.push({ type: "list", items: takeWhile(isBullet).map((item) => item.slice(2)) });
    } else if (isStep(line)) {
      blocks.push({ type: "steps", items: takeWhile(isStep).map((item) => item.replace(/^\d+\.\s/, "")) });
    } else {
      const text = takeWhile((next) => Boolean(next) && !isBold(next) && !isBullet(next) && !isStep(next)).join(" ");
      blocks.push({ type: "paragraph", text });
    }
  }

  return sections;
}

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function renderBlocks(blocks: Block[]) {
  const output: ReactNode[] = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];

    if (block.type === "heading") {
      const [name, price] = block.text.split(" — ");
      if (!price) {
        output.push(<h3 key={index} className="mb-3 mt-9 type-title">{name}</h3>);
        continue;
      }
      // An offer: its description, then the indicative working time that closes it.
      const key = index;
      const details: string[] = [];
      while (blocks[index + 1]?.type === "paragraph") {
        const { text } = blocks[++index] as { text: string };
        details.push(text);
        if (text.startsWith("Temps de travail")) break;
      }
      output.push(
        <div key={key} className="my-3 rounded-3xl bg-surface-container p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="type-title">{name}</h3>
            <p className="text-2xl font-semibold tabular-nums text-primary">{price}</p>
          </div>
          {details.map((text, position) => (
            <p key={text} className={position === 0 ? "mt-3 type-body" : "mt-3 text-sm leading-6 text-on-surface-variant"}>{inline(text)}</p>
          ))}
        </div>
      );
    } else if (block.type === "list") {
      output.push(
        <ul key={index} className="my-5 list-disc space-y-2 pl-5 type-body text-on-surface-variant marker:text-primary">
          {block.items.map((item) => <li key={item}>{inline(item)}</li>)}
        </ul>
      );
    } else if (block.type === "steps") {
      output.push(
        <ol key={index} className="my-5 space-y-3">
          {block.items.map((item, position) => (
            <li key={item} className="flex items-start gap-4 type-body">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary-container text-sm font-semibold text-on-secondary-container">{position + 1}</span>
              <span className="pt-0.5">{inline(item)}</span>
            </li>
          ))}
        </ol>
      );
    } else if (block.type === "paragraph") {
      output.push(<p key={index} className="my-5 type-body text-on-surface-variant">{inline(block.text)}</p>);
    }
  }

  return output;
}

export default function MarkdownDocument({ sections }: { sections: CatalogueSection[] }) {
  return sections.map((section) => (
    <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mb-16 last:mb-0">
      <h2 id={`${section.id}-title`} className="mb-5 text-3xl font-semibold leading-tight tracking-tight">{section.title}</h2>
      {renderBlocks(section.blocks)}
    </section>
  ));
}
