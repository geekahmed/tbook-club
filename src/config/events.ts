/**
 * Upcoming gatherings.
 *
 * This list is intentionally empty: nothing has been confirmed, and we do not
 * invent events. Add an entry here once a gathering is real. The site hides
 * past events automatically and shows a friendly message when none remain.
 *
 * If `registrationUrl` is set the button links there. If not, the card shows
 * a small built-in sign-up form that sends to the submissions endpoint.
 */

export const eventTypes = [
  "book-discussion",
  "author-meeting",
  "expert-talk",
  "social",
  "games",
  "workshop",
] as const;
export type EventType = (typeof eventTypes)[number];

import type { Localized } from "@/i18n/localize";

/** Text fields accept a plain string or `{ ar: "…", en: "…" }`. */
export interface ClubEvent {
  id: string;
  type: EventType;
  title: Localized;
  description: Localized;
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  /** Free text, e.g. "7:00 PM – 9:30 PM". */
  time: Localized;
  location: Localized;
  host?: Localized;
  registrationUrl?: string;
}

export const events: readonly ClubEvent[] = [];
