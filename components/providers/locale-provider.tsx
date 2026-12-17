"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { i18n } from "@/lib/i18next";
import type { Locale } from "@/lib/i18n";

interface LocaleContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

const STORAGE_KEY = "su-locale";

function applyLocale(locale: Locale) {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = locale === "ar" ? "rtl" : "ltr";
}

function LocaleInner({ children }: { children: React.ReactNode }) {
  const { t: tI18n, i18n: i18nInst } = useTranslation();
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const initial: Locale = stored === "ar" ? "ar" : "en";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate persisted locale after mount to avoid SSR mismatch.
    setLocaleState(initial);
    void i18nInst.changeLanguage(initial);
    applyLocale(initial);
  }, [i18nInst]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      void i18nInst.changeLanguage(next);
      applyLocale(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Locale still applies to the current session.
      }
    },
    [i18nInst],
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const t = useCallback((key: string) => tI18n(key, { defaultValue: key }), [tI18n]);

  const value = useMemo(
    () => ({
      locale,
      dir: locale === "ar" ? ("rtl" as const) : ("ltr" as const),
      setLocale,
      toggleLocale,
      t,
    }),
    [locale, setLocale, toggleLocale, t],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  return (
    <I18nextProvider i18n={i18n}>
      <LocaleInner>{children}</LocaleInner>
    </I18nextProvider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
