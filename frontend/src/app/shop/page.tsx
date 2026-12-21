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
import { getCatalog } from "@/lib/i18n/catalog";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

export function generateMetadata(): Metadata {
  const shop = messages[getLocale()].shop;
  return { title: shop.title, description: shop.description };
}

export default function ShopPage() {
  const m = messages[getLocale()].shop;
  const products = getCatalog(getLocale());
  const reviews = [products[0].reviews[0], products[1].reviews[0], products[2].reviews[0]];

  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-64 w-64 bg-brand-rose/50" />
        <div className="container-lg relative py-14 text-center sm:py-20">
          <p className="font-display text-2xl font-bold text-brand-plum sm:text-3xl">Lamsa Glow</p>
          <p className="mt-1 text-sm font-bold text-brand-primary">{m.kicker}</p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-5xl">
            {m.h1} <span className="gradient-text">{m.h1Em}</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-brand-ink/85">{m.lead}</p>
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
          <StatBar stats={m.stats} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={m.offerEyebrow} title={m.offerTitle} subtitle={m.offerSub} />
          <div className="grid gap-4 sm:grid-cols-3">
            {m.tiers.map((b, i) => (
              <div
                key={b.t}
                className={`card p-6 text-center lift ${i === 1 ? "border-brand-primary ring-2 ring-brand-primary/30" : ""}`}
              >
                {i === 1 ? <div className="pill-gold mx-auto mb-2">{m.hot}</div> : null}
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
          <SectionHeading eyebrow={m.reviewsEyebrow} title={m.reviewsTitle} />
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
          <SectionHeading eyebrow={m.faqEyebrow} title={m.faqTitle} />
          <FAQ items={m.faq} />
        </div>
      </section>
    </>
  );
}
