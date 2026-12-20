"use client";

import { useCallback, useState } from "react";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import type { SubmissionKind } from "@/lib/validation";
import type { PaymentStatus, RegistrationStatus } from "@/lib/status";

/**
 * The website is static, so forms talk to a backend you host elsewhere.
 * This file is the one place that knows how.
 *
 * Request  : POST <NEXT_PUBLIC_SUBMISSIONS_URL>   Content-Type: application/json
 *            { "kind": "registration" | ..., "submittedAt": ISO date, "data": { ... } }
 * Response : 2xx with JSON. All fields optional:
 *            { reference, registrationStatus, paymentStatus, checkoutUrl }
 *            422 with { fields: { fieldName: "code" } } for a rejected field.
 *
 * Nothing is ever reported as done unless the backend answered with 2xx.
 */

export type SubmitState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "error"; kind: "unavailable" | "rateLimited" | "network" | "server" | "invalid"; fields: Record<string, string> }
  | { status: "done"; result: SubmissionResult };

export interface SubmissionResult {
  reference: string | null;
  registrationStatus: RegistrationStatus;
  paymentStatus: PaymentStatus;
  /** Only ever an https:// address returned by your backend. */
  checkoutUrl: string | null;
}

const responseSchema = z.object({
  reference: z.string().trim().max(60).optional().catch(undefined),
  registrationStatus: z.enum(["interest_received", "pending_payment", "confirmed"]).optional().catch(undefined),
  paymentStatus: z.enum(["not_started", "pending", "paid", "failed"]).optional().catch(undefined),
  checkoutUrl: z
    .string()
    .max(2000)
    .refine((value) => {
      try {
        return new URL(value).protocol === "https:";
      } catch {
        return false;
      }
    })
    .nullish()
    .catch(undefined),
});

/** http is allowed only for a backend running on your own machine while developing. */
function endpoint(): URL | null {
  const raw = siteConfig.submissionsUrl;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol === "https:" || (local && url.protocol === "http:")) return url;
  } catch {
    // fall through
  }
  return null;
}

export function useSubmit(kind: SubmissionKind) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const submit = useCallback(
    async (payload: Record<string, unknown>) => {
      // Bots tend to fill the hidden "website" field. Say thanks, send nothing.
      if (typeof payload.website === "string" && payload.website !== "") {
        setState({ status: "done", result: { reference: null, registrationStatus: "interest_received", paymentStatus: "not_started", checkoutUrl: null } });
        return;
      }
      const { website: _honeypot, ...data } = payload;
      void _honeypot;

      const url = endpoint();
      if (!url) return setState({ status: "error", kind: "unavailable", fields: {} });

      setState({ status: "sending" });
      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), data }),
          credentials: "omit",
          redirect: "error",
          referrerPolicy: "no-referrer",
          signal: AbortSignal.timeout(15000),
        });
        const body: unknown = await response.json().catch(() => ({}));

        if (response.ok) {
          const parsed = responseSchema.parse(body && typeof body === "object" ? body : {});
          return setState({
            status: "done",
            result: {
              reference: parsed.reference || null,
              registrationStatus: parsed.registrationStatus ?? "interest_received",
              paymentStatus: parsed.paymentStatus ?? "not_started",
              checkoutUrl: parsed.checkoutUrl ?? null,
            },
          });
        }
        if (response.status === 429) return setState({ status: "error", kind: "rateLimited", fields: {} });
        if (response.status === 422) {
          const fields = (body as { fields?: unknown } | null)?.fields;
          const safe: Record<string, string> = {};
          if (fields && typeof fields === "object") {
            for (const [key, value] of Object.entries(fields)) if (typeof value === "string") safe[key] = value;
          }
          return setState({ status: "error", kind: "invalid", fields: safe });
        }
        setState({ status: "error", kind: "server", fields: {} });
      } catch {
        setState({ status: "error", kind: "network", fields: {} });
      }
    },
    [kind],
  );

  const reset = useCallback(() => setState({ status: "idle" }), []);
  return { state, submit, reset };
}

/** Quick client-side check, so people get feedback without waiting for the server. */
export function firstErrors(issues: { path: PropertyKey[]; message: string }[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
