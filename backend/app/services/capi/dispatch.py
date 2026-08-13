from __future__ import annotations

import logging

from app.core.config import settings
from app.services.capi import meta, snap, tiktok
from app.services.capi.common import ConversionEvent

log = logging.getLogger(__name__)


def dispatch(ev: ConversionEvent) -> dict:
    """Fire the event to every configured platform. Never raises."""
    if not settings.ENABLE_CAPI:
        log.info("capi disabled — skipping event=%s event_id=%s", ev.event_name, ev.event_id)
        return {"disabled": True}

    log.info("capi dispatch start event=%s event_id=%s", ev.event_name, ev.event_id)
    results: dict = {}
    for name, sender in (("meta", meta.send), ("tiktok", tiktok.send), ("snap", snap.send)):
        try:
            results[name] = sender(ev)
        except Exception as exc:  # noqa: BLE001
            log.error("capi %s EXCEPTION event=%s event_id=%s: %s", name, ev.event_name, ev.event_id, exc)
            results[name] = {"ok": False, "error": str(exc)}

    summary = ", ".join(
        f"{name}={'ok' if r.get('ok') else ('skip' if r.get('skipped') else 'FAIL')}"
        for name, r in results.items()
    )
    log.info("capi dispatch done event=%s event_id=%s [%s]", ev.event_name, ev.event_id, summary)
    return results
