"use client";

import { Check } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { useLocale } from "@/context/LocaleContext";

export function PainPoints({
  pains,
  productName,
}: {
  pains: string[];
  productName: string;
}) {
  const { m } = useLocale();
  return (
    <section className="section">
      <div className="container-lg">
        <SectionHeading
          eyebrow={m.pain.eyebrow}
          title={m.pain.title}
          subtitle={m.pain.subtitle}
        />
        <div className="mx-auto grid max-w-3xl gap-3">
          {pains.map((p) => (
            <div key={p} className="flex items-start gap-3 rounded-2xl border border-brand-rose/50 bg-white p-4">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gold/15">
                <Check className="h-4 w-4 text-brand-gold" />
              </span>
              <span className="text-brand-ink/90">{p}</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center font-display text-2xl text-brand-plum">
          {m.pain.because} {productName}
          {m.pain.becauseEnd}
        </p>
      </div>
    </section>
  );
}
