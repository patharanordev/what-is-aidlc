"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/core/i18n";
import { I18nContext } from "./I18nContext";
import { LocalePreference } from "./LocalePreference";
import { Translator } from "./Translator";

/**
 * Holds the current locale. Renders English first so the static HTML matches,
 * then switches to the saved or browser locale after mount.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [preference] = useState(() => (typeof window === "undefined" ? null : LocalePreference.fromBrowser()));
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    if (preference) setLocale(preference.resolve());
  }, [preference]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      translator: new Translator(locale),
      setLocale: (next: Locale) => {
        preference?.save(next);
        setLocale(next);
      },
    }),
    [locale, preference],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
