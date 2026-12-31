/**
 * Catalogue Lamsa Glow — source unique des SKUs, prix, packs et chemins d'images.
 * Pour remplacer un visuel : renseigner `image` (ex. "/images/products/masque-cheveux.jpg").
 * Laisser `image` vide conserve le placeholder Quiet Luxury.
 * `packSku` se remplit dès que le pack existe dans SpaceSeller (My Packs).
 */

export const CARE_SKUS = ["masque-cheveux", "niacinamide", "eclat-zone-intime"] as const;
export const COLLAGEN_SLUG = "collagen-marin";
/** SpaceSeller powder SKU. `collagen-marin` is a different catalog item: 30 capsules. */
export const COLLAGEN_SKU = "collagen-prodre";

export type ProductSlug = (typeof CARE_SKUS)[number] | typeof COLLAGEN_SLUG;
export type ProductSku = (typeof CARE_SKUS)[number] | typeof COLLAGEN_SKU;

export type CatalogProductConfig = {
  slug: ProductSlug;
  sku: ProductSku;
  name: string;
  format: string;
  price: number;
  /** Chemin public du mockup définitif. Vide = placeholder. */
  image: string;
  placeholder: string;
  placeholderLabel: string;
};

export type PackId = "duo-glow" | "duo-soins" | "cure-collagene" | "rituel-complet";

export type PackConfig = {
  id: PackId;
  name: string;
  composition: string;
  price: number;
  savingsLabel: string;
  /** SKU SpaceSeller du pack. Vide tant que My Packs n'est pas créé. */
  packSku: string;
};

export const catalogProducts: CatalogProductConfig[] = [
  {
    slug: "masque-cheveux",
    sku: "masque-cheveux",
    name: "Masque Capillaire Hydratant",
    format: "Pot 200g",
    price: 249,
    image: "/images/products/masque-cheveux.jpg",
    placeholder: "PLACEHOLDER_MASQUE_CHEVEUX",
    placeholderLabel: "Masque Capillaire Hydratant",
  },
  {
    slug: "niacinamide",
    sku: "niacinamide",
    name: "Sérum Éclat Niacinamide",
    format: "Flacon 50 ml",
    price: 239,
    image: "/images/products/niacinamide.jpg",
    placeholder: "PLACEHOLDER_NIACINAMIDE",
    placeholderLabel: "Sérum Éclat Niacinamide",
  },
  {
    slug: "eclat-zone-intime",
    sku: "eclat-zone-intime",
    name: "Crème Intime",
    format: "Pot 50g",
    price: 239,
    image: "/images/products/creme-intime.jpg",
    placeholder: "PLACEHOLDER_ZONES_DELICATES",
    placeholderLabel: "Crème Intime",
  },
  {
    slug: "collagen-marin",
    sku: "collagen-prodre",
    name: "Collagène Marin — Beauté Intérieure",
    format: "Pot 250g",
    price: 299,
    image: "/images/products/collagen-marin.jpg",
    placeholder: "PLACEHOLDER_COLLAGENE_MARIN",
    placeholderLabel: "Collagène Marin",
  },
];

export const packs: PackConfig[] = [
  {
    id: "duo-glow",
    name: "Duo Glow Intérieur & Extérieur",
    composition: "1 soin au choix + Collagène Marin",
    price: 399,
    savingsLabel: "Jusqu'à -149 DH",
    packSku: "",
  },
  {
    id: "duo-soins",
    name: "Duo Soins au Choix",
    composition: "2 soins au choix",
    price: 379,
    savingsLabel: "Jusqu'à -119 DH",
    packSku: "",
  },
  {
    id: "cure-collagene",
    name: "Cure Collagène 2 Mois",
    composition: "2 × Collagène Marin (250 g)",
    price: 449,
    savingsLabel: "-149 DH",
    packSku: "",
  },
  {
    id: "rituel-complet",
    name: "Rituel Complet Lamsa Glow",
    composition: "3 produits au choix dans la gamme",
    price: 499,
    savingsLabel: "Jusqu'à -398 DH",
    packSku: "",
  },
];

