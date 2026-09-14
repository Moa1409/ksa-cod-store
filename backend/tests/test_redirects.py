import pytest
from fastapi.testclient import TestClient
from sqlalchemy import JSON, create_engine
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.core.config import settings
from app.db.base import Base
from app.db.session import get_db
from app.main import app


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


def _login(test_client) -> str:
    res = test_client.post(
        "/api/redirect-admin/login",
        json={"password": settings.REDIRECT_ADMIN_PASSWORD},
    )
    assert res.status_code == 200, res.text
    return res.json()["token"]


def test_login_rejects_wrong_password(client):
    test_client, _ = client
    res = test_client.post("/api/redirect-admin/login", json={"password": "nope"})
    assert res.status_code == 401


def test_login_and_crud_flow(client):
    test_client, _ = client
    token = _login(test_client)
    headers = {"Authorization": f"Bearer {token}"}

    # No auth -> 401
    res = test_client.get("/api/redirect-admin/redirects")
    assert res.status_code == 401

    # Create
    res = test_client.post(
        "/api/redirect-admin/redirects",
        json={"slug": "Killer Ad!", "target_url": "/product/keratin-collagen-mask"},
        headers=headers,
    )
    assert res.status_code == 201, res.text
    data = res.json()
    # slug gets normalized (lowercased, spaces -> hyphens, punctuation stripped)
    assert data["slug"] == "killer-ad"
    assert data["target_url"] == "/product/keratin-collagen-mask"

    # Duplicate slug -> 409
    res = test_client.post(
        "/api/redirect-admin/redirects",
        json={"slug": "killer-ad", "target_url": "/shop"},
        headers=headers,
    )
    assert res.status_code == 409

    # List
    res = test_client.get("/api/redirect-admin/redirects", headers=headers)
    assert res.status_code == 200
    assert len(res.json()) == 1

    # Update
    res = test_client.put(
        "/api/redirect-admin/redirects/killer-ad",
        json={"target_url": "/product/hair-perfume-mist"},
        headers=headers,
    )
    assert res.status_code == 200
    assert res.json()["target_url"] == "/product/hair-perfume-mist"

    # Public resolve reflects the update, no auth required
    res = test_client.get("/api/redirects/resolve/killer-ad")
    assert res.status_code == 200
    assert res.json()["target_url"] == "/product/hair-perfume-mist"

    # Delete
    res = test_client.delete("/api/redirect-admin/redirects/killer-ad", headers=headers)
    assert res.status_code == 204

    res = test_client.get("/api/redirects/resolve/killer-ad")
    assert res.status_code == 404


def test_resolve_unknown_slug_404(client):
    test_client, _ = client
    res = test_client.get("/api/redirects/resolve/does-not-exist")
    assert res.status_code == 404


def test_invalid_slug_rejected(client):
    test_client, _ = client
    token = _login(test_client)
    headers = {"Authorization": f"Bearer {token}"}
    res = test_client.post(
        "/api/redirect-admin/redirects",
        json={"slug": "!!!", "target_url": "/shop"},
        headers=headers,
    )
    assert res.status_code == 422


def test_invalid_target_url_rejected(client):
    test_client, _ = client
    token = _login(test_client)
    headers = {"Authorization": f"Bearer {token}"}
    res = test_client.post(
        "/api/redirect-admin/redirects",
        json={"slug": "bad-target", "target_url": "javascript:alert(1)"},
        headers=headers,
    )
    assert res.status_code == 422
