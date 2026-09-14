import { NextRequest, NextResponse } from "next/server";
import { getServerApiUrl } from "@/lib/server-api";

// Ad-tracking short link: /ads/{slug}?utm_source=...&ttclid=... -> target_url
// with ALL incoming query params forwarded onto the destination. This runs
// server-side (no client JS), so the browser's very next navigation lands
// directly on the real destination URL (with params) — that's what
// lib/attribution.ts captures as the customer's first-landing page, and
// what ends up in the Google Sheet "URL" column, not this /ads/ URL.

export const dynamic = "force-dynamic";

function buildDestination(target: string, origin: string, incomingParams: URLSearchParams): string {
  const isAbsolute = /^https?:\/\//i.test(target);
  const dest = new URL(target, isAbsolute ? undefined : origin);
  // Incoming ad-click params (utm_*, fbclid, ttclid, gclid, sc_click_id, ...)
  // always win and are forwarded, on top of anything baked into target_url.
  incomingParams.forEach((value, key) => {
    dest.searchParams.set(key, value);
  });
  return dest.toString();
}

function redirect(destination: string): NextResponse {
  return new NextResponse(null, {
    status: 307,
    headers: {
      Location: destination,
      // Never cache — editing the slug's target in /redirectlamsa must take
      // effect immediately for links already running in ads.
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const incomingUrl = new URL(req.url);
  const slug = (params.slug || "").trim().toLowerCase();

  if (!slug) {
    return redirect(new URL("/", incomingUrl.origin).toString());
  }

  const apiUrl = getServerApiUrl().replace(/\/$/, "");
  let targetUrl: string | null = null;
  try {
    const res = await fetch(`${apiUrl}/api/redirects/resolve/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const data = (await res.json()) as { target_url?: string };
      targetUrl = data.target_url || null;
    }
  } catch {
    /* unreachable backend — fall through to home redirect below */
  }

  if (!targetUrl) {
    return redirect(new URL("/", incomingUrl.origin).toString());
  }

  const destination = buildDestination(targetUrl, incomingUrl.origin, incomingUrl.searchParams);
  return redirect(destination);
}
