import {
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { teamMembers } from "./team-members";

export const memberDocuments = pgTable(
  "member_documents",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    teamMemberId: uuid("team_member_id")
      .notNull()
      .references(() => teamMembers.id, { onDelete: "cascade" }),
    docType: varchar("doc_type", { length: 32 }).notNull(),
    fileUrl: text("file_url").notNull(),
    storageKey: text("storage_key").notNull(),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    fileSize: integer("file_size").notNull(),
    mimeType: varchar("mime_type", { length: 80 }).notNull(),
    status: varchar("status", { length: 32 }).default("draft").notNull(),
    adminNote: text("admin_note"),
    uploadedAt: timestamp("uploaded_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("member_docs_member_type_uidx").on(
      table.teamMemberId,
      table.docType,
    ),
  ],
);
