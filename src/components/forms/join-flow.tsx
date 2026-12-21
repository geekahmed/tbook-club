"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Button, buttonClass } from "@/components/ui/ui";
import { TextField, TextArea, SelectField, Honeypot, FormMessage } from "@/components/ui/fields";
import { useSubmit, firstErrors } from "./use-submit";
import { registrationSchema, interestKeys, heardFromKeys } from "@/lib/validation";
import { formatEgp } from "@/lib/format";
import { plans, savingsVersusMonthly, type PlanId } from "@/config/plans";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export const PLAN_EVENT = "tbc:choose-plan";

interface Props {
  copy: Messages["join"];
  forms: Messages["forms"];
  planCopy: Messages["membership"]["plans"];
  pricingConfirmed: boolean;
  paymentsEnabled: boolean;
  saveTemplate: string;
  whatsappHref: string | null;
  emailAddress: string | null;
  contactLabels: { whatsapp: string; email: string };
  locale: Locale;
}

const emptyValues = {
  fullName: "",
  email: "",
  whatsapp: "",
  profession: "",
  city: "",
  plan: "" as PlanId | "",
  interests: [] as string[],
  heardFrom: "",
  message: "",
  acceptTerms: false,
  website: "",
};

type Step = 0 | 1 | 2;

export function JoinFlow({ copy, forms, planCopy, pricingConfirmed, paymentsEnabled, saveTemplate, whatsappHref, emailAddress, contactLabels, locale }: Props) {
  const [step, setStep] = useState<Step>(0);
  const [v, setV] = useState(emptyValues);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const { state, submit, reset } = useSubmit("registration");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Let the "Choose this" buttons in the membership section preselect a plan.
  useEffect(() => {
    const onChoose = (e: Event) => {
      const id = (e as CustomEvent<PlanId>).detail;
      if (plans.some((p) => p.id === id)) {
        setV((p) => ({ ...p, plan: id }));
        setStep((s) => (s === 0 ? 0 : s));
      }
    };
    window.addEventListener(PLAN_EVENT, onChoose);
    return () => window.removeEventListener(PLAN_EVENT, onChoose);
  }, []);

  // Move focus to the step heading when the step changes, for keyboard and screen reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, state.status]);

  const set = <K extends keyof typeof emptyValues>(key: K, value: (typeof emptyValues)[K]) => setV((p) => ({ ...p, [key]: value }));
  const serverErrors = state.status === "error" ? state.fields : {};
  const errors = { ...serverErrors, ...clientErrors };
  const err = (key: string) => {
    const code = errors[key];
    return code ? (forms.errors[code] ?? forms.errors.invalid) : undefined;
  };

  const selectedPlan = plans.find((p) => p.id === v.plan) ?? null;
  const planName = (id: string) => planCopy[id as PlanId]?.name ?? id;

  const validate = (keys: string[]) => {
    const result = registrationSchema.safeParse(v);
    const all = result.success ? {} : firstErrors(result.error.issues);
    const picked = Object.fromEntries(Object.entries(all).filter(([k]) => keys.includes(k)));
    setClientErrors(picked);
    return Object.keys(picked).length === 0;
  };

  const goDetails = () => {
    if (validate(["plan"])) setStep(1);
  };
  const goReview = () => {
    if (validate(["fullName", "email", "whatsapp", "profession", "city", "heardFrom", "message"])) setStep(2);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = registrationSchema.safeParse(v);
    if (!result.success) {
      const all = firstErrors(result.error.issues);
      setClientErrors(all);
      // Stay on the review step if only the terms box is missing, so its error is visible.
      if (all.plan) setStep(0);
      else if (Object.keys(all).some((k) => k !== "acceptTerms")) setStep(1);
      return;
    }
    setClientErrors({});
    await submit(result.data as Record<string, unknown>);
  };

  /* ---------- Finished: show what actually happened ---------- */
  if (state.status === "done") {
    const data = state.result;
    const registrationStatus = data.registrationStatus;
    const paymentStatus = data.paymentStatus;
    return (
      <div className="rounded-sm border-2 border-forest bg-paper p-6 sm:p-8">
        <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl font-semibold text-forest focus:outline-none">
          {copy.result.title}
        </h3>
        <p className="mt-2 text-muted">{copy.result.body}</p>

        <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-3">
          {data.reference && (
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{copy.result.reference}</dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-forest" dir="ltr">
                {data.reference}
              </dd>
              <dd className="text-sm text-muted">{copy.result.referenceHint}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{copy.result.registration}</dt>
            <dd className="mt-1 text-lg font-semibold text-forest">{copy.result.registrationStatus[registrationStatus]}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{copy.result.payment}</dt>
            <dd className="mt-1 text-lg font-semibold text-forest">{copy.result.paymentStatus[paymentStatus]}</dd>
          </div>
        </dl>

        <h4 className="mt-8 font-serif text-xl font-semibold text-forest">{copy.result.nextTitle}</h4>
        <ol className="mt-3 list-decimal space-y-2 ps-5 marker:font-semibold marker:text-terracotta">
          {copy.result.next.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {data.checkoutUrl && (
            <a href={data.checkoutUrl} className={buttonClass("primary")} rel="noopener noreferrer">
              {copy.result.continuePay}
            </a>
          )}
          <Button
            tone="ghost"
            onClick={() => {
              setV(emptyValues);
              setStep(0);
              reset();
            }}
          >
            {copy.result.again}
          </Button>
        </div>
      </div>
    );
  }

  const sending = state.status === "sending";
  const total = copy.steps.length;

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-sm border-2 border-forest bg-paper p-5 sm:p-8">
      <Honeypot value={v.website} onChange={(x) => set("website", x)} label={forms.honeypot} />

      {/* progress */}
      <ol className="mb-6 flex flex-wrap gap-x-6 gap-y-1 text-sm" aria-label={copy.stepLabel.replace("{current}", String(step + 1)).replace("{total}", String(total))}>
        {copy.steps.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className={i === step ? "font-bold text-forest" : "text-muted"}>
            <span className={`me-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 text-xs ${i <= step ? "border-forest bg-forest text-paper" : "border-line"}`}>{i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      {state.status === "error" && state.kind !== "invalid" && (
        <div className="mb-5">
          <FormMessage tone="error">
            {state.kind === "unavailable" ? (
              <>
                {copy.errors.unavailable}
                {(whatsappHref || emailAddress) && (
                  <span className="mt-2 flex flex-wrap gap-x-5">
                    {whatsappHref && (
                      <a className="font-semibold underline underline-offset-4" href={whatsappHref}>
                        {contactLabels.whatsapp}
                      </a>
                    )}
                    {emailAddress && (
                      <a className="font-semibold underline underline-offset-4" href={`mailto:${emailAddress}`}>
                        {contactLabels.email}
                      </a>
                    )}
                  </span>
                )}
              </>
            ) : (
              copy.errors[state.kind]
            )}
          </FormMessage>
        </div>
      )}

      {/* Step 1: choose a membership */}
      {step === 0 && (
        <fieldset>
          <legend className="font-serif text-2xl font-semibold text-forest">
            <span ref={headingRef} tabIndex={-1} className="focus:outline-none">
              {copy.stepPlan.title}
            </span>
          </legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {plans.map((plan) => {
              const checked = v.plan === plan.id;
              const savings = savingsVersusMonthly(plan);
              return (
                <label
                  key={plan.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border-2 p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${checked ? "border-forest bg-[#e9eedc]" : "border-line hover:border-sage"}`}
                >
                  <input
                    type="radio"
                    name="plan"
                    value={plan.id}
                    checked={checked}
                    onChange={() => set("plan", plan.id)}
                    className="mt-1.5 h-4 w-4 accent-[var(--color-forest)]"
                    aria-describedby={errors.plan ? "plan-error" : undefined}
                  />
                  <span>
                    <span className="block font-semibold text-forest">{planName(plan.id)}</span>
                    <span className="block text-[0.95rem]">
                      {formatEgp(plan.price, locale)} <span className="text-muted">{planCopy[plan.id].unit}</span>
                    </span>
                    {savings > 0 && <span className="block text-sm text-terracotta-deep">{saveTemplate.replace("{amount}", formatEgp(savings, locale))}</span>}
                  </span>
                </label>
              );
            })}
          </div>
          {err("plan") && (
            <p id="plan-error" className="mt-3 text-sm font-semibold text-terracotta-deep">
              {err("plan")}
            </p>
          )}
          <div className="mt-6">
            <Button onClick={goDetails}>{copy.stepPlan.next}</Button>
          </div>
        </fieldset>
      )}

      {/* Step 2: details */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl font-semibold text-forest focus:outline-none">
            {copy.stepDetails.title}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="fullName" label={copy.fields.fullName} value={v.fullName} onChange={(x) => set("fullName", x)} autoComplete="name" error={err("fullName")} />
            <TextField name="email" type="email" label={copy.fields.email} value={v.email} onChange={(x) => set("email", x)} autoComplete="email" inputMode="email" dir="ltr" error={err("email")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="whatsapp" type="tel" label={copy.fields.whatsapp} hint={copy.fields.whatsappHint} value={v.whatsapp} onChange={(x) => set("whatsapp", x)} autoComplete="tel" inputMode="tel" dir="ltr" error={err("whatsapp")} />
            <TextField name="profession" label={copy.fields.profession} value={v.profession} onChange={(x) => set("profession", x)} autoComplete="organization-title" error={err("profession")} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField name="city" label={copy.fields.city} value={v.city} onChange={(x) => set("city", x)} autoComplete="address-level2" error={err("city")} />
            <SelectField
              name="heardFrom"
              label={copy.fields.heardFrom}
              value={v.heardFrom}
              onChange={(x) => set("heardFrom", x)}
              placeholder={copy.fields.heardFromPlaceholder}
              options={heardFromKeys.map((k) => ({ value: k, label: copy.heardFromOptions[k] }))}
              error={err("heardFrom")}
            />
          </div>

          <fieldset>
            <legend className="text-[0.95rem] font-semibold text-forest">
              {copy.fields.interests} <span className="font-normal text-muted">({forms.optional})</span>
            </legend>
            <p className="text-sm text-muted">{copy.fields.interestsHint}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {interestKeys.map((k) => {
                const on = v.interests.includes(k);
                return (
                  <label
                    key={k}
                    className={`cursor-pointer rounded-full border-2 px-3.5 py-1.5 text-[0.93rem] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${on ? "border-forest bg-forest text-paper" : "border-line hover:border-sage"}`}
                  >
                    <input
                      type="checkbox"
                      className="visually-hidden"
                      checked={on}
                      onChange={() => set("interests", on ? v.interests.filter((i) => i !== k) : [...v.interests, k])}
                    />
                    {copy.interestOptions[k]}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <TextArea name="message" label={copy.fields.message} value={v.message} onChange={(x) => set("message", x)} optional={forms.optional} maxLength={1000} rows={3} />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button tone="secondary" onClick={() => setStep(0)}>
              {copy.stepDetails.back}
            </Button>
            <Button onClick={goReview}>{copy.stepDetails.next}</Button>
          </div>
        </div>
      )}

      {/* Step 3: review and send */}
      {step === 2 && selectedPlan && (
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="font-serif text-2xl font-semibold text-forest focus:outline-none">
            {copy.review.title}
          </h3>

          <dl className="mt-5 divide-y divide-line border-y border-line">
            <ReviewRow label={copy.review.membership} onEdit={() => setStep(0)} editLabel={copy.review.edit}>
              {planName(selectedPlan.id)}
            </ReviewRow>
            <ReviewRow label={copy.review.price}>
              <strong className="text-forest">{formatEgp(selectedPlan.price, locale)}</strong> <span className="text-muted">{planCopy[selectedPlan.id].unit}</span>
            </ReviewRow>
            <ReviewRow label={copy.review.details} onEdit={() => setStep(1)} editLabel={copy.review.edit}>
              <ul className="space-y-0.5">
                <li>{v.fullName}</li>
                <li><bdi dir="ltr">{v.email}</bdi></li>
                <li><bdi dir="ltr">{v.whatsapp}</bdi></li>
                <li>{v.profession}</li>
                <li>{v.city}</li>
                <li>{copy.heardFromOptions[v.heardFrom as keyof typeof copy.heardFromOptions]}</li>
                {v.interests.length > 0 && <li>{v.interests.map((k) => copy.interestOptions[k as keyof typeof copy.interestOptions]).join(", ")}</li>}
                {v.message && <li className="text-muted">“{v.message}”</li>}
              </ul>
            </ReviewRow>
          </dl>

          <div className="mt-5 rounded-md bg-sand/70 p-4 text-[0.97rem]">
            <p className="font-semibold text-forest">{copy.review.paymentTitle}</p>
            <p className="mt-1">{paymentsEnabled && pricingConfirmed ? copy.review.paymentOn : copy.review.paymentOff}</p>
          </div>

          <div className="mt-5">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={v.acceptTerms}
                onChange={(e) => {
                  set("acceptTerms", e.target.checked);
                  setClientErrors((prev) => ({ ...prev, acceptTerms: "" }));
                }}
                className="mt-1.5 h-4 w-4 accent-[var(--color-forest)]"
                aria-invalid={Boolean(err("acceptTerms"))}
                aria-describedby={err("acceptTerms") ? "terms-error" : undefined}
              />
              <span>
                {copy.fields.termsPrefix}{" "}
                <Link href={localePath(locale, "/terms/")} className="font-semibold text-forest underline underline-offset-4" target="_blank">
                  {copy.fields.termsLink}
                </Link>{" "}
                {copy.fields.termsAnd}{" "}
                <Link href={localePath(locale, "/privacy/")} className="font-semibold text-forest underline underline-offset-4" target="_blank">
                  {copy.fields.privacyLink}
                </Link>
                .
              </span>
            </label>
            {err("acceptTerms") && (
              <p id="terms-error" className="mt-1.5 text-sm font-semibold text-terracotta-deep">
                {err("acceptTerms")}
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button tone="secondary" onClick={() => setStep(1)}>
              {copy.stepDetails.back}
            </Button>
            <Button type="submit" disabled={sending}>
              {sending ? copy.review.sending : paymentsEnabled && pricingConfirmed ? copy.review.submitPay : copy.review.submitInterest}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}

function ReviewRow({ label, children, onEdit, editLabel }: { label: string; children: React.ReactNode; onEdit?: () => void; editLabel?: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr_auto] items-start gap-3 py-3 sm:grid-cols-[10rem_1fr_auto]">
      <dt className="text-sm font-semibold uppercase tracking-wide text-muted">{label}</dt>
      <dd>{children}</dd>
      <dd>
        {onEdit && (
          <button type="button" onClick={onEdit} className="text-sm font-semibold text-terracotta-deep underline underline-offset-4">
            {editLabel}
          </button>
        )}
      </dd>
    </div>
  );
}
