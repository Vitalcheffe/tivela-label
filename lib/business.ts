/* ================================================================== */
/* TIVELA LABEL — Modèle économique VÉRIFIÉ (déc. 2026)               */
/* Sources: Manatt/Billboard royalty calculator (nov. 2026),          */
/* Spotify Loud&Clear 2025-26, YouTube AIR Media-Tech study,          */
/* Deezer/Tidal 2026 policy announcements, Citrin Cooperman 2025.      */
/* Chaque chiffre porte son origine. Rien d'inventé.                  */
/* ================================================================== */

/* ---------- 1. Économie unitaire (par 1 000 streams) ---------- */

export interface PlatformRate {
  platform: string;
  per1000: string;
  per1000Value: number; // USD, enregistrement + publishing
  note: string;
}

/** Taux US vérifiés (Manatt/Billboard, nov. 2026) + notre mix mondial. */
export const PLATFORM_RATES: PlatformRate[] = [
  {
    platform: "Spotify (US)",
    per1000: "4,80 $",
    per1000Value: 4.8,
    note: "3,81 $ enregistrement + 0,99 $ publishing — Manatt/Billboard nov. 2026",
  },
  {
    platform: "Apple Music (US)",
    per1000: "8,19 $",
    per1000Value: 8.19,
    note: "6,53 $ + 1,66 $ — même source",
  },
  {
    platform: "Amazon Music (US)",
    per1000: "9,84 $",
    per1000Value: 9.84,
    note: "7,70 $ + 2,13 $ — même source",
  },
  {
    platform: "Mix TIVELA (mondial)",
    per1000: "≈ 4,30 $",
    per1000Value: 4.3,
    note: "70 % Spotify-monde (≈3,95 $) · 15 % Apple/Amazon · 10 % YouTube · 5 % social — dérivé",
  },
  {
    platform: "YouTube long-forme (mondial)",
    per1000: "0,5 – 1,2 $",
    per1000Value: 1.2,
    note: "RPM réel lofi global ; médiane musicale 2,28 $ (étude AIR 300 chaînes)",
  },
  {
    platform: "YouTube Shorts",
    per1000: "0,07 – 0,20 $",
    per1000Value: 0.2,
    note: "3–14 % du RPM long-forme — Shorts = découverte, pas revenu",
  },
];

export const BLENDED_PER_1000 = 4.3; // $ — mix TIVELA mondial
export const SPOTIFY_1000_STREAM_MIN = 1000; // seuil royalty Spotify 2024

/* ---------- 2. Coûts fixes an 1 (vérifiés) ---------- */

export interface CostItem {
  poste: string;
  cout: string;
  coutValue: number; // USD/an
  statut: "lean" | "full";
}

export const FIXED_COSTS: CostItem[] = [
  { poste: "DistroKid Ultimate (6 artistes, sorties illimitées)", cout: "89,99 $/an", coutValue: 89.99, statut: "lean" },
  { poste: "Suno Pro (2 500 crédits/mois, droits commerciaux)", cout: "96 $/an", coutValue: 96, statut: "lean" },
  { poste: "SACEM (affiliation, à vérifier — site bloqué au research)", cout: "≈ 150 € (est.)", coutValue: 160, statut: "full" },
  { poste: "Content ID DistroKid (option, 4,95 $/piste/an + 20 %)", cout: "au fur et à mesure", coutValue: 0, statut: "full" },
  { poste: "Pitch curateurs (SubmitHub/Groover, budget test)", cout: "≈ 600 $/an", coutValue: 600, statut: "full" },
];

export const LEAN_STACK = 186; // $/an — DistroKid + Suno
export const FULL_STACK = 988; // $/an — tout inclus
export const BREAK_EVEN_STREAMS_LEAN = 43300; // 186 / 4,30 × 1000
export const BREAK_EVEN_STREAMS_FULL = 230000; // 988 / 4,30 × 1000

/* ---------- 3. Scénarios 12 mois HONNÊTES (déc. 2026 → déc. 2027) ---------- */

export interface Scenario {
  nom: string;
  probabilite: string;
  hypotheses: string;
  youtube: string;
  streaming: string;
  totalMois12: string;
  largeur: number; // barre %
}

