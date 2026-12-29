const pairImages: Record<string, string> = {
  "masque-cheveux|niacinamide": "/images/products/pair-masque-niacinamide.jpg",
  "collagen-marin|masque-cheveux": "/images/products/pair-masque-collagen.jpg",
  "eclat-zone-intime|niacinamide": "/images/products/pair-niacinamide-creme.jpg",
  "collagen-marin|niacinamide": "/images/products/pair-niacinamide-collagen.jpg",
};

export function pairImage(slugA: string, slugB: string): string | undefined {
  return pairImages[[slugA, slugB].sort().join("|")];
}
