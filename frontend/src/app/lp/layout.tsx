import type { Metadata } from "next";

// Deliberately generic — no product names, no health/beauty-outcome claims.
// This page is used to warm up ad accounts, so its content + metadata must
// stay clean of anything that could trigger an ads-policy review.
export const metadata: Metadata = {
  title: "Achetez en toute confiance",
  description:
    "Une expérience d'achat simple et sûre — paiement à la livraison, livraison rapide dans les villes du Maroc, et un service client attentif.",
  openGraph: {
    title: "Lamsa Glow | Achetez en toute confiance",
    description:
      "Une expérience d'achat simple et sûre — paiement à la livraison, livraison rapide dans les villes du Maroc, et un service client attentif.",
  },
  twitter: {
    title: "Lamsa Glow | Achetez en toute confiance",
    description:
      "Une expérience d'achat simple et sûre — paiement à la livraison, livraison rapide dans les villes du Maroc, et un service client attentif.",
  },
  alternates: { canonical: "/lp" },
};

export default function LpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
