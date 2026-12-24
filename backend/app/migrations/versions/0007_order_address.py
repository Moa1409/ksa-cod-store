"""Add orders.address and orders.delivery_note for SpaceSeller rows.

Revision ID: 0007_order_address
Revises: 0006_redirects
Create Date: 2026-12-23
"""
from __future__ import annotations

from typing import Sequence, Union

from alembic import op

revision: str = "0007_order_address"
down_revision: Union[str, None] = "0006_redirects"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute(
        """
        ALTER TABLE orders ADD COLUMN IF NOT EXISTS address VARCHAR(240);
        ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_note VARCHAR(240);
        """
    )


def downgrade() -> None:
    op.execute(
        """
        ALTER TABLE orders DROP COLUMN IF EXISTS delivery_note;
        ALTER TABLE orders DROP COLUMN IF EXISTS address;
        """
    )
