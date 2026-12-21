import type { Metadata } from "next";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const lp = messages[getLocale()].lp;
  return {
    title: lp.metaTitle,
    description: lp.metaDescription,
    openGraph: {
      title: `Lamsa Glow | ${lp.metaTitle}`,
      description: lp.metaDescription,
    },
    twitter: {
      title: `Lamsa Glow | ${lp.metaTitle}`,
      description: lp.metaDescription,
    },
    alternates: { canonical: "/lp" },
  };
}

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
