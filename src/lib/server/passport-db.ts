import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { passportEntries, visitors } from "@/db/schema";
import type { Entry, EntryKind } from "@/data/logic";

export const GUEST_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export async function ensureVisitor(id: string) {
  await db
    .insert(visitors)
    .values({ id })
    .onConflictDoUpdate({ target: visitors.id, set: { lastSeenAt: new Date() } });
}

export async function loadEntries(id: string): Promise<Entry[]> {
  const rows = await db
    .select()
    .from(passportEntries)
    .where(eq(passportEntries.visitorId, id))
    .orderBy(asc(passportEntries.createdAt));
  return rows.map((r) => ({
    kind: r.kind as EntryKind,
    ref: r.ref,
    points: r.points,
    via: r.via,
    createdAt: r.createdAt.toISOString(),
  }));
}
