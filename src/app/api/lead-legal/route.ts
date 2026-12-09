import { PRICE_BYN } from "@/config";
import { ensureLeadTables } from "@/db/ensure";
import { getDb } from "@/db";
import { legalLeads } from "@/db/schema";
import { sendContractAndInvoice } from "@/lib/contract";
import { attribution, isHoneypotTripped, normalizeLegal, validateLegal } from "@/lib/leads";
import { allowRequest, getClientKey } from "@/lib/rate-limit";
import { legalMessage, sendTelegramHtml } from "@/lib/telegram";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function logSafe(error: unknown) {
  const message = error instanceof Error ? error.message : "unknown";
  console.error("Failed to persist legal lead", message.replace(/postgres(?:ql)?:\/\/\S+/gi, "[redacted]"));
}

export async function POST(request: Request) {
  if (!allowRequest("lead-legal", getClientKey(request))) {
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

  const input = normalizeLegal(raw);
  const errors = validateLegal(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Проверьте поля формы.", errors }, { status: 400 });
  }

  try {
    await ensureLeadTables();
    await getDb().insert(legalLeads).values({
      orgName: input.orgName,
      unp: input.unp,
      legalAddress: input.legalAddress,
      iban: input.iban,
      bank: input.bank,
      bic: input.bic,
      signatory: input.signatory,
      basis: input.basis,
      contactName: input.contactName,
      email: input.email,
      phone: input.phone,
      participants: input.participants,
      participantNames: input.participantNames || null,
      groupSlot: input.group || null,
      amountByn: input.participants * PRICE_BYN,
      consent: true,
      source: attribution(input) || null,
    });
  } catch (error) {
    logSafe(error);
    return NextResponse.json(
      { ok: false, message: "Не удалось сохранить заявку. Попробуйте ещё раз." },
      { status: 500 },
    );
  }

  try {
    await sendContractAndInvoice(input);
  } catch (error) {
    logSafe(error);
  }

  const telegram = await sendTelegramHtml(legalMessage(input));
  if (!telegram.ok) {
    console.error("Legal lead saved, Telegram notification was not delivered");
  }

  return NextResponse.json({ ok: true });
}
