import { NextResponse } from "next/server";
import { getServerApiUrl } from "@/lib/server-api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch(`${getServerApiUrl()}/api/public/recent-orders`, {
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json({ items: [], week_count: 0 });
    }
    const data = await res.json();
    const items = Array.isArray(data?.items) ? data.items : [];
    return NextResponse.json({
      items: items.slice(0, 8).map((item: Record<string, unknown>) => ({
        first_name: String(item.first_name || ""),
        city: String(item.city || ""),
        product: String(item.product || ""),
        created_at: String(item.created_at || ""),
      })),
      week_count: Number(data?.week_count) || 0,
    });
  } catch {
    return NextResponse.json({ items: [], week_count: 0 });
  }
}
