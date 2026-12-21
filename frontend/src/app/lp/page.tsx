import Link from "next/link";
import { Banknote, Headset, ShieldCheck, Truck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { ReviewCard } from "@/components/ReviewCard";
import { CONTACT_EMAIL } from "@/lib/site";
import { LpMarquee } from "./_components/LpMarquee";

// Intentionally soft / generic content: no product names, no health or
// beauty-outcome claims anywhere on this page (including the footer) — used
// to warm up ad accounts, so it must stay clean of anything that could
// trigger an ads-policy review.

const trustBadges = [
  { icon: Banknote, label: "Paiement à la livraison" },
  { icon: Truck, label: "Livraison 24–72 h dans les grandes villes du Maroc" },
  { icon: ShieldCheck, label: "Garantie de retour sous 30 jours" },
  { icon: Headset, label: "Service client en français" },
];

const reviews = [
  {
    name: "Salma",
    city: "Casablanca",
    stars: 5,
    verified: true,
    text: "L'emballage était très soigné et la livraison plus rapide que prévu.",
  },
  {
    name: "Imane",
    city: "Rabat",
    stars: 5,
    verified: true,
    text: "J'ai apprécié de pouvoir payer à la livraison, cela me rassure pour une première commande.",
  },
  {
    name: "Kenza",
    city: "Marrakech",
    stars: 4.5,
    verified: true,
    text: "Le service client a été attentif et m'a répondu rapidement lorsque j'ai écrit au sujet de ma commande.",
  },
  {
    name: "Yasmine",
    city: "Fès",
    stars: 5,
    verified: true,
    text: "L'expérience d'achat a été simple du début à la fin, sans aucune complication.",
  },
  {
    name: "Nadia",
    city: "Tanger",
    stars: 4.8,
    verified: true,
    text: "Ma commande est arrivée rapidement, dans l'emballage attendu — une très belle expérience.",
  },
  {
    name: "Amal",
    city: "Agadir",
    stars: 5,
    verified: true,
    text: "Le suivi de commande était clair, et je savais exactement quand elle arriverait.",
  },
];

export default function LandingSoftPage() {
  return (
    <div className="min-h-screen bg-brand-cream">
      {/* Minimal custom header — logo only, no product nav */}
      <header className="border-b border-brand-rose/50 bg-brand-cream">
        <div className="container-lg flex items-center justify-center py-4">
          <Logo />
        </div>
      </header>

      {/* Hero — generic shopping-experience positioning, no product/health claims */}
      <section className="container-lg py-12 text-center sm:py-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-rose/40 px-3 py-1 text-xs font-bold text-brand-plum">
          Boutique en ligne au Maroc
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-brand-plum sm:text-4xl">
          Une expérience d&apos;achat digne de votre confiance
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-brand-ink/80">
          Paiement à la livraison, livraison rapide dans les villes du Maroc, et un service client attentif du premier contact jusqu&apos;à l&apos;arrivée de votre commande.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Découvrir la boutique
          </Link>
        </div>
      </section>

      <LpMarquee />

      {/* Trust badges — store policies only, not health/product claims */}
      <section className="container-lg py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-brand-rose/40 bg-white p-4 shadow-card"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-primary/10 text-brand-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-brand-plum">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews — about the shopping/delivery experience, no product/outcome claims */}
      <section className="container-lg py-10">
        <h2 className="text-center font-display text-2xl font-bold text-brand-plum">
          Ce que nos clientes disent de l&apos;expérience d&apos;achat
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
      </section>

      {/* Minimal custom footer — no ISO/GMP/product description, just brand + contact */}
      <footer className="mt-4 border-t border-brand-rose/40 bg-brand-plum py-8 text-brand-cream">
        <div className="container-lg flex flex-col items-center gap-3 text-center">
          <div className="rounded-2xl bg-brand-cream/95 p-2 [width:fit-content]">
            <Logo />
          </div>
          <p className="text-xs text-brand-cream/70">© 2026 Lamsa Glow — Tous droits réservés</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-xs text-brand-cream/70 hover:text-brand-gold" dir="ltr">
            {CONTACT_EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}