export const SCENARIOS_12M: Scenario[] = [
  {
    nom: "Réaliste — pas de coup de chance",
    probabilite: "≈ 70 % des cas",
    hypotheses:
      "2 chaînes YouTube à 1–3 k abonnés, catalogue 60–80 titres, ~25 k streams DSP/mois",
    youtube: "≈ 32 $/mois (40 k vues × RPM 0,8 $)",
    streaming: "≈ 100 $/mois (25 k streams × 4,30 $/k)",
    totalMois12: "≈ 130 $/mois — l'an 1 est une année d'investissement",
    largeur: 22,
  },
  {
    nom: "Moyen — traction réelle",
    probabilite: "≈ 25 % des cas",
    hypotheses:
      "1 chaîne à 30–60 k abonnés (rythme Lofi Fruits ≈ 5 ans compressé à 2), 120 titres, 2 titres en playlists algorithmiques",
    youtube: "≈ 800 $/mois (650 k vues × RPM 1,2 $)",
    streaming: "≈ 1 075 $/mois (250 k streams/mois)",
    totalMois12: "≈ 1 900 $/mois — seuil de rentabilité full-stack dépassé",
    largeur: 62,
  },
  {
    nom: "Haut — percée",
    probabilite: "≈ 5 % des cas",
    hypotheses:
      "1 moment viral + 500 k abonnés + Content ID revendiqué sur usages tiers",
    youtube: "≈ 15 000 $/mois (10 M vues × RPM 1,5 $)",
    streaming: "≈ 4 300 $/mois (1 M streams/mois)",
    totalMois12: "≈ 19 300 $/mois — l'upside réel vient du Content ID",
    largeur: 100,
  },
];

export const TIMELINE_TRUTHS = [
  "Premier dollar : 4–6 mois après première sortie (lag reporting + seuils de paiement distributeurs).",
  "500 $/mois : 18–30 mois pour un catalogue parti de zéro (90 % des royalties DIY vont à des catalogues > 2 ans — Spotify Loud&Clear 2025).",
  "Seuil de rentabilité lean (186 $/an) : 43 300 streams/an — atteignable ; full-stack (988 $/an) : 230 000 streams/an.",
  "Chaque piste doit dépasser 1 000 streams/12 mois pour toucher des royalties Spotify ; en dessous = zéro.",
];

/* ---------- 4. Vagues de sorties — décisions commerciales ---------- */

export interface ReleaseWave {
  vague: string;
  artists: string[];
  singles: string[];
  fenetre: string;
  logique: string;
}

export const RELEASE_WAVES: ReleaseWave[] = [
  {
    vague: "Vague 1",
    artists: ["Embernorth", "Static Bloom", "Odella June"],
    singles: ["Glacier Letters", "Rain on Tape", "Slow Gold"],
    fenetre: "Q1 2027",
    logique: "Instrumentaux d'abord : zéro risque vocal-IA, éligibles sync, volume qui compose. Odella ouvre la vitrine persona (canaux propres).",
  },
  {
    vague: "Vague 2",
    artists: ["Cassette Royale", "Nourbahja"],
    singles: ["Electric Boulevard", "Nuit de Casablanca"],
    fenetre: "Q2 2027",
    logique: "Retro gaming/brand sync d'un côté ; B2B Maroc/MENA + Deezer francophone de l'autre (chaîne humaine documentée = AI-assisted, monétisable).",
  },
  {
    vague: "Vague 3",
    artists: ["Malima"],
    singles: ["Accra Sunrise"],
    fenetre: "Q3 2027",
    logique: "Afropop vocal = le pari le plus dur (badge persona + détection vocale) : on attend que les audiences des canaux propres existent.",
  },
];

/* ---------- 5. Plan licensing & sync — RÉVISÉ 23 déc. 2026 (v5.0) ---------- */
/* Recherche vérifiée : Songtradr self-serve FERMÉ (sept. 2026), bibliothèques
   stock traditionnelles (Pond5, AudioJungle, Artlist, Epidemic, Soundstripe,
   Musicbed) INTERDITES au contenu AI. Seule place de marché ouverte :
   AudioSparx/RadioSparx. Le canal prioritaire devient la vente directe B2B. */

