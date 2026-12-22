# TIVELA LABEL — House of Digital Artists

Site vitrine + console d'opérations privée du label musical **TIVELA** (tivela.ma).
Modèle : musique **IA-assistée** — paroles écrites par des humains, production
assistée par IA, personas virtuels originaux, transparence totale.

## Stack

- **Next.js 16** (App Router) + **React 19** + **Tailwind CSS 4**
- Fonts : Fraunces (display) + Inter (UI) via `next/font/google`
- Auth maison : code d'accès → cookie HttpOnly signé HMAC-SHA256 (WebCrypto)
- API internes : `/api/auth/login`, `/api/auth/logout`, `/api/connections`
- Zéro dépendance runtime externe — déploiement Vercel direct

## Structure

```
app/                    # pages (App Router)
  page.tsx              # vitrine (hero, lanes, roster, manifesto teaser)
  artists/             # roster + page par artiste (SSG)
  manifesto/            # transparence & principes
  console/              # console privée (login + dashboard) — cachée
  api/                  # routes API (auth, connections)
components/             # header, footer, logout
lib/                    # data (artistes, pipeline, finances), auth, connections
middleware.ts           # chemin secret → rewrite /console + garde session
public/images/          # visuels générés (stylisés non photoréalistes)
```

## La console privée (studio)

- URL cachée : `/<ADMIN_PATH>` (valeur par défaut codée dans `lib/auth.ts`,
  surchargeable via la variable d'environnement `ADMIN_PATH`). Aucun lien
  public n'existe vers elle ; `/console` redirige vers l'accueil.
- Connexion : compte + code d'accès (comparaison SHA-256, jamais stocké en
  clair). Session : cookie HttpOnly 8 h signé HMAC.
- Panneaux « Données & API » : chaque plateforme (Spotify, YouTube, Deezer,
  Suno, DistroKid, TikTok) se branche par variables d'environnement —
  voir `.env.example`. L'état « connectée » s'affiche automatiquement.
- L'API publique du dashboard : `GET /api/connections` (JSON, pour
  l'automatisation externe).

## Développement

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Déploiement (Vercel)

1. Importer ce dépôt GitHub dans Vercel (déjà configuré pour ce projet).
2. Ajouter les variables d'environnement voulues (cf. `.env.example`).
3. Domaine personnalisé : ajouter `tivela.ma` dans Vercel → DNS ( enregistrement
   A 76.76.21.21 / CNAME cname.vercel-dns.com ) — puis attendre la
   vérification.

## Conformité (règles du label — ne jamais enfreindre)

1. Aucune imitation d'artistes réels, aucun clonage de voix, aucun usage de
   nom/image d'une personne réelle.
2. Crédits IA déclarés sur chaque sortie (standard DDEX) + crédits humains.
3. Zéro stream acheté, zéro bot, zéro spam de volume non trié.
4. Abonnement générateur payant obligatoire (droits commerciaux).
5. Visuels stylisés non photoréalistes (évite le badge « AI Persona »).

© 2026 TIVELA LABEL — Tous droits réservés.
