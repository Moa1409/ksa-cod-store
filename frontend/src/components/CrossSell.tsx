"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Media } from "@/components/Media";
import { StarRating } from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { getLocalizedProduct } from "@/lib/i18n/catalog";
import type { Product } from "@/lib/products";
import { track } from "@/lib/tracking";
import { formatMad } from "@/lib/utils";

export function CrossSell({
  slugs,
  variant = "grid",
  title,
}: {
  slugs: string[];
  variant?: "grid" | "compact";
  title?: string;
}) {
  const { addItem } = useCart();
  const { locale, m } = useLocale();
  const heading = title ?? m.cross.title;
  const items = slugs.map((s) => getLocalizedProduct(s, locale)).filter(Boolean) as Product[];
  if (!items.length) return null;

  function add(p: Product) {
    addItem({ slug: p.slug, name: p.name, emoji: p.emoji, image: p.image }, 1);
    track("AddToCart", {
      value: p.price,
      num_items: 1,
      contents: [{ id: p.slug, quantity: 1, price: p.price, name: p.name }],
    });
  }

  if (variant === "compact") {
    return (
      <div>
        <div className="mb-2 text-sm font-bold text-brand-plum">{heading}</div>
        <div className="space-y-2">
          {items.map((p) => (
            <div key={p.slug} className="flex items-center gap-3 rounded-2xl border border-brand-rose/50 bg-white p-2">
              <Media label={p.placeholderLabel || p.name} src={p.image} aspect="portrait" fit="cover" className="h-16 w-12 shrink-0 rounded-xl" sizes="56px" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold text-brand-plum">{p.name}</div>
                <div className="text-xs text-ui-muted">{formatMad(p.price, locale)}</div>
              </div>
              <button
                type="button"
                onClick={() => add(p)}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-primary text-white hover:bg-brand-primaryDark"
                aria-label={`${m.product.add} ${p.name}`}
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((p) => (
        <div key={p.slug} className="card flex items-center gap-4 p-3">
          <Link href={`/product/${p.slug}`}>
            <Media label={p.placeholderLabel || p.name} src={p.image} aspect="portrait" fit="cover" className="h-24 w-[4.8rem] rounded-xl" sizes="80px" />
          </Link>
          <div className="min-w-0 flex-1">
            <Link href={`/product/${p.slug}`} className="block truncate font-bold text-brand-plum">
              {p.name}
            </Link>
            {p.rating > 0 ? <StarRating value={p.rating} size={12} /> : null}
            <div className="mt-1 font-extrabold text-brand-plum">{formatMad(p.price, locale)}</div>
          </div>
          <button type="button" onClick={() => add(p)} className="btn-secondary shrink-0 px-4 py-2 text-sm">
            <Plus className="h-4 w-4" /> {m.product.add}
          </button>
        </div>
      ))}
    </div>
  );
}
