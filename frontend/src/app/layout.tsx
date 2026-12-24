import type { Metadata } from "next";
import { Amiri, Cormorant_Garamond, Noto_Sans_Arabic, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { HeadPixels } from "@/components/HeadPixels";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { env } from "@/lib/env";
import { messages } from "@/lib/i18n/messages";
import { htmlDir, htmlLang } from "@/lib/i18n/locale";
import { getLocale } from "@/lib/i18n/server";

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  variable: "--font-source",
  display: "swap",
  preload: true,
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
});
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
  preload: false,
});

const siteName = "Lamsa Glow";

export function generateMetadata(): Metadata {
  const copy = messages[getLocale()].meta;
  return {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: copy.title,
    template: `%s | ${siteName}`,
  },
  description: copy.description,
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
    locale: getLocale() === "ar" ? "ar_MA" : getLocale() === "en" ? "en_US" : "fr_MA",
    url: env.siteUrl,
    siteName,
    title: copy.ogTitle,
    description: copy.ogDescription,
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
    title: copy.ogTitle,
    description: copy.description,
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
}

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
  const locale = getLocale();
  const structured = {
    ...jsonLd,
    "@graph": [
      jsonLd["@graph"][0],
      {
        ...jsonLd["@graph"][1],
        inLanguage: locale === "ar" ? "ar-MA" : locale === "en" ? "en" : "fr-MA",
      },
    ],
  };
  return (
    <html lang={htmlLang(locale)} dir={htmlDir(locale)} className={`${sourceSans.variable} ${cormorant.variable} ${arabic.variable} ${amiri.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#6B2D3C" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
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
        <Providers locale={locale}>
          <SiteHeader />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
