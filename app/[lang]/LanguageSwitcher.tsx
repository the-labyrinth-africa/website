"use client";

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
    <div className="flex shrink-0 items-center gap-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          aria-label={lang.label}
          title={lang.label}
          aria-pressed={lang.code === current}
          onClick={() => switchTo(lang.code)}
          className={[
            "min-w-10 rounded-sm border px-2 py-1 font-mono text-[10px] font-semibold tracking-wider transition-colors",
            lang.code === current
              ? "border-[#EFBF04] text-[#EFBF04]"
              : "border-white/30 text-zinc-400 hover:border-white hover:text-white",
          ].join(" ")}
        >
          {lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
