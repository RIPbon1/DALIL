import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { passportEntries, visitors } from "@/db/schema";
import { businesses, getBusiness } from "@/data/businesses";
import { destinations } from "@/data/destinations";

export const dynamic = "force-dynamic";

/**
 * Aggregates REAL rows recorded in this prototype's database.
 * Because every business in the prototype is a sample listing, none of these
 * numbers is a verified economic figure — the dashboard labels them as
 * "recorded in the prototype". Verified numbers stay at zero until real,
 * verified vendors are onboarded.
 */
export async function GET() {
  const rows = await db
    .select({
      kind: passportEntries.kind,
      ref: passportEntries.ref,
      n: sql<number>`count(*)::int`,
    })
    .from(passportEntries)
    .groupBy(passportEntries.kind, passportEntries.ref);

  const [{ n: visitorCount }] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(visitors);

  const repeat = await db.execute(
    sql`select count(*)::int as n from (
      select visitor_id from passport_entries
      group by visitor_id
      having count(distinct created_at::date) > 1
    ) t`,
  );
  const repeatVisitors = Number((repeat.rows[0] as { n: number } | undefined)?.n ?? 0);

  const byDest = new Map(
    destinations.map((d) => [d.slug, { slug: d.slug, visits: 0, checkins: 0 }]),
  );
  let checkins = 0;
  let verifiedCheckins = 0;
  let destinationMarks = 0;
  const discoveredBusinesses = new Set<string>();
  const exploredDestinations = new Set<string>();

  for (const r of rows) {
    if (r.kind === "destination") {
      destinationMarks += r.n;
      exploredDestinations.add(r.ref);
      const d = byDest.get(r.ref);
      if (d) d.visits += r.n;
    } else if (r.kind === "business") {
      const b = getBusiness(r.ref);
      if (!b) continue;
      checkins += r.n;
      discoveredBusinesses.add(b.id);
      if (b.verified) verifiedCheckins += r.n;
      const d = byDest.get(b.destination);
      if (d) d.checkins += r.n;
    }
  }

  return NextResponse.json({
    participatingSample: businesses.length,
    participatingVerified: businesses.filter((b) => b.verified).length,
    visitors: visitorCount,
    checkins,
    verifiedCheckins,
    destinationMarks,
    destinationsExplored: exploredDestinations.size,
    businessesDiscovered: discoveredBusinesses.size,
    repeatVisitors,
    byDestination: [...byDest.values()],
  });
}
