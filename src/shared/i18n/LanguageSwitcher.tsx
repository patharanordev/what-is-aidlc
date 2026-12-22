"use client";

import { isLocale, LOCALES } from "@/core/i18n";
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/shadcn";
import { useI18n } from "./useI18n";

/** One option per supported language; one is always chosen. */
export function LanguageSwitcher() {
  const { locale, t, setLocale } = useI18n();
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      size="sm"
      aria-label={t.language.label}
      value={locale}
      onValueChange={(value) => isLocale(value) && setLocale(value)}
    >
      {LOCALES.map((code) => (
        <ToggleGroupItem key={code} value={code}>
          {t.language[code]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