export const catalogBySlug = Object.fromEntries(
  catalogProducts.map((product) => [product.slug, product]),
) as Record<ProductSlug, CatalogProductConfig>;

export const packsById = Object.fromEntries(packs.map((pack) => [pack.id, pack])) as Record<
  PackId,
  PackConfig
>;

export function isCareSku(slug: string): boolean {
  return (CARE_SKUS as readonly string[]).includes(slug);
}

export function productImage(slug: string): string {
  return catalogBySlug[slug as ProductSlug]?.image || "";
}

export function productPlaceholderLabel(slug: string): string {
  return catalogBySlug[slug as ProductSlug]?.placeholderLabel || "Lamsa Glow";
}

/** Stable key for one sellable combination, independent of cart order. */
export function combinationKey(slugs: string[]): string {
  return [...slugs].sort().join("+");
}

/** SpaceSeller pack slug for each sellable combination. Keys use store slugs. */
export const PACK_SKUS: Record<string, string> = {
  "masque-cheveux+masque-cheveux": "pack-lamsa-ds-mask-x2",
  "masque-cheveux+niacinamide": "pack-lamsa-duo-soins-masque-serum",
  "eclat-zone-intime+masque-cheveux": "pack-lamsa-ds-mask-cream",
  "niacinamide+niacinamide": "pack-lamsa-ds-serum-x2",
  "eclat-zone-intime+niacinamide": "pack-lamsa-ds-serum-cream",
  "eclat-zone-intime+eclat-zone-intime": "pack-lamsa-ds-cream-x2",
  "collagen-marin+masque-cheveux": "pack-lamsa-dg-mask-collagen",
  "collagen-marin+niacinamide": "pack-lamsa-dg-serum-collagen",
  "collagen-marin+eclat-zone-intime": "pack-lamsa-dg-cream-collagen",
  "collagen-marin+collagen-marin": "pack-lamsa-cure-collagen-x2",
  "masque-cheveux+masque-cheveux+masque-cheveux": "pack-lamsa-r-mask-x3",
  "niacinamide+niacinamide+niacinamide": "pack-lamsa-r-serum-x3",
  "eclat-zone-intime+eclat-zone-intime+eclat-zone-intime": "pack-lamsa-r-cream-x3",
  "collagen-marin+collagen-marin+collagen-marin": "pack-lamsa-r-collagen-x3",
  "masque-cheveux+masque-cheveux+niacinamide": "pack-lamsa-r-mask-x2-serum",
  "eclat-zone-intime+masque-cheveux+masque-cheveux": "pack-lamsa-r-mask-x2-cream",
  "collagen-marin+masque-cheveux+masque-cheveux": "pack-lamsa-r-mask-x2-collagen",
  "masque-cheveux+niacinamide+niacinamide": "pack-lamsa-r-serum-x2-mask",
  "eclat-zone-intime+niacinamide+niacinamide": "pack-lamsa-r-serum-x2-cream",
  "collagen-marin+niacinamide+niacinamide": "pack-lamsa-r-serum-x2-collagen",
  "eclat-zone-intime+eclat-zone-intime+masque-cheveux": "pack-lamsa-r-cream-x2-mask",
  "eclat-zone-intime+eclat-zone-intime+niacinamide": "pack-lamsa-r-cream-x2-serum",
  "collagen-marin+eclat-zone-intime+eclat-zone-intime": "pack-lamsa-r-cream-x2-collagen",
  "collagen-marin+collagen-marin+masque-cheveux": "pack-lamsa-r-collagen-x2-mask",
  "collagen-marin+collagen-marin+niacinamide": "pack-lamsa-r-collagen-x2-serum",
  "collagen-marin+collagen-marin+eclat-zone-intime": "pack-lamsa-r-collagen-x2-cream",
  "eclat-zone-intime+masque-cheveux+niacinamide": "pack-lamsa-r-mask-serum-cream",
  "collagen-marin+masque-cheveux+niacinamide": "pack-lamsa-r-mask-serum-collagen",
  "collagen-marin+eclat-zone-intime+masque-cheveux": "pack-lamsa-r-mask-cream-collagen",
  "collagen-marin+eclat-zone-intime+niacinamide": "pack-lamsa-r-serum-cream-collagen",
};
