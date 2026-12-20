/**
 * What a typical meeting looks like. Day, time, duration and venue are not
 * final: leave them as `null` until they are confirmed and the site will say
 * so. Step wording lives in `src/content/en.ts`, keyed by `id`.
 */

export const meetingDetails = {
  day: null as string | null,
  time: null as string | null,
  duration: null as string | null,
  venue: null as string | null,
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
