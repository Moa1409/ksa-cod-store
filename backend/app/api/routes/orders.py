from __future__ import annotations

import logging
import time

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session, selectinload

from app.api.deps import client_ip, user_agent
from app.core.logging import mask_phone
from app.core.security import require_admin
from app.db.session import SessionLocal, get_db
from app.models.order import Order
from app.models.order_item import OrderItem
from app.models.tracking_event import TrackingEvent
from app.schemas.order import OrderIn, OrderOut
from app.services import catalog
from app.services.capi.common import ConversionEvent
from app.services.capi.dispatch import dispatch
from app.services.order_number import generate_order_number
from app.services.phone import normalize_ma, to_e164
from app.services.geoip import check_order_ip, geo_block_message, is_whitelisted_phone
from app.services.phone_legitimacy import (
    is_legitimate_order_phone,
    phone_rejection_message,
)
from app.services.sheets import forward_order

log = logging.getLogger(__name__)
limiter = Limiter(key_func=get_remote_address)
router = APIRouter()


def _first_name(full: str) -> str:
    return (full or "").strip().split(" ")[0]


def _process_side_effects(order_id) -> None:
    """Runs in a background task: sheet sync + CAPI Purchase. Own DB session."""
    db = SessionLocal()
    try:
        order = db.scalar(
            select(Order)
            .where(Order.id == order_id)
            .options(selectinload(Order.order_items))
        )
        if not order:
            return
        synced = forward_order(order)
        order.sheet_synced = synced

        line_items = order.items_as_dicts()
        purchase_event_id = order.event_id or f"purchase_{order.order_number}"
        ev = ConversionEvent(
            event_name="Purchase",
            event_id=purchase_event_id,
            event_time=int(time.time()),
            value=float(order.total),
            currency=order.currency,
            contents=[
                {
                    "id": i["slug"],
                    "quantity": i["qty"],
                    "price": i.get("unit_price"),
                    "name": i.get("name"),
                }
                for i in line_items
            ],
            num_items=order.num_items,
            order_id=order.order_number,
            event_source_url=order.landing_url,
            phone_raw=order.phone,
            first_name=_first_name(order.customer_name),
            external_id=order.phone,
            client_ip=order.client_ip,
            user_agent=order.user_agent,
            fbp=order.fbp,
            fbc=order.fbc,
            ttp=order.ttp,
            sc_click_id=order.sc_click_id,
        )
        capi_result = dispatch(ev)
        order.capi_result = capi_result

        existing_event = db.scalar(
            select(TrackingEvent).where(TrackingEvent.event_id == purchase_event_id)
        )
        if not existing_event:
            db.add(
                TrackingEvent(
                    event_name="Purchase",
                    event_id=purchase_event_id,
                    value=float(order.total),
                    currency=order.currency,
                    contents=ev.contents,
                    num_items=order.num_items,
                    event_source_url=order.landing_url,
                    phone=order.phone,
                    client_ip=order.client_ip,
                    user_agent=order.user_agent,
                    fbp=order.fbp,
                    fbc=order.fbc,
                    ttp=order.ttp,
                    sc_click_id=order.sc_click_id,
                    utm=order.utm,
                    order_number=order.order_number,
                    dispatched=True,
                    capi_result=capi_result,
                )
            )

        db.add(order)
        db.commit()
    except Exception as exc:  # noqa: BLE001
        log.error("side effects failed for %s: %s", order_id, exc)
    finally:
        db.close()


@router.post("/orders", response_model=OrderOut, status_code=201)
def create_order(
    request: Request,
    payload: OrderIn,
    background: BackgroundTasks,
    db: Session = Depends(get_db),
) -> OrderOut:
    try:
        return _create_order(request, payload, background, db)
    except HTTPException:
        raise
    except Exception as exc:  # noqa: BLE001
        log.exception("create_order crashed: %s", exc)
        raise HTTPException(
            status_code=500,
            detail="Impossible d'envoyer la commande pour le moment. Merci de réessayer.",
        ) from exc


