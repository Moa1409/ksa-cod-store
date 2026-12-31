from datetime import datetime, timezone
from unittest.mock import patch

from app.models.order import Order
from app.services.catalog import product_sku
from app.services.order_number import generate_order_number
from app.services.sheets import SHEET_COLUMNS, build_sheet_payload, format_sheet_datetime, forward_order


def test_format_sheet_datetime():
    dt = datetime(2026, 5, 1, 10, 0, tzinfo=timezone.utc)
    assert format_sheet_datetime(dt) == "2026-05-01 11:00:00"


def test_order_number_includes_sku_codes():
    single = generate_order_number(["masque-cheveux"])
    assert single.startswith("lam-masque-cheveux-")


def test_build_sheet_payload_spaceseller_columns():
    order = Order(
        order_number="lam-masque-cheveux-20260501-a1b2",
        customer_name="Sara Benali",
        phone="212612345678",
        phone_e164="+212612345678",
        city="Casablanca",
        address="Maarif, rue 12",
        delivery_note="Appeler avant",
        items=[
            {"slug": "masque-cheveux", "name": "Masque Capillaire Réparateur", "qty": 1, "unit_price": 249.0},
        ],
        num_items=1,
        total=249.0,
        currency="MAD",
        created_at=datetime(2026, 5, 1, 19, 0, tzinfo=timezone.utc),
    )
    payload = build_sheet_payload(order)
    row = payload["order"]
    assert list(row.keys()) == list(SHEET_COLUMNS)
    assert row["date_order"] == "2026-05-01 20:00:00"
    assert row["full_name"] == "Sara Benali"
    assert row["phone"] == "0612345678"
    assert row["address"] == "Casablanca, Maarif, rue 12"
    assert row["sku"] == "masque-cheveux"
    assert row["qte"] == 1
    assert row["price"] == 249.0
    assert row["delivery_note"] == "Appeler avant"
    assert payload["row"] == [row[column] for column in SHEET_COLUMNS]


def test_cure_collagene_sheet_mapping():
    order = Order(
        order_number="lam-collagen-marin-20260501-c3d4",
        customer_name="Nour",
        phone="212712345678",
        phone_e164="+212712345678",
        city="Rabat",
        address="Agdal",
        items=[{"slug": "collagen-marin", "name": "Collagène Marin", "qty": 2, "unit_price": 149.5}],
        num_items=2,
        total=449.0,
        currency="MAD",
        created_at=datetime(2026, 5, 1, 19, 0, tzinfo=timezone.utc),
    )
    row = build_sheet_payload(order)["order"]
    assert row["sku"] == "pack-lamsa-cure-collagen-x2"
    assert row["qte"] == 1
    assert row["price"] == 449.0
    assert row["phone"] == "0712345678"


def test_catalog_skus_are_set():
    assert product_sku("masque-cheveux") == "masque-cheveux"
    assert product_sku("niacinamide") == "niacinamide"
    assert product_sku("eclat-zone-intime") == "eclat-zone-intime"
    assert product_sku("collagen-marin") == "collagen-prodre"


def test_forward_order_skips_test_phone():
    order = Order(
        order_number="lam-masque-cheveux-20260501-test",
        customer_name="Test Lamsa",
        phone="212600000000",
        phone_e164="+212600000000",
        city="Casablanca",
        address="Test",
        items=[{"slug": "masque-cheveux", "name": "Masque", "qty": 1, "unit_price": 249.0}],
        num_items=1,
        total=249.0,
        currency="MAD",
    )
    with patch("app.services.sheets._post") as post:
        assert forward_order(order) is False
        post.assert_not_called()


def test_forward_order_posts_real_phone():
    order = Order(
        order_number="lam-masque-cheveux-20260501-real",
        customer_name="Sara Benali",
        phone="212661875698",
        phone_e164="+212661875698",
        city="Casablanca",
        address="Maarif",
        items=[{"slug": "masque-cheveux", "name": "Masque", "qty": 1, "unit_price": 249.0}],
        num_items=1,
        total=249.0,
        currency="MAD",
        created_at=datetime(2026, 5, 1, 19, 0, tzinfo=timezone.utc),
    )
    with (
        patch("app.services.sheets.sheet_webhook_url", return_value="https://example.test/exec"),
        patch("app.services.sheets._post") as post,
    ):
        assert forward_order(order) is True
        post.assert_called_once()
