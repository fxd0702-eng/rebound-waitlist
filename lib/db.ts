import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Connexion à Neon créée à la demande (au moment d'une requête),
// pas au build — comme ça l'app compile même sans DATABASE_URL.
export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL manquant. Copie .env.example en .env.local et remplis-le."
    );
  }
  return neon(url);
}

// La table se crée toute seule au premier appel (une seule fois par instance),
// pour que tu n'aies rien à faire côté SQL après avoir branché la base.
let schemaReady: Promise<void> | null = null;
function ensureSchema(sql: NeonQueryFunction<false, false>) {
  if (!schemaReady) {
    schemaReady = (async () => {
      await sql`
        create table if not exists waitlist (
          id          serial primary key,
          first_name  text        not null,
          email       text        not null unique,
          city        text,
          age         integer,
          source      text,
          created_at  timestamptz not null default now()
        )
      `;
      await sql`create index if not exists waitlist_created_at_idx on waitlist (created_at desc)`;
    })().catch((e) => {
      schemaReady = null; // on réessaiera au prochain appel
      throw e;
    });
  }
  return schemaReady;
}

// À utiliser dans les routes : garantit que la table existe avant la requête.
export async function getReadySql() {
  const sql = getSql();
  await ensureSchema(sql);
  return sql;
}
