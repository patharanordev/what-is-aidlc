import type { LocalizedTextProps } from "@/core/i18n";

/** Same text in every locale; keeps test data short. */
export const l = (text: string): LocalizedTextProps => ({ en: text, th: text });
