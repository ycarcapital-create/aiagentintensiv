/**
 * Публичные параметры интенсива. Секретов здесь нет:
 * токены и DATABASE_URL читаются только на сервере из окружения.
 */
export const PRICE_BYN = 495;

export const FULL_PRICE_BYN = 950;

export const OFFER_UNTIL = "2026-12-31";

export const EVENT_DAYS = ["2027-01-22", "2027-01-23", "2027-01-24"] as const;

export const HOURS_PER_DAY = 4;

export const CITY = "Минск";

export const SEATS_TOTAL = 10;

export const PAYMENT_URL =
  "https://checkout.paypro.by/v2/confirm_order/prd_0461542b77e6b088/228";

/** Shop id из ссылки PayPro. Секрет магазина только в PAYPRO_SECRET, не здесь. */
export const PAYPRO_SHOP_ID = "228";

export const SITE_URL = "https://aiagentintensiv.vercel.app";

export const ORGANIZER = {
  name: "ООО «АЙКАР ФАУНДЕР»",
  unp: "193798998",
  address: "РБ, 220035, г. Минск, ул. Панфилова, д. 3, пом. 288",
} as const;

export const CONTACTS = {
  email: "info@asimo.by",
  phone: "+375 33 696 89 93",
  phoneHref: "tel:+375336968993",
  telegram: "@aiasimo",
  telegramUrl: "https://t.me/aiasimo",
  siteUrl: "https://asimo.by",
} as const;
