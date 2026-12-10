import {
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/**
 * Guest-mode visitors. The id is a random UUID generated in the visitor's
 * browser (no account required). Swapping this for authenticated user ids
 * (e.g. Supabase Auth) only means changing where `visitor_id` comes from.
 */
export const visitors = pgTable("visitors", {
  id: text("id").primaryKey(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  lastSeenAt: timestamp("last_seen_at").defaultNow().notNull(),
});

/**
 * One row per passport entry.
 *  kind = "destination" | "business" | "experience"
 *  ref  = destination slug | business id | experience id
 *  via  = "manual" (marked visited) | "qr" (QR check-in)
 */
export const passportEntries = pgTable(
  "passport_entries",
  {
    id: serial("id").primaryKey(),
    visitorId: text("visitor_id")
      .notNull()
      .references(() => visitors.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(),
    ref: text("ref").notNull(),
    points: integer("points").notNull().default(0),
    via: text("via").notNull().default("manual"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [
    uniqueIndex("passport_unique_idx").on(t.visitorId, t.kind, t.ref),
    index("passport_visitor_idx").on(t.visitorId),
    index("passport_kind_idx").on(t.kind),
  ],
);
