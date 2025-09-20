import { relations } from "drizzle-orm";
import {
  uuid,
  text,
  integer,
  pgTable,
  varchar,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

export const TaskTable = pgTable("task_table", {
  id: uuid().primaryKey().defaultRandom(),
  content: text().notNull(),
  isDeleted: boolean("is_deleted").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  userId: text("user_id").notNull(),
});

export const UserTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  salt: text("salt").notNull(),
});

export const UserRelations = relations(UserTable, ({ many }) => {
  return {
    sessions: many(SessionTable),
  };
});

export const SessionTable = pgTable("sessions", {
  sessionId: text("session_id").notNull(),
  userId: uuid("user_id").references(() => UserTable.id, {
    onDelete: "cascade",
  }),
});

export const SessionRelations = relations(SessionTable, ({ one }) => {
  return {
    user: one(UserTable, {
      fields: [SessionTable.userId],
      references: [UserTable.id],
    }),
  };
});
