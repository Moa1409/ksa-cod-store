export const LOCALE_COOKIE = "lg_locale";
export const LOCALES = ["fr", "en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "fr" || value === "en" || value === "ar";
}

export function parseLocale(value: string | undefined | null): Locale {
  return isLocale(value) ? value : "fr";
}

export function htmlLang(locale: Locale): "fr" | "en" | "ar" {
  return locale;
}

export function htmlDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function numberLocale(locale: Locale): string {
  if (locale === "ar") return "ar-MA-u-nu-latn";
  if (locale === "en") return "en-GB";
  return "fr-MA";
}
