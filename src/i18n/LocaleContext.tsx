"use client";

import { createContext, useContext, type ReactNode } from "react";
import { LOCALE_META, localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/types";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  logoSrc: string;
  dict: Dictionary;
  lp: (path: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const meta = LOCALE_META[locale];
  const value: LocaleContextValue = {
    locale,
    dir: meta.dir,
    logoSrc: meta.logoSrc,
    dict,
    lp: (path: string) => localePath(locale, path),
  };

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
