"use client";

import { Check, Minus, X } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

type Tone = "good" | "mid" | "bad";
type Cell = { tone: Tone; text: string };

const tones: [Tone, Tone, Tone][] = [
  ["good", "bad", "mid"],
  ["good", "mid", "mid"],
  ["good", "mid", "bad"],
  ["good", "good", "bad"],
  ["good", "bad", "mid"],
  ["good", "mid", "bad"],
];

function ToneIcon({ tone }: { tone: Tone }) {
  if (tone === "good")
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ui-success/15">
        <Check className="h-4 w-4 text-ui-success" />
      </span>
    );
  if (tone === "mid")
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gold/20">
        <Minus className="h-4 w-4 text-brand-gold" />
      </span>
    );
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ui-error/10">
      <X className="h-4 w-4 text-ui-error/70" />
    </span>
  );
}

function ValueCell({ cell, highlight = false }: { cell: Cell; highlight?: boolean }) {
  return (
    <div className={`flex items-start gap-2 p-3 ${highlight ? "bg-brand-rose/15" : ""}`}>
      <ToneIcon tone={cell.tone} />
      <span className={`text-[13px] leading-snug ${highlight ? "font-semibold text-brand-plum" : "text-brand-ink/80"}`}>
        {cell.text}
      </span>
    </div>
  );
}

export function ComparisonTable() {
  const { m } = useLocale();
  const c = m.comparison;
  const rows = c.rows.map((row, i) => ({
    label: row.label,
    lamsa: { tone: tones[i][0], text: row.lamsa },
    salon: { tone: tones[i][1], text: row.salon },
    cheap: { tone: tones[i][2], text: row.cheap },
  }));
  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-x-auto rounded-3xl border border-brand-rose/50 bg-white shadow-card">
        <div className="min-w-[620px]">
          <div className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr] items-stretch">
            <div className="bg-brand-plum p-3" />
            <div className="bg-gradient-to-b from-brand-primary to-brand-primaryDark p-3 text-center text-white ring-2 ring-brand-gold/60">
              <div className="pill-gold mx-auto mb-1 !bg-white/20 !text-white">{c.certified}</div>
              <div className="text-sm font-extrabold sm:text-base">Lamsa Glow</div>
              <div className="text-[11px] text-white/85">{c.brandSub}</div>
            </div>
            <div className="bg-brand-plum p-3 text-center text-brand-cream">
              <div className="text-sm font-bold">{c.salon}</div>
              <div className="text-[11px] text-brand-cream/70">{c.salonSub}</div>
            </div>
            <div className="bg-brand-plum p-3 text-center text-brand-cream">
              <div className="text-sm font-bold">{c.cheap}</div>
              <div className="text-[11px] text-brand-cream/70">{c.cheapSub}</div>
            </div>
          </div>

          <div className="divide-y divide-brand-rose/40">
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-[1.1fr_1.3fr_1fr_1fr] items-stretch">
                <div className="flex items-center bg-brand-cream/40 p-3 text-[13px] font-bold text-brand-plum">
                  {r.label}
                </div>
                <ValueCell cell={r.lamsa} highlight />
                <ValueCell cell={r.salon} />
                <ValueCell cell={r.cheap} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-ui-muted">
        {c.note}
      </p>
    </div>
  );
}
