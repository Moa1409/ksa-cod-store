import { mergeCopy } from "@/lib/i18n/merge";
import { productCopy } from "@/lib/i18n/product-copy";
import type { Locale } from "@/lib/i18n/locale";
import { products, type Product } from "@/lib/products";

export function getCatalog(locale: Locale): Product[] {
  if (locale === "fr") return products;
  const pack = productCopy[locale] as Record<string, unknown>;
  return products.map((product) => mergeCopy(product, pack[product.slug]));
}

export function getLocalizedProduct(slug: string, locale: Locale): Product | undefined {
  return getCatalog(locale).find((product) => product.slug === slug);
}
