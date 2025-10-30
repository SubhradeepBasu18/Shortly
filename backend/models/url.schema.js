import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const urlTable = pgTable("urls", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    originalURL: varchar({ length: 2048 }).notNull().unique(),
    shortURL: varchar({ length: 255 }).notNull().unique(),
    userId: integer().notNull(),
    clicks: integer().notNull().default(0),
});
