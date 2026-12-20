/**
 * The people behind the club. Empty on purpose: add real people only, with
 * their permission. Photos go in /public/photos.
 */

export interface TeamMember {
  name: string;
  role: string;
  /** Two or three friendly sentences, not a CV. */
  bio: string;
  photo?: { src: string; alt: string; width: number; height: number };
  links?: { label: string; href: string }[];
}

export const team: readonly TeamMember[] = [];
