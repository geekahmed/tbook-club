/**
 * Locale setup.
 *
 * Arabic is the default language and lives at the root of the site (`/`).
 * English lives under `/en/`. Both are plain static pages, so GitHub Pages
 * serves them with no server logic.
 *
 * To add a language: create `src/content/<code>.ts` that satisfies `Messages`,
 * register it in `src/i18n/index.ts`, add it below, and add a route folder
 * with its own root layout next to `src/app/en`.
 */
export const locales = {
  // Written in Egyptian colloquial. The label stays "العربية" so it reads naturally to everyone.
  ar: { label: "العربية", dir: "rtl", ogLocale: "ar_EG" },
  en: { label: "English", dir: "ltr", ogLocale: "en_EG" },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = "ar";

export const otherLocale = (locale: Locale): Locale => (locale === "ar" ? "en" : "ar");

/**
 * Where a page lives in a given language.
 *   localePath("ar", "/privacy/")  -> "/privacy/"
 *   localePath("en", "/privacy/")  -> "/en/privacy/"
 *   localePath("en", "/#about")    -> "/en/#about"
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  const prefix = `/${locale}`;
  return path === "/" ? `${prefix}/` : `${prefix}${path}`;
}
