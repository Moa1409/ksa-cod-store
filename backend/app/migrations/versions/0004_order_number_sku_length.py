"""Widen order_number to fit SKU-based references.

Revision ID: 0004_order_number_sku_length
Revises: 0003_admin_analytics
Create Date: 2026-07-31

Note: a manual convenience view `orders_list` (see
scripts/create_orders_list_view.sql) depends on orders.order_number via a
Postgres rule. Postgres refuses ALTER COLUMN TYPE while that rule exists
("cannot alter type of a column used by a view or rule"), so we drop the
view first and recreate it afterward. Safe/idempotent even if the view was
never created in this environment.
"""
from __future__ import annotations

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "0004_order_number_sku_length"
down_revision: Union[str, None] = "0003_admin_analytics"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

_ORDERS_LIST_VIEW = """
CREATE OR REPLACE VIEW orders_list AS
SELECT
    o.order_number AS order_number,
    o.phone AS phone,
    COALESCE(NULLIF(TRIM(o.city), ''), '—') AS city,
    COALESCE(
        (
            SELECT string_agg(oi.name || ' ×' || oi.qty::text, '، ' ORDER BY oi.sort_order)
            FROM order_items oi
            WHERE oi.order_id = o.id
        ),
        (
            SELECT string_agg(
                COALESCE(elem->>'name', elem->>'slug') || ' ×' || COALESCE(elem->>'qty', '1'),
                '، '
            )
            FROM jsonb_array_elements(o.items) AS elem
        ),
        '—'
    ) AS ordered_items,
    o.created_at AS ordered_at
FROM orders o;
"""


def upgrade() -> None:
    op.execute("DROP VIEW IF EXISTS orders_list")

    op.alter_column(
        "orders",
        "order_number",
        existing_type=sa.String(length=32),
        type_=sa.String(length=64),
        existing_nullable=False,
    )
    op.alter_column(
        "tracking_events",
        "order_number",
        existing_type=sa.String(length=32),
        type_=sa.String(length=64),
        existing_nullable=True,
    )

    op.execute(_ORDERS_LIST_VIEW)


def downgrade() -> None:
    op.execute("DROP VIEW IF EXISTS orders_list")

    op.alter_column(
        "tracking_events",
        "order_number",
        existing_type=sa.String(length=64),
        type_=sa.String(length=32),
        existing_nullable=True,
    )
    op.alter_column(
        "orders",
        "order_number",
        existing_type=sa.String(length=64),
        type_=sa.String(length=32),
        existing_nullable=False,
    )

    op.execute(_ORDERS_LIST_VIEW)
