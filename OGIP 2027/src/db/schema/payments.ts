import {
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { teams } from "./teams";
import { user } from "./user";

export const payments = pgTable("payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id")
    .notNull()
    .unique()
    .references(() => teams.id, { onDelete: "cascade" }),
  expectedAmount: integer("expected_amount").notNull(),
  paidAmount: integer("paid_amount").notNull(),
  currency: varchar("currency", { length: 8 }).notNull(),
  senderName: varchar("sender_name", { length: 120 }).notNull(),
  senderBank: varchar("sender_bank", { length: 80 }).notNull(),
  paidDate: varchar("paid_date", { length: 20 }).notNull(),
  proofFileUrl: text("proof_file_url").notNull(),
  proofStorageKey: text("proof_storage_key").notNull(),
  proofFileName: varchar("proof_file_name", { length: 255 }).notNull(),
  proofFileSize: integer("proof_file_size").notNull(),
  proofMimeType: varchar("proof_mime_type", { length: 80 }).notNull(),
  status: varchar("status", { length: 32 })
    .default("menunggu_verifikasi")
    .notNull(),
  adminNote: text("admin_note"),
  verifiedBy: text("verified_by").references(() => user.id, {
    onDelete: "set null",
  }),
  verifiedAt: timestamp("verified_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
