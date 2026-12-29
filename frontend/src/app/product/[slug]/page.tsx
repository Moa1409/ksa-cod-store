import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { CrossSell } from "@/components/CrossSell";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { ExpertQuote } from "@/components/ExpertQuote";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { HowToUse } from "@/components/HowToUse";
import { Media } from "@/components/Media";
import { PainPoints } from "@/components/PainPoints";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ProductGallery } from "@/components/ProductGallery";
import { RecentPurchases } from "@/components/RecentPurchases";
import { ResultsTimeline } from "@/components/ResultsTimeline";
import { ReviewCard } from "@/components/ReviewCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { env } from "@/lib/env";
import { getLocalizedProduct } from "@/lib/i18n/catalog";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";
import { allSlugs } from "@/lib/products";

export function generateStaticParams() {
  return allSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getLocalizedProduct(params.slug, getLocale());
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    openGraph: {
      title: `${p.metaTitle} | Lamsa Glow`,
      description: p.metaDescription,
      images: p.image ? [{ url: p.image, width: 1200, height: 1500, alt: p.name }] : undefined,
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const locale = getLocale();
  const copy = messages[locale].product;
  const product = getLocalizedProduct(params.slug, locale);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.metaDescription,
    ...(product.image ? { image: [`${env.siteUrl}${product.image}`] } : {}),
    brand: { "@type": "Brand", name: "Lamsa Glow" },
    ...(product.reviewsCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewsCount,
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: "MAD",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${env.siteUrl}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-[#F6F0E6] pb-28 pt-8 md:pb-16">
        <div className="container-lg grid gap-10 md:grid-cols-2">
          <div className="md:sticky md:top-24 md:self-start">
            {product.galleryShots?.length ? (
              <ProductGallery
                name={product.name}
                shots={product.galleryShots.map((shot, index) => ({
                  ...shot,
                  label: product.gallery[index] || shot.label,
                }))}
              />
            ) : (
              <Media
                label={product.placeholderLabel || product.name}
                src={product.image}
                aspect="portrait"
                fit="cover"
                priority
                sizes="(max-width: 768px) 100vw, 480px"
              />
            )}
          </div>
          <ProductBuyBox product={product} />
        </div>
      </section>

      <RecentPurchases />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={product.stats} />
        </div>
      </section>

      <section className="section bg-white/40">
        <div className="container-lg grid gap-6 lg:grid-cols-3">
          <article className="card p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/45">{copy.forWhom}</p>
            <p className="mt-3 leading-relaxed text-brand-ink/80">{product.forWhom}</p>
          </article>
          <article className="card p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/45">{copy.destined}</p>
            <p className="mt-3 leading-relaxed text-brand-ink/80">{product.destined}</p>
          </article>
          <article className="card p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/45">{copy.ingredients}</p>
            <p className="mt-3 leading-relaxed text-brand-ink/80">{product.ingredientsNote}</p>
          </article>
        </div>
      </section>

      <div className="bg-white/30">
        <PainPoints pains={product.pains} productName={product.name} />
      </div>

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.why} title={`${copy.benefits} ${product.name}`} subtitle={product.problem} />
          <div className="space-y-14">
            {product.benefits.map((b, i) => (
              <Section
                key={b.title}
                imageLabel={b.imageLabel}
                emoji={product.emoji}
                imageSrc={b.image || product.image}
                aspect={b.imageAspect || "portrait"}
                imageFit={b.imageFit || "cover"}
                reverse={i % 2 === 1}
                title={b.title}
              >
                <p className="text-lg leading-relaxed">{b.body}</p>
                <ul className="mt-4 space-y-2">
                  {product.bullets.slice(0, 3).map((x) => (
                    <li key={x} className="flex items-start gap-2 text-brand-ink/90">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-brand-gold" /> {x}
                    </li>
                  ))}
                </ul>
              </Section>
            ))}
          </div>
        </div>
      </section>

      <div id="howto">
        <HowToUse product={product} howto={product.howto} />
      </div>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.scienceEyebrow} title={copy.scienceTitle} />
          <div className="grid gap-4 sm:grid-cols-3">
            {product.science.map((s) => (
              <div key={s.title} className="card p-6">
                <div className="font-display text-2xl text-brand-plum">{s.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/80">{s.body}</p>
                {s.stat ? <div className="mt-4 pill-gold">{s.stat}</div> : null}
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-[#E6D8C8] bg-white p-6">
            <div className="mb-3 font-display text-2xl text-brand-plum">{copy.ingredients}</div>
            <ul className="space-y-2">
              {product.materials.map((mat) => (
                <li key={mat.label} className="flex justify-between gap-4 border-b border-[#E6D8C8] pb-2 text-sm last:border-0">
                  <span className="font-semibold text-brand-plum">{mat.label}</span>
                  <span className="text-end text-brand-ink/80">{mat.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.expectEyebrow} title={copy.expectTitle} />
          <ResultsTimeline results={product.results} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.expertEyebrow} title={copy.expertTitle} />
          <ExpertQuote expert={product.expert} />
        </div>
      </section>

      {product.reviews.length ? (
        <section className="section">
          <div className="container-lg">
            <SectionHeading eyebrow={copy.reviewsEyebrow} title={copy.reviewsTitle} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.reviews.map((r, i) => (
                <ReviewCard key={i} review={r} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <DeliveryPromise />
      <GuaranteeBand />

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.faqEyebrow} title={copy.faqTitle} />
          <FAQ items={product.faq} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading title={copy.alsoTitle} subtitle={copy.alsoSubtitle} />
          <CrossSell slugs={product.crossSell} currentSlug={product.slug} />
        </div>
      </section>
    </>
  );
}
