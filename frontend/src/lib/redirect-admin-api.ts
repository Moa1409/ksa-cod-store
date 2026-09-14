"use client";

const TOKEN_KEY = "lg_redirect_admin_token";

/** Same-origin Next proxy → backend /api/redirect-admin/* (avoids browser CORS). */
const API_BASE = "/api/redirect-admin";

export function getRedirectAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setRedirectAdminToken(token: string) {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearRedirectAdminToken() {
  sessionStorage.removeItem(TOKEN_KEY);
}

async function redirectAdminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getRedirectAdminToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (res.status === 401) {
    clearRedirectAdminToken();
    throw new Error("unauthorized");
  }
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = (data as { detail?: string }).detail || `HTTP ${res.status}`;
    throw new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
  }
  return data as T;
}

export type RedirectLink = {
  slug: string;
  target_url: string;
  created_at: string | null;
  updated_at: string | null;
};

export async function redirectAdminLogin(password: string) {
  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = (data as { detail?: string }).detail || "login failed";
    throw new Error(typeof detail === "string" ? detail : "login failed");
  }
  setRedirectAdminToken((data as { token: string }).token);
  return data as { token: string; expires_in: number };
}

export function fetchRedirects() {
  return redirectAdminFetch<RedirectLink[]>("/redirects");
}

export function createRedirectLink(slug: string, target_url: string) {
  return redirectAdminFetch<RedirectLink>("/redirects", {
    method: "POST",
    body: JSON.stringify({ slug, target_url }),
  });
}

export function updateRedirectLink(slug: string, target_url: string) {
  return redirectAdminFetch<RedirectLink>(`/redirects/${encodeURIComponent(slug)}`, {
    method: "PUT",
    body: JSON.stringify({ target_url }),
  });
}

export function deleteRedirectLink(slug: string) {
  return redirectAdminFetch<void>(`/redirects/${encodeURIComponent(slug)}`, {
    method: "DELETE",
  });
}
