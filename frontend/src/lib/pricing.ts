// Pricing — miroir de backend/app/services/catalog.py
// Prix unitaires et packs : frontend/src/data/products.ts

import {
  CARE_SKUS,
  COLLAGEN_SKU,
  COLLAGEN_SLUG,
  PACK_SKUS,
  catalogBySlug,
  combinationKey,
  packsById,
  type PackId,
  type ProductSlug,
} from "@/data/products";

export const PRODUCT_PRICES: Record<string, number> = Object.fromEntries(
  Object.values(catalogBySlug).map((product) => [product.slug, product.price]),
);

export const PACK_DUO_GLOW = packsById["duo-glow"].price;
export const PACK_DUO_SOINS = packsById["duo-soins"].price;
export const PACK_CURE = packsById["cure-collagene"].price;
export const PACK_RITUEL = packsById["rituel-complet"].price;
export const CURRENCY = "MAD";

export const BASE_PRICE = Math.min(...Object.values(PRODUCT_PRICES));

export type CartLine = { slug: string; qty: number };

export type ResolvedOffer = {
  packId: PackId | null;
  total: number;
  savings: number;
  label: string;
  note: string;
  sku: string;
  qte: number;
};

export function productPrice(slug: string): number {
  return PRODUCT_PRICES[slug] ?? BASE_PRICE;
}

function expandUnits(lines: CartLine[]): string[] {
  const units: string[] = [];
  for (const line of lines) {
    for (let i = 0; i < line.qty; i++) units.push(line.slug);
  }
  return units;
}

function isCare(slug: string): boolean {
  return (CARE_SKUS as readonly string[]).includes(slug);
}

export function msrpTotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + productPrice(line.slug) * line.qty, 0);
}

function packForUnits(units: string[]): PackId | null {
  const count = units.length;
  const collagen = units.filter((slug) => slug === COLLAGEN_SLUG).length;
  const cares = units.filter(isCare).length;
  if (count === 2 && collagen === 2) return "cure-collagene";
  if (count === 2 && cares === 2) return "duo-soins";
  if (count === 2 && cares === 1 && collagen === 1) return "duo-glow";
  if (count === 3) return "rituel-complet";
  return null;
}

export function resolveOffer(lines: CartLine[]): ResolvedOffer {
  const units = expandUnits(lines);
  const msrp = msrpTotal(lines);
  if (!units.length) {
    return { packId: null, total: 0, savings: 0, label: "", note: "", sku: "", qte: 0 };
  }

  if (units.length > 3) {
    const head = units.slice(0, 3);
    const tail = units.slice(3);
    const headOffer = resolveOffer(head.map((slug) => ({ slug, qty: 1 })));
    const extra = tail.reduce((sum, slug) => sum + productPrice(slug), 0);
    const total = headOffer.total + extra;
    return {
      packId: headOffer.packId,
      total,
      savings: Math.max(0, msrp - total),
      label: headOffer.label,
      note: `${headOffer.note} · articles supplémentaires`,
      sku: headOffer.sku,
      qte: headOffer.qte,
    };
  }

  const packId = packForUnits(units);
  if (!packId) {
    const slug = units[0];
    const qty = units.length;
    const total = productPrice(slug) * qty;
    return {
      packId: null,
      total,
      savings: 0,
      label: catalogBySlug[slug as ProductSlug]?.name || slug,
      note: catalogBySlug[slug as ProductSlug]?.name || slug,
      sku: catalogBySlug[slug as ProductSlug]?.sku || slug,
      qte: qty,
    };
  }

  const pack = packsById[packId];
  const names = units.map((slug) => catalogBySlug[slug as ProductSlug]?.name || slug);
  const note = `${pack.name} : ${names.join(" + ")}`;
  const packSku = PACK_SKUS[combinationKey(units)] || "";

  if (packSku) {
    return {
      packId,
      total: pack.price,
      savings: Math.max(0, msrp - pack.price),
      label: pack.name,
      note,
      sku: packSku,
      qte: 1,
    };
  }

  if (packId === "cure-collagene") {
    return {
      packId,
      total: pack.price,
      savings: Math.max(0, msrp - pack.price),
      label: pack.name,
      note,
      sku: COLLAGEN_SKU,
      qte: 2,
    };
  }

  return {
    packId,
    total: pack.price,
    savings: Math.max(0, msrp - pack.price),
    label: pack.name,
    note,
    sku: catalogBySlug[units[0] as ProductSlug]?.sku || units[0],
    qte: units.length,
  };
}

export function cartSubtotal(lines: CartLine[]): number {
  return resolveOffer(lines).total;
}

export function cartSavings(lines: CartLine[]): number {
  return resolveOffer(lines).savings;
}

export function allocatedLineTotals(lines: CartLine[], subtotal = cartSubtotal(lines)): number[] {
  const msrp = msrpTotal(lines);
  if (msrp <= 0) return lines.map(() => 0);
  return lines.map((line) => {
    const share = (productPrice(line.slug) * line.qty) / msrp;
    return Math.round(subtotal * share * 100) / 100;
  });
}

export function orderTotal(items: CartLine[]): number {
  return cartSubtotal(items);
}

export function offersForProduct(slug: string): { id: string; label: string; total: number; savings?: number }[] {
  // Conservé pour compatibilité ; le sélecteur de packs vit dans PackSelector.

  const unit = productPrice(slug);
  const offers: { id: string; label: string; total: number; savings?: number }[] = [
    { id: "unit", label: "À l'unité", total: unit },
  ];
  if (slug === COLLAGEN_SLUG) {
    offers.push({
      id: "cure-collagene",
      label: packsById["cure-collagene"].name,
      total: PACK_CURE,
      savings: unit * 2 - PACK_CURE,
    });
    offers.push({
      id: "duo-glow",
      label: packsById["duo-glow"].name,
      total: PACK_DUO_GLOW,
    });
  } else {
    offers.push({
      id: "duo-glow",
      label: packsById["duo-glow"].name,
      total: PACK_DUO_GLOW,
      savings: Math.max(0, unit + productPrice(COLLAGEN_SLUG) - PACK_DUO_GLOW),
    });
    offers.push({
      id: "duo-soins",
      label: packsById["duo-soins"].name,
      total: PACK_DUO_SOINS,
    });
  }
  offers.push({
    id: "rituel-complet",
    label: packsById["rituel-complet"].name,
    total: PACK_RITUEL,
  });
  return offers;
}
