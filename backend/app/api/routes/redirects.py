from __future__ import annotations

import logging

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.redirect_security import (
    SESSION_TTL_SECONDS,
    create_redirect_admin_session,
    require_redirect_admin,
    verify_redirect_admin_password,
)
from app.db.session import get_db
from app.models.redirect import Redirect
from app.schemas.redirect import (
    RedirectAdminLoginIn,
    RedirectAdminLoginOut,
    RedirectIn,
    RedirectOut,
    RedirectUpdateIn,
    normalize_slug,
)

log = logging.getLogger(__name__)
router = APIRouter()


def _serialize(r: Redirect) -> RedirectOut:
    return RedirectOut(
        slug=r.slug,
        target_url=r.target_url,
        created_at=r.created_at.isoformat() if r.created_at else None,
        updated_at=r.updated_at.isoformat() if r.updated_at else None,
    )


def _get_or_404(db: Session, slug: str) -> Redirect:
    row = db.scalar(select(Redirect).where(Redirect.slug == normalize_slug(slug)))
    if not row:
        raise HTTPException(status_code=404, detail="not found")
    return row


# ---------------------------------------------------------------------------
# Password-protected management (used by /redirectlamsa on the frontend)
# ---------------------------------------------------------------------------


@router.post("/redirect-admin/login", response_model=RedirectAdminLoginOut)
def redirect_admin_login(payload: RedirectAdminLoginIn) -> RedirectAdminLoginOut:
    if not verify_redirect_admin_password(payload.password):
        raise HTTPException(status_code=401, detail="invalid password")
    token = create_redirect_admin_session()
    return RedirectAdminLoginOut(token=token, expires_in=SESSION_TTL_SECONDS)


@router.get("/redirect-admin/me", dependencies=[Depends(require_redirect_admin)])
def redirect_admin_me() -> dict:
    return {"ok": True}


@router.get(
    "/redirect-admin/redirects",
    response_model=list[RedirectOut],
    dependencies=[Depends(require_redirect_admin)],
)
def list_redirects(db: Session = Depends(get_db)) -> list[RedirectOut]:
    rows = db.scalars(select(Redirect).order_by(Redirect.created_at.desc())).all()
    return [_serialize(r) for r in rows]


@router.post(
    "/redirect-admin/redirects",
    response_model=RedirectOut,
    status_code=201,
    dependencies=[Depends(require_redirect_admin)],
)
def create_redirect(payload: RedirectIn, db: Session = Depends(get_db)) -> RedirectOut:
    existing = db.scalar(select(Redirect).where(Redirect.slug == payload.slug))
    if existing:
        raise HTTPException(status_code=409, detail="slug already exists")
    row = Redirect(slug=payload.slug, target_url=payload.target_url)
    db.add(row)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="slug already exists") from None
    db.refresh(row)
    return _serialize(row)


@router.put(
    "/redirect-admin/redirects/{slug}",
    response_model=RedirectOut,
    dependencies=[Depends(require_redirect_admin)],
)
def update_redirect(
    slug: str, payload: RedirectUpdateIn, db: Session = Depends(get_db)
) -> RedirectOut:
    row = _get_or_404(db, slug)
    row.target_url = payload.target_url
    db.add(row)
    db.commit()
    db.refresh(row)
    return _serialize(row)


@router.delete(
    "/redirect-admin/redirects/{slug}",
    status_code=204,
    response_model=None,
    dependencies=[Depends(require_redirect_admin)],
)
def delete_redirect(slug: str, db: Session = Depends(get_db)) -> None:
    row = _get_or_404(db, slug)
    db.delete(row)
    db.commit()


# ---------------------------------------------------------------------------
# Public resolver — used server-side by the storefront's /ads/{slug} route.
# Not sensitive: visiting /ads/{slug} in a browser reveals the target via the
# redirect anyway. Editing/creating still requires the password above.
# ---------------------------------------------------------------------------


@router.get("/redirects/resolve/{slug}")
def resolve_redirect(slug: str, db: Session = Depends(get_db)) -> dict:
    row = db.scalar(select(Redirect).where(Redirect.slug == normalize_slug(slug)))
    if not row:
        raise HTTPException(status_code=404, detail="not found")
    return {"slug": row.slug, "target_url": row.target_url}
