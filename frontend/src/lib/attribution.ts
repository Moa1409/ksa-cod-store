// First-touch landing URL capture.
//
// Goal: know the very first page (with full query string — utm_*, fbclid,
// ttclid, sc_click_id, gclid, etc.) a visitor landed on, so we can later
// identify which ad / platform / campaign an order came from — even if the
// order happens several pages (or days) later.
//
// Stored in localStorage (survives across pages + sessions on the same
// device/browser) with an expiry window, so we don't attribute an order
// forever to a landing page visited a year ago.

const LANDING_URL_KEY = "lg_first_landing_url";
const LANDING_TS_KEY = "lg_first_landing_ts";

// How long a captured first-touch stays valid. 90 days covers slow-decision
// COD buyers while still expiring stale attribution.
const TTL_MS = 90 * 24 * 60 * 60 * 1000;

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore (private mode / storage disabled) */
  }
}

/**
 * Capture the current URL as the visitor's first-touch landing page, but
 * only if nothing is stored yet (or the previous capture expired). Call
 * this once, as early as possible, on every page load.
 */
export function captureFirstLandingUrl(): void {
  if (typeof window === "undefined") return;
  try {
    const storedTs = safeGet(LANDING_TS_KEY);
    const storedUrl = safeGet(LANDING_URL_KEY);
    const isExpired = !storedTs || Date.now() - Number(storedTs) > TTL_MS;
    if (storedUrl && !isExpired) return; // already have a valid first-touch

    safeSet(LANDING_URL_KEY, window.location.href);
    safeSet(LANDING_TS_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

/** Read the stored first-touch landing URL (undefined if none/expired). */
export function getFirstLandingUrl(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const storedTs = safeGet(LANDING_TS_KEY);
    const storedUrl = safeGet(LANDING_URL_KEY);
    if (!storedUrl || !storedTs) return undefined;
    if (Date.now() - Number(storedTs) > TTL_MS) return undefined;
    return storedUrl;
  } catch {
    return undefined;
  }
}
