import { sql } from "drizzle-orm";
import { getDb } from "@/db";

let ready: Promise<void> | null = null;

export function ensureLeadTables(): Promise<void> {
  if (!ready) {
    ready = createLeadTables().catch((error: unknown) => {
      ready = null;
      throw error;
    });
  }
  return ready;
}

async function createLeadTables(): Promise<void> {
  const db = getDb();

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS leads (
      id serial PRIMARY KEY,
      name varchar(120) NOT NULL,
      contact varchar(160) NOT NULL,
      email varchar(200),
      company varchar(200),
      position varchar(160),
      process text,
      consent boolean NOT NULL,
      source varchar(500),
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS consultations (
      id serial PRIMARY KEY,
      name varchar(120) NOT NULL,
      phone varchar(40) NOT NULL,
      email varchar(200) NOT NULL,
      consent boolean NOT NULL,
      source varchar(500),
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS payment_events (
      id serial PRIMARY KEY,
      event_key varchar(180) NOT NULL UNIQUE,
      status varchar(40) NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS legal_leads (
      id serial PRIMARY KEY,
      org_name varchar(300) NOT NULL,
      unp varchar(9) NOT NULL,
      legal_address text NOT NULL,
      iban varchar(34) NOT NULL,
      bank varchar(200) NOT NULL,
      bic varchar(11) NOT NULL,
      signatory varchar(200) NOT NULL,
      basis varchar(200) NOT NULL,
      contact_name varchar(200) NOT NULL,
      email varchar(200) NOT NULL,
      phone varchar(160) NOT NULL,
      participants integer NOT NULL,
      participant_names text,
      amount_byn integer NOT NULL,
      consent boolean NOT NULL,
      source varchar(500),
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await db.execute(sql`ALTER TABLE leads ADD COLUMN IF NOT EXISTS group_slot varchar(16)`);
  await db.execute(sql`ALTER TABLE legal_leads ADD COLUMN IF NOT EXISTS group_slot varchar(16)`);
}
