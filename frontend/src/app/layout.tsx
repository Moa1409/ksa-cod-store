import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { HeadPixels } from "@/components/HeadPixels";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { env } from "@/lib/env";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

const siteName = "Lamsa Glow";
const defaultTitle = "Lamsa Glow | Maison de soin certifiée, livrée chez vous au Maroc";
const defaultDescription =
  "Lamsa Glow — maison de soin aux standards internationaux : masque kératine collagène, brume parfum cheveux et gummies beauté. ISO 22716 · GMP · MSDS · COA · Paiement à la livraison.";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  authors: [{ name: "Lamsa Glow" }],
  keywords: [
    "Lamsa Glow",
    "masque cheveux",
    "parfum cheveux",
    "gummies beauté",
    "kératine",
    "collagène",
    "paiement à la livraison",
    "Maroc",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: env.siteUrl,
    siteName,
    title: "Lamsa Glow | Maison de soin certifiée",
    description:
      "Actifs clairement nommés · certificats ISO et GMP · confiance à la livraison. Maison de soin pour le Maroc.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lamsa Glow — routine de la maison de soin",
        type: "image/jpeg",
      },
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Lamsa Glow — routine de la maison de soin",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lamsa Glow | Maison de soin certifiée",
    description: defaultDescription,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
    other: [{ rel: "mask-icon", url: "/logo.png" }],
  },
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${env.siteUrl}/#organization`,
      name: "Lamsa Glow",
      alternateName: "Lamsa Glow",
      url: env.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${env.siteUrl}/logo.png`,
        width: 512,
        height: 512,
      },
      image: `${env.siteUrl}/og-image.jpg`,
      sameAs: [],
    },
    {
      "@type": "WebSite",
      "@id": `${env.siteUrl}/#website`,
      url: env.siteUrl,
      name: "Lamsa Glow",
      publisher: { "@id": `${env.siteUrl}/#organization` },
      inLanguage: "fr-MA",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr" className={`${outfit.variable} ${cormorant.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#6B2D3C" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Raw head script so TikTok Pixel Helper detects ttq in initial HTML */}
        {env.enablePixels && env.tiktokPixelId ? (
          <script
            id="tiktok-pixel-head"
            dangerouslySetInnerHTML={{
              __html: `!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(obj,method){obj[method]=function(){obj.push([method].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a);ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=r;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{}};ttq.load(${JSON.stringify(env.tiktokPixelId)});ttq.page()}(window,document,"ttq");`,
            }}
          />
        ) : null}
      </head>
      <body className="font-sans">
        <HeadPixels />
        <Providers>
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
