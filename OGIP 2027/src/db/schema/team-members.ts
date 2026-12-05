import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { teams } from "./teams";
import { user } from "./user";

export const teamMembers = pgTable(
  "team_members",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    teamId: uuid("team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "cascade" }),
    userId: text("user_id").references(() => user.id, {
      onDelete: "set null",
    }),
    position: integer("position").notNull(),
    isLeader: boolean("is_leader").default(false).notNull(),
    fullName: varchar("full_name", { length: 120 }).default("").notNull(),
    email: varchar("email", { length: 254 }).default("").notNull(),
    phone: varchar("phone", { length: 32 }).default("").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("team_members_team_pos_uidx").on(table.teamId, table.position),
  ],
);
