import { dictionaries, type Locale } from "../dictionaries";
import Logo from "./Logo";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const dict = dictionaries[lang]();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-container-low pb-20 md:pb-0">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-on-surface-variant">{dict.tagline}</p>
        </div>
        <address className="text-sm not-italic leading-7 text-on-surface-variant md:text-right">
          <a href={`mailto:${dict.email}`} className="text-primary underline-offset-4 hover:underline">{dict.email}</a><br />
          <a href={`tel:${dict.phone.replaceAll(" ", "")}`} className="text-primary underline-offset-4 hover:underline">{dict.phone}</a><br />
          {dict.address}<br />
          © {year} The Labyrinth. {lang === "fr" ? "Tous droits réservés." : "All rights reserved."}
        </address>
      </div>
    </footer>
  );
}
