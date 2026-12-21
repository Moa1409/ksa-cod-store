"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  DoorOpen,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Volume2,
} from "lucide-react";
import { GuaranteeBand } from "@/components/GuaranteeBand";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustBar } from "@/components/TrustBar";
import { useLocale } from "@/context/LocaleContext";
import { isWithinCallWindow } from "@/lib/call-window";
import { getCatalog } from "@/lib/i18n/catalog";
import { cityLabel } from "@/lib/i18n/cities";
import { readLastOrder, type LastOrder } from "@/lib/order";
import { formatMaDisplay } from "@/lib/phone";
import { allocatedLineTotals, orderTotal } from "@/lib/pricing";
import type { Review } from "@/lib/products";
import { CALLER_DISPLAY_PHONE } from "@/lib/site";
import { cn, formatMad } from "@/lib/utils";

function ProductThumb({
  src,
  alt,
  className,
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-2xl bg-brand-rose/20 ring-1 ring-brand-rose/40",
        className,
      )}
    >
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover object-center" sizes="160px" priority={priority} />
      ) : (
        <span className="absolute inset-0 grid place-items-center text-xs font-bold text-brand-plum/50">
          Lamsa
        </span>
      )}
    </span>
  );
}

const RESULT_KEYS = {
  "keratin-collagen-mask": "mask",
  "hair-perfume-mist": "mist",
  "hair-skin-nails-gummies": "gummies",
} as const;

function firstName(full: string): string {
  const part = full.trim().split(/\s+/)[0];
  return part || "";
}

