import { SEATS_TOTAL } from "@/config";
import { cleanLine, cleanMultiline } from "@/lib/text";

export type FieldErrors = Record<string, string>;

const NAME_RE = /^[\p{L}\p{M}\s.'-]{2,80}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UNP_RE = /^\d{9}$/;
const IBAN_RE = /^BY[A-Z0-9]{26}$/;
const BIC_RE = /^[A-Z0-9]{8,11}$/;

export type GroupSlot = "morning" | "evening";

export type IndividualLead = {
  name: string;
  contact: string;
  email: string;
  process: string;
  group: GroupSlot | "";
  consent: boolean;
  utm: string;
  referrer: string;
};

export type LegalLead = {
  orgName: string;
  unp: string;
  legalAddress: string;
  iban: string;
  bank: string;
  bic: string;
  signatory: string;
  basis: string;
  contactName: string;
  email: string;
  phone: string;
  participants: number;
  participantNames: string;
  group: GroupSlot | "";
  consent: boolean;
  utm: string;
  referrer: string;
};

function telegramIsValid(value: string): boolean {
  const trimmed = value.trim();
  const withoutProtocol = trimmed.replace(/^https?:\/\//i, "");
  const username = withoutProtocol
    .replace(/^(?:t\.me|telegram\.me)\//i, "")
    .replace(/^@/, "")
    .replace(/\/$/, "");

  return /^[a-zA-Z][a-zA-Z0-9_]{3,31}$/.test(username);
}

export function phoneIsValid(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function contactIsValid(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (telegramIsValid(trimmed)) return true;
  return phoneIsValid(trimmed);
}

function asRecord(raw: unknown): Record<string, unknown> {
  if (!raw || typeof raw !== "object") return {};
  return raw as Record<string, unknown>;
}

function readConsent(value: unknown): boolean {
  return value === true;
}

function readGroup(value: unknown): GroupSlot | "" {
  return value === "morning" || value === "evening" ? value : "";
}

export function groupLabel(group: GroupSlot | ""): string {
  if (group === "morning") return "утро, 10:00–14:00";
  if (group === "evening") return "вечер, 15:00–19:00";
  return "не выбрана";
}

export function normalizeIndividual(raw: unknown): IndividualLead {
  const data = asRecord(raw);
  return {
    name: cleanLine(data.name, 120),
    contact: cleanLine(data.contact, 160),
    email: cleanLine(data.email, 200).toLowerCase(),
    process: cleanLine(data.process, 160),
    group: readGroup(data.group),
    consent: readConsent(data.consent),
    utm: cleanLine(data.utm, 300),
    referrer: cleanLine(data.referrer, 300),
  };
}

export function validateIndividual(input: IndividualLead): FieldErrors {
  const errors: FieldErrors = {};

  if (!input.name) errors.name = "Укажите имя";
  else if (!NAME_RE.test(input.name)) errors.name = "Имя может содержать только буквы, пробелы и дефис";

  if (!input.contact) errors.contact = "Укажите Telegram или телефон";
  else if (!contactIsValid(input.contact)) errors.contact = "Укажите никнейм Telegram или номер телефона";

  if (!input.email) errors.email = "Укажите email";
  else if (!EMAIL_RE.test(input.email)) errors.email = "Укажите корректный email";

  if (input.process.length < 2) errors.process = "Опишите задачу в одной строке";
  if (!input.group) errors.group = "Выберите утреннюю или вечернюю группу";

  if (!input.consent) errors.consent = "Нужно согласие на обработку персональных данных";

  return errors;
}

export function normalizeLegal(raw: unknown): LegalLead {
  const data = asRecord(raw);
  const participants = Number(data.participants);
  return {
    orgName: cleanLine(data.orgName, 300),
    unp: cleanLine(data.unp, 9),
    legalAddress: cleanLine(data.legalAddress, 400),
    iban: cleanLine(data.iban, 40).replace(/\s+/g, "").toUpperCase(),
    bank: cleanLine(data.bank, 200),
    bic: cleanLine(data.bic, 11).replace(/\s+/g, "").toUpperCase(),
    signatory: cleanLine(data.signatory, 200),
    basis: cleanLine(data.basis, 200),
    contactName: cleanLine(data.contactName, 200),
    email: cleanLine(data.email, 200).toLowerCase(),
    phone: cleanLine(data.phone, 160),
    participants: Number.isInteger(participants) ? participants : Number.NaN,
    participantNames: cleanMultiline(data.participantNames, 2000),
    group: readGroup(data.group),
    consent: readConsent(data.consent),
    utm: cleanLine(data.utm, 300),
    referrer: cleanLine(data.referrer, 300),
  };
}

export function validateLegal(input: LegalLead): FieldErrors {
  const errors: FieldErrors = {};

  if (input.orgName.length < 2) errors.orgName = "Укажите полное наименование организации";
  if (!UNP_RE.test(input.unp)) errors.unp = "УНП состоит из 9 цифр";
  if (input.legalAddress.length < 5) errors.legalAddress = "Укажите юридический адрес";
  if (!IBAN_RE.test(input.iban)) errors.iban = "IBAN: BY и ещё 26 символов, без пробелов";
  if (input.bank.length < 2) errors.bank = "Укажите банк";
  if (!BIC_RE.test(input.bic)) errors.bic = "Укажите БИК из 8–11 латинских букв и цифр";
  if (!input.signatory || !NAME_RE.test(input.signatory)) errors.signatory = "Укажите ФИО подписанта";
  if (input.basis.length < 2) errors.basis = "Укажите, на основании чего действует подписант";
  if (!input.contactName || !NAME_RE.test(input.contactName)) errors.contactName = "Укажите контактное лицо";
  if (!EMAIL_RE.test(input.email)) errors.email = "Укажите email для договора и счёта";
  if (!input.phone) errors.phone = "Укажите телефон или Telegram";
  else if (!contactIsValid(input.phone)) errors.phone = "Укажите телефон или никнейм Telegram";

  if (!input.group) errors.group = "Выберите утреннюю или вечернюю группу";

  if (!Number.isInteger(input.participants) || input.participants < 1 || input.participants > SEATS_TOTAL) {
    errors.participants = `Укажите число участников от 1 до ${SEATS_TOTAL}`;
  }

  if (!input.consent) errors.consent = "Нужно согласие на обработку персональных данных";

  return errors;
}

export type ConsultLead = {
  name: string;
  phone: string;
  email: string;
  consent: boolean;
  utm: string;
  referrer: string;
};

export function normalizeConsult(raw: unknown): ConsultLead {
  const data = asRecord(raw);
  return {
    name: cleanLine(data.name, 120),
    phone: cleanLine(data.phone, 40),
    email: cleanLine(data.email, 200).toLowerCase(),
    consent: readConsent(data.consent),
    utm: cleanLine(data.utm, 300),
    referrer: cleanLine(data.referrer, 300),
  };
}

export function validateConsult(input: ConsultLead): FieldErrors {
  const errors: FieldErrors = {};
  if (!input.name) errors.name = "Укажите имя";
  else if (!NAME_RE.test(input.name)) errors.name = "Имя может содержать только буквы, пробелы и дефис";
  if (!input.phone) errors.phone = "Укажите телефон";
  else if (!phoneIsValid(input.phone)) errors.phone = "Укажите номер телефона";
  if (!EMAIL_RE.test(input.email)) errors.email = "Укажите корректный email";
  if (!input.consent) errors.consent = "Нужно согласие на обработку персональных данных";
  return errors;
}

export function payproCustomer(input: IndividualLead): { first_name: string; email?: string; phone?: string } {
  const customer: { first_name: string; email?: string; phone?: string } = { first_name: input.name };
  if (input.email) customer.email = input.email;
  if (phoneIsValid(input.contact) && !telegramIsValid(input.contact)) customer.phone = input.contact.trim();
  return customer;
}

export function isHoneypotTripped(raw: unknown): boolean {
  const website = asRecord(raw).website;
  return typeof website === "string" && website.trim().length > 0;
}

export function attribution(input: { utm: string; referrer: string }): string {
  const parts = [
    input.utm ? `utm: ${input.utm}` : "",
    input.referrer ? `referrer: ${input.referrer}` : "",
  ].filter(Boolean);
  return parts.join("; ").slice(0, 500);
}
