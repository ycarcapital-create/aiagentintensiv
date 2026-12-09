"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import { CONTACTS } from "@/config";
import { content } from "@/content";
import { primaryButtonWide, secondaryButtonWide } from "@/components/landing/classes";
import { attributionPayload, Consent, Field, FormError, Honeypot } from "@/components/landing/Fields";
import type { FieldErrors } from "@/lib/leads";

const telegramHref = `${CONTACTS.telegramUrl}?text=${encodeURIComponent("Здравствуйте! Хочу консультацию по интенсиву «Вайбкодим вашего AI-агента».")}`;

export function ConsultWidget() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(true);
  const [values, setValues] = useState({ name: "", phone: "", email: "", consent: false });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (window.localStorage.getItem("consult-hint") === "0") setHint(false);
  }, []);

  function hideHint() {
    setHint(false);
    window.localStorage.setItem("consult-hint", "0");
  }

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
    <div className="fixed bottom-[4.75rem] right-3 z-40 flex max-h-[calc(100dvh-8.5rem)] flex-col items-end sm:bottom-6">
      {open ? (
        <form
          method="post"
          action="/api/consult"
          onSubmit={onSubmit}
          onFocus={(event) => {
            if (event.target instanceof HTMLElement) event.target.scrollIntoView({ block: "nearest" });
          }}
          className="mb-3 min-h-0 w-[calc(100vw-1.5rem)] flex-1 overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#0c1218] p-4 shadow-2xl sm:w-[22rem]"
          noValidate
        >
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
      <div className={open ? "flex shrink-0 flex-col items-end" : "consult-float flex shrink-0 flex-col items-end"}>
        {open || !hint ? null : (
          <div className="relative mb-2 max-w-[12rem]">
            <button
              type="button"
              className="relative rounded-2xl bg-white px-3 py-2 pr-6 text-left text-[12px] font-semibold leading-tight text-slate-950 shadow-[0_10px_24px_rgba(0,0,0,0.28)]"
              onClick={() => setOpen(true)}
            >
              {content.consult.button}
              <span aria-hidden className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 bg-white" />
            </button>
            <button
              type="button"
              aria-label="Скрыть подсказку"
              className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-xs leading-none text-white shadow"
              onClick={hideHint}
            >
              ×
            </button>
          </div>
        )}
        <button
          type="button"
          className="relative h-[4.5rem] w-[4.5rem]"
          aria-label={content.consult.button}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <Image src="/images/xmas-bauble.png" alt="" width={72} height={72} className="h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]" />
          <WavingHand />
        </button>
      </div>
    </div>
  );
}

function WavingHand() {
  return (
    <svg viewBox="0 0 78 96" className="consult-wave pointer-events-none absolute bottom-1 right-0 h-11 w-9" aria-hidden>
      <g fill="#fff7e8" stroke="#c8922a" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="18" y="16" width="11" height="40" rx="5.5" />
        <rect x="31" y="8" width="11" height="48" rx="5.5" />
        <rect x="44" y="14" width="11" height="42" rx="5.5" />
        <rect x="56" y="24" width="10" height="32" rx="5" />
        <ellipse cx="14" cy="58" rx="9" ry="13" transform="rotate(-38 14 58)" />
        <path d="M16 50h46c3 0 6 4 6 10 0 16-8 28-24 30-16 2-28-8-30-22-1-8 1-14 2-18z" />
      </g>
    </svg>
  );
}
