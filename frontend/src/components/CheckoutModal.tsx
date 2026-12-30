"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BadgeCheck, Banknote, Loader2, Lock, ShieldCheck, X } from "lucide-react";
import { Media } from "@/components/Media";
import { useCart } from "@/context/CartContext";
import { useLocale } from "@/context/LocaleContext";
import { cityLabel } from "@/lib/i18n/cities";
import { getProduct } from "@/lib/products";
import { allocatedLineTotals, productPrice, resolveOffer } from "@/lib/pricing";
import { MA_CITIES } from "@/lib/cities";
import { isLegitimateOrderPhone, isTestOrderPhone, isValidMaPhone, toLocalMaPhone } from "@/lib/phone";
import { newEventId, saveLastOrder, submitOrder } from "@/lib/order";
import { track } from "@/lib/tracking";
import { formatMad } from "@/lib/utils";

const COOLDOWN_MS = 5 * 60 * 1000;
const COOLDOWN_KEY = "lamsa_order_cooldown";

function cooldownStamp(phone: string, sku: string): string {
  return `${toLocalMaPhone(phone) || phone}|${sku}`;
}

function readCooldown(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(COOLDOWN_KEY) || "{}") as Record<string, number>;
  } catch {
    return {};
  }
}

function isCoolingDown(phone: string, sku: string): boolean {
  const at = readCooldown()[cooldownStamp(phone, sku)];
  return Boolean(at && Date.now() - at < COOLDOWN_MS);
}

function markCooldown(phone: string, sku: string) {
  const next = readCooldown();
  next[cooldownStamp(phone, sku)] = Date.now();
  localStorage.setItem(COOLDOWN_KEY, JSON.stringify(next));
}

