import pytest

from app.core.config import settings
from app.services.phone_legitimacy import is_legitimate_order_phone, is_test_order_phone


@pytest.fixture(autouse=True)
def _phone_settings(monkeypatch):
    monkeypatch.setattr(settings, "TEST_ORDER_PHONES", "0600000000")


def test_test_phone_allowed():
    assert is_test_order_phone("212600000000") is True
    assert is_legitimate_order_phone("212600000000") is True


def test_fake_test_range_blocked():
    assert is_legitimate_order_phone("212600000001") is False
    assert is_legitimate_order_phone("212600000009") is False


def test_real_phone_allowed():
    assert is_legitimate_order_phone("212661875698") is True


def test_obvious_fakes_blocked():
    assert is_legitimate_order_phone("212666666666") is False
    assert is_legitimate_order_phone("212612345678") is False
    assert is_legitimate_order_phone("212600000001") is False
