import { en, type Messages } from "@/content/en";
import { siteConfig } from "@/config/site";
import { defaultLocale, locales, type Locale } from "./config";

const dictionaries: Record<Locale, Messages | null> = {
  en,
  // Arabic is not translated yet. Add `ar` here once src/content/ar.ts exists.
  ar: null,
};

const tokens: Record<string, string> = {
  club: siteConfig.name,
  fullName: siteConfig.fullName,
};

/** Replace `{club}` and `{fullName}` everywhere so the brand name stays configurable. */
function applyBrand<T>(value: T): T {
  if (typeof value === "string") {
    return value.replace(/\{(club|fullName)\}/g, (_, key: string) => tokens[key] ?? "") as T;
  }
  if (Array.isArray(value)) return value.map(applyBrand) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, applyBrand(v)])) as T;
  }
  return value;
}

export function getMessages(locale: Locale = defaultLocale): Messages {
  const dictionary = dictionaries[locale] ?? dictionaries[defaultLocale];
  return applyBrand(dictionary as Messages);
}

export function getDirection(locale: Locale = defaultLocale) {
  return locales[locale].dir;
}

/** Tiny template helper: fill("Save {amount}", { amount: "200 EGP" }) */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
