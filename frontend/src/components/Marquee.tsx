"use client";

import { useEffect, useRef, useState } from "react";

const recent = [
  "Salma de Casablanca a confirmé le masque il y a 3 minutes",
  "Imane de Rabat a commandé la routine complète il y a 7 minutes",
  "Kenza de Marrakech a ajouté le parfum cheveux il y a 11 minutes",
  "Yasmine de Fès a commandé les gummies il y a 16 minutes",
  "Nadia de Tanger a choisi 2 articles (329) il y a 20 minutes",
  "Amal d'Agadir a renouvelé sa commande il y a 25 minutes",
];

export function Marquee() {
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
