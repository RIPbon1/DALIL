import { NextResponse } from "next/server";
import { db } from "@/db";
import { passportEntries } from "@/db/schema";
import { getBusinessByCode } from "@/data/businesses";
import { POINTS } from "@/data/logic";
import { GUEST_RE, ensureVisitor, loadEntries } from "@/lib/server/passport-db";

export const dynamic = "force-dynamic";

/**
 * QR check-in. The visitor scans the vendor's single printed QR code, which
 * opens /checkin/<code>. Confirming posts the unique vendor code here.
 * Vendors need no account, phone or app.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as {
    guest?: string;
    code?: string;
  } | null;
  if (!body?.guest || !GUEST_RE.test(body.guest) || !body.code) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const business = getBusinessByCode(body.code);
  if (!business) {
    return NextResponse.json({ ok: false, error: "unknown" }, { status: 404 });
  }

  await ensureVisitor(body.guest);
  const inserted = await db
    .insert(passportEntries)
    .values({
      visitorId: body.guest,
      kind: "business",
      ref: business.id,
      points: POINTS.business,
      via: "qr",
    })
    .onConflictDoNothing()
    .returning({ id: passportEntries.id });
  const already = inserted.length === 0;

  const destInserted = await db
    .insert(passportEntries)
    .values({
      visitorId: body.guest,
      kind: "destination",
      ref: business.destination,
      points: POINTS.destination,
      via: "qr",
    })
    .onConflictDoNothing()
    .returning({ id: passportEntries.id });

  const awarded =
    (already ? 0 : POINTS.business) + (destInserted.length ? POINTS.destination : 0);

  return NextResponse.json({
    ok: true,
    businessId: business.id,
    destination: business.destination,
    already,
    awarded,
    entries: await loadEntries(body.guest),
  });
}
