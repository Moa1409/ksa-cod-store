"use client";

import { Banknote, PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

const icons = [Banknote, PackageCheck, ShieldCheck, RotateCcw];

export function GuaranteeBand() {
  const { m } = useLocale();
  const g = m.guarantee;
  return (
    <section className="section">
      <div className="container-lg">
        <div className="overflow-hidden rounded-3xl border border-brand-gold/30 bg-white p-6 shadow-card sm:p-10">
          <div className="mb-6 text-center">
            <div className="eyebrow mx-auto">{g.eyebrow}</div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">{g.title}</h2>
            <p className="mt-2 text-brand-ink/75">{g.subtitle}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {g.items.map(({ t, d }, i) => {
              const Icon = icons[i];
              return (
                <div key={t} className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-gold/15">
                    <Icon className="h-5 w-5 text-brand-gold" />
                  </span>
                  <div>
                    <div className="font-bold text-brand-plum">{t}</div>
                    <div className="text-sm text-brand-ink/75">{d}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
