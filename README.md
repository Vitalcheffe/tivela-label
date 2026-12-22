# TIVELA LABEL — AI-Assisted Music House

Site vitrine + console d'opérations privée du label musical **TIVELA** (tivela.ma).
Modèle : musique **IA-assistée** — paroles écrites par des humains, production
assistée par IA, personas virtuels originaux, transparence totale.

## Design

V2 — refonte complète en style « grande maison de disques » corporate :
fond **blanc**, noir/monochrome, accent rouge sobre, typographie grotesque
**Archivo** (900 pour les titres, uppercase resserré), carrousel hero
plein écran (7 slides), grille d'actualités, footer noir avec inscription
e-mail. Zéro doré, zéro fond noir côté public.

> Design system défini dans `app/globals.css` (tokens `@theme` Tailwind 4).

## Stack

- **Next.js 16** (App Router, Cache Components) + **React 19** + **Tailwind CSS 4**
- Font : Archivo (display + UI) via `next/font/google`
- Auth maison : code d'accès → cookie HttpOnly signé HMAC-SHA256 (WebCrypto)
- API internes : `/api/auth/login`, `/api/auth/logout`, `/api/connections`
- Zéro dépendance runtime externe — déploiement Vercel direct

## Structure

```
app/
  (public)/            # pages publiques (header + footer)
    page.tsx           # accueil : hero carousel 7 slides, intro, badges,
                       # news (3 dernières), roster, lignes, social
    about/             # à propos : mission, équipe
    artists/           # roster + page par artiste (SSG)
    news/              # actualités : index par année + articles
    manifesto/         # transparence & principes
    for-artists/       # outils artistes & auteurs
    contact/           # canaux de contact
    legal/             # CGU + confidentialité
  console/             # console privée (login + dashboard) — cachée
  api/                 # routes API (auth, connections)
components/            # header (dropdowns), footer (subscribe), carousel, logo
lib/                   # data (artistes, news, pipeline, finances), auth, connections
proxy.ts               # chemin secret → rewrite /console + garde session
public/images/         # visuels (portraits éditoriaux + studios)
```

## Remplacer les visuels

Toutes les images vivent dans `public/images/` et se remplacent **à l'identique** :
`odella-june.png`, `cassette-royale.png`, `static-bloom.png`, `embernorth.png`,
`malima.png`, `nourbahja.png` (portraits 1024×1024) + `hero-studio.png`,
`about-studio.png` (paysage 1344×768). Déposez les nouveaux fichiers sous le
même nom → aucun code à changer.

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
3. Domaine personnalisé : ajouter `tivela.ma` dans Vercel → DNS (enregistrement
   A 76.76.21.21 / CNAME cname.vercel-dns.com) — puis attendre la
   vérification.

## Conformité (règles du label — ne jamais enfreindre)

1. Aucune imitation d'artistes réels, aucun clonage de voix, aucun usage de
   nom/image d'une personne réelle.
2. Crédits IA déclarés sur chaque sortie (standard DDEX) + crédits humains.
3. Zéro stream acheté, zéro bot, zéro spam de volume non trié.
4. Abonnement générateur payant obligatoire (droits commerciaux).
5. Le site n'utilise aucun contenu protégé d'un autre label : textes,
   logo et visuels sont originaux TIVELA.

© 2026 TIVELA LABEL — Tous droits réservés.
