import { defaultLocale, type Locale } from "./config";

/**
 * Text that may differ by language. Config files (events, team) can use a
 * plain string, or `{ ar: "…", en: "…" }` when both languages are available.
 * If the visitor's language is missing, the default language is used.
 */
export type Localized = string | Partial<Record<Locale, string>>;

export function localize(value: Localized | undefined, locale: Locale): string {
  if (value === undefined) return "";
  if (typeof value === "string") return value;
  return value[locale] ?? value[defaultLocale] ?? Object.values(value)[0] ?? "";
}
