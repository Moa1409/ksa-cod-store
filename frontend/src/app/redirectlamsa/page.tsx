"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import {
  type RedirectLink,
  clearRedirectAdminToken,
  createRedirectLink,
  deleteRedirectLink,
  fetchRedirects,
  getRedirectAdminToken,
  redirectAdminLogin,
  updateRedirectLink,
} from "@/lib/redirect-admin-api";
import { products } from "@/lib/products";
import { policies } from "@/lib/policies";
import { env } from "@/lib/env";

const STATIC_PAGES = [
  { label: "الرئيسية — /", value: "/" },
  { label: "المتجر — /shop", value: "/shop" },
  { label: "من نحن — /about", value: "/about" },
  { label: "تواصلي معنا — /contact", value: "/contact" },
];

function quickPickOptions() {
  return [
    { group: "صفحات", items: STATIC_PAGES },
    {
      group: "منتجات",
      items: products.map((p) => ({ label: p.name, value: `/product/${p.slug}` })),
    },
    {
      group: "سياسات",
      items: policies.map((p) => ({ label: p.title, value: `/policies/${p.slug}` })),
    },
  ];
}

function adUrl(slug: string) {
  return `${env.siteUrl.replace(/\/$/, "")}/ads/${slug}`;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1 rounded-full border border-brand-rose/50 px-2.5 py-1 text-xs font-semibold text-brand-plum hover:bg-brand-rose/20"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* ignore */
        }
      }}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-ui-success" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "تم النسخ" : "نسخ"}
    </button>
  );
}

