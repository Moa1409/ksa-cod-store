from datetime import datetime, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import JSON, create_engine, func, select
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.db.base import Base
from app.db.session import get_db
from app.main import app
from app.models.order import Order
from app.services.admin_analytics import _sales_order_filter, list_orders, parse_range, serialize_order


@pytest.fixture()
def client():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    for table in Base.metadata.tables.values():
        for col in table.columns:
            if isinstance(col.type, JSONB):
                col.type = JSON()

    Base.metadata.create_all(engine)
    Session = sessionmaker(bind=engine)
    session = Session()

    def override_get_db():
        try:
            yield session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client, session
    app.dependency_overrides.clear()
    session.close()


def _order(**kwargs) -> Order:
    defaults = dict(
        order_number="lam-real-1",
        customer_name="Salma Benali",
        phone="212618472936",
        phone_e164="+212618472936",
        city="Casablanca",
        address="Maarif",
        items=[{"slug": "masque-cheveux", "name": "Masque Capillaire Hydratant", "qty": 1}],
        num_items=1,
        bundle_subtotal=249,
        total=249,
        currency="MAD",
        sheet_synced=False,
        status="new",
        geo_allowed=True,
        created_at=datetime.now(timezone.utc),
    )
    defaults.update(kwargs)
    return Order(**defaults)


def test_serialize_order_marks_test_phone_and_local_number():
    order = _order(
        order_number="lam-test-1",
        customer_name="Nasma redouani",
        phone="212600000000",
        phone_e164="+212600000000",
        city="Rabat",
    )
    data = serialize_order(order, detail=False)
    assert data["is_test"] is True
    assert data["phone_local"] == "0600000000"
    assert data["sheet_synced"] is False


def test_sales_metrics_exclude_test_orders_but_list_keeps_them(client):
    _test_client, session = client
    session.add(_order())
    session.add(
        _order(
            order_number="lam-test-2",
            customer_name="Test Lamsa",
            phone="212600000000",
            phone_e164="+212600000000",
            city="Rabat",
        )
    )
    session.commit()

    start, end = parse_range(None, None)
    sales_count = session.scalar(select(func.count()).select_from(Order).where(_sales_order_filter()))
    listed = list_orders(session, start=start, end=end, valid_geo_only=True)

    assert sales_count == 1
    assert listed["total"] == 2
    phones = {row["phone_local"] for row in listed["orders"]}
    assert phones == {"0618472936", "0600000000"}
    assert any(row["is_test"] for row in listed["orders"])


def test_admin_orders_search_accepts_local_test_phone(client, monkeypatch):
    test_client, session = client
    monkeypatch.setattr(settings, "ADMIN_TOKEN", "test-admin-token")
    session.add(
        _order(
            order_number="lam-test-3",
            customer_name="Nasma redouani",
            phone="212600000000",
            phone_e164="+212600000000",
            city="Rabat",
        )
    )
    session.commit()

    res = test_client.get(
        "/api/admin/orders",
        params={"q": "0600000000", "valid_geo_only": "true"},
        headers={"X-Admin-Token": "test-admin-token"},
    )
    assert res.status_code == 200, res.text
    data = res.json()
    assert data["total"] == 1
    assert data["orders"][0]["phone_local"] == "0600000000"
    assert data["orders"][0]["is_test"] is True
