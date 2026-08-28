-- ─────────────────────────────────────────────────────────────
-- REBØUND — table de la liste d'attente
-- À exécuter UNE FOIS dans ta base Neon (onglet SQL Editor).
-- ─────────────────────────────────────────────────────────────

create table if not exists waitlist (
  id          serial primary key,
  first_name  text        not null,
  email       text        not null unique,
  city        text,
  age         integer,
  source      text,                         -- d'où vient l'inscrit (tiktok, ig, direct…)
  created_at  timestamptz not null default now()
);

-- Recherche rapide par date d'inscription
create index if not exists waitlist_created_at_idx on waitlist (created_at desc);
