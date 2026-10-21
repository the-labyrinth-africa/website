import Link from "next/link";
import Image from "next/image";
import type { Locale } from "../dictionaries";

export default function InteriorHeader({
  lang,
}: {
  lang: Locale;
}) {
  const backLabel = lang === "fr" ? "Retour à l’accueil" : "Back to home";

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-center px-5 pb-8 pt-10 sm:px-8 sm:pb-12 sm:pt-14">
      <Link href={`/${lang}`} aria-label={backLabel} title={backLabel} className="absolute left-5 top-8 inline-flex h-12 w-12 items-center justify-center border border-white/50 bg-black text-white shadow-[0_0_24px_rgba(255,255,255,0.08)] transition hover:border-[#EFBF04] hover:bg-[#EFBF04] hover:text-black sm:left-8 sm:top-12 sm:h-14 sm:w-14">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6 sm:h-7 sm:w-7">
          <path d="M19 12H5m0 0 7 7m-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
      <div className="inline-flex items-center justify-center p-3 sm:p-5">
        <Image src="/logo-blanc.svg" alt="The Labyrinth" width={120} height={120} className="h-[88px] w-[88px] object-contain drop-shadow-[0_0_28px_rgba(239,191,4,0.24)] sm:h-[112px] sm:w-[112px]" priority />
      </div>
    </header>
  );
}
