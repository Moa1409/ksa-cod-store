from app.services.catalog import CartLine, cart_subtotal, product_price, resolve_offer
from app.services.hashing import hash_phone_meta_snap, hash_phone_tiktok
from app.services.phone import is_valid_ma, normalize_ma, to_e164, to_local_ma


def test_unit_prices():
    assert product_price("masque-cheveux") == 249
    assert product_price("niacinamide") == 239
    assert product_price("eclat-zone-intime") == 239
    assert product_price("collagen-marin") == 299
    assert cart_subtotal([CartLine(slug="masque-cheveux", qty=1)]) == 249


def test_pack_prices():
    assert cart_subtotal([
        CartLine(slug="masque-cheveux", qty=1),
        CartLine(slug="collagen-marin", qty=1),
    ]) == 399
    assert cart_subtotal([
        CartLine(slug="masque-cheveux", qty=1),
        CartLine(slug="niacinamide", qty=1),
    ]) == 379
    assert cart_subtotal([CartLine(slug="collagen-marin", qty=2)]) == 449
    assert cart_subtotal([
        CartLine(slug="masque-cheveux", qty=1),
        CartLine(slug="niacinamide", qty=1),
        CartLine(slug="collagen-marin", qty=1),
    ]) == 499
    offer = resolve_offer([CartLine(slug="collagen-marin", qty=2)])
    assert offer.sku == "pack-lamsa-cure-collagen-x2"
    assert offer.qte == 1
    cream_duo = resolve_offer([
        CartLine(slug="masque-cheveux", qty=1),
        CartLine(slug="eclat-zone-intime", qty=1),
    ])
    assert cream_duo.sku == "pack-lamsa-ds-mask-cream"
    assert cream_duo.qte == 1
    assert resolve_offer([CartLine(slug="collagen-marin", qty=1)]).sku == "collagen-prodre"


def test_phone_normalize_valid():
    assert normalize_ma("0612345678") == "212612345678"
    assert normalize_ma("0712345678") == "212712345678"
    assert normalize_ma("+212612345678") == "212612345678"
    assert to_local_ma("+212612345678") == "0612345678"
    assert to_local_ma("0712345678") == "0712345678"


def test_phone_invalid():
    assert normalize_ma("0512345678") is None
    assert normalize_ma("0612345") is None
    assert is_valid_ma("0612345678") is True


def test_e164():
    assert to_e164("0612345678") == "+212612345678"


def test_hash_phone_formats_differ():
    meta = hash_phone_meta_snap("0612345678")
    tiktok = hash_phone_tiktok("0612345678")
    assert meta and tiktok and meta != tiktok
