"use client";

import { Award, BadgeCheck, Banknote, ShieldCheck, Truck } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

const icons = [BadgeCheck, Banknote, ShieldCheck, Truck, Award];

export function TrustBar() {
  const { m } = useLocale();
  return (
    <div className="border-y border-brand-rose/50 bg-white/60">
      <div className="container-lg flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-3 text-sm font-semibold text-brand-plum">
        {m.trust.map((label, i) => {
          const Icon = icons[i];
          return (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon className="h-4 w-4 text-brand-gold" />
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
