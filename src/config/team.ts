/**
 * The people behind the club. Empty on purpose: add real people only, with
 * their permission. Photos go in /public/photos.
 */

import type { Localized } from "@/i18n/localize";

/** Text fields accept a plain string or `{ ar: "…", en: "…" }`. */
export interface TeamMember {
  name: Localized;
  role: Localized;
  /** Two or three friendly sentences, not a CV. */
  bio: Localized;
  photo?: { src: string; alt: Localized; width: number; height: number };
  links?: { label: Localized; href: string }[];
}

export const team: readonly TeamMember[] = [];
