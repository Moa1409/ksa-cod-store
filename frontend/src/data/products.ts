/**
 * Catalogue Lamsa Glow — source unique des SKUs, prix, packs et chemins d'images.
 * Pour remplacer un visuel : renseigner `image` (ex. "/images/products/masque-cheveux.jpg").
 * Laisser `image` vide conserve le placeholder Quiet Luxury.
 * `packSku` se remplit dès que le pack existe dans SpaceSeller (My Packs).
 */

export const CARE_SKUS = ["masque-cheveux", "niacinamide", "eclat-zone-intime"] as const;
export const COLLAGEN_SKU = "collagen-marin";

export type ProductSku = (typeof CARE_SKUS)[number] | typeof COLLAGEN_SKU;

export type CatalogProductConfig = {
  slug: ProductSku;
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
    sku: "collagen-marin",
    name: "Collagène Marin — Beauté Intérieure",
    format: "Pot 250g",
    price: 199,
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
    price: 349,
    savingsLabel: "Jusqu'à -99 DH",
    packSku: "",
  },
  {
    id: "duo-soins",
    name: "Duo Soins au Choix",
    composition: "2 soins au choix",
    price: 379,
    savingsLabel: "Jusqu'à -109 DH",
    packSku: "",
  },
  {
    id: "cure-collagene",
    name: "Cure Collagène 2 Mois",
    composition: "2 × Collagène Marin (250 g)",
    price: 299,
    savingsLabel: "-99 DH",
    packSku: "",
  },
  {
    id: "rituel-complet",
    name: "Rituel Complet Lamsa Glow",
    composition: "3 produits au choix dans la gamme",
    price: 499,
    savingsLabel: "Jusqu'à -228 DH",
    packSku: "",
  },
];

export const catalogBySlug = Object.fromEntries(
  catalogProducts.map((product) => [product.slug, product]),
) as Record<ProductSku, CatalogProductConfig>;

export const packsById = Object.fromEntries(packs.map((pack) => [pack.id, pack])) as Record<
  PackId,
  PackConfig
>;

export function isCareSku(slug: string): boolean {
  return (CARE_SKUS as readonly string[]).includes(slug);
}

export function productImage(slug: string): string {
  return catalogBySlug[slug as ProductSku]?.image || "";
}

export function productPlaceholderLabel(slug: string): string {
  return catalogBySlug[slug as ProductSku]?.placeholderLabel || "Lamsa Glow";
}
