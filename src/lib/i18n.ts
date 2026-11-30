import ar from "@/data/i18n/ar.json";
import en from "@/data/i18n/en.json";
import type { Lang } from "@/types";

export type Messages = typeof ar;
export type MessageKey = { [K in keyof Messages]: Messages[K] extends string ? K : never }[keyof Messages];

const MESSAGES: Record<Lang, Messages> = { ar, en };

export const otherLang = (lang: Lang): Lang => (lang === "ar" ? "en" : "ar");
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

/** t("slides", { n: 12 }) fills the {n} placeholders of a message. */
export function translate(lang: Lang, key: MessageKey, vars?: Record<string, string | number>): string {
  const text = MESSAGES[lang][key];
  return vars ? text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? "")) : text;
}
export const messages = (lang: Lang): Messages => MESSAGES[lang];
