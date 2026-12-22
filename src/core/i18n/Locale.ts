/** Languages the app ships. Add one here, then in every LocalizedText and in shared/i18n/messages. */
export const LOCALES = ["en", "th"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (value: unknown): value is Locale => (LOCALES as readonly unknown[]).includes(value);
