import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { user } from "./user";
import { competitions } from "./competitions";

export const teams = pgTable(
  "teams",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    leaderUserId: text("leader_user_id")
      .notNull()
      .unique()
      .references(() => user.id, { onDelete: "cascade" }),
    competitionId: uuid("competition_id")
      .notNull()
      .references(() => competitions.id, { onDelete: "restrict" }),
    teamName: varchar("team_name", { length: 120 }).default("").notNull(),
    institution: varchar("institution", { length: 160 }).default("").notNull(),
    category: varchar("category", { length: 20 }).default("national").notNull(),
    memberCount: integer("member_count").default(3).notNull(),
    currentStep: integer("current_step").default(2).notNull(),
    documentsStatus: varchar("documents_status", { length: 32 })
      .default("draft")
      .notNull(),
    documentsNote: text("documents_note"),
    paymentStatus: varchar("payment_status", { length: 32 })
      .default("draft")
      .notNull(),
    paymentNote: text("payment_note"),
    submittedAt: timestamp("submitted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("teams_competition_idx").on(table.competitionId),
    index("teams_status_idx").on(table.documentsStatus, table.paymentStatus),
  ],
);
