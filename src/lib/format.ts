import type { Locale } from "@/i18n/config";

/** 2200 -> "2,200 EGP" */
export function formatEgp(amount: number, locale: Locale = "en"): string {
  const number = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", { maximumFractionDigits: 0 }).format(amount);
  return locale === "ar" ? `${number} ج.م` : `${number} EGP`;
}

export function formatDate(iso: string, locale: Locale = "en"): string {
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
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
