/**
 * Locale setup.
 *
 * Only English is switched on today. Arabic is declared (with RTL) so layouts,
 * `lang`/`dir` attributes and logical CSS utilities are ready. To add Arabic:
 *   1. create `src/content/ar.ts` that satisfies the `Messages` type,
 *   2. register it in `src/i18n/index.ts`,
 *   3. move the app under `src/app/[locale]` and set `enabled: true` below.
 */
export const locales = {
  en: { label: "English", dir: "ltr", enabled: true },
  ar: { label: "العربية", dir: "rtl", enabled: false },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = "en";
