"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "./dictionaries";
import { languages } from "./dictionaries";

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const router = useRouter();
  const [preference, setPreference] = useState<Locale | null>(null);

  useEffect(() => {
    if (preference) {
      document.cookie = `NEXT_LOCALE_PREFERENCE=${preference}; path=/; max-age=31536000; samesite=lax`;
    }
  }, [preference]);

  const switchTo = (code: Locale) => {
    if (code === current) return;
    setPreference(code);
    router.push(`/${code}`);
    router.refresh();
  };

  return (
    <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6 md:right-12 md:top-12">
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          aria-label={lang.label}
          title={lang.label}
          onClick={() => switchTo(lang.code)}
          className={[
            "h-7 w-10 overflow-hidden rounded-sm border transition-all",
            lang.code === current
              ? "border-[#EFBF04] opacity-100 shadow-[0_0_10px_rgba(239,191,4,0.5)]"
              : "border-white/30 opacity-60 hover:opacity-100 hover:border-white/60",
          ].join(" ")}
        >
          <Image src={lang.flag} alt={lang.label} width={80} height={56} className="h-full w-full object-cover" />
        </button>
      ))}
    </div>
  );
}
