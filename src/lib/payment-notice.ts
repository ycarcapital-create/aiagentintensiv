import { ensureLeadTables } from "@/db/ensure";
import { getDb } from "@/db";
import { paymentEvents } from "@/db/schema";
import { sendTelegramHtml } from "@/lib/telegram";
import { escapeHtml } from "@/lib/text";

const TOKEN_RE = /^[a-f0-9]{32,128}$/;

type CheckoutView = {
  token?: string;
  status?: string;
  finished?: boolean;
  expired?: boolean;
  message?: string;
  order?: { tracking_id?: string | null };
  customer?: { first_name?: string | null; last_name?: string | null; email?: string | null; phone?: string | null } | null;
};

export type PaymentOutcome = "success" | "failed" | "pending";

function outcomeOf(checkout: CheckoutView): PaymentOutcome {
  if (!checkout.finished && !checkout.expired) return "pending";
  if (checkout.status === "successful") return "success";
  return "failed";
}

function customerLine(checkout: CheckoutView): string[] {
  const customer = checkout.customer;
  const name = [customer?.first_name, customer?.last_name].filter(Boolean).join(" ");
  return [
    `Имя: ${escapeHtml(name || "не передано")}`,
    `Email: ${escapeHtml(customer?.email || "не передан")}`,
    `Телефон: ${escapeHtml(customer?.phone || "не передан")}`,
    `Заявка: ${escapeHtml(checkout.order?.tracking_id || "не указана")}`,
  ];
}

export function messageForCheckout(checkout: CheckoutView, outcome: PaymentOutcome): string {
  const title = outcome === "success" ? "✅ <b>Оплата интенсива прошла</b>" : "❌ <b>Оплата интенсива не прошла</b>";
  return [
    "Интенсив «Вайбкодим вашего AI-агента»",
    title,
    "",
    ...customerLine(checkout),
    `Статус PayPro: ${escapeHtml(checkout.status || "неизвестен")}`,
    checkout.message ? `Сообщение: ${escapeHtml(checkout.message)}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function claimEvent(eventKey: string, status: string): Promise<boolean> {
  await ensureLeadTables();
  const inserted = await getDb()
    .insert(paymentEvents)
    .values({ eventKey, status })
    .onConflictDoNothing({ target: paymentEvents.eventKey })
    .returning({ id: paymentEvents.id });
  return inserted.length > 0;
}

export async function notifyCheckout(checkout: CheckoutView): Promise<PaymentOutcome> {
  const outcome = outcomeOf(checkout);
  const token = checkout.token;
  if (outcome === "pending" || !token || !TOKEN_RE.test(token)) return outcome;

  try {
    const fresh = await claimEvent(`${token}:${outcome}`, outcome);
    if (!fresh) return outcome;
    const sent = await sendTelegramHtml(messageForCheckout(checkout, outcome));
    if (!sent.ok) console.error("Payment saved, Telegram notification was not delivered");
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error("Failed to record payment notice", message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted]"));
  }
  return outcome;
}

export async function notifyCheckoutToken(token: string): Promise<PaymentOutcome | "invalid"> {
  if (!TOKEN_RE.test(token)) return "invalid";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch(`https://checkout.paypro.by/ctp/api/checkouts/${token}`, {
      headers: { Accept: "application/json", "X-API-Version": "2" },
      signal: controller.signal,
    });
    if (!response.ok) return "invalid";
    const payload = (await response.json().catch(() => null)) as { checkout?: CheckoutView } | null;
    if (!payload?.checkout) return "invalid";
    return notifyCheckout({ ...payload.checkout, token });
  } catch {
    return "pending";
  } finally {
    clearTimeout(timeout);
  }
}

export function checkoutFromWebhook(raw: unknown): CheckoutView | null {
  if (!raw || typeof raw !== "object") return null;
  const body = raw as { checkout?: CheckoutView; transaction?: { uid?: string; status?: string; message?: string; customer?: CheckoutView["customer"] } };
  if (body.checkout?.token) return body.checkout;
  const transaction = body.transaction;
  if (!transaction?.uid || !transaction.status) return null;
  const settled = transaction.status === "successful" || transaction.status === "failed" || transaction.status === "error" || transaction.status === "expired";
  return {
    token: transaction.uid.replace(/-/g, "").toLowerCase(),
    status: transaction.status,
    finished: settled,
    expired: transaction.status === "expired",
    message: transaction.message,
    customer: transaction.customer,
  };
}
