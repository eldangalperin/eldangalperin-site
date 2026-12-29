"use client";

import { createContext, useContext } from "react";
import type { Locale } from "@/lib/i18n/content";

const LocaleContext = createContext<Locale | null>(null);

/** The page's language, set by its root layout (/ is English, /he Hebrew). */
export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): { locale: Locale } {
  const locale = useContext(LocaleContext);
  if (!locale) throw new Error("useLocale must be used within <LocaleProvider>");
  return { locale };
}
