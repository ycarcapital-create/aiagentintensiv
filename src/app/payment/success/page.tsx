import type { Metadata } from "next";
import { content } from "@/content";
import { PaymentResult } from "../result";

export const metadata: Metadata = { title: `${content.payment.successTitle} | ASIMO` };

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const query = await searchParams;
  const token = typeof query.token === "string" ? query.token : "";
  return <PaymentResult expected="success" token={token} />;
}
