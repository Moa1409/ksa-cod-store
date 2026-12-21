from datetime import datetime, timezone

from app.models.order import Order
from app.services.catalog import product_name, product_sku
from app.services.order_number import generate_order_number
from app.services.sheets import build_sheet_payload, format_sheet_date


def test_format_sheet_date():
    dt = datetime(2026, 5, 1, 10, 0, tzinfo=timezone.utc)
    assert format_sheet_date(dt) == "01/05/2026"


def test_order_number_includes_sku_codes():
    single = generate_order_number(["keratin-collagen-mask"])
    assert single.startswith("lam-KCM7429-")
    multi = generate_order_number(
        ["keratin-collagen-mask", "hair-perfume-mist", "hair-skin-nails-gummies"]
    )
    assert multi.startswith("lam-KCM7429_HMP3841_HSN9258-")


def test_build_sheet_payload_multi_product():
    order = Order(
        order_number="lam-KCM7429_HMP3841-20260501-a1b2",
        customer_name="Sara",
        phone="212612345678",
        phone_e164="+212612345678",
        city="Casablanca",
        items=[
            {
                "slug": "keratin-collagen-mask",
                "name": product_name("keratin-collagen-mask"),
                "qty": 1,
                "unit_price": 164.5,
            },
            {
                "slug": "hair-perfume-mist",
                "name": product_name("hair-perfume-mist"),
                "qty": 2,
                "unit_price": 82.25,
            },
        ],
        num_items=3,
        total=329.0,
        currency="MAD",
        created_at=datetime(2026, 5, 1, 19, 0, tzinfo=timezone.utc),
        first_landing_url="https://lamsaglow.shop/air-glow?utm_source=tiktok&utm_medium=paid&ttclid=abc123",
    )
    payload = build_sheet_payload(order)
    row = payload["order"]
    assert row["date"] == "01/05/2026"
    assert row["order"] == "lam-KCM7429_HMP3841-20260501-a1b2"
    assert row["country"] == "MA"
    assert row["name"] == "Sara"
    assert row["phone"] == "212612345678"
    assert row["product"] == "/".join(
        [
            product_name("keratin-collagen-mask"),
            product_name("hair-perfume-mist"),
        ]
    )
    assert row["sku"] == "/".join(
        [
            product_sku("keratin-collagen-mask"),
            product_sku("hair-perfume-mist"),
        ]
    )
    assert row["quantity"] == "1/2"
    assert row["totalprice"] == 329.0
    assert row["currency"] == "MAD"
    assert row["status"] == ""
    assert row["url"] == (
        "https://lamsaglow.shop/air-glow?utm_source=tiktok&utm_medium=paid&ttclid=abc123"
    )


def test_build_sheet_payload_url_falls_back_to_landing_url():
    order = Order(
        order_number="lam-KCM7429-20260501-c3d4",
        customer_name="Nour",
        phone="212612345678",
        phone_e164="+212612345678",
        city="Rabat",
        items=[
            {
                "slug": "keratin-collagen-mask",
                "name": product_name("keratin-collagen-mask"),
                "qty": 1,
                "unit_price": 219.0,
            },
        ],
        num_items=1,
        total=219.0,
        currency="MAD",
        created_at=datetime(2026, 5, 1, 19, 0, tzinfo=timezone.utc),
        landing_url="https://lamsaglow.shop/checkout",
        first_landing_url=None,
    )
    payload = build_sheet_payload(order)
    assert payload["order"]["url"] == "https://lamsaglow.shop/checkout"


def test_catalog_skus_are_set():
    assert product_sku("keratin-collagen-mask") == "lam-KCM7429"
    assert product_sku("hair-perfume-mist") == "lam-HMP3841"
    assert product_sku("hair-skin-nails-gummies") == "lam-HSN9258"
