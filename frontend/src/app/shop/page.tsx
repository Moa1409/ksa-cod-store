import type { Metadata } from "next";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { PackSelector } from "@/components/PackSelector";
import { ProductCard } from "@/components/ProductCard";
import { RecentPurchases } from "@/components/RecentPurchases";
import { SectionHeading } from "@/components/SectionHeading";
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

  return (
    <>
      <section className="bg-[#F6F0E6]">
        <div className="container-lg py-16 text-center sm:py-20">
          <p className="text-xs uppercase tracking-[0.28em] text-brand-ink/45">{m.kicker}</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-medium leading-tight text-brand-plum sm:text-6xl">
            {m.h1} {m.h1Em}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-brand-ink/80">{m.lead}</p>
        </div>
      </section>

      <TrustBar />
      <RecentPurchases />

      <section className="section">
        <div className="container-lg grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="section bg-white/40">
        <div className="container-lg max-w-3xl">
          <SectionHeading eyebrow={m.offerEyebrow} title={m.offerTitle} subtitle={m.offerSub} />
          <PackSelector />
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
