import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { passportEntries, visitors } from "@/db/schema";
import { getDestination } from "@/data/destinations";
import { POINTS, getExperience } from "@/data/logic";
import { GUEST_RE, ensureVisitor, loadEntries } from "@/lib/server/passport-db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const guest = new URL(req.url).searchParams.get("guest") ?? "";
  if (!GUEST_RE.test(guest)) {
    return NextResponse.json({ error: "invalid guest" }, { status: 400 });
  }
  await ensureVisitor(guest);
  return NextResponse.json({ entries: await loadEntries(guest) });
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    guest?: string;
    kind?: string;
    ref?: string;
    on?: boolean;
  } | null;
  if (!body || !body.guest || !GUEST_RE.test(body.guest) || !body.ref) {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }
  const { guest, kind, ref, on } = body;
  if (kind === "destination" && !getDestination(ref)) {
    return NextResponse.json({ error: "unknown destination" }, { status: 404 });
  }
  if (kind === "experience" && !getExperience(ref)) {
    return NextResponse.json({ error: "unknown experience" }, { status: 404 });
  }
  if (kind !== "destination" && kind !== "experience") {
    return NextResponse.json({ error: "invalid kind" }, { status: 400 });
  }

  await ensureVisitor(guest);
  if (on) {
    await db
      .insert(passportEntries)
      .values({ visitorId: guest, kind, ref, points: POINTS[kind], via: "manual" })
      .onConflictDoNothing();
  } else {
    await db
      .delete(passportEntries)
      .where(
        and(
          eq(passportEntries.visitorId, guest),
          eq(passportEntries.kind, kind),
          eq(passportEntries.ref, ref),
        ),
      );
  }
  return NextResponse.json({ entries: await loadEntries(guest) });
}

export async function DELETE(req: Request) {
  const guest = new URL(req.url).searchParams.get("guest") ?? "";
  if (!GUEST_RE.test(guest)) {
    return NextResponse.json({ error: "invalid guest" }, { status: 400 });
  }
  await db.delete(visitors).where(eq(visitors.id, guest));
  return NextResponse.json({ entries: [] });
}
