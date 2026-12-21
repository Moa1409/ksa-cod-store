from __future__ import annotations

from app.core.config import settings


def is_test_order_phone(phone_normalized: str) -> bool:
    """Whitelisted test numbers (e.g. 0600000000) — always allowed."""
    return phone_normalized in settings.test_order_phones_normalized


def _is_sequential(digits: str) -> bool:
    if len(digits) < 4:
        return False
    asc = all(int(digits[i + 1]) - int(digits[i]) == 1 for i in range(len(digits) - 1))
    desc = all(int(digits[i]) - int(digits[i + 1]) == 1 for i in range(len(digits) - 1))
    return asc or desc


def phone_rejection_message() -> str:
    return "Ce numéro n'est pas accepté. Merci d'indiquer votre vrai numéro de téléphone."


def is_legitimate_order_phone(phone_normalized: str) -> bool:
    """Reject obvious fake/test numbers; allow whitelisted test phones."""
    if is_test_order_phone(phone_normalized):
        return True

    # Canonical form: 2126XXXXXXXX or 2127XXXXXXXX (12 digits)
    if len(phone_normalized) != 12 or not (
        phone_normalized.startswith("2126") or phone_normalized.startswith("2127")
    ):
        return False

    local = phone_normalized[3:]  # 6XXXXXXXX / 7XXXXXXXX
    suffix = local[1:]  # 8 digits after leading 6/7

    # Block fake test range 0600000001–0600000009 / 0700000001–0700000009
    if local[1:] == "0000000" + local[-1] and local[-1] != "0":
        if local.startswith("60000000") or local.startswith("70000000"):
            return False

    if len(set(suffix)) == 1:
        return False

    if _is_sequential(suffix):
        return False

    if suffix.count("0") >= 5:
        return False

    return True
