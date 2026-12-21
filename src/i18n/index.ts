import { en, type Messages } from "@/content/en";
import { ar } from "@/content/ar";
import { siteConfig } from "@/config/site";
import { getPlan } from "@/config/plans";
import { formatEgp } from "@/lib/format";
import { defaultLocale, locales, type Locale } from "./config";

const dictionaries: Record<Locale, Messages> = { en, ar };

/** `{club}`, `{fullName}` and `{singlePrice}` are filled in everywhere, so a rename or a price change is one edit. */
function tokensFor(locale: Locale): Record<string, string> {
  return {
    club: siteConfig.name,
    fullName: locale === "ar" ? siteConfig.fullNameAr : siteConfig.fullName,
    singlePrice: formatEgp(getPlan("single").price, locale),
  };
}

function applyTokens<T>(value: T, tokens: Record<string, string>): T {
  if (typeof value === "string") {
    return value.replace(/\{(club|fullName|singlePrice)\}/g, (_, key: string) => tokens[key] ?? "") as T;
  }
  if (Array.isArray(value)) return value.map((item) => applyTokens(item, tokens)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, applyTokens(v, tokens)])) as T;
  }
  return value;
}

export function getMessages(locale: Locale = defaultLocale): Messages {
  return applyTokens(dictionaries[locale], tokensFor(locale));
}

export function getDirection(locale: Locale = defaultLocale) {
  return locales[locale].dir;
}

/** Tiny template helper: fill("Save {amount}", { amount: "200 EGP" }) */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
