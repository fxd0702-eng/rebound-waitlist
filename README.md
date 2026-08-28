# REBØUND — Landing + Waitlist

Page d'accueil et liste d'attente pour REBØUND, l'app de rencontre pour personnes récemment célibataires.
**Projet 100 % indépendant du CRM Isolation.**

Stack : Next.js 14 (App Router) · TypeScript · Neon (Postgres) · déploiement Vercel.

## 1. Installer

```bash
cd C:\REBOUND
npm install
```

## 2. Créer la base Neon (différente de celle du CRM !)

1. Va sur [neon.tech](https://neon.tech) → **New Project** (appelle-le « rebound »).
2. Copie la **Connection string** (`postgresql://…`).
3. Dans l'onglet **SQL Editor** de Neon, colle et exécute le contenu de [`schema.sql`](schema.sql).

## 3. Configurer les variables

Copie `.env.example` en `.env.local`, puis remplis :

```
DATABASE_URL="postgresql://…ta base rebound…"
ADMIN_KEY="un-mot-de-passe-secret-de-ton-choix"
```

## 4. Lancer en local

```bash
npm run dev
```

- Landing : http://localhost:3000
- Admin (voir/exporter les inscrits) : http://localhost:3000/admin?key=TON_ADMIN_KEY

## 5. Déployer sur Vercel

1. Pousse ce dossier sur un **nouveau repo GitHub** (pas celui du CRM).
2. Sur [vercel.com](https://vercel.com) → **New Project** → importe ce repo.
3. Dans **Settings → Environment Variables**, ajoute `DATABASE_URL` et `ADMIN_KEY`.
4. Deploy. 🚀

## Suivre la provenance du trafic

Ajoute `?src=tiktok` (ou `ig`, `snap`…) à ton lien. La source est enregistrée avec chaque inscription — pratique pour savoir quel réseau convertit le mieux.

## Structure

| Fichier | Rôle |
|---|---|
| `app/page.tsx` | La landing page |
| `components/WaitlistForm.tsx` | Le formulaire d'inscription |
| `app/api/waitlist/route.ts` | Enregistre les inscriptions |
| `app/api/waitlist/export/route.ts` | Export CSV (protégé par `ADMIN_KEY`) |
| `app/admin/page.tsx` | Tableau des inscrits |
| `schema.sql` | La table `waitlist` |
