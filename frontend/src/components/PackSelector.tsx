"use client";

import { useMemo, useState } from "react";
import { CARE_SKUS, COLLAGEN_SKU, packs, type PackId } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { getCatalog } from "@/lib/i18n/catalog";
import { formatMad } from "@/lib/utils";

function defaultCare(current?: string): string {
  if (current && (CARE_SKUS as readonly string[]).includes(current)) return current;
  return CARE_SKUS[0];
}

export function PackSelector({ currentSlug }: { currentSlug?: string }) {
  const { addItem } = useCart();
  const { locale, m } = useLocale();
  const catalog = getCatalog(locale);
  const bySlug = useMemo(() => Object.fromEntries(catalog.map((p) => [p.slug, p])), [catalog]);

  const [packId, setPackId] = useState<PackId>(
    currentSlug === COLLAGEN_SKU ? "cure-collagene" : "duo-glow",
  );
  const [careA, setCareA] = useState(defaultCare(currentSlug));
  const [careB, setCareB] = useState<string>(CARE_SKUS[1]);
  const [ritual, setRitual] = useState<string[]>([
    currentSlug || CARE_SKUS[0],
    COLLAGEN_SKU,
    CARE_SKUS[1],
  ]);

  function addPack() {
    const lines: { slug: string; qty: number }[] = [];
    if (packId === "cure-collagene") lines.push({ slug: COLLAGEN_SKU, qty: 2 });
    if (packId === "duo-glow") {
      lines.push({ slug: careA, qty: 1 }, { slug: COLLAGEN_SKU, qty: 1 });
    }
    if (packId === "duo-soins") {
      if (careA === careB) lines.push({ slug: careA, qty: 2 });
      else lines.push({ slug: careA, qty: 1 }, { slug: careB, qty: 1 });
    }
    if (packId === "rituel-complet") {
      const counts = new Map<string, number>();
      for (const slug of ritual) counts.set(slug, (counts.get(slug) || 0) + 1);
      for (const [slug, qty] of counts) lines.push({ slug, qty });
    }
    for (const line of lines) {
      const product = bySlug[line.slug];
      if (!product) continue;
      addItem(
        { slug: product.slug, name: product.name, emoji: product.emoji, image: product.image },
        line.qty,
      );
    }
  }

  const selected = packs.find((pack) => pack.id === packId) || packs[0];

  return (
    <div className="rounded-3xl border border-[#E6D8C8] bg-white p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/50">{m.packs.eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl font-medium text-brand-plum">{m.packs.title}</h2>
      <div className="mt-4 grid gap-2">
        {packs.map((pack) => (
          <button
            key={pack.id}
            type="button"
            onClick={() => setPackId(pack.id)}
            className={`rounded-2xl border px-4 py-3 text-start ${
              pack.id === packId ? "border-brand-primary bg-[#F6F0E6]" : "border-[#E6D8C8] bg-white"
            }`}
          >
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-semibold text-brand-plum">{m.packs.items[pack.id].name}</span>
              <span className="font-semibold text-brand-plum">{formatMad(pack.price, locale)}</span>
            </span>
            <span className="mt-1 block text-sm text-brand-ink/70">{m.packs.items[pack.id].composition}</span>
            <span className="mt-1 block text-xs text-brand-ink/55">{m.packs.items[pack.id].savings}</span>
          </button>
        ))}
      </div>

      {packId === "duo-glow" ? (
        <label className="mt-4 block text-sm font-semibold text-brand-plum">
          {m.packs.chooseCare}
          <select
            value={careA}
            onChange={(e) => setCareA(e.target.value)}
            className="mt-1 w-full rounded-2xl border border-[#E6D8C8] bg-white px-3 py-2"
          >
            {CARE_SKUS.map((slug) => (
              <option key={slug} value={slug}>
                {bySlug[slug]?.name || slug}
              </option>
            ))}
          </select>
        </label>
      ) : null}

      {packId === "duo-soins" ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[careA, careB].map((value, index) => (
            <label key={index} className="block text-sm font-semibold text-brand-plum">
              {m.packs.care} {index + 1}
              <select
                value={value}
                onChange={(e) => (index === 0 ? setCareA(e.target.value) : setCareB(e.target.value))}
                className="mt-1 w-full rounded-2xl border border-[#E6D8C8] bg-white px-3 py-2"
              >
                {CARE_SKUS.map((slug) => (
                  <option key={slug} value={slug}>
                    {bySlug[slug]?.name || slug}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ) : null}

      {packId === "rituel-complet" ? (
        <div className="mt-4 grid gap-3">
          {ritual.map((value, index) => (
            <label key={index} className="block text-sm font-semibold text-brand-plum">
              {m.packs.product} {index + 1}
              <select
                value={value}
                onChange={(e) =>
                  setRitual((prev) => prev.map((slug, i) => (i === index ? e.target.value : slug)))
                }
                className="mt-1 w-full rounded-2xl border border-[#E6D8C8] bg-white px-3 py-2"
              >
                {catalog.map((product) => (
                  <option key={product.slug} value={product.slug}>
                    {product.name}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      ) : null}

      <button type="button" onClick={addPack} className="btn-primary mt-4 w-full">
        {m.packs.add} · {formatMad(selected.price, locale)}
      </button>
      <p className="mt-2 text-center text-xs text-brand-ink/55">{m.packs.note}</p>
    </div>
  );
}
