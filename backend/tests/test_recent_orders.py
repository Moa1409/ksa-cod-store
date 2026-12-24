from datetime import datetime, timezone

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import JSON, create_engine
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db.base import Base
from app.db.session import get_db
from app.main import app
from app.models.order import Order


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
        order_number="lam-test-1",
        customer_name="Salma Benali",
        phone="212618472936",
        phone_e164="+212618472936",
        city="Casablanca",
        address="Maarif",
        items=[{"slug": "masque-cheveux", "name": "Masque Capillaire Réparateur", "qty": 1}],
        num_items=1,
        total=249,
        status="new",
        created_at=datetime.now(timezone.utc),
    )
    defaults.update(kwargs)
    return Order(**defaults)


def test_recent_orders_are_anonymized_and_skip_test_phones(client):
    test_client, session = client
    session.add(_order())
    session.add(
        _order(
            order_number="lam-test-2",
            customer_name="Test Interne",
            phone="212600000000",
            phone_e164="+212600000000",
            city="Rabat",
        )
    )
    session.commit()

    res = test_client.get("/api/public/recent-orders")
    assert res.status_code == 200, res.text
    data = res.json()
    assert data["week_count"] == 1
    assert len(data["items"]) == 1
    item = data["items"][0]
    assert item["first_name"] == "Salma"
    assert item["city"] == "Casablanca"
    assert item["product"] == "Masque Capillaire Réparateur"
    assert "phone" not in item
    assert "address" not in item
    assert "Benali" not in str(data)
