/**
 * What a typical meeting looks like. Day, time, duration and venue are not
 * final: leave them as `null` until they are confirmed and the site will say
 * so. Step wording lives in `src/content/en.ts` and `ar.ts`, keyed by `id`.
 */

import type { Localized } from "@/i18n/localize";

/** Each value is a plain string or `{ ar: "…", en: "…" }`. */
export const meetingDetails = {
  day: null as Localized | null,
  time: null as Localized | null,
  duration: null as Localized | null,
  venue: null as Localized | null,
};

export const meetingSteps = [
  { id: "arrival", minutes: null as number | null },
  { id: "intro", minutes: null as number | null },
  { id: "discussion", minutes: null as number | null },
  { id: "activity", minutes: null as number | null },
  { id: "social", minutes: null as number | null },
  { id: "next", minutes: null as number | null },
] as const;

export type MeetingStepId = (typeof meetingSteps)[number]["id"];
