"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";

type Purchase = {
  first_name: string;
  city: string;
  product: string;
  created_at: string;
};

function relativeTime(iso: string, locale: string): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";
  const minutes = Math.max(1, Math.round((Date.now() - then) / 60000));
  if (locale === "ar") {
    if (minutes < 60) return `قبل ${minutes} د`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `قبل ${hours} س`;
    return `قبل ${Math.round(hours / 24)} ي`;
  }
  if (locale === "en") {
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} h ago`;
    return `${Math.round(hours / 24)} d ago`;
  }
  if (minutes < 60) return `il y a ${minutes} min`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `il y a ${hours} h`;
  return `il y a ${Math.round(hours / 24)} j`;
}

export function RecentPurchases() {
  const { locale, m } = useLocale();
  const [items, setItems] = useState<Purchase[]>([]);
  const [weekCount, setWeekCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/recent-purchases", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled) return;
        setItems(Array.isArray(data.items) ? data.items : []);
        setWeekCount(Number(data.week_count) || 0);
      } catch {
        if (!cancelled) {
          setItems([]);
          setWeekCount(0);
        }
      }
    }
    load();
    const timer = window.setInterval(load, 60000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  if (!items.length) {
    return (
      <section className="border-y border-[#E6D8C8] bg-[#FBF7F1]">
        <div className="container-lg py-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-brand-ink/45">{m.recent.eyebrow}</p>
          <p className="mx-auto mt-3 max-w-2xl font-display text-2xl text-brand-plum">{m.recent.emptyTitle}</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-brand-ink/70">{m.recent.emptyBody}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="border-y border-[#E6D8C8] bg-[#FBF7F1]">
      <div className="container-lg py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-brand-ink/45">{m.recent.eyebrow}</p>
            <h2 className="mt-2 font-display text-2xl text-brand-plum sm:text-3xl">{m.recent.title}</h2>
          </div>
          {weekCount > 0 ? (
            <p className="text-sm text-brand-ink/65">
              {weekCount} {weekCount > 1 ? m.recent.weekMany : m.recent.weekOne}
            </p>
          ) : null}
        </div>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={`${item.first_name}-${item.city}-${item.created_at}`}
              className="rounded-2xl border border-[#E6D8C8] bg-white/80 px-4 py-3"
            >
              <p className="text-sm text-brand-plum">
                <span className="font-semibold">{item.first_name}</span>
                {" · "}
                {item.city}
              </p>
              <p className="mt-1 text-sm text-brand-ink/70">
                {m.recent.chose} {item.product}
                <span className="text-brand-ink/45"> · {relativeTime(item.created_at, locale)}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
