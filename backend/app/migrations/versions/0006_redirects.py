"""Add redirects table (short ad-tracking links: /ads/{slug} -> target_url).

Revision ID: 0006_redirects
Revises: 0005_first_landing_url
Create Date: 2026-09-14
"""
from __future__ import annotations

from typing import Sequence, Union

from alembic import op

revision: str = "0006_redirects"
down_revision: Union[str, None] = "0005_first_landing_url"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute(
        """
        CREATE TABLE IF NOT EXISTS redirects (
          id UUID PRIMARY KEY,
          slug VARCHAR(64) NOT NULL,
          target_url VARCHAR(2048) NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE UNIQUE INDEX IF NOT EXISTS ix_redirects_slug ON redirects (slug);
        """
    )


def downgrade() -> None:
    op.execute(
        """
        DROP INDEX IF EXISTS ix_redirects_slug;
        DROP TABLE IF EXISTS redirects;
        """
    )
