"use client";

import { useEffect, useRef, useState } from "react";
import { Banknote, Check, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { PackSelector } from "@/components/PackSelector";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import type { Product } from "@/lib/products";
import { productPrice } from "@/lib/pricing";
import { track } from "@/lib/tracking";
import { formatMad } from "@/lib/utils";

export function ProductBuyBox({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { locale, m } = useLocale();
  const unitPrice = productPrice(product.slug);
  const addRef = useRef<HTMLButtonElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    track("ViewContent", {
      value: unitPrice,
      contents: [{ id: product.slug, quantity: 1, price: unitPrice, name: product.name }],
    });
  }, [product.slug, product.name, unitPrice]);

  useEffect(() => {
    const updateSticky = () => {
      const target = addRef.current;
      if (!target) return;
      setShowSticky(target.getBoundingClientRect().bottom < 0);
    };
    updateSticky();
    window.addEventListener("scroll", updateSticky, { passive: true });
    window.addEventListener("resize", updateSticky);
    return () => {
      window.removeEventListener("scroll", updateSticky);
      window.removeEventListener("resize", updateSticky);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-sticky-buy", showSticky);
    return () => document.body.classList.remove("has-sticky-buy");
  }, [showSticky]);

  function add() {
    addItem(
      { slug: product.slug, name: product.name, emoji: product.emoji, image: product.image },
      1,
    );
    track("AddToCart", {
      value: unitPrice,
      num_items: 1,
      contents: [{ id: product.slug, quantity: 1, price: unitPrice, name: product.name }],
    });
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-brand-ink/45">{product.format}</p>
      <h1 className="mt-2 font-display text-4xl font-medium leading-tight text-brand-plum sm:text-5xl">{product.name}</h1>
      <p className="mt-4 font-display text-2xl font-medium italic leading-snug text-brand-plum/90">{product.heading}</p>
      <p className="mt-3 leading-relaxed text-brand-ink/75">{product.sub}</p>
      <p className="mt-5 font-display text-4xl font-medium text-brand-plum">{formatMad(unitPrice, locale)}</p>
      <p className="mt-1 text-sm text-brand-ink/60">{m.card.shipping}</p>

      <ul className="mt-5 space-y-2">
        {product.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2 text-sm text-brand-ink/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" /> {bullet}
          </li>
        ))}
      </ul>

      {product.legalNotice ? (
        <p className="mt-4 rounded-2xl border border-[#E6D8C8] bg-[#F6F0E6] p-3 text-sm leading-relaxed text-brand-ink/80">
          {product.legalNotice}
        </p>
      ) : null}

      <button ref={addRef} type="button" onClick={add} className="btn-primary mt-5 w-full text-lg">
        <ShoppingBag className="h-5 w-5" /> {m.buy.add}
      </button>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-plum">
        <span className="inline-flex items-center gap-1">
          <Banknote className="h-4 w-4 text-brand-gold" /> {m.buy.check}
        </span>
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="h-4 w-4 text-brand-gold" /> {m.buy.guarantee}
        </span>
        <span className="inline-flex items-center gap-1">
          <Truck className="h-4 w-4 text-brand-gold" /> {m.buy.ship}
        </span>
      </div>

      <div className="mt-6">
        <PackSelector currentSlug={product.slug} />
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#E6D8C8] bg-[#F6F0E6] p-3 transition-transform md:hidden ${
          showSticky ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
      >
        <div className="container-lg flex items-center gap-3">
          <div className="shrink-0">
            <div className="text-xs text-ui-muted">{m.buy.total}</div>
            <div className="text-lg font-semibold text-brand-plum">{formatMad(unitPrice, locale)}</div>
          </div>
          <button type="button" onClick={add} className="btn-primary flex-1">
            <ShoppingBag className="h-5 w-5" /> {m.buy.sticky}
          </button>
        </div>
      </div>
    </div>
  );
}