def _create_order(
    request: Request,
    payload: OrderIn,
    background: BackgroundTasks,
    db: Session,
) -> OrderOut:
    # 1) validate + normalize phone (never trust client)
    phone = normalize_ma(payload.phone)
    if not phone:
        raise HTTPException(
            status_code=422,
            detail="Numéro marocain invalide. Utilisez un mobile commençant par 06 ou 07.",
        )
    phone_e164 = to_e164(payload.phone) or ("+" + phone)

    # 1b) geo / VPN gate — whitelist skips MaxMind entirely (no 500 on lookup failure)
    ip = client_ip(request)
    if is_whitelisted_phone(phone):
        geo_country = None
        geo_allowed = True
        geo_vpn = False
        geo_reason = "whitelist"
        geo_trait = None
    else:
        geo = check_order_ip(ip)
        if not geo.allowed:
            log.warning(
                "order blocked by geoip ip=%s reason=%s country=%s vpn=%s phone=%s",
                ip,
                geo.reason,
                geo.country,
                geo.blocked_vpn,
                mask_phone(phone),
            )
            raise HTTPException(status_code=403, detail=geo_block_message(geo))
        geo_country = geo.country
        geo_allowed = True
        geo_vpn = bool(geo.blocked_vpn)
        geo_reason = geo.reason
        geo_trait = geo.trait

    # 1c) reject obvious fake / placeholder numbers (test whitelist exempt)
    if not is_legitimate_order_phone(phone):
        log.warning("order blocked by phone legitimacy phone=%s", mask_phone(phone))
        raise HTTPException(status_code=422, detail=phone_rejection_message())

    city = (payload.city or "").strip() or None
    if not city:
        raise HTTPException(status_code=422, detail="Merci de choisir votre ville.")

    # 2) validate slugs
    for it in payload.items:
        if not catalog.is_valid_slug(it.slug):
            raise HTTPException(status_code=422, detail=f"unknown product: {it.slug}")

    # 3) idempotency on event_id
    if payload.event_id:
        existing = db.scalar(select(Order).where(Order.event_id == payload.event_id))
        if existing:
            return OrderOut(
                order_number=existing.order_number,
                total=float(existing.total),
                currency=existing.currency,
            )

    # 4) re-price server-side (ignore any client totals)
    lines = [catalog.CartLine(slug=it.slug, qty=it.qty) for it in payload.items]
    num_items = sum(line.qty for line in lines)
    bundle_subtotal = catalog.cart_subtotal(lines)
    unit_prices = catalog.allocate_unit_prices(lines, bundle_subtotal)
    items = [
        {
            "slug": line.slug,
            "name": catalog.product_name(line.slug),
            "qty": line.qty,
            "unit_price": unit_prices[idx],
        }
        for idx, line in enumerate(lines)
    ]

    upsell_taken = False
    upsell_slug = None
    upsell_price = None
    total = bundle_subtotal
    if payload.upsell is not None:
        # 199 upsell: only when cart has exactly 2 devices (3rd device offer)
        if (
            num_items == 2
            and payload.upsell.slug not in {i["slug"] for i in items}
            and catalog.is_valid_slug(payload.upsell.slug)
        ):
            upsell_taken = True
            upsell_slug = payload.upsell.slug
            upsell_price = float(catalog.UPSELL_PRICE)
            total = bundle_subtotal + upsell_price
            items.append(
                {
                    "slug": upsell_slug,
                    "name": catalog.product_name(upsell_slug),
                    "qty": 1,
                    "unit_price": upsell_price,
                    "upsell": True,
                }
            )

    attr = payload.attribution
    # 5) persist with unique order_number (retry on collision)
    order: Order | None = None
    for _ in range(5):
        candidate = Order(
            order_number=generate_order_number([item["slug"] for item in items]),
            status="new",
            customer_name=payload.customer_name.strip(),
            phone=phone,
            phone_e164=phone_e164,
            city=city,
            items=items,
            num_items=num_items + (1 if upsell_taken else 0),
            bundle_subtotal=bundle_subtotal,
            upsell_taken=upsell_taken,
            upsell_slug=upsell_slug,
            upsell_price=upsell_price,
            total=total,
            currency=catalog.CURRENCY,
            event_id=payload.event_id,
            fbp=attr.fbp if attr else None,
            fbc=attr.fbc if attr else None,
            ttp=attr.ttp if attr else None,
            sc_click_id=attr.sc_click_id if attr else None,
            client_ip=ip,
            user_agent=(attr.user_agent if attr else None) or user_agent(request),
            landing_url=attr.landing_url if attr else None,
            first_landing_url=attr.first_landing_url if attr else None,
            utm=attr.utm if attr else None,
            geo_country=geo_country,
            geo_allowed=geo_allowed,
            geo_vpn=geo_vpn,
            geo_reason=geo_reason,
            geo_trait=geo_trait,
            order_items=[
                OrderItem(
                    slug=item["slug"],
                    name=item["name"],
                    qty=item["qty"],
                    unit_price=item["unit_price"],
                    is_upsell=bool(item.get("upsell")),
                    sort_order=idx,
                )
                for idx, item in enumerate(items)
            ],
        )
        db.add(candidate)
        try:
            db.commit()
            order = candidate
            break
        except IntegrityError:
            db.rollback()
            continue
        except SQLAlchemyError as exc:
            db.rollback()
            log.exception("order persist failed: %s", exc)
            raise HTTPException(
                status_code=500,
                detail="Impossible d'enregistrer la commande pour le moment. Merci de réessayer.",
            ) from exc

    if order is None:
        raise HTTPException(
            status_code=500,
            detail="Impossible de créer la commande. Merci de réessayer.",
        )

    log.info(
        "order %s created (%s items, total %s, phone %s)",
        order.order_number,
        order.num_items,
        order.total,
        mask_phone(order.phone),
    )

    # 6) side effects off the request path
    background.add_task(_process_side_effects, order.id)

    return OrderOut(
        order_number=order.order_number, total=float(order.total), currency=order.currency
    )


@router.get("/orders/{order_number}", dependencies=[Depends(require_admin)])
def get_order(order_number: str, db: Session = Depends(get_db)) -> dict:
    from app.services.admin_analytics import serialize_order

    order = db.scalar(
        select(Order)
        .where(Order.order_number == order_number)
        .options(selectinload(Order.order_items))
    )
    if not order:
        raise HTTPException(status_code=404, detail="not found")
    return serialize_order(order, detail=True)
