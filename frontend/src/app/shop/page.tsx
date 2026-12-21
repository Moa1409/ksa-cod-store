import type { Metadata } from "next";
import { Authority } from "@/components/Authority";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { HowToRitualStrip } from "@/components/HowToUse";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { TrustBar } from "@/components/TrustBar";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Boutique — routine de la maison de soin",
  description:
    "Masque kératine collagène · parfum cheveux pour le voile · gummies beauté. Maison de soin cosmétique certifiée : ISO 22716 · GMP · MSDS · COA · paiement à la livraison.",
};

const brandStats = [
  { value: "+25 000", label: "femmes au Maroc nous ont fait confiance" },
  { value: "4,9/5", label: "avis authentiques" },
  { value: "30 jours", label: "de garantie… le risque est pour nous" },
  { value: "24–72 h", label: "dans les grandes villes" },
];

const reviews = [products[0].reviews[0], products[1].reviews[0], products[2].reviews[0]];

const faq = [
  {
    q: "Comment économiser davantage ?",
    a: "Plus il y a d'articles, plus l'économie augmente : 1 article à son prix · 2 articles 329 DH · 3 articles 499 DH. Combinez le masque, la brume et les gummies comme vous le souhaitez.",
  },
  {
    q: "Puis-je mélanger des produits différents ?",
    a: "Oui — l'offre porte sur le nombre d'articles dans le panier, pas sur un seul type. Beaucoup de clientes prennent d'abord le masque + le parfum.",
  },
  {
    q: "Quand dois-je payer ?",
    a: "À la livraison uniquement. Vous vérifiez la commande auprès du livreur, puis vous payez — sans virement préalable.",
  },
];

export default function ShopPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-64 w-64 bg-brand-rose/50" />
        <div className="container-lg relative py-14 text-center sm:py-20">
          <p className="font-display text-2xl font-bold text-brand-plum sm:text-3xl">Lamsa Glow</p>
          <p className="mt-1 text-sm font-bold text-brand-primary">La routine de la maison de soin</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
            Choisissez votre soin… <span className="gradient-text">et payez à la réception</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-brand-ink/85">
            Réparation topique · fraîcheur sous le voile · soutien de l&apos;intérieur — aux standards des marques auxquelles vous faites confiance, pas des produits au hasard.
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-lg grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <HowToRitualStrip products={products} />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={brandStats} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow="Une offre qui facilite la confirmation"
            title="Plus votre routine est complète… plus vous économisez"
            subtitle="Le choix le plus fréquent chez nos clientes : masque + parfum (329 DH) ou la routine complète (499 DH)."
          />
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { t: "1 article", p: "dès 149 DH", note: "Essayez votre premier geste", hot: false },
              { t: "2 articles", p: "329 DH", note: "Le plus confirmé · masque + parfum", hot: true },
              { t: "3 articles", p: "499 DH", note: "La routine complète · économie maximale", hot: false },
            ].map((b) => (
              <div
                key={b.t}
                className={`card p-6 text-center lift ${b.hot ? "border-brand-primary ring-2 ring-brand-primary/30" : ""}`}
              >
                {b.hot ? <div className="pill-gold mx-auto mb-2">Choix des clientes</div> : null}
                <div className="text-lg font-bold text-brand-plum">{b.t}</div>
                <div className="my-2 text-3xl font-extrabold text-brand-primary">{b.p}</div>
                <div className="text-sm font-semibold text-ui-success">{b.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Authority />

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow="Celles qui ont reçu avant vous" title="Des avis qui dissipent l'hésitation" />
          <div className="grid gap-4 sm:grid-cols-3">
            {reviews.map((r, i) => (
              <ReviewCard key={i} review={r} />
            ))}
          </div>
        </div>
      </section>

      <DeliveryPromise />
      <GuaranteeBand />

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow="Avant de confirmer" title="Questions rapides" />
          <FAQ items={faq} />
        </div>
      </section>
    </>
  );
}
