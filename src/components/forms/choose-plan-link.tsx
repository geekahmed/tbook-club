"use client";

import type { ReactNode } from "react";
import { PLAN_EVENT } from "./join-flow";
import { buttonClass } from "@/components/ui/ui";
import type { PlanId } from "@/config/plans";

/** A link to #join that also tells the join form which plan was picked. */
export function ChoosePlanLink({ plan, tone = "secondary", children }: { plan: PlanId; tone?: "primary" | "secondary"; children: ReactNode }) {
  return (
    <a
      href="#join"
      className={buttonClass(tone, "w-full sm:w-auto")}
      onClick={() => window.dispatchEvent(new CustomEvent<PlanId>(PLAN_EVENT, { detail: plan }))}
    >
      {children}
    </a>
  );
}
