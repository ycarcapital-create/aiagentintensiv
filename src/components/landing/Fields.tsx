"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { content } from "@/content";

const inputClass =
  "w-full min-w-0 rounded-2xl border bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-slate-500";

export function Field({
  label,
  name,
  id,
  value,
  onChange,
  error,
  required = false,
  placeholder,
  autoComplete,
  inputMode,
  type = "text",
  min,
  max,
}: {
  label: string;
  name: string;
  id?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  type?: "text" | "email" | "number";
  min?: number;
  max?: number;
}) {
  const hint = required ? content.register.fields.required : content.register.fields.optional;
  const fieldId = id ?? name;
  return (
    <label className="grid gap-2 text-sm" htmlFor={fieldId}>
      <span className="flex items-center justify-between text-slate-300">
        {label}
        <span className="text-[11px] uppercase tracking-wider text-slate-500">{hint}</span>
      </span>
      <input
        id={fieldId}
        name={name}
        type={type}
        min={min}
        max={max}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} ${error ? "border-red-400/50" : "border-white/10"}`}
      />
      {error ? (
        <span id={`${fieldId}-error`} className="text-xs text-red-300">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function Area({
  label,
  name,
  value,
  onChange,
  error,
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const hint = required ? content.register.fields.required : content.register.fields.optional;
  return (
    <label className="grid gap-2 text-sm" htmlFor={name}>
      <span className="flex items-center justify-between text-slate-300">
        {label}
        <span className="text-[11px] uppercase tracking-wider text-slate-500">{hint}</span>
      </span>
      <textarea
        id={name}
        name={name}
        rows={4}
        value={value}
        required={required}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`min-h-[120px] resize-y ${inputClass} ${error ? "border-red-400/50" : "border-white/10"}`}
      />
      {error ? (
        <span id={`${name}-error`} className="text-xs text-red-300">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function Consent({
  checked,
  onChange,
  error,
  id = "consent",
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  id?: string;
}) {
  return (
    <div className="grid gap-2">
      <label className="flex items-start gap-3 text-sm text-slate-300" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          name="consent"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          required
          aria-invalid={Boolean(error)}
          className="mt-1 h-4 w-4 accent-cyan-300"
        />
        <span>
          {content.register.fields.consent}{" "}
          <Link href="/privacy" className="text-cyan-200 underline decoration-cyan-300/40 underline-offset-2">
            {content.register.fields.policy}
          </Link>
        </span>
      </label>
      {error ? <span className="text-xs text-red-300">{error}</span> : null}
    </div>
  );
}

export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden className="hidden">
      <input name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
      {children}
    </p>
  );
}

export function attributionPayload() {
  const params = new URLSearchParams(window.location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    .map((key) => {
      const value = params.get(key);
      return value ? `${key}=${value}` : "";
    })
    .filter(Boolean)
    .join("&");

  return {
    utm,
    referrer: document.referrer || "",
  };
}
