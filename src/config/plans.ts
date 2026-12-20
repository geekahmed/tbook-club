/**
 * Membership plans. Prices are in Egyptian pounds (whole numbers).
 * Wording for each plan lives in `src/content/en.ts`, keyed by `id`.
 * Savings are always calculated from the monthly price, never typed by hand.
 */

export const planIds = ["single", "monthly", "quarterly", "annual"] as const;
export type PlanId = (typeof planIds)[number];

export interface Plan {
  id: PlanId;
  /** Price in EGP. */
  price: number;
  /** Months covered. 0 means a single meeting. */
  months: number;
}

export const plans: readonly Plan[] = [
  { id: "single", price: 200, months: 0 },
  { id: "monthly", price: 800, months: 1 },
  { id: "quarterly", price: 2200, months: 3 },
  { id: "annual", price: 8000, months: 12 },
];

export const getPlan = (id: PlanId): Plan => {
  const plan = plans.find((p) => p.id === id);
  if (!plan) throw new Error(`Unknown plan: ${id}`);
  return plan;
};

const monthlyPrice = getPlan("monthly").price;

/** How much a plan saves compared with paying month by month. */
export function savingsVersusMonthly(plan: Plan): number {
  if (plan.months <= 1) return 0;
  return monthlyPrice * plan.months - plan.price;
}

/** Average monthly cost, rounded to the nearest pound. */
export function pricePerMonth(plan: Plan): number | null {
  if (plan.months < 1) return null;
  return Math.round(plan.price / plan.months);
}

/**
 * What is and is not covered by a membership.
 * "tbc" = still to be decided. Change to "included" or "separate" once final.
 */
export type InclusionStatus = "included" | "separate" | "tbc";

export const inclusions: readonly { id: "books" | "food" | "specialEvents" | "other"; status: InclusionStatus }[] = [
  { id: "books", status: "tbc" },
  { id: "food", status: "tbc" },
  { id: "specialEvents", status: "tbc" },
  { id: "other", status: "tbc" },
];
