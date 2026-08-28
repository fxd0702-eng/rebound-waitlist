import { NextResponse } from "next/server";
import { getReadySql } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/waitlist/export?key=TON_ADMIN_KEY  → télécharge le CSV
export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const sql = await getReadySql();
    const rows = await sql`
      select id, first_name, email, city, age, source, created_at
      from waitlist
      order by created_at desc
    `;

    const header = ["id", "first_name", "email", "city", "age", "source", "created_at"];
    const escape = (v: unknown) => {
      const s = v == null ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = [
      header.join(","),
      ...rows.map((r: any) => header.map((h) => escape(r[h])).join(",")),
    ].join("\n");

    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="rebound-waitlist-${new Date()
          .toISOString()
          .slice(0, 10)}.csv"`,
      },
    });
  } catch (err) {
    console.error("export error:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
