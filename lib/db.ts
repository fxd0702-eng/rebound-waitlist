import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Retrouve la chaîne de connexion Postgres quel que soit le nom de la variable.
// L'intégration Neon de Vercel peut créer DATABASE_URL, POSTGRES_URL, ou une
// variante préfixée — on couvre tous les cas pour ne jamais dépendre du nom exact.
function resolveDatabaseUrl(): string | undefined {
  const preferred = [
    "DATABASE_URL",
    "POSTGRES_URL",
    "POSTGRES_PRISMA_URL",
    "DATABASE_URL_UNPOOLED",
    "POSTGRES_URL_NON_POOLING",
  ];
  for (const key of preferred) {
    if (process.env[key]) return process.env[key];
  }
  // Dernier recours : n'importe quelle variable dont la valeur ressemble à une
  // URL Postgres (on privilégie la connexion "pooled").
  const urls = Object.entries(process.env)
    .filter(([, v]) => typeof v === "string" && /^postgres(ql)?:\/\//i.test(v as string))
    .map(([k, v]) => ({ k, v: v as string }));
  const pooled = urls.find(({ k }) => !/UNPOOLED|NON_POOLING/i.test(k));
  return (pooled ?? urls[0])?.v;
}

// Connexion à Neon créée à la demande (au moment d'une requête),
// pas au build — comme ça l'app compile même sans DATABASE_URL.
export function getSql() {
  const url = resolveDatabaseUrl();
  if (!url) {
    throw new Error(
      "Aucune base Postgres trouvée. Branche Neon dans Vercel (Storage), ou remplis DATABASE_URL dans .env.local."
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
