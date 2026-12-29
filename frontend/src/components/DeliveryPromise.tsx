"use client";

import { PackageCheck, PhoneCall, Truck } from "lucide-react";
import { Media } from "@/components/Media";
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
        <div className="grid items-center gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <Media
            label={d.imageAlt}
            src="/images/delivery-box.jpg"
            aspect="portrait"
            fit="cover"
            sizes="(max-width: 1024px) 100vw, 420px"
            className="mx-auto w-full max-w-md rounded-[1.75rem] lg:max-w-none"
          />
          <div className="grid gap-4">
            {d.steps.map(({ t, d: body }, i) => {
              const Icon = icons[i];
              return (
                <div key={t} className="card relative p-6 lift sm:flex sm:items-start sm:gap-4">
                  <span className="absolute end-4 top-4 font-display text-4xl font-extrabold text-brand-rose/60 sm:static sm:order-last sm:ms-auto">
                    {i + 1}
                  </span>
                  <div className="mb-3 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-rose/40 sm:mb-0">
                    <Icon className="h-7 w-7 text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-plum">{t}</h3>
                    <p className="mt-1 text-sm text-brand-ink/80">{body}</p>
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
