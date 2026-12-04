"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CONTACTS } from "@/config";
import { content } from "@/content";
import { primaryButtonWide, secondaryButtonWide } from "@/components/landing/classes";
import { attributionPayload, Consent, Field, FormError, Honeypot } from "@/components/landing/Fields";
import type { FieldErrors } from "@/lib/leads";

const telegramHref = `${CONTACTS.telegramUrl}?text=${encodeURIComponent("Здравствуйте! Хочу консультацию по интенсиву «AI-агент за 3 дня».")}`;

export function ConsultWidget() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ name: "", phone: "", email: "", consent: false });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  function update<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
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
    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, ...attributionPayload(), website: honeypot }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; errors?: FieldErrors } | null;
      if (!response.ok || !data?.ok) {
        if (data?.errors) setErrors(data.errors);
        setStatus("error");
        setMessage(data?.message || content.register.errorGeneric);
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage(content.register.errorGeneric);
    }
  }

  return (
    <div className="fixed bottom-[4.75rem] right-3 z-40 flex flex-col items-end sm:bottom-6">
      {open ? (
        <form method="post" action="/api/consult" onSubmit={onSubmit} className="mb-3 w-[calc(100vw-1.5rem)] rounded-3xl border border-white/10 bg-[#0c1218] p-4 shadow-2xl sm:w-[22rem]" noValidate>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg text-white">{content.consult.title}</h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">{content.consult.text}</p>
            </div>
            <button type="button" className="text-xs text-slate-400" onClick={() => setOpen(false)}>
              {content.consult.close}
            </button>
          </div>
          {status === "done" ? (
            <p className="mt-4 text-sm leading-6 text-slate-200">{content.consult.success}</p>
          ) : (
            <div className="mt-4 grid gap-3">
              <Field id="consult-name" label={content.register.fields.name} name="name" required autoComplete="name" value={values.name} error={errors.name} onChange={(value) => update("name", value)} />
              <Field id="consult-phone" label="Телефон" name="phone" required autoComplete="tel" inputMode="tel" value={values.phone} error={errors.phone} onChange={(value) => update("phone", value)} placeholder="+375" />
              <Field id="consult-email" label={content.register.fields.email} name="email" type="email" required autoComplete="email" inputMode="email" value={values.email} error={errors.email} onChange={(value) => update("email", value)} />
              <Consent id="consult-consent" checked={values.consent} error={errors.consent} onChange={(value) => update("consent", value)} />
              <Honeypot value={honeypot} onChange={setHoneypot} />
              <button type="submit" disabled={status === "submitting"} className={primaryButtonWide}>
                {status === "submitting" ? content.consult.sending : content.consult.submit}
              </button>
              {status === "error" && message ? <FormError>{message}</FormError> : null}
            </div>
          )}
          <a href={telegramHref} target="_blank" rel="noopener noreferrer" className={`${secondaryButtonWide} mt-3`}>
            {content.consult.telegram}
          </a>
        </form>
      ) : null}
      <button
        type="button"
        className={`${open ? "" : "consult-wave"} flex h-36 w-36 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-full bg-white px-1.5 text-center text-[11px] font-semibold leading-[1.15] text-slate-950 shadow-[0_12px_32px_rgba(0,0,0,0.35)]`}
        aria-label={content.consult.button}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden className="text-2xl leading-none">
          👋
        </span>
        <span>
          Хотите
          <br />
          проконсультироваться?
        </span>
      </button>
    </div>
  );
}
