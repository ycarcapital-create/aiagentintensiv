"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { PAYMENT_URL, SEATS_TOTAL } from "@/config";
import { content } from "@/content";
import { primaryButtonWide, secondaryButtonWide } from "@/components/landing/classes";
import { Area, attributionPayload, Consent, Field, FormError, Honeypot } from "@/components/landing/Fields";
import { track } from "@/lib/analytics";
import { normalizeIndividual, normalizeLegal, validateIndividual, validateLegal } from "@/lib/leads";
import type { FieldErrors } from "@/lib/leads";

const personInitial = {
  name: "",
  contact: "",
  email: "",
  process: "",
  group: "",
  consent: false,
};

const legalInitial = {
  orgName: "",
  unp: "",
  legalAddress: "",
  iban: "",
  bank: "",
  bic: "",
  signatory: "",
  basis: "",
  contactName: "",
  email: "",
  phone: "",
  participants: "1",
  participantNames: "",
  group: "",
  consent: false,
};

export function RegisterForms() {
  const [legalOpen, setLegalOpen] = useState(false);
  const [legalDoneEmail, setLegalDoneEmail] = useState("");

  if (legalDoneEmail) {
    return (
      <div className="glow-border glass rounded-[28px] px-6 py-12 text-center sm:px-10">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M5 12.5 9.5 17 19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-2xl text-white">{content.register.legalSuccessTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-300">{content.register.legalSuccess(legalDoneEmail)}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <IndividualForm />
      <button
        type="button"
        className={secondaryButtonWide}
        aria-expanded={legalOpen}
        aria-controls="legal-payment"
        onClick={() => setLegalOpen((open) => !open)}
      >
        {content.register.legalToggle}
      </button>
      <p className="text-xs leading-5 text-slate-500">{content.register.legalHint}</p>
      {legalOpen ? <LegalForm onSuccess={setLegalDoneEmail} /> : null}
    </div>
  );
}

function GroupField({ name, value, error, onChange }: { name: string; value: string; error?: string; onChange: (value: string) => void }) {
  const fields = content.register.fields;
  const options = [
    { value: "morning", label: fields.groupMorning },
    { value: "evening", label: fields.groupEvening },
  ];

  return (
    <fieldset className="grid gap-2">
      <legend className="flex w-full items-center justify-between gap-3 text-sm text-slate-300">
        <span>{fields.group}</span>
        <span className="shrink-0 text-[11px] uppercase tracking-wider text-slate-500">{fields.required}</span>
      </legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-3 text-sm text-white ${value === option.value ? "border-cyan-300/50 bg-cyan-300/10" : "border-white/10 bg-white/5"}`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              required
              onChange={() => onChange(option.value)}
              className="accent-cyan-300"
            />
            {option.label}
          </label>
        ))}
      </div>
      {error ? <span className="text-xs text-red-300">{error}</span> : null}
    </fieldset>
  );
}

function IndividualForm() {
  const [values, setValues] = useState(personInitial);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");
  const fields = content.register.fields;

  function update<K extends keyof typeof personInitial>(key: K, value: (typeof personInitial)[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const payload = {
      ...values,
      ...attributionPayload(),
      website: honeypot,
    };
    const nextErrors = validateIndividual(normalizeIndividual(payload));
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Проверьте обязательные поля.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: FieldErrors; paymentUrl?: string }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) setErrors(data.errors);
        setStatus("error");
        setMessage(data?.message || content.register.errorGeneric);
        return;
      }

      track("lead_submit", { kind: "individual" });
      track("payment_redirect", { kind: "individual" });
      const paymentUrl = typeof data.paymentUrl === "string" && data.paymentUrl.startsWith("https://") ? data.paymentUrl : PAYMENT_URL;
      window.location.assign(paymentUrl);
    } catch {
      setStatus("error");
      setMessage(content.register.errorGeneric);
    }
  }

  return (
    <form method="post" action="/api/lead" onSubmit={onSubmit} className="glow-border glass rounded-[28px] p-5 sm:p-8" noValidate>
      <h3 className="font-display text-xl text-white">{content.register.personTitle}</h3>
      <div className="mt-5 grid gap-4">
        <Field label={fields.name} name="name" required autoComplete="name" value={values.name} error={errors.name} onChange={(value) => update("name", value)} />
        <Field label={fields.contact} name="contact" required autoComplete="tel" value={values.contact} error={errors.contact} onChange={(value) => update("contact", value)} placeholder="@username или +375" />
        <Field label={fields.email} name="email" type="email" required autoComplete="email" inputMode="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
        <Field label={fields.process} name="process" required value={values.process} error={errors.process} onChange={(value) => update("process", value)} placeholder="Например: заявки из Instagram в таблицу" />
        <GroupField name="group" value={values.group} error={errors.group} onChange={(value) => update("group", value)} />
        <Consent checked={values.consent} error={errors.consent} onChange={(value) => update("consent", value)} />
        <Honeypot value={honeypot} onChange={setHoneypot} />
      </div>
      <button type="submit" disabled={status === "submitting"} className={`${primaryButtonWide} mt-6`}>
        {status === "submitting" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900/20 border-t-slate-900" />
            {content.register.sending}
          </>
        ) : (
          content.register.pay
        )}
      </button>
      {status === "error" && message ? <FormError>{message}</FormError> : null}
    </form>
  );
}

function LegalForm({ onSuccess }: { onSuccess: (email: string) => void }) {
  const [values, setValues] = useState(legalInitial);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");
  const fields = content.register.fields;

  function update(key: keyof typeof legalInitial, value: string | boolean) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const payload = {
      ...values,
      participants: Number(values.participants),
      consent: values.consent,
      ...attributionPayload(),
      website: honeypot,
    };
    const normalized = normalizeLegal(payload);
    const nextErrors = validateLegal(normalized);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Проверьте обязательные поля.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/lead-legal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: FieldErrors }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.errors) setErrors(data.errors);
        setStatus("error");
        setMessage(data?.message || content.register.errorGeneric);
        return;
      }

      track("legal_lead_submit", { participants: normalized.participants });
      onSuccess(normalized.email);
    } catch {
      setStatus("error");
      setMessage(content.register.errorGeneric);
    }
  }

  return (
    <form id="legal-payment" method="post" action="/api/lead-legal" onSubmit={onSubmit} className="glow-border glass rounded-[28px] p-5 sm:p-8" noValidate>
      <h3 className="font-display text-xl text-white">{content.register.legalTitle}</h3>
      <div className="mt-5 grid gap-4">
        <Field label={fields.orgName} name="orgName" required autoComplete="organization" value={values.orgName} error={errors.orgName} onChange={(value) => update("orgName", value)} />
        <Field label={fields.unp} name="unp" required inputMode="numeric" value={values.unp} error={errors.unp} onChange={(value) => update("unp", value)} placeholder="9 цифр" />
        <Field label={fields.legalAddress} name="legalAddress" required value={values.legalAddress} error={errors.legalAddress} onChange={(value) => update("legalAddress", value)} />
        <Field label={fields.iban} name="iban" required value={values.iban} error={errors.iban} onChange={(value) => update("iban", value)} placeholder="BY00XXXX00000000000000000000" />
        <Field label={fields.bank} name="bank" required value={values.bank} error={errors.bank} onChange={(value) => update("bank", value)} />
        <Field label={fields.bic} name="bic" required value={values.bic} error={errors.bic} onChange={(value) => update("bic", value)} />
        <Field label={fields.signatory} name="signatory" required autoComplete="name" value={values.signatory} error={errors.signatory} onChange={(value) => update("signatory", value)} />
        <Field label={fields.basis} name="basis" required value={values.basis} error={errors.basis} onChange={(value) => update("basis", value)} placeholder="устав или доверенность" />
        <Field label={fields.contactName} name="contactName" required value={values.contactName} error={errors.contactName} onChange={(value) => update("contactName", value)} />
        <Field label={fields.invoiceEmail} name="invoiceEmail" type="email" required autoComplete="email" inputMode="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
        <Field label={fields.phone} name="phone" required autoComplete="tel" value={values.phone} error={errors.phone} onChange={(value) => update("phone", value)} />
        <Field
          label={fields.participants}
          name="participants"
          type="number"
          required
          min={1}
          max={SEATS_TOTAL}
          inputMode="numeric"
          value={values.participants}
          error={errors.participants}
          onChange={(value) => update("participants", value)}
        />
        <Area label={fields.participantNames} name="participantNames" value={values.participantNames} error={errors.participantNames} onChange={(value) => update("participantNames", value)} />
        <GroupField name="legal-group" value={values.group} error={errors.group} onChange={(value) => update("group", value)} />
        <Consent checked={values.consent} error={errors.consent} onChange={(value) => update("consent", value)} />
        <Honeypot value={honeypot} onChange={setHoneypot} />
      </div>
      <button type="submit" disabled={status === "submitting"} className={`${primaryButtonWide} mt-6`}>
        {status === "submitting" ? content.register.sending : content.register.legalSubmit}
      </button>
      {status === "error" && message ? <FormError>{message}</FormError> : null}
    </form>
  );
}
