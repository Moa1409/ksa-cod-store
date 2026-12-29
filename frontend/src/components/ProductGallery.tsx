"use client";

import { useState } from "react";
import { Media } from "@/components/Media";
import { cn } from "@/lib/utils";

export function ProductGallery({
  name,
  shots,
}: {
  name: string;
  shots: { src: string; label: string }[];
}) {
  const [active, setActive] = useState(0);
  const current = shots[active] ?? shots[0];

  if (!current) return null;

  return (
    <div>
      <Media
        label={`${name} — ${current.label}`}
        src={current.src}
        aspect="portrait"
        fit="cover"
        priority
        sizes="(max-width: 768px) 100vw, 480px"
      />
      {shots.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {shots.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={shot.label}
              aria-pressed={index === active}
              className={cn(
                "overflow-hidden rounded-xl border bg-[#F6F0E6] transition",
                index === active ? "border-brand-primary" : "border-[#E6D8C8] hover:border-brand-gold",
              )}
            >
              <Media
                label={shot.label}
                src={shot.src}
                aspect="square"
                fit="cover"
                className="rounded-none border-0"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
