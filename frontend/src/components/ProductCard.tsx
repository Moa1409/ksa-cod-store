"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Media } from "@/components/Media";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import type { Product } from "@/lib/products";
import { track } from "@/lib/tracking";
import { formatMad } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { locale, m } = useLocale();

  function add() {
    addItem(
      {
        slug: product.slug,
        name: product.name,
        emoji: product.emoji,
        image: product.image,
      },
      1,
    );
    track("AddToCart", {
      value: product.price,
      num_items: 1,
      contents: [{ id: product.slug, quantity: 1, price: product.price, name: product.name }],
    });
  }

  return (
    <div className="card flex h-full flex-col overflow-hidden">
      <Link href={`/product/${product.slug}`} className="block">
        <Media
          label={product.placeholderLabel || product.name}
          src={product.image}
          aspect="portrait"
          fit="cover"
          className="rounded-none border-0"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/product/${product.slug}`}>
          <p className="text-[11px] uppercase tracking-[0.18em] text-brand-ink/45">{product.format}</p>
          <h3 className="mt-1 font-display text-2xl font-medium text-brand-plum">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-brand-ink/75">{product.need}</p>
        </Link>
        <div className="mt-auto">
          <div className="font-display text-3xl font-medium text-brand-plum">{formatMad(product.price, locale)}</div>
          <p className="mt-1 text-xs text-brand-ink/60">{m.card.shipping}</p>
          <Link href={`/product/${product.slug}`} className="btn-secondary mt-4 w-full">
            {m.card.discover}
          </Link>
          <button type="button" onClick={add} className="btn-primary mt-2 w-full">
            <ShoppingBag className="h-4 w-4" /> {m.card.add}
          </button>
        </div>
      </div>
    </div>
  );
}