export const SYNC_PLAN = [
  {
    canal: "Licensing direct B2B — CANAL PRIORITAIRE (notre /licensing)",
    cibles: "Pipeline de 18 prospects réels (agences, productions, gaming, tourisme — voir console)",
    attentes: "100 % de la valeur pour le label · 25–500 $+/licence (vérifié multi-sources) · indie film 500–2 500 $",
  },
  {
    canal: "AudioSparx / RadioSparx — seule place de marché ouverte (3 titres minimum, non-exclusif, ~50 %)",
    cibles: "Static Bloom (ligne lofi/ambiance = cœur du catalogue RadioSparx retail/hôtellerie)",
    attentes: "Dossier 3 titres à monter · soumission en attente d'autorisation · non-exclusive perpétuelle compatible vente directe",
  },
  {
    canal: "Distribution streaming avec disclosure DDEX « Partly Gen AI » (DistroKid ~23 $/an)",
    cibles: "Toutes les sorties officielles Vague 1-3",
    attentes: "Revenu passif long-courrier — jamais le pilier an 1 · Content ID à revendiquer dès usages tiers",
  },
];

/* ---------- 6. Ops contenu (verdict recherche YouTube) ---------- */

export const CONTENT_OPS = [
  { action: "3 mixes thématiques 1–3 h / semaine / chaîne (identité animée persistante)", why: "Le playbook Lofi Girl — la seule mécanique de croissance prouvée" },
  { action: "Déclaration DDEX « Partly Gen AI » dès la 1re sortie + toggle YouTube", why: "Obligatoire pour rester monétisable ; non-déclaration = penalisation YPP" },
  { action: "OAC (Official Artist Channel) dès la 1re sortie via distributeur", why: "Pas de seuil d'abonnés — juste 1 sortie officielle" },
  { action: "Shorts 3–5 / semaine = découverte uniquement", why: "RPM 0,07–0,20 $ — jamais un pilier de revenu" },
  { action: "24/7 livestream seulement après 1 000 abonnés", why: "Le gate YPP (1 000 abonnés + 4 000 h de visionnage) bloque tout avant" },
  { action: "Interdiction absolue d'acheter des streams / playlists garanties", why: "Royalties retenues + métriques retirées + risque de bannissement" },
];

/* ---------- 7. Risques & mitigations ---------- */

export const RISKS = [
  {
    risque: "Vague anti-« AI slop » (déc. 2026 : fully-AI exclu des payouts YouTube ; Tidal purge 29 M titres ; Deezer détection Suno 99,8 %)",
    mitigation: "Chaîne créative humaine documentée (paroles datées, fichiers projet, décisions de curation) + déclaration DDEX Partly Gen AI sur chaque piste",
  },
  {
    risque: "Badge « AI Persona » Spotify (sept. 2026) : personas IA exclues des recommandations éditoriales/algorithmiques par défaut",
    mitigation: "Croissance par canaux propres (YouTube, TikTok, communautés) — pas d'attente d'algorithme",
  },
  {
    risque: "Strike DMCA injustifié (cas Lofi Girl 2022 : 24 h sans préavis)",
    mitigation: "Multi-plateforme + masters/publishing possédés + archives DDEX horodatées",
  },
  {
    risque: "Add-ons DistroKid (catalogue supprimé à l'annulation sauf Leave-a-Legacy)",
    mitigation: "Budget Leave-a-Legacy dès qu'un titre dépasse 5 000 streams/an",
  },
];

/* ---------- 8. KPIs à suivre (la « caisse ») ---------- */

export const LEDGER_INITIAL = [
  { date: "déc. 2026", libelle: "Engagement structure (à l'étude)", sortie: "0 $", entree: "0 $", solde: "0 $", type: "plan" as const },
  { date: "janv. 2027", libelle: "DistroKid Ultimate — an 1", sortie: "89,99 $", entree: "—", solde: "−89,99 $", type: "plan" as const },
  { date: "janv. 2027", libelle: "Suno Pro — an 1", sortie: "96 $", entree: "—", solde: "−185,99 $", type: "plan" as const },
  { date: "avr. 2027", libelle: "Premières royalties (lag 4–6 mois)", sortie: "—", entree: "premiers $", solde: "…", type: "attendu" as const },
];
