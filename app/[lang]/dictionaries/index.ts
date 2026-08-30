import { fr } from "./fr";
import { en } from "./en";

export type Locale = "fr" | "en";

export const dictionaries = {
  fr: () => fr,
  en: () => en,
} as const;

export const languages: { code: Locale; flag: string; label: string }[] = [
  { code: "fr", flag: "/flag-fr.svg", label: "Français" },
  { code: "en", flag: "/flag-en.svg", label: "English" },
];

export const defaultLocale: Locale = "fr";

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries;

export const getDictionary = (locale: Locale) => dictionaries[locale]();
