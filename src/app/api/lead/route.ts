import { ensureLeadTables } from "@/db/ensure";
import { getDb } from "@/db";
import { leads } from "@/db/schema";
import { attribution, isHoneypotTripped, normalizeIndividual, validateIndividual } from "@/lib/leads";
import { allowRequest, getClientKey } from "@/lib/rate-limit";
import { createPaymentUrl, siteOrigin } from "@/lib/paypro";
import { individualMessage, sendTelegramHtml } from "@/lib/telegram";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function logSafe(error: unknown) {
  const message = error instanceof Error ? error.message : "unknown";
  console.error("Failed to persist individual lead", message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted]"));
}

export async function POST(request: Request) {
  if (!allowRequest("lead", getClientKey(request))) {
    return NextResponse.json(
      { ok: false, message: "Слишком много попыток. Подождите несколько минут и попробуйте ещё раз." },
      { status: 429 },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Не удалось прочитать данные формы." }, { status: 400 });
  }

  if (isHoneypotTripped(raw)) {
    return NextResponse.json({ ok: true });
  }

  const input = normalizeIndividual(raw);
  const errors = validateIndividual(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Проверьте поля формы.", errors }, { status: 400 });
  }

  try {
    await ensureLeadTables();
    const inserted = await getDb()
      .insert(leads)
      .values({
        name: input.name,
        contact: input.contact,
        email: input.email || null,
        process: input.process || null,
        groupSlot: input.group || null,
        consent: true,
        source: attribution(input) || null,
      })
      .returning({ id: leads.id });
    const leadId = inserted[0]?.id;
    if (!leadId) throw new Error("lead id missing");

    const telegram = await sendTelegramHtml(individualMessage(input));
    if (!telegram.ok) {
      console.error("Individual lead saved, Telegram notification was not delivered");
    }

    const paymentUrl = await createPaymentUrl(input, leadId, siteOrigin(request));
    return NextResponse.json({ ok: true, paymentUrl });
  } catch (error) {
    logSafe(error);
    return NextResponse.json(
      { ok: false, message: "Не удалось сохранить заявку. Попробуйте ещё раз." },
      { status: 500 },
    );
  }
}
