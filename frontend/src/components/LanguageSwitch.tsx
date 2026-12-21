"use client";

import { htmlLang, LOCALES, type Locale } from "@/lib/i18n/locale";
import { useLocale } from "@/context/LocaleContext";
import { cn } from "@/lib/utils";

const SHORT: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  ar: "AR",
};

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, m } = useLocale();

  return (
    <div
      role="group"
      aria-label={m.lang.label}
      className={cn(
        "inline-flex items-center rounded-full border border-brand-rose/70 bg-white p-0.5",
        className,
      )}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            lang={htmlLang(code)}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "rounded-full px-2.5 py-1.5 text-xs font-bold leading-none transition",
              active
                ? "bg-brand-primary text-white"
                : "text-brand-plum hover:bg-brand-rose/40",
            )}
          >
            {SHORT[code]}
          </button>
        );
      })}
    </div>
  );
}
