import Link from "next/link";
import { Banknote, Check, FlaskConical, Home, ShieldCheck, Star } from "lucide-react";
import { Authority } from "@/components/Authority";
import { ComparisonTable } from "@/components/ComparisonTable";
import { DeliveryPromise } from "@/components/DeliveryPromise";
import { ExpertQuote } from "@/components/ExpertQuote";
import { FAQ } from "@/components/FAQ";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { HowToRitualStrip } from "@/components/HowToUse";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { TrustBar } from "@/components/TrustBar";
import { getCatalog } from "@/lib/i18n/catalog";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

const pillarIcons = [ShieldCheck, FlaskConical, Home, Banknote];

export default function HomePage() {
  const m = messages[getLocale()].home;
  const products = getCatalog(getLocale());
  const homeReviews = [
    products[0].reviews[0],
    products[1].reviews[0],
    products[2].reviews[0],
    products[0].reviews[1],
  ];
  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-80 w-80 bg-brand-primary/20" />
        <span className="blob start-10 bottom-0 h-72 w-72 bg-brand-gold/25" />
        <div className="container-lg relative grid items-center gap-8 py-14 sm:py-20 md:grid-cols-2">
          <div className="order-1">
            <Media
              label={m.heroAlt}
              src="/images/hero.png"
              aspect="square"
              fit="cover"
              priority
              className="shadow-soft"
              sizes="(max-width: 768px) 100vw, 560px"
            />
          </div>
          <div className="order-2">
            <p className="font-display text-2xl font-bold tracking-tight text-brand-plum sm:text-3xl">
              Lamsa Glow
            </p>
            <p className="mt-1 text-sm font-bold tracking-wide text-brand-primary">
              {m.kicker}
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">
              {m.title}{" "}
              <span className="gradient-text">{m.titleEm}</span>
            </h1>
            <p className="mt-4 text-lg text-brand-ink/85">{m.lead}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {m.points.map((x) => (
                <li key={x} className="flex items-center gap-2 font-semibold text-brand-plum">
                  <Check className="h-4 w-4 shrink-0 text-ui-success" /> {x}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary text-lg">
                {m.cta}
              </Link>
              <Link href="#collection" className="btn-secondary text-lg">
                {m.cta2}
              </Link>
            </div>
            <p className="mt-3 text-sm font-semibold text-brand-plum/80">{m.note}</p>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={m.stats} />
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow={m.whyEyebrow}
            title={m.whyTitle}
            subtitle={m.whySub}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.pillars.map(({ title, body }, i) => {
              const Icon = pillarIcons[i];
              return (
              <div key={title} className="card p-6 text-center lift">
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/60">
                  <Icon className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-brand-ink/80">{body}</p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      <section id="collection" className="section">
        <div className="container-lg">
          <SectionHeading
            eyebrow={m.routineEyebrow}
            title={m.routineTitle}
            subtitle={m.routineSub}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <HowToRitualStrip products={products} />

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow={m.calcEyebrow}
            title={m.calcTitle}
            subtitle={m.calcSub}
          />
          <ComparisonTable />
        </div>
      </section>

      <section className="section">
        <div className="container-lg">
          <SectionHeading eyebrow={m.storyEyebrow} title={m.storyTitle} />
          <Section
            imageLabel={m.storyAlt}
            imageSrc="/images/brand-story.jpg?v=3"
            aspect="wide"
            imageFit="cover"
            reverse
          >
            <p className="text-lg">{m.story}</p>
            <Link href="/about" className="btn-secondary mt-5">
              {m.storyCta}
            </Link>
          </Section>
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow={m.expertEyebrow}
            title={m.expertTitle}
            subtitle={m.expertSub}
          />
          <ExpertQuote expert={products[0].expert} />
        </div>
      </section>

      <Authority />

      <Marquee />
      <section className="section">
        <div className="container-lg">
          <SectionHeading
            eyebrow={m.proofEyebrow}
            title={m.proofTitle}
            subtitle={m.proofSub}
          />
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-brand-plum">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold/15 px-3 py-1">
              <Star className="h-4 w-4 fill-brand-gold text-brand-gold" /> {m.avg}
            </span>
            <span className="rounded-full bg-brand-rose/60 px-3 py-1">{m.customers}</span>
            <span className="rounded-full bg-white px-3 py-1 ring-1 ring-brand-primary/20">
              {m.badges}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeReviews.map((r, i) => (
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

      <section className="section">
        <div className="container-lg">
          <div className="relative overflow-hidden rounded-3xl bg-brand-plum p-8 text-center text-brand-cream sm:p-14">
            <span className="blob end-10 top-0 h-52 w-52 bg-brand-primary/40" />
            <div className="relative">
              <p className="font-display text-xl font-bold text-brand-gold sm:text-2xl">Lamsa Glow</p>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-cream sm:text-4xl">{m.finalTitle}</h2>
              <p className="mt-3 text-brand-cream/85">{m.finalBody}</p>
              <Link href="/shop" className="btn-primary mt-7 text-lg">{m.finalCta}</Link>
              <div className="mt-4 text-sm text-brand-cream/70">{m.finalNote}</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
