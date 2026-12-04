import type { LegalLead } from "@/lib/leads";

/**
 * TODO: сгенерировать договор и счёт и отправить их на email юрлица.
 * Сейчас хук намеренно пустой: письмо и документы не отправляются.
 */
export async function sendContractAndInvoice(_data: LegalLead): Promise<void> {}
