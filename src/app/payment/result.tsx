import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { content } from "@/content";
import { primaryButton, secondaryButton } from "@/components/landing/classes";
import { notifyCheckoutToken } from "@/lib/payment-notice";

export async function PaymentResult({
  expected,
  token,
}: {
  expected: "success" | "failed";
  token: string;
}) {
  const checked = token ? await notifyCheckoutToken(token) : null;
  const outcome = checked === "success" || checked === "failed" || checked === "pending" ? checked : expected;
  const copy =
    outcome === "success"
      ? { title: content.payment.successTitle, text: content.payment.successText }
      : outcome === "pending"
        ? { title: content.payment.pendingTitle, text: content.payment.pendingText }
        : { title: content.payment.failTitle, text: content.payment.failText };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <div className="glass rounded-[28px] px-6 py-10 sm:px-10">
          <h1 className="font-display text-3xl text-white">{copy.title}</h1>
          <p className="mt-4 text-sm leading-6 text-slate-300">{copy.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/#register" className={primaryButton}>
              {outcome === "failed" ? content.payment.retry : content.payment.home}
            </Link>
            {outcome === "failed" ? (
              <Link href="/" className={secondaryButton}>
                {content.payment.home}
              </Link>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
