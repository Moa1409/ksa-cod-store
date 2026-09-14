from __future__ import annotations

import re

from pydantic import BaseModel, field_validator

# 1-64 chars: lowercase letters, numbers, hyphen, underscore. No leading/trailing hyphen.
SLUG_RE = re.compile(r"^[a-z0-9]([a-z0-9_-]{0,62}[a-z0-9])?$")


def normalize_slug(raw: str) -> str:
    s = (raw or "").strip().lower()
    s = re.sub(r"\s+", "-", s)
    s = re.sub(r"[^a-z0-9_-]", "", s)
    s = re.sub(r"-{2,}", "-", s).strip("-")
    return s


def _validate_target_url(v: str) -> str:
    s = (v or "").strip()
    if not s:
        raise ValueError("target_url is required")
    if not (s.startswith("/") or s.startswith("http://") or s.startswith("https://")):
        raise ValueError("target_url must start with / (site-relative) or http(s)://")
    return s


class RedirectAdminLoginIn(BaseModel):
    password: str


class RedirectAdminLoginOut(BaseModel):
    token: str
    expires_in: int


class RedirectIn(BaseModel):
    slug: str
    target_url: str

    @field_validator("slug")
    @classmethod
    def _slug(cls, v: str) -> str:
        s = normalize_slug(v)
        if not s or not SLUG_RE.match(s):
            raise ValueError(
                "slug must be 1-64 chars: lowercase letters, numbers, - or _"
            )
        return s

    @field_validator("target_url")
    @classmethod
    def _target(cls, v: str) -> str:
        return _validate_target_url(v)


class RedirectUpdateIn(BaseModel):
    target_url: str

    @field_validator("target_url")
    @classmethod
    def _target(cls, v: str) -> str:
        return _validate_target_url(v)


class RedirectOut(BaseModel):
    slug: str
    target_url: str
    created_at: str | None = None
    updated_at: str | None = None
