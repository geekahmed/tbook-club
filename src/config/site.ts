/**
 * Central site configuration.
 *
 * Brand name, tagline, contact details and social links all live here (or in
 * environment variables) so they can change before launch without touching
 * components. Public contact details use NEXT_PUBLIC_* variables because they
 * are meant to be visible on the page anyway. Never put secrets in this file.
 */

const env = (value: string | undefined) => (value && value.trim() !== "" ? value.trim() : null);

export const siteConfig = {
  name: "T-Book Club",
  fullName: "Tech Book Club",
  /** Arabic name used in Arabic copy. The short brand name stays in Latin letters. */
  fullNameAr: "نادي الكتب التقني",
  tagline: "Good books. Good conversations. Good company.",
  description:
    "A technical book club in Egypt. We read a book, talk about it over coffee, and spend time with people who like technology as much as we do.",
  /** Full public address, including the repository path on GitHub Pages. No trailing slash. */
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/+$/, ""),
  country: "Egypt",

  /**
   * Where the forms send their data (an HTTPS URL you control; see README,
   * "Forms on a static site"). When it is not set, the forms say sending is
   * not available yet and point visitors to WhatsApp or email.
   */
  submissionsUrl: env(process.env.NEXT_PUBLIC_SUBMISSIONS_URL),

  /** Turn on only when your backend can really create a checkout and returns `checkoutUrl`. */
  paymentsEnabled: process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true",

  /** Public contact details. `null` means "not set yet" and hides the link. */
  contact: {
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Digits only, international format, e.g. 201001234567 */
    whatsappNumber: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, "") ?? null,
  },

  /** Full profile URLs. `null` shows a quiet "coming soon" label instead of a link. */
  social: {
    instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: env(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    linkedin: env(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },

  /**
   * Set to true only once prices, benefits and inclusions are final.
   * While false, the membership section tells visitors they are still planned.
   */
  pricingConfirmed: false,

  /**
   * Optional real photographs. Drop files in /public/photos and reference them
   * here. While unset, the site shows its own illustrations.
   */
  photos: {
    hero: null as { src: string; alt: string; width: number; height: number } | null,
  },
} as const;

/** Prefix for files in /public (photos, downloads). Needed when the site lives under /<repository>. */
export function assetPath(path: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export type SocialNetwork = keyof typeof siteConfig.social;

export function whatsappLink(message?: string): string | null {
  const number = siteConfig.contact.whatsappNumber;
  if (!number) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${query}`;
}
