"use client";

import { useEffect } from "react";
import type { Locale } from "../dictionaries";
import Icon from "./Icon";
import { themeStorageKey } from "./theme";

const systemQuery = "(prefers-color-scheme: dark)";

function storedTheme() {
  try {
    const value = localStorage.getItem(themeStorageKey);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export default function ThemeToggle({ lang }: { lang: Locale }) {
  useEffect(() => {
    const media = window.matchMedia(systemQuery);
    const sync = () => {
      document.documentElement.dataset.theme = storedTheme() ?? (media.matches ? "dark" : "light");
    };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const system = window.matchMedia(systemQuery).matches ? "dark" : "light";
    root.dataset.theme = next;
    try {
      // Choosing the system's own theme means following the system again.
      if (next === system) localStorage.removeItem(themeStorageKey);
      else localStorage.setItem(themeStorageKey, next);
    } catch {
      // Storage unavailable: the choice lasts for this page only.
    }
  }

  const label = lang === "fr" ? "Changer entre mode clair et mode sombre" : "Switch between light and dark mode";

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="state inline-flex size-12 shrink-0 items-center justify-center rounded-full text-on-surface-variant">
      <Icon name="dark" className="size-6 dark:hidden" />
      <Icon name="light" className="hidden size-6 dark:block" />
    </button>
  );
}
