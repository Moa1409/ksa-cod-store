"use client";

import { PackageCheck, PhoneCall, Truck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { useLocale } from "@/context/LocaleContext";

const icons = [PhoneCall, Truck, PackageCheck];

export function DeliveryPromise() {
  const { m } = useLocale();
  const d = m.delivery;
  return (
    <section className="section bg-mesh">
      <div className="container-lg">
        <SectionHeading eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />
        <div className="grid gap-4 sm:grid-cols-3">
          {d.steps.map(({ t, d: body }, i) => {
            const Icon = icons[i];
            return (
              <div key={t} className="card relative p-6 text-center lift">
                <span className="absolute end-4 top-4 font-display text-4xl font-extrabold text-brand-rose/60">
                  {i + 1}
                </span>
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-rose/40">
                  <Icon className="h-7 w-7 text-brand-primary" />
                </div>
                <h3 className="text-lg font-bold text-brand-plum">{t}</h3>
                <p className="mt-1 text-sm text-brand-ink/80">{body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
