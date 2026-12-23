# TIVELA LABEL — AI-Assisted Music House

Site vitrine + console d'opérations privée du label musical **TIVELA** (tivela.ma).
Modèle : musique **IA-assistée** — direction créative humaine, production
assistée par IA, transparence totale sur chaque sortie.

## V6 — Validation commerciale des 4 masters (23 déc. 2026)

- **Revue musicale complète** (partitions + mesure BS.1770-4) : les 4 masters
  sont cohérents, complets et défendables — verdicts 4/5, 4/5, 4/5, 4,5/5.
  Réserves à traiter : profil spectral sombre (86-87 % < 500 Hz) à valider en
  A/B humain ; panel d'écoute indépendant obligatoire avant tout envoi externe
  (protocole + fiche d'évaluation livrés dans `download/`).
- **Dossier droits & provenance** par master : chaîne de création documentée
  (brief verrouillé → partition note-à-note → moteur interne → mastering),
  empreintes SHA-256, outils & licences (numpy/scipy BSD, ffmpeg LGPL — sorties
  non contaminées), zéro sample tiers, zéro voix. Position d'autorial honnête :
  direction créative humaine + exécution assistée IA, déclarée — jamais
  survendue comme « 100 % humaine ».
- **AudioSparx revérifié aux sources officielles** : part réelle du concédant
  **40 %** (l'hypothèse ~50 % est corrigée partout), licence **perpétuelle et
  irrévocable** (retraits refusés), **garantie d'autorial humain +
  indemnisation**. Soumission SUSPENDUE — 3 points d'éligibilité à arbitrer
  par le dirigeant (E1 garantie / E2 perpétuité / E3 économie 40 %).
- **2 propositions B2B personnalisées prêtes (non envoyées)** : EL 25 Studio
  (500+ vidéos/12 ans, clients Stellantis/Wydad — pack studio 300 $, licence
  par film dès 300 $) et Klem Group (groupe 1976, campagnes ONMT — Embernorth
  premium dès 600 $/placement, framework annuel possible).
- **`/licensing` buyer-first** : préviews **téléchargeables** (master + cuts
  MP3 par cue), badges EN « Master ready », statut vagues « Wave N · Qx 2027 »,
  copy d'autorial alignée sur la politique de transparence IA du label.
- **Console pipeline enrichi** : données AudioSparx corrigées + EL25/Klem
  revérifiés + bloc `V6_VALIDATION` (verdicts, QC mastering, améliorations,
  protocole d'écoute).

## V5.1 — Wave 1 : le catalogue parle (23 déc. 2026)

- **4 masters Wave 1 rendus** (composition originale, rendus par le moteur de
  production interne — aucun sample tiers) : STB-01 *Rain on Tape*,
  STB-02 *Corner Café*, STB-04 *Night Bus Home* (Static Bloom, Lofi) +
  EMB-01 *Glacier Letters* (Embernorth, Ambient & Cinematic).
  Chaque master : WAV 44,1 kHz 16-bit + cuts 15/30/60 s + preview MP3 192 k.
- **`/licensing` écoute maintenant** : section « Listen — Wave 1 Masters »
  avec player custom (master + switch des cuts), table catalogue à statut
  « Master prêt ».
- **Dossier AudioSparx complet** : 3 titres lofi + fiches metadata +
  README soumission (envoi en attente d'autorisation du dirigeant).
- **Audio dans le repo** : `public/audio/*.mp3` + `public/audio/cuts/`.
  Masters WAV & dossier soumission : `download/TIVELA_catalog/` (sandbox).

## V4 — actifs réels + système commercial vérifié (déc. 2026)

- **Visuel 100 % réel** : 20 photos réelles haute qualité (portraits artistes,
  héros, news, about — zéro image IA) + 4 vidéos de fond réelles (Pexels,
  re-encodées 1080p h264 + posters) — bandeau vidéo sur la home et les pages
  artistes.
- **/licensing** : bureau B2B Licensing & Sync public — rate card, process 48 h,
  one-stop (masters + publishing 100 % in-house), sync@tivela.ma.
- **`lib/business.ts`** : économie unitaire **vérifiée** (Manatt/Billboard nov. 2026 :
  Spotify US 4,80 $/1 000 ; mix TIVELA ≈ 4,30 $/1 000), coûts fixes réels
  (186 $/an lean, 988 $/an full), scénarios 12 mois honnêtes (130 / 1 900 /
  19 300 $/mois), vagues de sorties instrumentaux-d'abord, plan sync 3 canaux,
  ops contenu, risques/mitigations.
- **Console** reconstruite : vagues de sorties, calculateur interactif
  streams→revenus, caisse & registre, plan sync, ops contenu.
- **Décisions roster** : Embernorth priorité 1 (sync-first ambient), Static Bloom
  priorité 2 (volume), Odella vitrine, vagues Q1/Q2/Q3 2027.

## Design

Calque « grande maison de disques » corporate : fond **blanc**, noir/monochrome,
accent rouge sobre, typographie grotesque **Archivo** (900 pour les titres,
uppercase resserré), carrousel hero plein écran (7 slides), bandeau vidéo
footage réel, grille d'actualités, footer noir avec inscription e-mail.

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
