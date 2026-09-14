from __future__ import annotations

import hashlib
import hmac
import secrets
import time
from dataclasses import dataclass

from fastapi import Header, HTTPException, status

from app.core.config import settings

# Completely separate from app.core.security (the main /admin dashboard auth):
# different env vars, different signing secret, password-only (no username).
# Session tokens expire after 12 hours.
SESSION_TTL_SECONDS = 12 * 60 * 60


@dataclass(frozen=True)
class RedirectAdminIdentity:
    via: str  # "session"


def _sign(payload: str) -> str:
    secret = (settings.REDIRECT_ADMIN_SESSION_SECRET or "dev-redirect-secret").encode()
    return hmac.new(secret, payload.encode(), hashlib.sha256).hexdigest()


def create_redirect_admin_session() -> str:
    """Return opaque session token: base.expiry.sig"""
    exp = int(time.time()) + SESSION_TTL_SECONDS
    nonce = secrets.token_hex(8)
    body = f"redirect-admin|{exp}|{nonce}"
    return f"{body}.{_sign(body)}"


def verify_redirect_admin_session(token: str) -> bool:
    try:
        body, sig = token.rsplit(".", 1)
    except ValueError:
        return False
    if not hmac.compare_digest(_sign(body), sig):
        return False
    parts = body.split("|")
    if len(parts) != 3:
        return False
    tag, exp_s, _nonce = parts
    if tag != "redirect-admin":
        return False
    try:
        exp = int(exp_s)
    except ValueError:
        return False
    return exp >= int(time.time())


def verify_redirect_admin_password(password: str) -> bool:
    return hmac.compare_digest(password or "", settings.REDIRECT_ADMIN_PASSWORD)


def require_redirect_admin(
    authorization: str | None = Header(default=None),
) -> RedirectAdminIdentity:
    """Accept Authorization: Bearer <session token> (from /redirect-admin/login)."""
    if authorization and authorization.lower().startswith("bearer "):
        session = authorization[7:].strip()
        if verify_redirect_admin_session(session):
            return RedirectAdminIdentity(via="session")
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="unauthorized")
