import type { Locale } from "@/core/i18n";
import { en, type Messages } from "./en";
import { th } from "./th";

/** UI strings per locale. */
export const MESSAGES: Readonly<Record<Locale, Messages>> = { en, th };

export type { Messages };
