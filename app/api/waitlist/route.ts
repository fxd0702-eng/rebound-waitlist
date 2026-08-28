import { NextResponse } from "next/server";
import { getReadySql } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/waitlist  → enregistre une inscription
export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const firstName = String(body.firstName ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const city = body.city ? String(body.city).trim() : null;
  const ageRaw = body.age != null && body.age !== "" ? parseInt(String(body.age), 10) : null;
  const age = Number.isFinite(ageRaw as number) ? (ageRaw as number) : null;
  const source = body.source ? String(body.source).trim().slice(0, 40) : null;

  // Validation simple
  if (firstName.length < 1 || firstName.length > 60) {
    return NextResponse.json({ error: "Ton prénom, s'il te plaît." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Cette adresse email n'a pas l'air valide." }, { status: 400 });
  }
  if (age != null && (age < 18 || age > 99)) {
    return NextResponse.json({ error: "Tu dois avoir 18 ans ou plus." }, { status: 400 });
  }

  try {
    const sql = await getReadySql();
    const rows = await sql`
      insert into waitlist (first_name, email, city, age, source)
      values (${firstName}, ${email}, ${city}, ${age}, ${source})
      on conflict (email) do nothing
      returning id
    `;

    const alreadyIn = rows.length === 0;
    return NextResponse.json({ ok: true, alreadyIn });
  } catch (err) {
    console.error("waitlist insert error:", err);
    return NextResponse.json(
      { error: "Oups, un souci de notre côté. Réessaie dans un instant." },
      { status: 500 }
    );
  }
}

// GET /api/waitlist  → nombre d'inscrits (pour la preuve sociale)
export async function GET() {
  try {
    const sql = await getReadySql();
    const rows = await sql`select count(*)::int as count from waitlist`;
    return NextResponse.json({ count: rows[0]?.count ?? 0 });
  } catch {
    return NextResponse.json({ count: null });
  }
}
