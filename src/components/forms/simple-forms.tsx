"use client";

import { useState, type FormEvent } from "react";
import type { z } from "zod";
import { TextField, TextArea, SelectField, Honeypot, FormMessage } from "@/components/ui/fields";
import { Button } from "@/components/ui/ui";
import { useSubmit, firstErrors, type SubmitState } from "./use-submit";
import { bookSuggestionSchema, contactSchema, eventRegistrationSchema, partnershipSchema, type SubmissionKind } from "@/lib/validation";
import type { Messages } from "@/content/en";

type Forms = Messages["forms"];

/** Looks up a short error code ("email", "required"…) in the translated messages. */
const errorText = (forms: Forms, code: string | undefined) => (code ? (forms.errors[code] ?? forms.errors.invalid) : undefined);

function Feedback({ state, forms, success }: { state: SubmitState; forms: Forms; success: string }) {
  if (state.status === "done") return <FormMessage tone="success">{success}</FormMessage>;
  if (state.status !== "error") return null;
  const text =
    state.kind === "invalid" ? forms.general.fixFields : forms.general[state.kind];
  return <FormMessage tone="error">{text}</FormMessage>;
}

function useFormRunner<S extends z.ZodType>(kind: SubmissionKind, schema: S) {
  const { state, submit, reset } = useSubmit(kind);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  const run = async (event: FormEvent, values: unknown) => {
    event.preventDefault();
    const result = schema.safeParse(values);
    if (!result.success) {
      setClientErrors(firstErrors(result.error.issues));
      return false;
    }
    setClientErrors({});
    await submit(result.data as Record<string, unknown>);
    return true;
  };

  const errors = { ...(state.status === "error" ? state.fields : {}), ...clientErrors };
  return { state, errors, run, reset, sending: state.status === "sending" };
}

/* ------------------------------------------------------------------ */

export function ContactForm({ copy, forms }: { copy: Messages["contact"]; forms: Forms }) {
  const [v, setV] = useState({ name: "", email: "", message: "", website: "" });
  const set = (k: keyof typeof v) => (value: string) => setV((p) => ({ ...p, [k]: value }));
  const { state, errors, run, sending } = useFormRunner("contact", contactSchema);
  const done = state.status === "done";

  return (
    <form onSubmit={(e) => run(e, v)} noValidate className="relative space-y-4">
      <Honeypot value={v.website} onChange={set("website")} label={forms.honeypot} />
      <TextField name="name" label={copy.fields.name} value={v.name} onChange={set("name")} autoComplete="name" error={errorText(forms, errors.name)} />
      <TextField name="email" type="email" label={copy.fields.email} value={v.email} onChange={set("email")} autoComplete="email" inputMode="email" dir="ltr" error={errorText(forms, errors.email)} />
      <TextArea name="message" label={copy.fields.message} value={v.message} onChange={set("message")} maxLength={2000} error={errorText(forms, errors.message)} />
      <Feedback state={state} forms={forms} success={copy.success} />
      {!done && (
        <Button type="submit" disabled={sending}>
          {sending ? forms.sending : copy.submit}
        </Button>
      )}
    </form>
  );
}

/* ------------------------------------------------------------------ */

export function BookSuggestionForm({ copy, forms }: { copy: Messages["bookshelf"]["suggest"]; forms: Forms }) {
  const [v, setV] = useState({ title: "", author: "", reason: "", name: "", email: "", website: "" });
  const set = (k: keyof typeof v) => (value: string) => setV((p) => ({ ...p, [k]: value }));
  const { state, errors, run, sending } = useFormRunner("book-suggestion", bookSuggestionSchema);
  const done = state.status === "done";

  return (
    <form onSubmit={(e) => run(e, v)} noValidate className="relative space-y-4">
      <Honeypot value={v.website} onChange={set("website")} label={forms.honeypot} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="title" label={copy.fields.title} value={v.title} onChange={set("title")} error={errorText(forms, errors.title)} />
        <TextField name="author" label={copy.fields.author} value={v.author} onChange={set("author")} optional={forms.optional} />
      </div>
      <TextArea name="reason" label={copy.fields.reason} value={v.reason} onChange={set("reason")} optional={forms.optional} maxLength={800} rows={3} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="name" label={copy.fields.name} value={v.name} onChange={set("name")} optional={forms.optional} autoComplete="name" />
        <TextField name="email" type="email" label={copy.fields.email} value={v.email} onChange={set("email")} optional={forms.optional} autoComplete="email" inputMode="email" dir="ltr" error={errorText(forms, errors.email)} />
      </div>
      <Feedback state={state} forms={forms} success={copy.success} />
      {!done && (
        <Button type="submit" disabled={sending}>
          {sending ? forms.sending : copy.submit}
        </Button>
      )}
    </form>
  );
}

