import type { Locale } from "@/i18n/config";

/*
 * Digits stay 0-9 in both languages (the "-u-nu-latn" part). Prices, phone
 * numbers and dates then look the same everywhere on the site and match what
 * people type into the forms. Change it to plain "ar-EG" for Arabic-Indic
 * digits (٠١٢٣) if you prefer them.
 */
const numberLocale: Record<Locale, string> = { ar: "ar-EG-u-nu-latn", en: "en-US" };
const dateLocale: Record<Locale, string> = { ar: "ar-EG-u-nu-latn", en: "en-GB" };

export function formatNumber(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale[locale], { maximumFractionDigits: 0 }).format(amount);
}

/** 2200 -> "2,200 EGP" (English) or "2,200 ج.م" (Arabic) */
export function formatEgp(amount: number, locale: Locale): string {
  const number = formatNumber(amount, locale);
  return locale === "ar" ? `${number} ج.م` : `${number} EGP`;
}

export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(dateLocale[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Events whose date is today or later, soonest first. */
export function isUpcoming(iso: string, now = new Date()): boolean {
  const eventDay = new Date(`${iso}T23:59:59`);
  return eventDay.getTime() >= now.getTime();
}
