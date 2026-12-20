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

export interface ClubEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-03-14". */
  date: string;
  /** Free text, e.g. "7:00 PM – 9:30 PM". */
  time: string;
  location: string;
  host?: string;
  registrationUrl?: string;
}

export const events: readonly ClubEvent[] = [];
