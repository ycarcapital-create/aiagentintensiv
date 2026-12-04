import { ensureLeadTables } from "@/db/ensure";
import { getDb } from "@/db";
import { consultations } from "@/db/schema";
import { attribution, isHoneypotTripped, normalizeConsult, validateConsult } from "@/lib/leads";
import { allowRequest, getClientKey } from "@/lib/rate-limit";
import { consultMessage, sendTelegramHtml } from "@/lib/telegram";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!allowRequest("consult", getClientKey(request))) {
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

  if (isHoneypotTripped(raw)) return NextResponse.json({ ok: true });

  const input = normalizeConsult(raw);
  const errors = validateConsult(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Проверьте поля формы.", errors }, { status: 400 });
  }

  try {
    await ensureLeadTables();
    await getDb().insert(consultations).values({
      name: input.name,
      phone: input.phone,
      email: input.email,
      consent: true,
      source: attribution(input) || null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown";
    console.error("Failed to persist consultation", message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted]"));
    return NextResponse.json({ ok: false, message: "Не удалось отправить заявку. Попробуйте ещё раз." }, { status: 500 });
  }

  const telegram = await sendTelegramHtml(consultMessage(input));
  if (!telegram.ok) console.error("Consultation saved, Telegram notification was not delivered");
  return NextResponse.json({ ok: true });
}
