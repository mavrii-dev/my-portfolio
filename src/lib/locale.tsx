"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { defaultLocale, locales, storageKey, type Locale } from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  locales: typeof locales;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    let stored: Locale | null = null;
    try {
      stored = localStorage.getItem(storageKey) as Locale | null;
    } catch {}
    return stored && locales.includes(stored) ? stored : defaultLocale;
  });

  useEffect(() => {
    try {
      document.documentElement.lang = locale;
    } catch {}
  }, [locale]);

  const handleStorage = useCallback(
    (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      const next = event.newValue as Locale | null;
      if (next && locales.includes(next)) {
        setLocaleState(next);
      }
    },
    [],
  );

  useEffect(() => {
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [handleStorage]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      try {
        localStorage.setItem(storageKey, next);
        document.documentElement.lang = next;
        document.cookie = `${storageKey}=${next}; path=/; max-age=31536000; same-site=lax`;
      } catch {}
    },
    [],
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, locales }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LanguageProvider");
  }
  return ctx;
}
