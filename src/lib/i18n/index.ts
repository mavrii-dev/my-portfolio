import { en } from "./en";
import type { Copy, Locale } from "./types";
import { zh } from "./zh";

export { en, zh };
export type { Copy, Locale, Localized, ProjectCopy, ExperimentCopy } from "./types";

export const locales: Locale[] = ["en", "zh"];

export const defaultLocale: Locale = "en";

export const localeTags: Record<Locale, string> = {
  en: "en",
  zh: "zh-Hans",
};

export const copies: Record<Locale, Copy> = { en, zh };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as string[]).includes(value);
}

export function getCopy(locale: Locale): Copy {
  return copies[locale] ?? copies[defaultLocale];
}
