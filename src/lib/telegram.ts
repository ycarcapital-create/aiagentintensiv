import { PRICE_BYN } from "@/config";
import type { ConsultLead, IndividualLead, LegalLead } from "@/lib/leads";
import { attribution, groupLabel } from "@/lib/leads";
import { clip, escapeHtml } from "@/lib/text";

const TELEGRAM_LIMIT = 4096;

function minskNow(): string {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Minsk",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

function limit(text: string): string {
  if (text.length <= TELEGRAM_LIMIT) return text;
  return `${text.slice(0, TELEGRAM_LIMIT - 1)}…`;
}

function line(label: string, value: string): string {
  return `${label}: ${escapeHtml(value)}`;
}

export function individualMessage(input: IndividualLead): string {
  const text = [
    "Интенсив «Вайбкодим вашего AI-агента»",
    "🆕 <b>Интенсив «Вайбкодим вашего AI-агента»: новая заявка</b>",
    "",
    "Тип: физлицо",
    line("Имя", input.name),
    line("Контакт", input.contact),
    line("Email", input.email || "не указано"),
    line("Группа", groupLabel(input.group)),
    line("Задача", clip(input.process || "не указано", 900)),
    line("Источник", attribution(input) || "не указан"),
    line("Время", `${minskNow()} (Europe/Minsk)`),
    "Статус: отправлен на страницу оплаты",
  ].join("\n");

  return limit(text);
}

export function legalMessage(input: LegalLead): string {
  const amount = input.participants * PRICE_BYN;
  const text = [
    "Интенсив «Вайбкодим вашего AI-агента»",
    "🏢 <b>Интенсив «Вайбкодим вашего AI-агента»: заявка от юрлица</b>",
    "",
    line("Организация", input.orgName),
    line("УНП", input.unp),
    line("Адрес", input.legalAddress),
    line("IBAN", input.iban),
    line("Банк", input.bank),
    line("БИК", input.bic),
    line("Подписант и основание", `${input.signatory}, ${input.basis}`),
    line("Контактное лицо", input.contactName),
    line("Email", input.email),
    line("Телефон", input.phone),
    line("Группа", groupLabel(input.group)),
    line("Участников", String(input.participants)),
    line("Сумма", `${input.participants} × ${PRICE_BYN} = ${amount} BYN`),
    line("ФИО участников", clip(input.participantNames || "не указано", 900)),
    line("Источник", attribution(input) || "не указан"),
    line("Время", `${minskNow()} (Europe/Minsk)`),
    "Статус: ждёт договор и счёт",
  ].join("\n");

  return limit(text);
}

export function consultMessage(input: ConsultLead): string {
  const text = [
    "Интенсив «Вайбкодим вашего AI-агента»",
    "💬 <b>Запрос консультации</b>",
    "",
    line("Имя", input.name),
    line("Телефон", input.phone),
    line("Email", input.email),
    line("Источник", attribution(input) || "не указан"),
    line("Время", `${minskNow()} (Europe/Minsk)`),
  ].join("\n");
  return limit(text);
}

export async function sendTelegramHtml(text: string): Promise<{ ok: boolean }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID_INTENSIVE || process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn("Telegram is not configured: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID");
    return { ok: false };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error("Telegram notification failed", response.status);
      return { ok: false };
    }

    const payload = (await response.json().catch(() => null)) as { ok?: boolean } | null;
    if (!payload?.ok) {
      console.error("Telegram notification was rejected");
      return { ok: false };
    }

    return { ok: true };
  } catch {
    console.error("Telegram notification failed");
    return { ok: false };
  } finally {
    clearTimeout(timeout);
  }
}
