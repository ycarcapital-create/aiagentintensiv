import { PAYMENT_URL, PAYPRO_SHOP_ID, PRICE_BYN, SITE_URL } from "@/config";
import type { IndividualLead } from "@/lib/leads";
import { payproCustomer } from "@/lib/leads";

const CHECKOUT_URL = "https://checkout.paypro.by/ctp/api/checkouts";

export function siteOrigin(request: Request): string {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host || host.startsWith("localhost") || host.startsWith("127.0.0.1")) return SITE_URL;
  const proto = request.headers.get("x-forwarded-proto") || "https";
  return `${proto}://${host}`;
}

export function payproConfigured(): boolean {
  return Boolean(process.env.PAYPRO_SECRET);
}

/**
 * Создаёт отдельный счёт PayPro с данными покупателя и нашими страницами возврата.
 * Без PAYPRO_SECRET остаётся общая ссылка товара: она не принимает email, имя и телефон.
 */
export async function createPaymentUrl(input: IndividualLead, leadId: number, origin: string): Promise<string> {
  const secret = process.env.PAYPRO_SECRET;
  if (!secret) return PAYMENT_URL;

  const shopId = process.env.PAYPRO_SHOP_ID || PAYPRO_SHOP_ID;
  const customer = payproCustomer(input);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);

  try {
    const response = await fetch(CHECKOUT_URL, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}`,
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-Version": "2",
      },
      body: JSON.stringify({
        checkout: {
          transaction_type: "payment",
          attempts: 3,
          settings: {
            success_url: `${origin}/payment/success`,
            fail_url: `${origin}/payment/fail`,
            decline_url: `${origin}/payment/fail`,
            notification_url: `${origin}/api/payment-webhook`,
            language: "ru",
            customer_fields: { visible: ["first_name", "phone", "email"] },
          },
          order: {
            amount: PRICE_BYN * 100,
            currency: "BYN",
            description: "3-х дневный интенсив по созданию ИИ агентов для бизнеса",
            tracking_id: String(leadId),
          },
          customer,
        },
      }),
      signal: controller.signal,
    });

    const payload = (await response.json().catch(() => null)) as {
      checkout?: { token?: string; redirect_url?: string };
    } | null;
    const redirect = payload?.checkout?.redirect_url;
    const token = payload?.checkout?.token;
    if (!response.ok || (!redirect && !token)) {
      console.error("PayPro checkout was not created", response.status);
      return PAYMENT_URL;
    }
    return redirect || `https://checkout.paypro.by/widget/hpp.html?token=${token}`;
  } catch {
    console.error("PayPro checkout request failed");
    return PAYMENT_URL;
  } finally {
    clearTimeout(timeout);
  }
}

export function payproAuthorized(request: Request): boolean {
  const secret = process.env.PAYPRO_SECRET;
  if (!secret) return false;
  const shopId = process.env.PAYPRO_SHOP_ID || PAYPRO_SHOP_ID;
  const header = request.headers.get("authorization") || "";
  const expected = `Basic ${Buffer.from(`${shopId}:${secret}`).toString("base64")}`;
  if (header.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < header.length; i += 1) mismatch |= header.charCodeAt(i) ^ expected.charCodeAt(i);
  return mismatch === 0;
}
