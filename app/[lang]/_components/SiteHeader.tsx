"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "../dictionaries";
import LanguageSwitcher from "../LanguageSwitcher";
import { buttonClass } from "./Button";
import Icon from "./Icon";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const labels = {
  fr: { nav: "Navigation principale", home: "Accueil", services: "Services", work: "Réalisations", contact: "Contact" },
  en: { nav: "Main navigation", home: "Home", services: "Services", work: "Our work", contact: "Contact" },
};

export default function SiteHeader({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const t = labels[lang];
  const items = [
    { href: `/${lang}`, label: t.home, icon: "home", activeIcon: "home_fill" },
    { href: `/${lang}/services`, label: t.services, icon: "design_services", activeIcon: "design_services_fill" },
    { href: `/${lang}/realisations`, label: t.work, icon: "apps", activeIcon: "apps_fill" },
  ] as const;

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface">
        <div className="mx-auto flex h-18 w-full max-w-7xl items-center gap-1 px-3 sm:gap-2 sm:px-8">
          <Link href={`/${lang}`} className="mr-auto rounded-lg p-1">
            <Logo className="h-12 w-auto" />
          </Link>
          <nav aria-label={t.nav} className="mr-2 hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`state rounded-full px-4 py-2.5 type-label ${active ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant"}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <LanguageSwitcher current={lang} />
          <ThemeToggle lang={lang} />
          <a href="#contact" className={buttonClass("filled", "max-md:hidden")}>{t.contact}</a>
        </div>
      </header>

      <nav aria-label={t.nav} className="fixed inset-x-0 bottom-0 z-30 bg-surface-container pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="mx-auto grid max-w-lg grid-cols-4">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={`flex flex-col items-center gap-1 pb-3 pt-2.5 text-xs font-medium ${active ? "text-on-surface" : "text-on-surface-variant"}`}>
                  <span className={`state flex h-8 w-16 items-center justify-center rounded-full ${active ? "bg-secondary-container text-on-secondary-container" : ""}`}>
                    <Icon name={active ? item.activeIcon : item.icon} />
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a href="#contact" className="flex flex-col items-center gap-1 pb-3 pt-2.5 text-xs font-medium text-on-surface-variant">
              <span className="state flex h-8 w-16 items-center justify-center rounded-full"><Icon name="chat" /></span>
              {t.contact}
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
