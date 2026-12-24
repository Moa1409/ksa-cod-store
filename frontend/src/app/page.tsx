import Link from "next/link";
import { Banknote, Home, ShieldCheck, Sparkles } from "lucide-react";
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
import { formatMad } from "@/lib/utils";

const pillarIcons = [Sparkles, ShieldCheck, Home, Banknote];

export default function HomePage() {
  const locale = getLocale();
  const m = messages[locale].home;
  const products = getCatalog(locale);

  return (
    <>
      <section className="bg-[#F6F0E6]">
        <div className="container-lg grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand-ink/45">{m.kicker}</p>
            <h1 className="mt-5 font-display text-5xl font-medium leading-[1.08] text-brand-plum sm:text-6xl">
              {m.title} {m.titleEm}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-ink/80">{m.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                {m.cta}
              </Link>
              <Link href="#collection" className="btn-secondary">
                {m.cta2}
              </Link>
            </div>
            <p className="mt-5 text-sm text-brand-ink/60">{m.note}</p>
          </div>
          <div className="rounded-[2rem] border border-[#E6D8C8] bg-[#FBF7F1] p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.22em] text-brand-ink/45">Lamsa Glow</p>
            <p className="mt-4 font-display text-3xl font-medium leading-snug text-brand-plum">{m.storyTitle}</p>
            <p className="mt-4 leading-relaxed text-brand-ink/75">{m.story}</p>
            <div className="mt-8 grid gap-3">
              {products.map((product) => (
                <Link
                  key={product.slug}
                  href={`/product/${product.slug}`}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#E6D8C8] bg-white/80 px-4 py-3"
                >
                  <span>
                    <span className="block text-sm font-semibold text-brand-plum">{product.name}</span>
                    <span className="block text-xs text-brand-ink/55">{product.need}</span>
                  </span>
                  <span className="shrink-0 font-display text-xl text-brand-plum">{formatMad(product.price, locale)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustBar />
      <RecentPurchases />

      <section id="collection" className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={m.routineEyebrow} title={m.routineTitle} subtitle={m.routineSub} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white/40">
        <div className="container-lg">
          <SectionHeading eyebrow={m.whyEyebrow} title={m.whyTitle} subtitle={m.whySub} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.pillars.map(({ title, body }, i) => {
              const Icon = pillarIcons[i];
              return (
                <div key={title} className="card p-6">
                  <Icon className="h-6 w-6 text-brand-gold" />
                  <h3 className="mt-4 font-display text-2xl text-brand-plum">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-lg grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-brand-ink/45">{m.calcEyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-medium text-brand-plum">{m.calcTitle}</h2>
            <p className="mt-4 leading-relaxed text-brand-ink/75">{m.calcSub}</p>
          </div>
          <PackSelector />
        </div>
      </section>

      <DeliveryPromise />
      <GuaranteeBand />

      <section className="section bg-white/40">
        <div className="container-lg">
          <SectionHeading eyebrow={m.faqEyebrow} title={m.faqTitle} />
          <FAQ items={m.faq} />
        </div>
      </section>
    </>
  );
}
