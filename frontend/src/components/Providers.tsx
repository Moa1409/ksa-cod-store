"use client";

import dynamic from "next/dynamic";
import { type ReactNode } from "react";
import { CartProvider } from "@/context/CartContext";
import { LocaleProvider } from "@/context/LocaleContext";
import { PixelLoader } from "@/components/PixelLoader";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import type { Locale } from "@/lib/i18n/locale";

const CartDrawer = dynamic(
  () => import("@/components/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false },
);
const CheckoutModal = dynamic(
  () => import("@/components/CheckoutModal").then((m) => m.CheckoutModal),
  { ssr: false },
);

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <LocaleProvider initial={locale}>
    <CartProvider>
      {children}
      <CartDrawer />
      <CheckoutModal />
      <PixelLoader />
      <SiteAnalytics />
    </CartProvider>
    </LocaleProvider>
  );
}
