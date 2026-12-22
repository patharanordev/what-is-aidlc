"use client";

import { createContext } from "react";
import { DEFAULT_LOCALE, type Locale } from "@/core/i18n";
import { Translator } from "./Translator";

export interface I18nValue {
  translator: Translator;
  setLocale: (locale: Locale) => void;
}

/** English with a no-op setter, so components also work without a provider (e.g. in unit tests). */
export const I18nContext = createContext<I18nValue>({ translator: new Translator(DEFAULT_LOCALE), setLocale: () => {} });
