import { DEFAULT_LOCALE, isLocale, type Locale } from "@/core/i18n";

/** The part of Storage we need; lets tests pass an in-memory fake. */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const STORAGE_KEY = "aidlc.locale";

/** Chooses the starting locale (saved choice → browser language → English) and remembers changes. */
export class LocalePreference {
  constructor(
    private readonly storage: KeyValueStore | null,
    private readonly browserLanguages: readonly string[],
  ) {}

  /** Uses the real browser APIs; safe to call where they are missing or blocked. */
  static fromBrowser(): LocalePreference {
    let storage: KeyValueStore | null = null;
    try {
      storage = window.localStorage;
    } catch {
      storage = null;
    }
    const languages = typeof navigator === "undefined" ? [] : (navigator.languages ?? [navigator.language]);
    return new LocalePreference(storage, languages);
  }

  resolve(): Locale {
    const saved = this.read();
    if (isLocale(saved)) return saved;
    for (const language of this.browserLanguages) {
      const base = language.toLowerCase().split("-")[0];
      if (isLocale(base)) return base;
    }
    return DEFAULT_LOCALE;
  }

  save(locale: Locale): void {
    try {
      this.storage?.setItem(STORAGE_KEY, locale);
    } catch {
      // Storage can be full or blocked; the choice still applies for this visit.
    }
  }

  private read(): string | null {
    try {
      return this.storage?.getItem(STORAGE_KEY) ?? null;
    } catch {
      return null;
    }
  }
}
