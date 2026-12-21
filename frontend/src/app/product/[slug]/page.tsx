import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Award, BadgeCheck, Check, Star } from "lucide-react";
import { Authority } from "@/components/Authority";
import { ComparisonTable } from "@/components/ComparisonTable";
import { CrossSell } from "@/components/CrossSell";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { ExpertQuote } from "@/components/ExpertQuote";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { HowToUse } from "@/components/HowToUse";
import { Media } from "@/components/Media";
import { PainPoints } from "@/components/PainPoints";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ResultsTimeline } from "@/components/ResultsTimeline";
import { ReviewCard } from "@/components/ReviewCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { env } from "@/lib/env";
import { getLocalizedProduct } from "@/lib/i18n/catalog";
import { numberLocale } from "@/lib/i18n/locale";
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
      title: p.metaTitle,
      description: p.metaDescription,
      images: [{ url: p.image, width: 1200, height: 1200, alt: p.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [p.image],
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
    image: [`${env.siteUrl}${product.image}`, `${env.siteUrl}${product.image.replace(/\.png$/, ".jpg")}`],
    brand: { "@type": "Brand", name: "Lamsa Glow" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount,
    },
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

      {/* Hero: gallery + buy box */}
      <section className="relative overflow-hidden bg-mesh pb-28 pt-8 md:pb-16">
        <span className="blob start-0 top-0 h-72 w-72 bg-brand-rose/50" />
        <div className="container-lg relative grid gap-8 md:grid-cols-2">
          <div className="md:sticky md:top-24 md:self-start">
            <div className="relative">
              <span className="pill-gold absolute end-3 top-3 z-10 shadow-soft">
                <Star className="h-4 w-4 fill-brand-gold" /> {product.rating.toFixed(1)}
              </span>
              <Media
                label={product.gallery[0]}
                emoji={product.emoji}
                src={product.image}
                aspect="square"
                fit="cover"
                priority
                sizes="(max-width: 768px) 100vw, 480px"
              />
            </div>
          </div>
          <ProductBuyBox product={product} />
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container-lg">
          <StatBar stats={product.stats} />
        </div>
      </section>

      {/* Pain points (emotional) */}
      <div className="bg-white/50">
        <PainPoints pains={product.pains} productName={product.name} />
      </div>

      {/* Alternating benefits (image/text flips each row) */}
      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.why} title={`${copy.benefits} ${product.name}`} subtitle={product.sub} />
          <div className="space-y-14">
            {product.benefits.map((b, i) => (
              <Section
                key={b.title}
                imageLabel={b.imageLabel}
                emoji={product.emoji}
                imageSrc={b.image || product.image}
                aspect={b.imageAspect || "wide"}
                imageFit={b.imageFit || "cover"}
                reverse={i % 2 === 1}
                title={b.title}
              >
                <p className="text-lg">{b.body}</p>
                <ul className="mt-4 space-y-2">
                  {product.bullets.slice(0, 3).map((x) => (
                    <li key={x} className="flex items-start gap-2 text-brand-ink/90">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-ui-success" /> {x}
                    </li>
                  ))}
                </ul>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* How to use — confirmation + AOV ritual */}
      <div id="howto">
        <HowToUse product={product} howto={product.howto} />
      </div>

      {/* Science */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.scienceEyebrow} title={copy.scienceTitle} />
          <div className="grid gap-4 sm:grid-cols-3">
            {product.science.map((s) => (
              <div key={s.title} className="card p-6 lift">
                <div className="text-lg font-bold text-brand-plum">{s.title}</div>
                <p className="mt-1 text-sm text-brand-ink/80">{s.body}</p>
                {s.stat ? <div className="mt-4 pill-gold">{s.stat}</div> : null}
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-brand-rose/50 bg-white p-6 shadow-card">
            <div className="mb-3 font-bold text-brand-plum">{copy.ingredients}</div>
            <ul className="space-y-2">
              {product.materials.map((mat) => (
                <li key={mat.label} className="flex justify-between border-b border-brand-rose/30 pb-2 text-sm last:border-0">
                  <span className="font-semibold text-brand-plum">{mat.label}</span>
                  <span className="text-brand-ink/80">{mat.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Results timeline */}
      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.expectEyebrow} title={copy.expectTitle} />
          <ResultsTimeline results={product.results} />
        </div>
      </section>

      {/* Expert authority */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.expertEyebrow} title={copy.expertTitle} />
          <ExpertQuote expert={product.expert} />
        </div>
      </section>

      {/* Authority / SFDA / certificates */}
      <Authority />

      {/* Certificates strip */}
      <section className="section">
        <div className="container-lg text-center">
          <SectionHeading eyebrow={copy.certEyebrow} title={copy.certTitle} center />
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            {product.certificates.map((c) => (
              <span key={c} className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-white px-5 py-3 font-bold text-brand-plum lift">
                <BadgeCheck className="h-5 w-5 text-brand-gold" /> {c}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-white px-5 py-3 font-bold text-brand-plum lift">
              <Award className="h-5 w-5 text-brand-gold" /> {copy.guarantee}
            </span>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.compareEyebrow} title={copy.compareTitle} />
          <ComparisonTable />
        </div>
      </section>

      {/* Specs */}
      <section className="section">
        <div className="container-lg mx-auto max-w-2xl">
          <SectionHeading title={copy.specs} />
          <div className="overflow-hidden rounded-3xl border border-brand-rose/50 bg-white shadow-card">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between border-b border-brand-rose/30 p-4 text-sm last:border-0">
                <span className="font-semibold text-brand-plum">{s.label}</span>
                <span className="text-brand-ink/80">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow={copy.reviewsEyebrow}
            title={copy.reviewsTitle}
            subtitle={`${product.reviewsCount.toLocaleString(numberLocale(locale))} ${copy.reviewsMid} ${product.rating.toLocaleString(numberLocale(locale), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ${copy.reviewsEnd}`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.reviews.map((r, i) => (
              <ReviewCard key={i} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Delivery promise (confirmation/delivery boost) */}
      <DeliveryPromise />

      {/* Guarantee */}
      <GuaranteeBand />

      {/* FAQ */}
      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={copy.faqEyebrow} title={copy.faqTitle} />
          <FAQ items={product.faq} />
        </div>
      </section>

      {/* Cross-sell */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading title={copy.alsoTitle} subtitle={copy.alsoSubtitle} />
          <CrossSell slugs={product.crossSell} />
        </div>
      </section>
    </>
  );
}
