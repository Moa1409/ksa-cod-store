"use client";

import { useMemo, useState } from "react";
import { CARE_SKUS, COLLAGEN_SLUG, packs, type PackId } from "@/data/products";
import { Media } from "@/components/Media";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { getCatalog } from "@/lib/i18n/catalog";
import { pairImage } from "@/lib/pair-images";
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
    currentSlug === COLLAGEN_SLUG ? "cure-collagene" : "duo-glow",
  );
  const [careA, setCareA] = useState(defaultCare(currentSlug));
  const [careB, setCareB] = useState<string>(CARE_SKUS[1]);
  const [ritual, setRitual] = useState<string[]>([
    currentSlug || CARE_SKUS[0],
    COLLAGEN_SLUG,
    CARE_SKUS[1],
  ]);

  function addPack() {
    const lines: { slug: string; qty: number }[] = [];
    if (packId === "cure-collagene") lines.push({ slug: COLLAGEN_SLUG, qty: 2 });
    if (packId === "duo-glow") {
      lines.push({ slug: careA, qty: 1 }, { slug: COLLAGEN_SLUG, qty: 1 });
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

  function slugsFor(id: PackId): string[] {
    if (id === "cure-collagene") return [COLLAGEN_SLUG];
    if (id === "duo-glow") return [careA, COLLAGEN_SLUG];
    if (id === "duo-soins") return careA === careB ? [careA] : [careA, careB];
    return [...new Set(ritual)];
  }

  function visualFor(id: PackId) {
    const slugs = slugsFor(id);
    const names = slugs.map((slug) => bySlug[slug]?.name || slug);
    if (id === "rituel-complet") {
      return { src: "/images/ritual-collection.jpg", label: m.packs.items["rituel-complet"].name, pair: true, slugs };
    }
    if (slugs.length === 2) {
      const pair = pairImage(slugs[0], slugs[1]);
      if (pair) return { src: pair, label: names.join(" + "), pair: true, slugs };
    }
    if (slugs.length === 1) {
      const product = bySlug[slugs[0]];
      return { src: product?.image, label: product?.name || slugs[0], pair: false, slugs };
    }
    return { src: undefined, label: names.join(" + "), pair: false, slugs };
  }

  const preview = visualFor(packId);

  return (
    <div className="rounded-3xl border border-[#E6D8C8] bg-white p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/50">{m.packs.eyebrow}</p>
      <h2 className="mt-1 font-display text-2xl font-medium text-brand-plum">{m.packs.title}</h2>

      <div className="mt-4">
        {preview.pair || preview.slugs.length === 1 ? (
          <Media
            label={preview.label}
            src={preview.src}
            aspect="portrait"
            fit={preview.pair ? "contain" : "cover"}
            sizes="(max-width: 768px) 100vw, 420px"
            className="w-full rounded-[1.35rem]"
          />
        ) : (
          <div className={`grid gap-2 ${preview.slugs.length > 2 ? "grid-cols-3" : "grid-cols-2"}`}>
            {preview.slugs.map((slug) => {
              const product = bySlug[slug];
              return (
                <Media
                  key={slug}
                  label={product?.name || slug}
                  src={product?.image}
                  aspect="portrait"
                  fit="cover"
                  sizes="(max-width: 768px) 50vw, 200px"
                  className="rounded-2xl"
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-2">
        {packs.map((pack) => {
          const visual = visualFor(pack.id);
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => setPackId(pack.id)}
              className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-start ${
                pack.id === packId ? "border-brand-primary bg-[#F6F0E6]" : "border-[#E6D8C8] bg-white"
              }`}
            >
              <Media
                label={visual.label}
                src={visual.src || bySlug[visual.slugs[0]]?.image}
                aspect="portrait"
                fit="cover"
                sizes="72px"
                className="h-[4.5rem] w-14 shrink-0 rounded-xl"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-brand-plum">{m.packs.items[pack.id].name}</span>
                  <span className="shrink-0 font-semibold text-brand-plum">{formatMad(pack.price, locale)}</span>
                </span>
                <span className="mt-1 block text-sm text-brand-ink/70">{m.packs.items[pack.id].composition}</span>
                <span className="mt-1 block text-xs text-brand-ink/55">{m.packs.items[pack.id].savings}</span>
              </span>
            </button>
          );
        })}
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
