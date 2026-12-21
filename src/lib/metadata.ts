import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/i18n";
import { locales, localePath, otherLocale, type Locale } from "@/i18n/config";

/** Set once per root layout: base URL, default title and description. */
export function layoutMetadata(locale: Locale): Metadata {
  const t = getMessages(locale);
  return {
    // Trailing slash keeps the repository path (/<repo>/) when relative URLs are resolved.
    metadataBase: new URL(`${siteConfig.url}/`),
    title: { default: t.meta.title, template: t.meta.titleTemplate },
    description: t.meta.description,
    applicationName: siteConfig.name,
  };
}

/**
 * Site-root path of a page ("/", "/en/", "/privacy/"…). Next.js adds `metadataBase`
 * (which includes the /<repository> prefix on GitHub Pages) in front of it.
 */
const relative = (locale: Locale, path: string) => localePath(locale, `/${path}`);

/**
 * Per-page metadata: canonical address, the same page in the other language
 * (hreflang), and what WhatsApp and social networks show when the link is shared.
 * `path` is "" for the home page, or "privacy/" and "terms/".
 */
export function pageMetadata(locale: Locale, path = "", title?: string): Metadata {
  const t = getMessages(locale);
  const other = otherLocale(locale);
  const heading = title ?? t.meta.title;
  const image = locale === "ar" ? "/og-ar.png" : "/og.png";
  return {
    ...(title ? { title } : {}),
    alternates: {
      canonical: relative(locale, path),
      languages: {
        [locale]: relative(locale, path),
        [other]: relative(other, path),
        "x-default": relative("ar", path),
      },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: heading,
      description: t.meta.description,
      url: relative(locale, path),
      locale: locales[locale].ogLocale,
      alternateLocale: [locales[other].ogLocale],
      images: [{ url: image, width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: heading, description: t.meta.description, images: [image] },
  };
}
