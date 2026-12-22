"use client";

import { useContext } from "react";
import type { Locale, LocalizedText } from "@/core/i18n";
import { I18nContext } from "./I18nContext";
import type { Messages } from "./messages";

/** Current locale, UI strings (`t`), content text helper (`text`) and the locale setter. */
export function useI18n(): { locale: Locale; t: Messages; text: (value: LocalizedText) => string; setLocale: (locale: Locale) => void } {
  const { translator, setLocale } = useContext(I18nContext);
  return { locale: translator.locale, t: translator.messages, text: translator.text, setLocale };
}