export function CheckoutModal() {
  const router = useRouter();
  const { items, count, subtotal, savings, isCheckoutOpen, closeCheckout, clear } = useCart();
  const { locale, m } = useLocale();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const phoneValid = isValidMaPhone(phone);
  const phoneLegit = phoneValid && isLegitimateOrderPhone(phone);
  const nameValid = name.trim().length >= 2;
  const cityValid = city.trim().length >= 2;
  const addressValid = address.trim().length >= 4;
  const offer = resolveOffer(items.map((item) => ({ slug: item.slug, qty: item.qty })));
  const canSubmit = phoneLegit && nameValid && cityValid && addressValid && !submitting;

  useEffect(() => {
    if (!isCheckoutOpen) {
      setError(null);
      setSubmitting(false);
    }
  }, [isCheckoutOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !submitting) closeCheckout();
    }
    if (isCheckoutOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isCheckoutOpen, submitting, closeCheckout]);

  const lineTotals = useMemo(
    () => allocatedLineTotals(items.map((item) => ({ slug: item.slug, qty: item.qty })), subtotal),
    [items, subtotal],
  );

  if (!isCheckoutOpen) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    if (isCoolingDown(phone, offer.sku)) {
      setError(m.checkout.duplicate);
      return;
    }

    setSubmitting(true);
    setError(null);
    const eventId = newEventId();
    const testOrder = isTestOrderPhone(phone);
    if (!testOrder) {
      track(
        "InitiateCheckout",
        { value: subtotal, num_items: count },
        eventId,
        { phone, firstName: name.trim().split(" ")[0] },
      );
    }

    try {
      const res = await submitOrder({
        customer_name: name.trim(),
        phone,
        city: city.trim(),
        address: address.trim(),
        delivery_note: deliveryNote.trim(),
        items: items.map((item) => ({ slug: item.slug, qty: item.qty })),
        event_id: eventId,
      });

      if (!testOrder) {
        track(
          "Purchase",
          {
            value: res.total,
            num_items: count,
            contents: items.map((item) => ({
              id: item.slug,
              quantity: item.qty,
              price: productPrice(item.slug),
              name: item.name,
            })),
          },
          eventId,
          { phone, firstName: name.trim().split(" ")[0] },
        );
      }

      markCooldown(phone, offer.sku);
      saveLastOrder({
        order_number: res.order_number,
        total: res.total,
        currency: res.currency,
        event_id: eventId,
        customer_name: name.trim(),
        phone,
        city: city.trim(),
        address: address.trim(),
        items: items.map((item) => ({
          slug: item.slug,
          name: item.name,
          qty: item.qty,
          image: item.image || getProduct(item.slug)?.image,
        })),
      });

      clear();
      closeCheckout();
      router.push("/thank-you");
    } catch (err) {
      const msg =
        err instanceof Error && err.message && err.message !== "order failed"
          ? err.message
          : m.checkout.error;
      setError(msg);
      setSubmitting(false);
    }
  }

  const c = m.checkout;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-brand-plum/50 p-0 sm:items-center sm:p-4">
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#F6F0E6] shadow-soft sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-[#E6D8C8] p-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-brand-plum">{c.title}</h2>
            <p className="inline-flex items-center gap-1 text-xs text-ui-muted">
              <Lock className="h-3 w-3" /> {c.secure}
            </p>
          </div>
          <button
            onClick={closeCheckout}
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-white"
            aria-label={c.close}
            disabled={submitting}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          <div className="mb-4 rounded-2xl border border-[#E6D8C8] bg-white p-3">
            <div className="mb-2 text-sm font-semibold text-brand-plum">{c.summary}</div>
            <ul className="space-y-2 text-sm">
              {items.map((item, idx) => (
                <li key={item.slug} className="flex items-center justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg">
                      <Media label={item.name} src={item.image} aspect="portrait" className="rounded-lg" />
                    </span>
                    <span className="truncate">
                      {item.name} ×{item.qty}
                    </span>
                  </span>
                  <span>{formatMad(lineTotals[idx] ?? 0, locale)}</span>
                </li>
              ))}
            </ul>
            {savings > 0 ? (
              <div className="mt-2 flex justify-between text-sm text-brand-ink/70">
                <span>{c.save}</span>
                <span>{formatMad(savings, locale)}</span>
              </div>
            ) : null}
            <div className="mt-2 flex justify-between font-semibold text-brand-plum">
              <span>{c.total}</span>
              <span>{formatMad(subtotal, locale)}</span>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <label className="mb-1 block text-sm font-semibold text-brand-plum">{c.name}</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={c.namePh}
              className="mb-1 w-full rounded-2xl border border-[#E6D8C8] bg-white px-4 py-3 outline-none focus:border-brand-primary"
              autoComplete="name"
            />
            {touched && !nameValid ? <p className="mb-2 text-sm text-ui-error">{c.nameErr}</p> : <div className="mb-2" />}

            <label className="mb-1 block text-sm font-semibold text-brand-plum">{c.phone}</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={c.phonePh}
              inputMode="numeric"
              dir="ltr"
              className="w-full rounded-2xl border border-[#E6D8C8] bg-white px-4 py-3 text-left outline-none focus:border-brand-primary"
              autoComplete="tel"
            />
            {touched && !phoneValid ? (
              <p className="mt-1 text-sm text-ui-error">{c.phoneErr}</p>
            ) : touched && phoneValid && !phoneLegit ? (
              <p className="mt-1 text-sm text-ui-error">{c.phoneFake}</p>
            ) : phoneLegit ? (
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-ui-success">
                <BadgeCheck className="h-4 w-4" /> {c.phoneOk}
              </p>
            ) : null}

            <label className="mb-1 mt-3 block text-sm font-semibold text-brand-plum">{c.city}</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onBlur={() => setTouched(true)}
              className="w-full rounded-2xl border border-[#E6D8C8] bg-white px-4 py-3 outline-none focus:border-brand-primary"
            >
              <option value="">{c.cityPh}</option>
              {MA_CITIES.map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityLabel(locale, cityName)}
                </option>
              ))}
            </select>
            {touched && !cityValid ? <p className="mt-1 text-sm text-ui-error">{c.cityErr}</p> : null}

            <label className="mb-1 mt-3 block text-sm font-semibold text-brand-plum">{c.address}</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={c.addressPh}
              className="w-full rounded-2xl border border-[#E6D8C8] bg-white px-4 py-3 outline-none focus:border-brand-primary"
              autoComplete="street-address"
            />
            {touched && !addressValid ? <p className="mt-1 text-sm text-ui-error">{c.addressErr}</p> : null}

            <label className="mb-1 mt-3 block text-sm font-semibold text-brand-plum">{c.deliveryNote}</label>
            <input
              value={deliveryNote}
              onChange={(e) => setDeliveryNote(e.target.value)}
              placeholder={c.deliveryNotePh}
              className="w-full rounded-2xl border border-[#E6D8C8] bg-white px-4 py-3 outline-none focus:border-brand-primary"
            />

            {error ? <p className="mt-3 rounded-xl bg-ui-error/10 p-2 text-sm text-ui-error">{error}</p> : null}

            <button
              type="submit"
              disabled={!canSubmit}
              className="btn-primary mt-4 flex w-full items-center justify-center gap-2 text-lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> {c.sending}
                </>
              ) : (
                c.submit
              )}
            </button>
          </form>

          <p className="mt-3 text-center text-xs text-brand-ink/70">{c.note}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-plum">
            <span className="inline-flex items-center gap-1">
              <Banknote className="h-4 w-4 text-brand-gold" /> {c.cod}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-brand-gold" /> {c.returns}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
