import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// TODO: принять webhook PayPro об успешной оплате по ссылке PAYMENT_URL.
// Пока обработчик ничего не сохраняет и не меняет статус заявки.
export async function POST() {
  console.info("Payment webhook received; handler is not implemented");
  return NextResponse.json({ ok: true });
}
