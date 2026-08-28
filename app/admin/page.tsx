import { getReadySql } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: { key?: string };
}) {
  const key = searchParams.key ?? "";
  const authed = Boolean(process.env.ADMIN_KEY) && key === process.env.ADMIN_KEY;

  if (!authed) {
    return (
      <main style={{ maxWidth: 460, margin: "80px auto", padding: "0 24px" }}>
        <h1 style={{ fontFamily: "var(--font-display-stack)", fontSize: 30 }}>Admin · locked 🔒</h1>
        <p style={{ color: "var(--plum-soft)" }}>
          Ajoute ta clé dans l&apos;URL : <code>/admin?key=TON_ADMIN_KEY</code>
        </p>
      </main>
    );
  }

  let rows: any[] = [];
  let dbError: string | null = null;
  try {
    const sql = await getReadySql();
    rows = await sql`
      select id, first_name, email, city, age, source, created_at
      from waitlist
      order by created_at desc
    `;
  } catch (e: any) {
    dbError = e?.message ?? "Erreur base de données.";
  }

  return (
    <main style={{ maxWidth: 1000, margin: "48px auto", padding: "0 24px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ fontFamily: "var(--font-display-stack)", fontSize: 30 }}>
          Waitlist · <span style={{ color: "var(--coral)" }}>{rows.length}</span> inscrits
        </h1>
        <a className="btn" href={`/api/waitlist/export?key=${encodeURIComponent(key)}`}>
          ⬇ Exporter en CSV
        </a>
      </div>

      {dbError && (
        <p style={{ background: "var(--coral-wash)", color: "var(--coral-deep)", padding: 14, borderRadius: 12 }}>
          {dbError}
        </p>
      )}

      <div style={{ overflowX: "auto", marginTop: 20, border: "1px solid var(--line)", borderRadius: 14 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "var(--surface-2)", textAlign: "left" }}>
              <th style={th}>#</th>
              <th style={th}>Prénom</th>
              <th style={th}>Email</th>
              <th style={th}>Ville</th>
              <th style={th}>Âge</th>
              <th style={th}>Source</th>
              <th style={th}>Inscrit le</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} style={{ borderTop: "1px solid var(--line)" }}>
                <td style={td}>{r.id}</td>
                <td style={td}>{r.first_name}</td>
                <td style={td}>{r.email}</td>
                <td style={td}>{r.city ?? "—"}</td>
                <td style={td}>{r.age ?? "—"}</td>
                <td style={td}>{r.source ?? "—"}</td>
                <td style={td}>{new Date(r.created_at).toLocaleString("fr-CA")}</td>
              </tr>
            ))}
            {rows.length === 0 && !dbError && (
              <tr><td style={td} colSpan={7}>Aucune inscription pour l&apos;instant.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

const th: React.CSSProperties = { padding: "12px 14px", fontWeight: 700, color: "var(--plum-soft)", whiteSpace: "nowrap" };
const td: React.CSSProperties = { padding: "10px 14px", color: "var(--plum)" };
