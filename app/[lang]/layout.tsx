import type { Metadata } from "next";
import { Google_Sans_Flex } from "next/font/google";
import Script from "next/script";
import InlineScript from "./_components/InlineScript";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";
import { themeScript } from "./_components/theme";
import type { Locale } from "./dictionaries";
import "../globals.css";

const googleSansFlex = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-google-sans-flex",
});

const metadataByLocale = {
  fr: {
    title: "Ingénierie Logicielle & Conseil - The Labyrinth",
    description:
      "The Labyrinth : expert en ingénierie logicielle, conseil en transformation numérique et développement d'applications sur mesure. Accompagnement stratégique et technique pour votre projet digital.",
    keywords:
      "ingénierie logicielle, conseil informatique, développement sur mesure, transformation numérique, Abidjan, Côte d'Ivoire, The Labyrinth",
  },
  en: {
    title: "Software Engineering & Consulting - The Labyrinth",
    description:
      "The Labyrinth: expert in software engineering, digital transformation consulting and bespoke application development. Strategic and technical support for your digital project.",
    keywords:
      "software engineering, IT consulting, bespoke development, digital transformation, Abidjan, Ivory Coast, The Labyrinth",
  },
} as const;

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === "en" ? "en" : "fr";
  const meta = metadataByLocale[locale];

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "The Labyrinth" }],
    robots: "index, follow",
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: "https://thelabyrinth.africa",
      siteName: "The Labyrinth",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
      images: [
        {
          url: "/logo-black.svg",
          width: 800,
          height: 600,
          alt: "The Labyrinth",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/logo-black.svg"],
    },
    alternates: {
      canonical: "https://www.thelabyrinth.africa",
    },
  };
}

export function generateStaticParams() {
  return [{ lang: "fr" }, { lang: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang: routeLang } = await params;
  const lang: Locale = routeLang === "en" ? "en" : "fr";

  return (
    <html
      lang={lang}
      className={`${googleSansFlex.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeScript} />
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-PKW93QB3');`}
        </Script>
        {/* End Google Tag Manager */}

        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NX168F101C"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-NX168F101C');`}
        </Script>
        {/* End Google tag */}
      </head>
      <body className="flex min-h-dvh flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PKW93QB3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <SiteHeader lang={lang} />
        {children}
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
