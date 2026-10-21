import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.*?\*\*|\*.*?\*)/g).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export default function MarkdownDocument({ source }: { source: string }) {
  const lines = source.replaceAll("\\.", ".").split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("* ")) {
      const items: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("* ")) {
        items.push(lines[index].trim().slice(2));
        index += 1;
      }
      blocks.push(
        <ul key={`list-${index}`} className="my-6 list-disc space-y-3 pl-6 text-sm leading-8 text-zinc-300 sm:my-8 sm:text-base sm:leading-8">
          {items.map((item) => <li key={item}>{inline(item)}</li>)}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={`ordered-${index}`} className="my-6 list-decimal space-y-3 pl-6 text-sm leading-8 text-zinc-300 sm:my-8 sm:text-base sm:leading-8">
          {items.map((item) => <li key={item}>{inline(item)}</li>)}
        </ol>
      );
      continue;
    }

    if (line.startsWith("**") && line.endsWith("**")) {
      const title = line.slice(2, -2);
      if (/^\d+\./.test(title)) {
        blocks.push(<h2 key={index} className="mb-6 mt-14 border-b border-white/10 pb-4 font-mono text-base font-semibold uppercase tracking-[0.12em] text-[#EFBF04] sm:mb-8 sm:mt-20 sm:pb-5 sm:text-lg">{title}</h2>);
      } else if (title === "THE LABYRINTH") {
        blocks.push(<p key={index} className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-[#EFBF04]">{title}</p>);
      } else {
        blocks.push(<h1 key={index} className="mb-8 font-mono text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">{title}</h1>);
      }
      index += 1;
      continue;
    }

    const paragraph: string[] = [line];
    index += 1;
    while (index < lines.length && lines[index].trim() && !lines[index].trim().startsWith("* ") && !/^\d+\.\s/.test(lines[index].trim()) && !(lines[index].trim().startsWith("**") && lines[index].trim().endsWith("**"))) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(<p key={index} className="my-6 text-sm leading-8 text-zinc-300 sm:my-8 sm:text-base">{inline(paragraph.join(" "))}</p>);
  }

  return <div>{blocks}</div>;
}
