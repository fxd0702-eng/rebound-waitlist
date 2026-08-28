import { neon } from "@neondatabase/serverless";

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
