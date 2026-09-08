"""Add orders.first_landing_url (first-touch landing page URL w/ UTM params).

Revision ID: 0005_first_landing_url
Revises: 0004_order_number_sku_length
Create Date: 2026-09-08
"""
from __future__ import annotations

from typing import Sequence, Union

from alembic import op

revision: str = "0005_first_landing_url"
down_revision: Union[str, None] = "0004_order_number_sku_length"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute(
        """
        ALTER TABLE orders ADD COLUMN IF NOT EXISTS first_landing_url VARCHAR(2048);
        """
    )


def downgrade() -> None:
    op.execute(
        """
        ALTER TABLE orders DROP COLUMN IF EXISTS first_landing_url;
        """
    )
