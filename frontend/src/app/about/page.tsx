import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, FlaskConical, Heart, Lock } from "lucide-react";
import { Authority } from "@/components/Authority";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatBar } from "@/components/StatBar";
import { TrustBar } from "@/components/TrustBar";
import { messages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/server";

const icons = [BadgeCheck, FlaskConical, Lock, Heart];

export function generateMetadata(): Metadata {
  const about = messages[getLocale()].about;
  return { title: about.title, description: about.description };
}

export default function AboutPage() {
  const m = messages[getLocale()].about;
  return (
    <>
      <section className="relative overflow-hidden bg-mesh">
        <span className="blob end-0 top-0 h-64 w-64 bg-brand-primary/20" />
        <div className="container-lg relative py-14 text-center sm:py-20">
          <p className="font-display text-2xl font-bold text-brand-plum sm:text-3xl">Lamsa Glow</p>
          <p className="mt-1 text-sm font-bold text-brand-primary">{m.kicker}</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl">
            {m.h1} <span className="gradient-text">{m.h1Em}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-ink/85">{m.lead}</p>
        </div>
      </section>

      <TrustBar />

      <section className="section">
        <div className="container-lg">
          <StatBar stats={m.stats} />
        </div>
      </section>

      <section className="section">
        <div className="container-lg space-y-14">
          <Section imageLabel={m.visionAlt} imageSrc="/images/about-vision.jpg?v=2" aspect="wide" imageFit="cover" eyebrow={m.visionEyebrow} title={m.visionTitle}>
            <p className="text-lg">{m.vision}</p>
          </Section>
          <Section imageLabel={m.standardsAlt} imageSrc="/images/about-standards.jpg?v=1" aspect="wide" imageFit="cover" eyebrow={m.standardsEyebrow} title={m.standardsTitle} reverse>
            <p className="text-lg">{m.standards}</p>
          </Section>
        </div>
      </section>

      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading eyebrow={m.valuesEyebrow} title={m.valuesTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {m.values.map(({ t, d }, i) => {
              const Icon = icons[i];
              return (
                <div key={t} className="card p-6 text-center lift">
                  <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/60">
                    <Icon className="h-7 w-7 text-brand-primary" />
                  </div>
                  <h3 className="font-bold">{t}</h3>
                  <p className="mt-1 text-sm text-brand-ink/80">{d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Authority />
      <GuaranteeBand />

      <section className="section">
        <div className="container-lg text-center">
          <Link href="/shop" className="btn-primary text-lg">{m.cta}</Link>
        </div>
      </section>
    </>
  );
}