/* ------------------------------------------------------------------ */

export function PartnershipForm({ copy, forms }: { copy: Messages["partnerships"]; forms: Forms }) {
  const [v, setV] = useState({ organisation: "", contactPerson: "", email: "", phone: "", location: "", type: "", capacity: "", details: "", website: "" });
  const set = (k: keyof typeof v) => (value: string) => setV((p) => ({ ...p, [k]: value }));
  const { state, errors, run, sending } = useFormRunner("partnership", partnershipSchema);
  const done = state.status === "done";

  return (
    <form onSubmit={(e) => run(e, v)} noValidate className="relative space-y-4">
      <Honeypot value={v.website} onChange={set("website")} label={forms.honeypot} />
      <TextField name="organisation" label={copy.fields.organisation} value={v.organisation} onChange={set("organisation")} autoComplete="organization" error={errorText(forms, errors.organisation)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="contactPerson" label={copy.fields.contactPerson} value={v.contactPerson} onChange={set("contactPerson")} autoComplete="name" error={errorText(forms, errors.contactPerson)} />
        <TextField name="location" label={copy.fields.location} value={v.location} onChange={set("location")} error={errorText(forms, errors.location)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="email" type="email" label={copy.fields.email} value={v.email} onChange={set("email")} autoComplete="email" inputMode="email" dir="ltr" error={errorText(forms, errors.email)} />
        <TextField name="phone" type="tel" label={copy.fields.phone} value={v.phone} onChange={set("phone")} optional={forms.optional} autoComplete="tel" inputMode="tel" dir="ltr" error={errorText(forms, errors.phone)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          name="type"
          label={copy.fields.type}
          value={v.type}
          onChange={set("type")}
          placeholder={copy.fields.typePlaceholder}
          options={Object.entries(copy.types).map(([value, label]) => ({ value, label }))}
          error={errorText(forms, errors.type)}
        />
        <TextField name="capacity" type="number" inputMode="numeric" label={copy.fields.capacity} value={v.capacity} onChange={set("capacity")} optional={forms.optional} error={errorText(forms, errors.capacity)} />
      </div>
      <TextArea name="details" label={copy.fields.details} value={v.details} onChange={set("details")} optional={forms.optional} maxLength={1500} />
      <Feedback state={state} forms={forms} success={copy.success} />
      {!done && (
        <Button type="submit" disabled={sending}>
          {sending ? forms.sending : copy.submit}
        </Button>
      )}
    </form>
  );
}

/* ------------------------------------------------------------------ */

export function EventRegisterForm({ eventId, copy, forms }: { eventId: string; copy: Messages["events"]; forms: Forms }) {
  const [v, setV] = useState({ fullName: "", email: "", whatsapp: "", website: "" });
  const set = (k: keyof typeof v) => (value: string) => setV((p) => ({ ...p, [k]: value }));
  const { state, errors, run, sending } = useFormRunner("event-registration", eventRegistrationSchema);
  const done = state.status === "done";

  return (
    <form onSubmit={(e) => run(e, { ...v, eventId })} noValidate className="relative mt-4 space-y-3">
      <Honeypot value={v.website} onChange={set("website")} label={forms.honeypot} />
      <TextField name="fullName" label={copy.registerFields.name} value={v.fullName} onChange={set("fullName")} autoComplete="name" error={errorText(forms, errors.fullName)} />
      <TextField name="email" type="email" label={copy.registerFields.email} value={v.email} onChange={set("email")} autoComplete="email" inputMode="email" dir="ltr" error={errorText(forms, errors.email)} />
      <TextField name="whatsapp" type="tel" label={copy.registerFields.whatsapp} value={v.whatsapp} onChange={set("whatsapp")} autoComplete="tel" inputMode="tel" dir="ltr" error={errorText(forms, errors.whatsapp)} />
      <Feedback state={state} forms={forms} success={copy.registerSuccess} />
      {!done && (
        <Button type="submit" disabled={sending}>
          {sending ? forms.sending : copy.registerHere}
        </Button>
      )}
    </form>
  );
}
