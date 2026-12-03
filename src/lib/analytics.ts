export type AnalyticsEvent =
  | "cta_click"
  | "lead_submit"
  | "legal_lead_submit"
  | "payment_redirect";

type Payload = Record<string, string | number | boolean>;

export function track(event: AnalyticsEvent, payload: Payload = {}): void {
  if (typeof window === "undefined") return;

  const detail = { event, ...payload, at: Date.now() };
  window.dispatchEvent(new CustomEvent("intensive:analytics", { detail }));

  const layer = (window as Window & { dataLayer?: unknown[] }).dataLayer;
  if (Array.isArray(layer)) layer.push(detail);
}
