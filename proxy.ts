import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["fr", "en"];
const localePreferenceCookie = "NEXT_LOCALE_PREFERENCE";

function getBrowserLocale(acceptLanguage: string | null) {
  const preferredLanguages = (acceptLanguage ?? "")
    .split(",")
    .map((entry, index) => {
      const [range, ...parameters] = entry.trim().toLowerCase().split(";");
      const qualityParameter = parameters.find((parameter) =>
        parameter.trim().startsWith("q=")
      );
      const quality = qualityParameter
        ? Number(qualityParameter.trim().slice(2))
        : 1;

      return { range, quality, index };
    })
    .filter(({ range, quality }) => range && range !== "*" && quality > 0 && quality <= 1)
    .sort((left, right) => right.quality - left.quality || left.index - right.index);

  for (const { range } of preferredLanguages) {
    const language = range.split("-")[0];
    if (locales.includes(language)) return language;
  }

  return "fr";
}

function getLocale(request: NextRequest) {
  const cookieLocale = request.cookies.get(localePreferenceCookie)?.value;

  if (cookieLocale && locales.includes(cookieLocale)) {
    return cookieLocale;
  }

  return getBrowserLocale(request.headers.get("accept-language"));
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathnameHasLocale = locales.some(
    (locale) =>
      pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  const locale = getLocale(request);

  request.nextUrl.pathname = `/${locale}${pathname}`;

  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: "/((?!api(?:/|$)|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:svg|png|jpe?g|webp|gif|md)$).*)",
};
