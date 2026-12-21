"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { messages, type Messages } from "@/lib/i18n/messages";
import {
  htmlDir,
  htmlLang,
  LOCALE_COOKIE,
  type Locale,
} from "@/lib/i18n/locale";

type LocaleContextValue = {
  locale: Locale;
  m: Messages;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function applyDocumentLocale(locale: Locale) {
  const root = document.documentElement;
  root.lang = htmlLang(locale);
  root.dir = htmlDir(locale);
}

export function LocaleProvider({
  initial,
  children,
}: {
  initial: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initial);

  useEffect(() => {
    setLocaleState(initial);
    applyDocumentLocale(initial);
  }, [initial]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
      applyDocumentLocale(next);
      setLocaleState(next);
      router.refresh();
    },
    [locale, router],
  );

  const value = useMemo(
    () => ({ locale, m: messages[locale], setLocale }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
