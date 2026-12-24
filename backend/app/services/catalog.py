from __future__ import annotations

from dataclasses import dataclass

# Server-side catalog + pricing — never trust client totals.
# SKUs SpaceSeller : masque-cheveux, niacinamide, eclat-zone-intime, collagen-marin.
# Packs : duo glow 349, duo soins 379, cure collagène 299, rituel 499.
# packSku vide tant que My Packs n'est pas créé — le détail part dans la note.

CARE_SKUS = ("masque-cheveux", "niacinamide", "eclat-zone-intime")
COLLAGEN_SKU = "collagen-marin"

PRODUCT_PRICES: dict[str, float] = {
    "masque-cheveux": 249.0,
    "niacinamide": 239.0,
    "eclat-zone-intime": 239.0,
    "collagen-marin": 199.0,
}

PACKS: dict[str, dict] = {
    "duo-glow": {
        "name": "Duo Glow Intérieur & Extérieur",
        "price": 349.0,
        "packSku": "",
    },
    "duo-soins": {
        "name": "Duo Soins au Choix",
        "price": 379.0,
        "packSku": "",
    },
    "cure-collagene": {
        "name": "Cure Collagène 2 Mois",
        "price": 299.0,
        "packSku": "",
    },
    "rituel-complet": {
        "name": "Rituel Complet Lamsa Glow",
        "price": 499.0,
        "packSku": "",
    },
}

CURRENCY = "MAD"

CATALOG: dict[str, dict] = {
    "masque-cheveux": {
        "slug": "masque-cheveux",
        "name": "Masque Capillaire Réparateur",
        "sku": "masque-cheveux",
    },
    "niacinamide": {
        "slug": "niacinamide",
        "name": "Sérum Éclat Niacinamide",
        "sku": "niacinamide",
    },
    "eclat-zone-intime": {
        "slug": "eclat-zone-intime",
        "name": "Crème Éclat Zones Délicates",
        "sku": "eclat-zone-intime",
    },
    "collagen-marin": {
        "slug": "collagen-marin",
        "name": "Collagène Marin — Beauté Intérieure",
        "sku": "collagen-marin",
    },
}


@dataclass(frozen=True)
class CartLine:
    slug: str
    qty: int


@dataclass(frozen=True)
class ResolvedOffer:
    pack_id: str | None
    total: float
    note: str
    sku: str
    qte: int


def is_valid_slug(slug: str) -> bool:
    return slug in CATALOG


def product_name(slug: str) -> str:
    return CATALOG.get(slug, {}).get("name", slug)


def product_sku(slug: str) -> str:
    return CATALOG.get(slug, {}).get("sku", slug)


def product_price(slug: str) -> float:
    if slug not in PRODUCT_PRICES:
        raise KeyError(f"unknown product: {slug}")
    return PRODUCT_PRICES[slug]


def _expand_units(lines: list[CartLine]) -> list[str]:
    units: list[str] = []
    for line in lines:
        units.extend([line.slug] * line.qty)
    return units


def msrp_total(lines: list[CartLine]) -> float:
    return sum(product_price(line.slug) * line.qty for line in lines)


def _pack_for_units(units: list[str]) -> str | None:
    count = len(units)
    collagen = sum(1 for slug in units if slug == COLLAGEN_SKU)
    cares = sum(1 for slug in units if slug in CARE_SKUS)
    if count == 2 and collagen == 2:
        return "cure-collagene"
    if count == 2 and cares == 2:
        return "duo-soins"
    if count == 2 and cares == 1 and collagen == 1:
        return "duo-glow"
    if count == 3:
        return "rituel-complet"
    return None


def resolve_offer(lines: list[CartLine]) -> ResolvedOffer:
    units = _expand_units(lines)
    if not units:
        return ResolvedOffer(None, 0.0, "", "", 0)

    if len(units) > 3:
        head = resolve_offer([CartLine(slug=slug, qty=1) for slug in units[:3]])
        extra = sum(product_price(slug) for slug in units[3:])
        return ResolvedOffer(
            head.pack_id,
            head.total + extra,
            f"{head.note} · articles supplémentaires",
            head.sku,
            head.qte,
        )

    pack_id = _pack_for_units(units)
    if not pack_id:
        slug = units[0]
        qty = len(units)
        return ResolvedOffer(
            None,
            product_price(slug) * qty,
            product_name(slug),
            product_sku(slug),
            qty,
        )

    pack = PACKS[pack_id]
    names = " + ".join(product_name(slug) for slug in units)
    note = f"{pack['name']} : {names}"
    if pack_id == "cure-collagene":
        return ResolvedOffer(pack_id, float(pack["price"]), note, COLLAGEN_SKU, 2)

    pack_sku = str(pack.get("packSku") or "")
    return ResolvedOffer(
        pack_id,
        float(pack["price"]),
        note,
        pack_sku or product_sku(units[0]),
        1 if pack_sku else len(units),
    )


def cart_subtotal(lines: list[CartLine]) -> float:
    return resolve_offer(lines).total


def allocate_unit_prices(lines: list[CartLine], total: float) -> list[float]:
    msrp = msrp_total(lines)
    if msrp <= 0:
        return [0.0] * len(lines)
    return [
        round(total * (product_price(line.slug) * line.qty / msrp) / line.qty, 2)
        for line in lines
    ]


def bundle_total(total_qty: int) -> float:
    if total_qty <= 0:
        return 0.0
    if total_qty == 1:
        return min(PRODUCT_PRICES.values())
    if total_qty == 2:
        return float(PACKS["duo-soins"]["price"])
    if total_qty == 3:
        return float(PACKS["rituel-complet"]["price"])
    return float(PACKS["rituel-complet"]["price"]) + (total_qty - 3) * min(PRODUCT_PRICES.values())


def unit_price_for(total_qty: int) -> float:
    if total_qty <= 0:
        return 0.0
    return round(bundle_total(total_qty) / total_qty, 2)
