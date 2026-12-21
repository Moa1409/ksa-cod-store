import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatMad(value: number, locale: "fr" | "en" | "ar" = "fr"): string {
  const loc = locale === "ar" ? "ar-MA-u-nu-latn" : locale === "en" ? "en-GB" : "fr-FR";
  const amount = value.toLocaleString(loc, { maximumFractionDigits: 0 });
  return locale === "ar" ? `${amount} درهم` : `${amount} DH`;
}