export default function ThankYouPage() {
  const { locale, m } = useLocale();
  const ty = m.thankYou;
  const [order, setOrder] = useState<LastOrder | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [inWindow, setInWindow] = useState(true);

  useEffect(() => {
    setOrder(readLastOrder());
    setInWindow(isWithinCallWindow());
    setLoaded(true);
  }, []);

  const catalog = useMemo(() => getCatalog(locale), [locale]);
  const inOrder = useMemo(
    () => new Set(order?.items.map((i) => i.slug) ?? []),
    [order],
  );
  const suggestProducts = catalog.filter((p) => !inOrder.has(p.slug));
  const orderLines = order?.items.map((i) => ({ slug: i.slug, qty: i.qty })) ?? [];
  const lineTotals = order ? allocatedLineTotals(orderLines) : [];
  const displayTotal = order
    ? orderTotal(orderLines, order.upsell?.price ?? 0)
    : 0;
  const name = order?.customer_name ? firstName(order.customer_name) : "";
  const phoneDisplay = order?.phone ? formatMaDisplay(order.phone) : "";
  const reviews = useMemo(() => {
    const slugs = order?.items.map((i) => i.slug) ?? [];
    const picked: Review[] = [];
    for (const slug of slugs) {
      const product = catalog.find((p) => p.slug === slug);
      if (product?.reviews[0]) picked.push(product.reviews[0]);
    }
    if (picked.length < 2) {
      for (const product of catalog) {
        if (picked.length >= 3) break;
        const review = product.reviews[0];
        if (review && !picked.includes(review)) picked.push(review);
      }
    }
    return picked.slice(0, 3);
  }, [order, catalog]);

  const resultLine = useMemo(() => {
    if (!order) return ty.resultFallback;
    const lines = order.items
      .map((item) => {
        const key = RESULT_KEYS[item.slug as keyof typeof RESULT_KEYS];
        return key ? ty.results[key] : "";
      })
      .filter(Boolean);
    if (!lines.length) return ty.resultFallback;
    if (lines.length === 1) return lines[0];
    return ty.resultMany;
  }, [order, ty]);

  const productBySlug = (slug: string) => catalog.find((p) => p.slug === slug);

  return (
    <>
      {/* Confirmation banner — highest priority */}
      <div className="border-b border-brand-gold/40 bg-brand-primary text-white">
        <div className="container-lg flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15">
              <PhoneCall className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold sm:text-base">{inWindow ? m.call.nowHeadline : m.call.laterHeadline}</p>
              <p className="mt-0.5 text-xs text-white/85 sm:text-sm">{inWindow ? m.call.nowDetail : m.call.laterDetail}</p>
              {phoneDisplay ? (
                <p className="mt-1 text-sm font-bold">
                  {ty.callAt}{" "}
                  <span className="font-latin tracking-wide" dir="ltr">
                    {phoneDisplay}
                  </span>
                </p>
              ) : null}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 px-3 py-2 text-xs leading-relaxed sm:max-w-sm sm:text-sm">
            <p className="font-bold">{ty.unknownTitle}</p>
            <p className="mt-0.5 text-white/90">{ty.unknownBody}</p>
            {CALLER_DISPLAY_PHONE ? (
              <p className="mt-1 font-semibold" dir="ltr">
                {ty.lookFor} {CALLER_DISPLAY_PHONE}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden bg-mesh section">
        <span className="blob end-0 top-0 h-64 w-64 bg-brand-rose/50" />
        <span className="blob start-0 bottom-0 h-56 w-56 bg-brand-gold/25" />
        <div className="container-lg relative mx-auto max-w-3xl">
          {/* Hero */}
          <div className="text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ui-success/10 sm:h-20 sm:w-20">
              <CheckCircle2 className="h-10 w-10 text-ui-success sm:h-12 sm:w-12" />
            </div>
            <div className="eyebrow mx-auto mt-4">{ty.eyebrow}</div>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {name ? (
                <>
                  {ty.hello} <span className="gradient-text">{name}</span>
                </>
              ) : (
                <>
                  {ty.received} <span className="gradient-text">{ty.receivedEm}</span> {ty.receivedEnd}
                </>
              )}
            </h1>
            {order ? (
              <p className="mt-2 text-sm text-brand-ink/80 sm:text-base">
                {ty.orderNo}{" "}
                <span className="font-latin font-bold tracking-wide text-brand-plum" dir="ltr">
                  {order.order_number}
                </span>
              </p>
            ) : null}
            <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-brand-rose/20 px-3 py-1 text-sm font-semibold text-brand-plum">
              <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
              {ty.joined}
            </div>

            {/* Ordered product images */}
            {order?.items.length ? (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {order.items.map((it, idx) => {
                  const src = it.image || productBySlug(it.slug)?.image;
                  return (
                    <ProductThumb
                      key={it.slug}
                      src={src}
                      alt={it.name}
                      priority={idx === 0}
                      className="h-28 w-28 sm:h-36 sm:w-36"
                    />
                  );
                })}
                {order.upsell ? (
                  <ProductThumb
                    src={order.upsell.image || productBySlug(order.upsell.slug)?.image}
                    alt={order.upsell.name}
                    className="h-28 w-28 sm:h-36 sm:w-36"
                  />
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Call tips */}
          <div className="mt-6 grid gap-2 rounded-2xl border border-brand-rose/50 bg-white/80 p-4 text-start sm:grid-cols-2">
            <div className="flex items-start gap-2 text-sm text-brand-plum">
              <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
              <span>{ty.tipPhone}</span>
            </div>
            <div className="flex items-start gap-2 text-sm text-brand-plum">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
              <span>{ty.tipPay}</span>
            </div>
          </div>

          {/* Order summary */}
          {order ? (
            <div className="mt-6 rounded-3xl border border-brand-rose/50 bg-white p-4 shadow-card sm:p-6">
              <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                <h2 className="text-lg font-extrabold text-brand-plum">{ty.summary}</h2>
                {order.city ? (
                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink/80">
                    <MapPin className="h-4 w-4 text-brand-primary" />
                    {ty.deliverTo} : {cityLabel(locale, order.city)}
                  </p>
                ) : null}
              </div>

              <ul className="space-y-4">
                {order.items.map((it, idx) => {
                  const src = it.image || productBySlug(it.slug)?.image;
                  return (
                    <li
                      key={it.slug}
                      className="flex items-center gap-3 border-b border-brand-rose/30 pb-4 last:border-0 last:pb-0"
                    >
                      <ProductThumb
                        src={src}
                        alt={it.name}
                        className="h-20 w-20 sm:h-24 sm:w-24"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold leading-snug text-brand-plum">{productBySlug(it.slug)?.name ?? it.name}</p>
                        <p className="mt-0.5 text-sm text-ui-muted">{ty.qty} {it.qty}</p>
                        <p className="mt-1 text-base font-extrabold text-brand-plum">
                          {formatMad(lineTotals[idx] ?? 0, locale)}
                        </p>
                      </div>
                    </li>
                  );
                })}
                {order.upsell ? (
                  <li className="flex items-center gap-3 border-b border-brand-rose/30 pb-4">
                    <ProductThumb
                      src={order.upsell.image || productBySlug(order.upsell.slug)?.image}
                      alt={order.upsell.name}
                      className="h-20 w-20 sm:h-24 sm:w-24"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold leading-snug text-brand-plum">{productBySlug(order.upsell.slug)?.name ?? order.upsell.name}</p>
                      <p className="mt-0.5 text-sm font-semibold text-brand-gold">{ty.special}</p>
                      <p className="mt-1 text-base font-extrabold text-brand-plum">
                        {formatMad(order.upsell.price, locale)}
                      </p>
                    </div>
                  </li>
                ) : null}
              </ul>

              <div className="mt-4 flex items-end justify-between border-t border-brand-rose/40 pt-4">
                <div>
                  <p className="text-sm font-semibold text-ui-muted">{ty.total}</p>
                  <p className="text-xs font-semibold text-ui-success">{ty.cod}</p>
                </div>
                <p className="text-2xl font-extrabold text-brand-plum">{formatMad(displayTotal, locale)}</p>
              </div>
            </div>
          ) : loaded ? (
            <p className="mt-6 rounded-2xl border border-brand-rose/40 bg-white/70 p-4 text-center text-sm text-ui-muted">
              {ty.missing}
            </p>
          ) : null}

          {/* Journey */}
          <div className="mt-8 rounded-3xl border border-brand-rose/50 bg-white/80 p-5 sm:p-6">
            <h2 className="mb-4 text-center text-lg font-extrabold text-brand-plum">
              {ty.journey}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: PhoneCall,
                  n: "1",
                  t: ty.step1,
                  d: inWindow ? ty.step1Now : ty.step1Later,
                },
                {
                  icon: Truck,
                  n: "2",
                  t: ty.step2,
                  d: ty.step2d,
                },
                {
                  icon: DoorOpen,
                  n: "3",
                  t: ty.step3,
                  d: ty.step3d,
                },
              ].map(({ icon: Icon, n, t, d }) => (
                <div key={t} className="rounded-2xl bg-brand-rose/15 p-4 text-center">
                  <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-full bg-white text-brand-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-bold text-brand-plum">
                    {n}. {t}
                  </div>
                  <div className="mt-1 text-xs text-brand-ink/75">{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Excitement */}
          <div className="mt-8 space-y-5">
            <SectionHeading
              eyebrow={ty.readyEyebrow}
              title={ty.readyTitle}
              subtitle={ty.readySub}
            />
            <div className="space-y-4 text-start">
              <div>
                <p className="text-sm font-bold text-brand-primary">{ty.theCall}</p>
                <p className="mt-1 text-brand-ink/90">{ty.theCallBody}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-brand-primary">{ty.theDoor}</p>
                <p className="mt-1 text-brand-ink/90">{ty.theDoorBody}</p>
              </div>
              <div>
                <p className="text-sm font-bold text-brand-primary">{ty.theResult}</p>
                <p className="mt-1 text-brand-ink/90">{resultLine}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="section bg-white/50">
        <div className="container-lg">
          <SectionHeading
            eyebrow={ty.proofEyebrow}
            title={ty.proofTitle}
            subtitle={ty.proofSub}
          />
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((r, i) => (
              <ReviewCard key={`${r.name}-${i}`} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* Product suggestions / complete routine */}
      <section className="section">
        <div className="container-lg">
          {suggestProducts.length ? (
            <>
              <SectionHeading
                eyebrow={ty.moreEyebrow}
                title={ty.moreTitle}
                subtitle={ty.moreSub}
              />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {suggestProducts.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-brand-rose/50 bg-white/80 p-6 text-center sm:p-8">
              <Sparkles className="mx-auto h-8 w-8 text-brand-gold" />
              <h2 className="mt-3 text-xl font-extrabold text-brand-plum">{ty.completeTitle}</h2>
              <p className="mt-2 text-brand-ink/85">{ty.completeBody}</p>
              <Link href="/shop" className="btn-secondary mt-5 inline-flex">
                {ty.visit}
              </Link>
            </div>
          )}

          {suggestProducts.length ? (
            <div className="mt-8 text-center">
              <Link href="/shop" className="btn-secondary">
                {ty.continue}
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <TrustBar />
      <GuaranteeBand />
    </>
  );
}
