import type { Locale, LocalizedText } from "@/core/i18n";
import { MESSAGES, type Messages } from "./messages";

/** Gives components the UI strings and content text for one locale. */
export class Translator {
  readonly messages: Messages;

  constructor(readonly locale: Locale) {
    this.messages = MESSAGES[locale];
  }

  /** Content text (stages, profiles, terms …) in this locale. Bound so it can be passed around. */
  readonly text = (value: LocalizedText): string => value.in(this.locale);
}
