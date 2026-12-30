from __future__ import annotations

import logging
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

import httpx
from tenacity import retry, stop_after_attempt, wait_exponential

from app.core.config import settings
from app.models.order import Order
from app.services.catalog import resolve_offer, CartLine
from app.services.phone import to_local_ma
from app.services.phone_legitimacy import is_test_order_phone

log = logging.getLogger(__name__)

CASABLANCA = ZoneInfo("Africa/Casablanca")

SHEET_COLUMNS = (
    "date_order",
    "full_name",
    "phone",
    "address",
    "sku",
    "qte",
    "price",
    "note",
    "delivery_note",
)


def format_sheet_datetime(dt: datetime | None) -> str:
    """YYYY-MM-DD HH:mm:ss in Morocco local time."""
    if dt is None:
        dt = datetime.now(timezone.utc)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(CASABLANCA).strftime("%Y-%m-%d %H:%M:%S")


def format_sheet_date(dt: datetime | None) -> str:
    """Backward-compatible alias used by older tests."""
    return format_sheet_datetime(dt)


def _sheet_address(order: Order) -> str:
    city = (order.city or "").strip()
    address = (getattr(order, "address", None) or "").strip()
    if city and address:
        return f"{city}, {address}"
    return address or city


def build_sheet_row(order: Order) -> dict:
    """One SpaceSeller row, in the exact 9-column order."""
    lines = [
        CartLine(slug=str(item.get("slug") or ""), qty=int(item.get("qty") or 0))
        for item in order.items_as_dicts()
        if item.get("slug") and int(item.get("qty") or 0) > 0
    ]
    offer = resolve_offer(lines)
    phone = to_local_ma(order.phone or "") or (order.phone or "")
    return {
        "date_order": format_sheet_datetime(order.created_at),
        "full_name": order.customer_name.strip(),
        "phone": phone,
        "address": _sheet_address(order),
        "sku": offer.sku,
        "qte": offer.qte,
        "price": float(order.total),
        "note": offer.note,
        "delivery_note": (getattr(order, "delivery_note", None) or "").strip(),
    }


def build_sheet_payload(order: Order) -> dict:
    """Payload for the Apps Script webhook.

    `order` keeps the 9 SpaceSeller fields. `row` is the same values as a list,
    in column order, so the sheet append cannot drift.
    """
    row = build_sheet_row(order)
    return {
        "secret": settings.SHEET_SHARED_SECRET,
        "order": row,
        "row": [row[column] for column in SHEET_COLUMNS],
        "columns": list(SHEET_COLUMNS),
    }


def sheet_webhook_url() -> str | None:
    return settings.GOOGLE_SHEETS_WEBHOOK_URL or settings.GOOGLE_SHEET_WEBHOOK_URL


@retry(stop=stop_after_attempt(3), wait=wait_exponential(min=1, max=8), reraise=True)
def _post(url: str, payload: dict) -> httpx.Response:
    """POST to Apps Script web app.

    Google returns 302 to script.googleusercontent.com/macros/echo?...
    doPost already ran on the first POST; the Location must be fetched with GET
    to read {ok:true}. Re-POSTing the redirect URL returns 405.
    """
    with httpx.Client(timeout=20.0, follow_redirects=False) as client:
        resp = client.post(url, json=payload)
        if resp.status_code in (301, 302, 303, 307, 308):
            location = resp.headers.get("location")
            if not location:
                raise RuntimeError(f"sheet webhook redirect without location ({resp.status_code})")
            resp = client.get(location)

    resp.raise_for_status()

    try:
        data = resp.json()
    except Exception:  # noqa: BLE001
        text = (resp.text or "").strip()
        if text and "ok" not in text.lower():
            raise RuntimeError(f"sheet webhook non-json response: {text[:200]}")
        return resp

    if isinstance(data, dict) and data.get("ok") is False:
        raise RuntimeError(f"sheet webhook rejected: {data.get('error') or data}")
    return resp


def forward_order(order: Order) -> bool:
    """Send order to the Google Apps Script webhook. Returns True on success."""
    if is_test_order_phone(order.phone or ""):
        log.info("sheet sync skipped for test order %s", order.order_number)
        return False
    url = sheet_webhook_url()
    if not url:
        log.warning("GOOGLE_SHEETS_WEBHOOK_URL not set; skipping sheet sync")
        return False
    try:
        payload = build_sheet_payload(order)
        if not settings.SHEET_SHARED_SECRET:
            log.warning("SHEET_SHARED_SECRET not set; posting without secret")
        _post(url, payload)
        log.info("sheet sync ok for %s", order.order_number)
        return True
    except Exception as exc:  # noqa: BLE001
        log.error("sheet sync failed for %s: %s", order.order_number, exc)
        return False


def ping_sheet_webhook() -> dict:
    """Best-effort GET against the Apps Script /exec URL (calls doGet)."""
    url = sheet_webhook_url()
    if not url:
        return {"status": "missing_url"}
    try:
        with httpx.Client(timeout=12.0, follow_redirects=True) as client:
            resp = client.get(url)
        try:
            data = resp.json()
        except Exception:  # noqa: BLE001
            return {
                "status": "error",
                "http": resp.status_code,
                "error": (resp.text or "")[:200] or f"http_{resp.status_code}",
            }
        if isinstance(data, dict) and data.get("ok") is True:
            return {
                "status": "ok",
                "http": resp.status_code,
                "sheet": data.get("sheet"),
                "spreadsheet": data.get("spreadsheet"),
            }
        return {
            "status": "error",
            "http": resp.status_code,
            "error": str((data or {}).get("error") if isinstance(data, dict) else data)[:200],
        }
    except Exception as exc:  # noqa: BLE001
        return {"status": "error", "error": str(exc)[:200]}
