"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/context/LocaleContext";

export function Marquee() {
  const { m } = useLocale();
  const recent = m.marquee;
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const items = [...recent, ...recent];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(Boolean(entry?.isIntersecting)),
      { rootMargin: "80px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className="overflow-hidden border-y border-brand-rose/40 bg-brand-rose/15 py-2"
    >
      <div
        className={`flex w-max gap-8 whitespace-nowrap px-4 text-sm text-brand-plum ${
          active ? "animate-marquee" : ""
        }`}
        style={active ? undefined : { transform: "translateX(0)" }}
      >
        {items.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-ui-success" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
