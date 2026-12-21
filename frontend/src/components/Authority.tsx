"use client";

import { BadgeCheck, FileCheck2, FlaskConical, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { useLocale } from "@/context/LocaleContext";

const icons = [ShieldCheck, BadgeCheck, FlaskConical, FileCheck2];

export function Authority() {
  const { m } = useLocale();
  const a = m.authority;
  return (
    <section className="section bg-mesh">
      <div className="container-lg">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {a.items.map(({ title, body }, i) => {
            const Icon = icons[i];
            return (
            <div key={title} className="card p-6 text-center lift">
              <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-brand-gold/15">
                <Icon className="h-7 w-7 text-brand-gold" />
              </div>
              <h3 className="font-bold text-brand-plum">{title}</h3>
              <p className="mt-1 text-sm text-brand-ink/75">{body}</p>
            </div>
          );
          })}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ui-muted">{a.note}</p>
      </div>
    </section>
  );
}
