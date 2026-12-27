"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "./dictionaries";
import { languages } from "./dictionaries";

function rememberLocale(code: Locale) {
  document.cookie = `NEXT_LOCALE_PREFERENCE=${code}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitcher({ current }: { current: Locale }) {
  const router = useRouter();
  const pathname = usePathname();

  const switchTo = (code: Locale) => {
    if (code === current) return;
    rememberLocale(code);
    router.push(pathname.replace(/^\/[^/]+/, `/${code}`));
  };

  return (
    <div role="group" aria-label={current === "fr" ? "Langue" : "Language"} className="flex shrink-0 rounded-full border border-outline">
      {languages.map((lang) => {
        const active = lang.code === current;
        return (
          <button
            key={lang.code}
            type="button"
            aria-label={lang.label}
            title={lang.label}
            aria-pressed={active}
            onClick={() => switchTo(lang.code)}
            className={`state min-h-10 min-w-11 px-3 type-label first:rounded-l-full last:rounded-r-full ${active ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant"}`}
          >
            {lang.code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