function EditableRow({
  link,
  onSaved,
  onDeleted,
}: {
  link: RedirectLink;
  onSaved: (updated: RedirectLink) => void;
  onDeleted: (slug: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(link.target_url);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    setSaving(true);
    setError("");
    try {
      const updated = await updateRedirectLink(link.slug, value.trim());
      onSaved(updated);
      setEditing(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!window.confirm(`حذف الرابط "${link.slug}"؟ الروابط المستخدمة في إعلانات قائمة ستتوقف.`)) return;
    setDeleting(true);
    try {
      await deleteRedirectLink(link.slug);
      onDeleted(link.slug);
    } catch (e) {
      setError(e instanceof Error ? e.message : "error");
      setDeleting(false);
    }
  }

  return (
    <tr className="border-b border-brand-rose/20 align-top">
      <td className="px-3 py-3">
        <div className="font-bold text-brand-primary">{link.slug}</div>
        <div className="mt-1 flex items-center gap-2">
          <a
            href={adUrl(link.slug)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs text-ui-muted hover:text-brand-primary"
            dir="ltr"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {adUrl(link.slug)}
          </a>
          <CopyButton text={adUrl(link.slug)} />
        </div>
      </td>
      <td className="px-3 py-3">
        {editing ? (
          <div className="flex flex-col gap-2">
            <input
              className="w-full min-w-[220px] rounded-xl border border-brand-rose/50 px-3 py-2 text-sm"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              dir="ltr"
            />
            {error ? <p className="text-xs text-ui-error">{error}</p> : null}
          </div>
        ) : (
          <span className="break-all text-sm text-brand-ink/90" dir="ltr">
            {link.target_url}
          </span>
        )}
      </td>
      <td className="px-3 py-3 text-xs text-ui-muted tabular-nums">
        {link.updated_at ? new Date(link.updated_at).toLocaleString("ar-SA") : "—"}
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <button
                type="button"
                className="btn-primary !px-3 !py-1.5 text-xs"
                disabled={saving}
                onClick={() => void save()}
              >
                {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
                حفظ
              </button>
              <button
                type="button"
                className="btn-ghost !px-3 !py-1.5 text-xs"
                onClick={() => {
                  setEditing(false);
                  setValue(link.target_url);
                  setError("");
                }}
              >
                <X className="h-3.5 w-3.5" />
                إلغاء
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary !px-3 !py-1.5 text-xs"
                onClick={() => setEditing(true)}
              >
                <Pencil className="h-3.5 w-3.5" />
                تعديل
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-ui-error/40 px-3 py-1.5 text-xs font-semibold text-ui-error hover:bg-ui-error/10 disabled:opacity-50"
                disabled={deleting}
                onClick={() => void remove()}
              >
                {deleting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                حذف
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

export default function RedirectAdminPage() {
  const [booting, setBooting] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [links, setLinks] = useState<RedirectLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [newSlug, setNewSlug] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  useEffect(() => {
    setAuthed(Boolean(getRedirectAdminToken()));
    setBooting(false);
  }, []);

  async function load() {
    if (!getRedirectAdminToken()) return;
    setLoading(true);
    setError("");
    try {
      setLinks(await fetchRedirects());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "error";
      if (msg === "unauthorized") setAuthed(false);
      else setError(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authed) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authed]);

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      await redirectAdminLogin(password);
      setAuthed(true);
      setPassword("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoggingIn(false);
    }
  }

  function logout() {
    clearRedirectAdminToken();
    setAuthed(false);
    setLinks([]);
  }

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setCreating(true);
    setCreateError("");
    try {
      const created = await createRedirectLink(newSlug.trim(), newTarget.trim());
      setLinks((prev) => [created, ...prev]);
      setNewSlug("");
      setNewTarget("");
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : "error");
    } finally {
      setCreating(false);
    }
  }

  const groups = useMemo(quickPickOptions, []);

  if (booting) {
    return (
      <div className="grid min-h-screen place-items-center bg-brand-cream" dir="ltr" lang="en">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center bg-mesh px-4" dir="ltr" lang="en">
        <form
          onSubmit={onLogin}
          className="w-full max-w-md rounded-3xl border border-brand-rose/40 bg-white p-8 shadow-card"
        >
          <div className="text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-primary/10 text-brand-primary">
              <Link2 className="h-7 w-7" />
            </span>
            <div className="mt-3 font-display text-2xl font-bold text-brand-plum">Ad Redirects</div>
            <p className="mt-2 text-sm text-ui-muted">
              Password-protected — separate from the main admin dashboard.
            </p>
          </div>
          <label className="mt-6 block text-sm font-bold text-brand-plum">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-brand-rose/50 px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              autoFocus
              required
            />
          </label>
          {loginError ? <p className="mt-3 text-sm text-ui-error">{loginError}</p> : null}
          <button type="submit" className="btn-primary mt-5 w-full" disabled={loggingIn}>
            {loggingIn ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream text-brand-ink" dir="ltr" lang="en">
      <header className="border-b border-brand-rose/40 bg-brand-plum text-brand-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
              <Link2 className="h-5 w-5" />
            </span>
            <div>
              <div className="font-display text-xl font-bold">Ad Redirects</div>
              <div className="text-xs text-brand-cream/70">/ads/&#123;slug&#125; → any page, params always forwarded</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-full bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
              aria-label="Refresh"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {error ? <div className="mb-4 rounded-xl bg-ui-error/10 px-4 py-3 text-sm text-ui-error">{error}</div> : null}

        <form onSubmit={onCreate} className="mb-6 rounded-2xl border border-brand-rose/40 bg-white p-5 shadow-card">
          <h2 className="font-display text-lg font-bold text-brand-plum">Create redirect</h2>
          <p className="mt-1 text-xs text-ui-muted">
            e.g. slug <code className="rounded bg-brand-rose/20 px-1">killer</code> → target{" "}
            <code className="rounded bg-brand-rose/20 px-1">/product/keratin-collagen-mask</code>. Ads should
            link to <code dir="ltr" className="rounded bg-brand-rose/20 px-1">{env.siteUrl}/ads/killer?utm_source=...</code>
            — every query param on that link is forwarded to the destination automatically.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-bold text-brand-plum">
              Slug
              <input
                className="mt-1 w-full rounded-xl border border-brand-rose/50 px-3 py-2 text-sm"
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                placeholder="killer"
                required
              />
            </label>
            <label className="block text-sm font-bold text-brand-plum">
              Quick pick a page
              <select
                className="mt-1 w-full rounded-xl border border-brand-rose/50 bg-white px-3 py-2 text-sm"
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) setNewTarget(e.target.value);
                  e.target.value = "";
                }}
              >
                <option value="" disabled>
                  Choose a link on the website…
                </option>
                {groups.map((g) => (
                  <optgroup key={g.group} label={g.group}>
                    {g.items.map((it) => (
                      <option key={it.value} value={it.value}>
                        {it.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-3 block text-sm font-bold text-brand-plum">
            Target URL
            <input
              className="mt-1 w-full rounded-xl border border-brand-rose/50 px-3 py-2 text-sm"
              value={newTarget}
              onChange={(e) => setNewTarget(e.target.value)}
              placeholder="/product/keratin-collagen-mask"
              dir="ltr"
              required
            />
          </label>

          {createError ? <p className="mt-3 text-sm text-ui-error">{createError}</p> : null}

          <button type="submit" className="btn-primary mt-4" disabled={creating}>
            {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Create
          </button>
        </form>

        <div className="overflow-hidden rounded-2xl border border-brand-rose/40 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-brand-plum text-brand-cream">
                <tr>
                  <th className="px-3 py-3 text-left">Ad link (/ads/slug)</th>
                  <th className="px-3 py-3 text-left">Redirects to</th>
                  <th className="px-3 py-3 text-left">Updated</th>
                  <th className="px-3 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {links.map((l) => (
                  <EditableRow
                    key={l.slug}
                    link={l}
                    onSaved={(updated) =>
                      setLinks((prev) => prev.map((x) => (x.slug === updated.slug ? updated : x)))
                    }
                    onDeleted={(slug) => setLinks((prev) => prev.filter((x) => x.slug !== slug))}
                  />
                ))}
                {links.length === 0 && !loading ? (
                  <tr>
                    <td colSpan={4} className="px-3 py-8 text-center text-ui-muted">
                      No redirects yet — create one above.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        {loading && links.length === 0 ? (
          <div className="grid place-items-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
          </div>
        ) : null}
      </main>
    </div>
  );
}
