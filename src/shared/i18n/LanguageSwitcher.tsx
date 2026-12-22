"use client";

import { LOCALES } from "@/core/i18n";
import { Chip } from "@/shared/ui";
import { useI18n } from "./useI18n";

/** One chip per supported language. */
export function LanguageSwitcher() {
  const { locale, t, setLocale } = useI18n();
  return (
    <div role="group" aria-label={t.language.label} style={{ display: "flex", gap: 6 }}>
      {LOCALES.map((code) => (
        <Chip key={code} label={t.language[code]} pressed={code === locale} onToggle={() => setLocale(code)} />
      ))}
    </div>
  );
}
