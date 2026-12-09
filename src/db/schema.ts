import { boolean, integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  contact: varchar("contact", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }),
  company: varchar("company", { length: 200 }),
  position: varchar("position", { length: 160 }),
  process: text("process"),
  groupSlot: varchar("group_slot", { length: 16 }),
  consent: boolean("consent").notNull(),
  source: varchar("source", { length: 500 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 40 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  consent: boolean("consent").notNull(),
  source: varchar("source", { length: 500 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const paymentEvents = pgTable("payment_events", {
  id: serial("id").primaryKey(),
  eventKey: varchar("event_key", { length: 180 }).notNull().unique(),
  status: varchar("status", { length: 40 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const legalLeads = pgTable("legal_leads", {
  id: serial("id").primaryKey(),
  orgName: varchar("org_name", { length: 300 }).notNull(),
  unp: varchar("unp", { length: 9 }).notNull(),
  legalAddress: text("legal_address").notNull(),
  iban: varchar("iban", { length: 34 }).notNull(),
  bank: varchar("bank", { length: 200 }).notNull(),
  bic: varchar("bic", { length: 11 }).notNull(),
  signatory: varchar("signatory", { length: 200 }).notNull(),
  basis: varchar("basis", { length: 200 }).notNull(),
  contactName: varchar("contact_name", { length: 200 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 160 }).notNull(),
  participants: integer("participants").notNull(),
  participantNames: text("participant_names"),
  groupSlot: varchar("group_slot", { length: 16 }),
  amountByn: integer("amount_byn").notNull(),
  consent: boolean("consent").notNull(),
  source: varchar("source", { length: 500 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
