"use client";

import { useId, type ReactNode } from "react";

/**
 * Accessible form fields. Each one has a real <label>, shows its error text
 * next to the input, and links the two with aria attributes.
 */

const inputBase =
  "block w-full rounded-md border-2 border-line bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-terracotta";

interface FieldShellProps {
  label: string;
  hint?: string;
  error?: string;
  optional?: string;
  children: (ids: { id: string; describedBy: string | undefined; invalid: boolean }) => ReactNode;
}

function FieldShell({ label, hint, error, optional, children }: FieldShellProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold text-forest">
        {label}
        {optional && <span className="ms-1.5 text-sm font-normal text-muted">({optional})</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-semibold text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "number";
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  hint?: string;
  error?: string;
  optional?: string;
  maxLength?: number;
  dir?: "ltr" | "rtl" | "auto";
}

export function TextField({ name, label, value, onChange, type = "text", hint, error, optional, dir, ...rest }: TextFieldProps) {
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional}>
      {({ id, describedBy, invalid }) => (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          required={!optional}
          dir={dir}
          className={inputBase}
          {...rest}
        />
      )}
    </FieldShell>
  );
}

export function TextArea({
  name,
  label,
  value,
  onChange,
  hint,
  error,
  optional,
  maxLength,
  rows = 4,
}: Omit<TextFieldProps, "type" | "autoComplete" | "inputMode" | "dir"> & { rows?: number }) {
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional}>
      {({ id, describedBy, invalid }) => (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          required={!optional}
          rows={rows}
          maxLength={maxLength}
          className={`${inputBase} resize-y`}
        />
      )}
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  hint,
  optional,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
  error?: string;
  hint?: string;
  optional?: string;
}) {
  return (
    <FieldShell label={label} hint={hint} error={error} optional={optional}>
      {({ id, describedBy, invalid }) => (
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          required={!optional}
          className={inputBase}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

/** Honeypot: invisible to people and screen readers, tempting to bots. */
export function Honeypot({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
      <label>
        {label}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function FormMessage({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-md border-2 px-4 py-3 text-[0.98rem] ${
        tone === "error" ? "border-terracotta bg-[#fbeadf] text-terracotta-deep" : "border-forest bg-[#e6eddc] text-forest"
      }`}
    >
      {children}
    </div>
  );
}
