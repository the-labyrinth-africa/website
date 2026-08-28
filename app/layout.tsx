import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ingénierie Logicielle & Conseil - The Labyrinth",
  description: "The Labyrinth : expert en ingénierie logicielle, conseil en transformation numérique et développement d'applications sur mesure. Accompagnement stratégique et technique pour votre projet digital.",
  keywords: "ingénierie logicielle, conseil informatique, développement sur mesure, transformation numérique, Abidjan, Côte d'Ivoire, The Labyrinth",
  authors: [{ name: "The Labyrinth" }],
  robots: "index, follow",
  openGraph: {
    title: "Ingénierie Logicielle & Conseil - The Labyrinth",
    description: "Expert en ingénierie logicielle et conseil en transformation numérique. Développement d'applications sur mesure et accompagnement stratégique.",
    url: "https://thelabyrinth.africa",
    siteName: "The Labyrinth",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/logo-blanc.svg",
        width: 800,
        height: 600,
        alt: "The Labyrinth - Ingénierie Logicielle & Conseil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ingénierie Logicielle & Conseil - The Labyrinth",
    description: "Expert en ingénierie logicielle et conseil en transformation numérique.",
    images: ["/logo-black.svg"],
  },
  alternates: {
    canonical: "https://www.thelabyrinth.africa",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>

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
      <body className="min-h-full flex flex-col">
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
        {children}
      </body>
    </html>
  );
}