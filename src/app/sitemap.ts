import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localePath, locales, type Locale } from "@/i18n/config";

export const dynamic = "force-static";

const pages = ["/", "/privacy/", "/terms/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urlFor = (locale: Locale, path: string) => `${siteConfig.url}${localePath(locale, path)}`;
  const localeKeys = Object.keys(locales) as Locale[];

  return pages.flatMap((path) =>
    localeKeys.map((locale) => ({
      url: urlFor(locale, path),
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("yearly" as const),
      priority: path === "/" ? 1 : 0.3,
      // Tells search engines which page is the same content in the other language.
      alternates: { languages: Object.fromEntries(localeKeys.map((l) => [l, urlFor(l, path)])) },
    })),
  );
}
