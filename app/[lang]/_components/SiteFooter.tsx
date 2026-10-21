import Image from "next/image";
import type { Locale } from "../dictionaries";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const isFrench = lang === "fr";
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full shrink-0 border-t border-white/10 bg-[#050505]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/logo-blanc.svg"
            alt=""
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white">
              The Labyrinth
            </p>
            <p className="mt-2 max-w-sm text-xs leading-5 text-zinc-500">
              {isFrench
                ? "Ingénierie numérique, conseil stratégique & IA appliquée."
                : "Digital engineering, strategic consulting & applied AI."}
            </p>
          </div>
        </div>

        <div className="md:text-right">
          <a
            href="mailto:contact@thelabyrinth.africa"
            className="font-mono text-xs text-[#EFBF04] transition hover:text-white"
          >
            contact@thelabyrinth.africa
          </a>
          <p className="mt-3 text-[10px] uppercase tracking-[0.14em] text-zinc-600">
            © {year} The Labyrinth · {isFrench ? "Tous droits réservés" : "All rights reserved"}
          </p>
        </div>
      </div>
    </footer>
  );
}
