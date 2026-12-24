from __future__ import annotations

import re

_DIGITS = re.compile(r"\D+")


def _digits(raw: str) -> str:
    return _DIGITS.sub("", raw or "")


def normalize_ma(raw: str) -> str | None:
    """Return canonical '2126XXXXXXXX' / '2127XXXXXXXX' (12 digits, no +) or None.

    Accepts: 06XXXXXXXX, 07XXXXXXXX, 6XXXXXXXX, 7XXXXXXXX, 2126XXXXXXXX,
    +2126XXXXXXXX, 002126XXXXXXXX. Morocco mobile = country 212 + 6/7 + 8 digits.
    """
    d = _digits(raw)
    if d.startswith("00212"):
        d = d[2:]
    if d.startswith("212"):
        d = d[3:]
    elif d.startswith("0"):
        d = d[1:]
    if len(d) == 9 and d[0] in {"6", "7"}:
        return "212" + d
    return None


def normalize_ksa(raw: str) -> str | None:
    """Backward-compatible alias used by older call sites."""
    return normalize_ma(raw)


def to_e164(raw: str) -> str | None:
    n = normalize_ma(raw)
    return "+" + n if n else None


def to_local_ma(raw: str) -> str | None:
    """Return 06XXXXXXXX / 07XXXXXXXX for SpaceSeller, or None."""
    n = normalize_ma(raw)
    if not n:
        return None
    return "0" + n[3:]


def is_valid_ma(raw: str) -> bool:
    return normalize_ma(raw) is not None


def is_valid_ksa(raw: str) -> bool:
    return is_valid_ma(raw)
