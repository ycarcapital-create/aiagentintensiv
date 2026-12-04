import { checkoutFromWebhook, notifyCheckout } from "@/lib/payment-notice";
import { payproAuthorized } from "@/lib/paypro";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!payproAuthorized(request)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const checkout = checkoutFromWebhook(raw);
  if (checkout) await notifyCheckout(checkout);
  return NextResponse.json({ ok: true });
}
