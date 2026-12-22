import { DEFAULT_LOCALE, type Locale } from "./Locale";

/** Serializable form used in content data. */
export type LocalizedTextProps = Readonly<Record<Locale, string>>;

/** Content text in every supported language; falls back to English when a translation is blank. */
export class LocalizedText {
  private readonly values: LocalizedTextProps;

  constructor(values: LocalizedTextProps) {
    if (!values[DEFAULT_LOCALE]?.trim()) throw new Error("LocalizedText needs English text");
    this.values = { ...values };
  }

  /** Same text in every language, e.g. for symbols or proper names. */
  static same(text: string): LocalizedText {
    return new LocalizedText({ en: text, th: text });
  }

  in(locale: Locale): string {
    const text = this.values[locale];
    return text?.trim() ? text : this.values[DEFAULT_LOCALE];
  }
}
