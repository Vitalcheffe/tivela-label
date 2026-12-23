/* ================================================================== */
/* TIVELA LABEL — SYSTÈME COMMERCIAL v5.0 (23 déc. 2026)              */
/* Recherche vérifiée. Chaque entrée porte sa source.                 */
/* RÈGLE D'HONNÊTETÉ : aucun contact n'a été démarché, aucune revenue */
/* n'est encaissée. Les valeurs "attendues" sont des ESTIMATIONS.     */
/* ================================================================== */

/* ---------- A. Marché réel : politiques AI par plateforme (vérifié) ---------- */

export interface MarketPlatform {
  nom: string;
  canal: string;
  politique: "ouvert" | "conditionnel" | "ferme" | "invite";
  detail: string;
  action: string;
  source: string;
  verifie: string; // date de vérification
}

export const MARKET_INTEL: MarketPlatform[] = [
  {
    nom: "AudioSparx / RadioSparx",
    canal: "Place de marché sync + musique d'ambiance",
    politique: "ouvert",
    detail:
      "Application artiste ouverte — 3 titres suffisent pour candidater (20 préférés pour un vendeur musique), licence non-exclusive perpétuelle et irrévocable, 40 % de la part du concédant sur les recettes brutes (corrigé le 23 déc. — l'hypothèse de ~50 % était fausse). Position ouverte au contenu assisté par IA sous garantie d'autorial humain + clause d'indemnisation.",
    action: "DOSSIER COMPLET — 3 titres lofi prêts. SOUMISSION SUSPENDUE : 3 points d'éligibilité à arbitrer par le dirigeant (garantie d'autorial + perpétuité + économie 40 %). Voir TIVELA_v6_Revue_AudioSparx.docx.",
    source: "radiosparx.com/music/module/alliance/infoAS.cfm + accord de licence intégral (articleDisplay.cfm), revérifiés le 23 déc. 2026",
    verifie: "23 déc. 2026 (revérification v6)",
  },
  {
    nom: "DistroKid / RouteNote / UnitedMasters / LANDR",
    canal: "Distribution streaming",
    politique: "conditionnel",
    detail:
      "Acceptent la musique AI-assistée AVEC disclosure obligatoire (case AI / métadonnées DDEX « Partly Gen AI »). RouteNote gratuit garde 15 % ; DistroKid ~22,99 $/an garde 0 %.",
    action: "Canal streaming de secours — Vague 1 (après dossier AudioSparx).",
    source: "niew.ai + dynamoi.com (comparatifs distributeurs 2026)",
    verifie: "23 déc. 2026",
  },
  {
    nom: "SoundCloud",
    canal: "Streaming direct",
    politique: "ouvert",
    detail: "Aucune exigence de disclosure AI ; monétisation via SoundCloud Premier. Faible valeur par stream mais zéro barrière.",
    action: "Publication de démonstration (catalogue licensing) — gratuit, réversible.",
    source: "niew.ai",
    verifie: "23 déc. 2026",
  },
  {
    nom: "Songtradr",
    canal: "Sync marketplace",
    politique: "invite",
    detail: "Marketplace self-serve FERMÉE depuis sept. 2026 — bascule en modèle agence curated / invitation uniquement.",
    action: "SURVEILLER — pas de dépôt possible aujourd'hui.",
    source: "support.songtradr.com + communautés pros (sept. 2026)",
    verifie: "23 déc. 2026",
  },
  {
    nom: "Pond5 · AudioJungle · Artlist · Epidemic Sound · Soundstripe · Musicbed · PremiumBeat · Bandcamp",
    canal: "Bibliothèques stock traditionnelles",
    politique: "ferme",
    detail:
      "Interdiction explicite du contenu généré par AI (Pond5 : suspension/termination du compte ; AudioJungle : ban sur tout Envato ; Soundstripe : position anti-AI publique ; Bandcamp : politique janv. 2026).",
    action: "NE PAS SOUMETTRE — risque de bannissement, pas de détour.",
    source: "dynamoi.com (2026-10) + pond5.com/help (politique officielle) + niew.ai",
    verifie: "23 déc. 2026",
  },
  {
    nom: "Vente directe B2B (notre site)",
    canal: "Licensing direct — /licensing",
    politique: "ouvert",
    detail:
      "100 % de la valeur pour le label, aucun gatekeeper. Fourchette vérifiée : 25–500 $+ par licence directe ; indie film/doc 500–2 500 $ ; pub TV à la campagne.",
    action: "CANAL PRIORITAIRE — pipeline B2B actif + rate card publique.",
    source: "niew.ai (modèle revenus) + nexatunes (benchmark sync) + threads/pro (retours superviseurs)",
    verifie: "23 déc. 2026",
  },
];

/* ---------- B. Rate card vérifiée (sources publiques) ---------- */

export interface RateLine {
  usage: string;
  terme: string;
  tarif: string;
  fourchetteMarche: string;
}

export const RATE_CARD: RateLine[] = [
  {
    usage: "Web & réseaux sociaux (canaux de marque)",
    terme: "1 an, monde",
    tarif: "dès 150 $",
    fourchetteMarche: "25–500 $/licence directe (niew.ai) ; petits projets 50–200 $",
  },
  {
    usage: "Corporate & interne",
    terme: "2 ans",
    tarif: "dès 300 $",
    fourchetteMarche: "250–1 000 $ (benchmark nexatunes)",
  },
  {
    usage: "In-store / hôtellerie / ambience",
    terme: "1 an / point de vente",
    tarif: "dès 200 $ / lieu",
    fourchetteMarche: "100–500 $/lieu/an (benchmark nexatunes)",
  },
  {
    usage: "Film indépendant / documentaire",
    terme: "par placement, festival",
    tarif: "dès 600 $",
    fourchetteMarche: "500–2 500 $/placement (retours superviseurs 2025-26)",
  },
  {
    usage: "Publicité TV / digitale",
    terme: "par campagne, par territoire",
    tarif: "sur devis",
    fourchetteMarche: "2 000 $+ campagne régionale ; 20 000 $+ nationale US (nexatunes)",
  },
];

/* ---------- C. Catalogue licensing — 12 instrumentaux (briefs verrouillés) ---------- */

export interface CatalogTrack {
  id: string;
  titre: string;
  artiste: string;
  ligne: string;
  bpm: number;
  tonalite: string;
  instrumentation: string;
  moods: string[];
  usages: string[];
  cuts: string;
  statut: "brief" | "a-produire" | "pret";
  vague: string;
}

export const LICENSING_CATALOG: CatalogTrack[] = [
  // --- Embernorth : Ambient & Cinematic (sync premium) ---
  { id: "EMB-01", titre: "Glacier Letters", artiste: "Embernorth", ligne: "Ambient & Cinematic", bpm: 72, tonalite: "Ré mineur", instrumentation: "Piano feutré, nappes glaciales, swells lents", moods: ["Contemplatif", "Vaste", "Mélancolique lumineux"], usages: ["Documentaire paysage", "Film de marque premium", "Tech — lancement produit"], cuts: "15/30/60 + master 2:40", statut: "pret", vague: "Vague 1 — Q1 2027" },
  { id: "EMB-02", titre: "Harbor Lights", artiste: "Embernorth", ligne: "Ambient & Cinematic", bpm: 84, tonalite: "La mineur", instrumentation: "Pads chauds, arpèges cristallins, basse ronde", moods: ["Chaleureux", "Ouverture", "Confiant"], usages: ["Film corporate", "Tourisme — aéroport/arrivée", "Gastronomie"], cuts: "15/30/60 + master 2:20", statut: "brief", vague: "Vague 1 — Q1 2027" },
  { id: "EMB-03", titre: "Slow Signal", artiste: "Embernorth", ligne: "Ambient & Cinematic", bpm: 66, tonalite: "Mi mineur", instrumentation: "Drone, textures radio, piano discret", moods: ["Patient", "Technologique", "Serein"], usages: ["Démo produit SaaS", "Installation / musée", "Podcast intro/outro"], cuts: "30/60 + master 3:00", statut: "brief", vague: "Vague 1 — Q1 2027" },
  { id: "EMB-04", titre: "White Season", artiste: "Embernorth", ligne: "Ambient & Cinematic", bpm: 90, tonalite: "Do majeur", instrumentation: "Cloches douces, nappes aériennes, respiration", moods: ["Épuré", "Hospitalier", "Lumineux"], usages: ["Hôtellerie — ambiance", "Tourisme montagne", "Bien-être"], cuts: "30/60 + master 2:30", statut: "brief", vague: "Vague 1 — Q1 2027" },
  // --- Static Bloom : Lofi & Chill (volume + in-store) ---
  { id: "STB-01", titre: "Rain on Tape", artiste: "Static Bloom", ligne: "Lofi & Chill", bpm: 82, tonalite: "Fa majeur", instrumentation: "Boucles cassette, piano vinyl, pluie, swing léger", moods: ["Cosy", "Nostalgique", "Travail"], usages: ["Vlog lifestyle", "In-store retail", "Étude/focus"], cuts: "15/30/60 + master 2:30", statut: "pret", vague: "Vague 1 — Q1 2027" },
  { id: "STB-02", titre: "Corner Café", artiste: "Static Bloom", ligne: "Lofi & Chill", bpm: 76, tonalite: "Si♭ majeur", instrumentation: "Rhodes, bruit de café, basse feutrée", moods: ["Matin", "Amical", "Détendu"], usages: ["Cafés / hôtels — ambiance", "Lifestyle social", "Playlists marque"], cuts: "30/60 + master 2:30", statut: "pret", vague: "Vague 1 — Q1 2027" },
  { id: "STB-03", titre: "Golden Hour Loop", artiste: "Static Bloom", ligne: "Lofi & Chill", bpm: 80, tonalite: "Sol majeur", instrumentation: "Guitare douce, shaker, nappes dorées", moods: ["Soir doré", "Positive", "Bouclable"], usages: ["Social — fond vidéo", "Mode / retail", "UGC marques"], cuts: "15/30/60 + loop 60 s seamless", statut: "brief", vague: "Vague 1 — Q1 2027" },
  { id: "STB-04", titre: "Night Bus Home", artiste: "Static Bloom", ligne: "Lofi & Chill", bpm: 68, tonalite: "Ré mineur", instrumentation: "Piano feutré, sub profond, field recording urbain", moods: ["Nocturne", "Intimiste", "Retour"], usages: ["Podcast", "Vlog nocturne", "Éditoriel"], cuts: "30/60 + master 2:40", statut: "pret", vague: "Vague 1 — Q1 2027" },
  // --- Cassette Royale : Retro Grooves (gaming / sport / lancement) ---
  { id: "CAS-01", titre: "Electric Boulevard", artiste: "Cassette Royale", ligne: "Retro Grooves", bpm: 102, tonalite: "Mi mineur", instrumentation: "Synthwaves 80s, gated drums, slap bass", moods: ["Énergique", "Nostalgique moderne", "Déterminé"], usages: ["Gaming", "Sport rétro", "Lancement produit"], cuts: "15/30/60 + master 2:20", statut: "brief", vague: "Vague 2 — Q2 2027" },
  { id: "CAS-02", titre: "Arcade Safari", artiste: "Cassette Royale", ligne: "Retro Grooves", bpm: 96, tonalite: "La mineur", instrumentation: "FM arcade, groove funk, claps", moods: ["Ludique", "Vif", "Défi"], usages: ["Unboxing", "Esport", "Format court social"], cuts: "15/30 + master 2:00", statut: "brief", vague: "Vague 2 — Q2 2027" },
  // --- Nourbahja : Électronique maghrébine (tourisme Maroc/MENA) ---
  { id: "NOU-01", titre: "Nuit de Casablanca", artiste: "Nourbahja", ligne: "Électronique maghrébine", bpm: 100, tonalite: "Ré phrygien (inspiration maqam)", instrumentation: "Oud traité, darbuka hybride, synthés nocturnes", moods: ["Nocturne urbain", "Fier", "Moderne"], usages: ["Tourisme Maroc", "OTT MENA", "Hôtellerie premium"], cuts: "15/30/60 + master 2:30", statut: "brief", vague: "Vague 2 — Q2 2027" },
  { id: "NOU-02", titre: "Medina Sunrise", artiste: "Nourbahja", ligne: "Électronique maghrébine", bpm: 88, tonalite: "Sol mineur", instrumentation: "Nay écho, nappes aube, percussion douce", moods: ["Aube", "Voyage", "Serein"], usages: ["Hôtellerie", "Tourisme patrimoine", "Spa / bien-être"], cuts: "30/60 + master 2:40", statut: "brief", vague: "Vague 2 — Q2 2027" },
];

/* ---------- D. Dossier AudioSparx — 3 titres à soumettre (préparation interne, v6) ---------- */

export const AUDIOSPARX_DOSSIER = {
  cible: "AudioSparx / RadioSparx — Artist Alliance",
  url: "radiosparx.com/music/module/alliance/infoAS.cfm",
  accord: "radiosparx.com/music/module/artist/license/articleDisplay.cfm",
  titres: ["Rain on Tape", "Corner Café", "Night Bus Home"] as string[],
  pourquoi:
    "Ligne lofi = alignement direct avec RadioSparx (ambience retail/hôtellerie). Instrumentaux purs = zéro risque vocal-AI. EMB-01 Glacier Letters volontairement écarté : flagship réservé à la vente directe (100 % de valeur).",
  exigences: "3 titres minimum pour candidater (20 préférés) · WAV/AIFF · métadonnées (titre, description, mots-clés) · graphisme artiste approuvé · propriété/copyright conservé par l'artiste",
  partage: "40 % des recettes brutes au concédant (60 % AudioSparx) — VÉRIFIÉ sur l'accord publié (l'ancienne hypothèse de ~50 % est corrigée)",
  clausesAlerte: [
    "Licence perpétuelle et irrévocable : retraits de titres « generally denied », distributions externes « forever prohibited »",
    "Garantie : chaque enregistrement doit contenir « sufficient original human authorship » — clause d'indemnisation complète en cas de contestation",
    "Paiement trimestriel, plancher 25 $, PayPal/Wise/Payoneer/crypto",
  ],
  statut: "DOSSIER COMPLET (3 masters + fiche métadonnées + cuts 15/30/60 + metadata.json). SOUMISSION SUSPENDUE — attend l'arbitrage explicite du dirigeant sur garantie d'autorial, perpétuité et économie du canal (priorité au direct B2B entre-temps).",
  note: "Recommandation v6 : tenir la soumission jusqu'à validation humaine du panel d'écoute + décision sur E1/E2 ; corriger partout l'ancien chiffre ~50 %.",
};

/* ---------- E. Pipeline B2B — prospects réels compilés de sources publiques ---------- */

export interface Prospect {
  nom: string;
  ville: string;
  type: string;
  pourquoi: string; // pourquoi ils achètent de la musique
  canal: string; // site officiel / formulaire — JAMAIS d'email inventé
  source: string;
  valeurPremiere: string; // estimation honnête, marquée
  statut: "non-contacte" | "dossier";
  prochaine: string;
}

export const PIPELINE_B2B: Prospect[] = [
  // Agences communication / publicité / digital (répertoire La Fabrique du Net, relevé nov. 2026)
  { nom: "Prométhée Communication & Events", ville: "Casablanca", type: "Agence com & events", pourquoi: "Films de marque, événements — besoin récurrent de cues musicaux", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net — top publicité Maroc 2026", valeurPremiere: "est. 200–500 $/licence", statut: "non-contacte", prochaine: "Après autorisation : intro licensing + rate card" },
  { nom: "Akna Digital", ville: "Marrakech", type: "Agence digitale", pourquoi: "Vidéos social-first pour marques — fond musical systématique", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net 2026", valeurPremiere: "est. 150–400 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Numeric Way", ville: "Casablanca", type: "Agence digitale", pourquoi: "Contenu vidéo de marque récurrent", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net 2026", valeurPremiere: "est. 150–400 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Hooked Digital", ville: "Casablanca", type: "Agence digitale", pourquoi: "Social video — musique de fond par vidéo", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net 2026", valeurPremiere: "est. 150–400 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Bazart Agency", ville: "Casablanca", type: "Agence créative", pourquoi: "Films courts de marque — cues originaux en différenciation", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net 2026", valeurPremiere: "est. 200–500 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "DIGROW Group", ville: "Mohammédia", type: "Agence growth", pourquoi: "Vidéos publicitaires digitales", canal: "lafabriquedunet.com (fiche agence)", source: "La Fabrique du Net 2026", valeurPremiere: "est. 150–400 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  // Production audiovisuelle & cinéma (sources : el25studio, Kompass, screenglobalproduction)
  { nom: "EL 25 Studio (SARL)", ville: "Casablanca", type: "Production audiovisuelle", pourquoi: "500+ vidéos en 12 ans (films corporate, pubs, clips, contenus de marque) — clients Stellantis, Twin Center, Sortir au Maroc ; pôle sport/branding (Wydad, Kappa) — besoin récurrent de cues par film", canal: "el25studio.ma · annuaire Télécontact (tél. public) · LinkedIn", source: "el25studio.ma + telecontact.ma + LinkedIn (revérifiés 23 déc. 2026)", valeurPremiere: "est. 300–600 $/licence film · pack d'ouverture 300 $", statut: "dossier", prochaine: "PROPOSITION PERSONNALISÉE PRÊTE (TIVELA_v6_Proposition_EL25Studio.docx) — envoi après autorisation + validation panel d'écoute" },
  { nom: "Klem Group", ville: "Casablanca (25 bd Mohamed Abdou)", type: "Groupe marketing & communication", pourquoi: "Groupe fondé 1976 (KLEM Casablanca/Alger, Mim Media, Initiative 360), « meilleure agence marocaine », campagnes ONMT tourisme — cues émotionnels premium par campagne", canal: "klemgroup.ma · LinkedIn (direction stratégie/client services)", source: "klemgroup.ma + LinkedIn + presse pro (revérifiés 23 déc. 2026)", valeurPremiere: "est. 500–1 000 $/cue campagne · framework annuel possible", statut: "dossier", prochaine: "PROPOSITION PERSONNALISÉE PRÊTE (TIVELA_v6_Proposition_KlemGroup.docx) — Embernorth d'abord, Nourbahja (Vague 2) en roadmap — envoi après autorisation" },
  { nom: "Morocco Film Production", ville: "Casablanca", type: "Production full-service", pourquoi: "Production pubs/films depuis 2009 — supervision music récurrente", canal: "Site officiel (via recherche)", source: "LinkedIn — Abdelhay Elanbassi, fondateur", valeurPremiere: "est. 500–1 500 $/placement", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Ozz Films", ville: "Marrakech", type: "Production cinéma/pub", pourquoi: "Production services & films — besoin cues originaux", canal: "screenglobalproduction.com (fiche)", source: "ScreenGlobalProduction — Marrakech", valeurPremiere: "est. 400–1 000 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "NOM Films", ville: "Casablanca", type: "Production audiovisuelle & photo", pourquoi: "Agence production audiovisuelle Casablancaisienne", canal: "Kompass Maroc (fiche)", source: "ma.kompass.com — production ciné", valeurPremiere: "est. 300–800 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Pink Sheep Productions", ville: "Marrakech", type: "Production", pourquoi: "Films & contenus commerciaux — cues par projet", canal: "screenglobalproduction.com (fiche)", source: "ScreenGlobalProduction", valeurPremiere: "est. 300–800 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  // Institutionnel & tourisme
  { nom: "ONMT — Office National du Tourisme", ville: "Casablanca (siège)", type: "Institutionnel", pourquoi: "Campagnes destination multi-plateformes (« Morocco — Tourism in action », plan 2026-27) — musique de campagne achetée via agences", canal: "onmt.ma — contacts institutionnels publics", source: "Hespress/MWN — plans promo 2026", valeurPremiere: "est. 1 000 $+/cue (si brief gagné)", statut: "non-contacte", prochaine: "Passer par les agences de prod (Klem Group) — pas de démarchage direct institution" },
  // Gaming (délégation Gamescom 2026, Ubisoft Casablanca alumni)
  { nom: "BJR Pixels Agency", ville: "Casablanca", type: "Studio gaming/creative", pourquoi: "Délégation marocaine Gamescom 2026 — trailers & assets besoin musique", canal: "LinkedIn (fiche publique)", source: "Morocco Times Daily — Gamescom 2026", valeurPremiere: "est. 300–800 $/licence trailer", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Rym Games", ville: "Casablanca", type: "Studio de jeux", pourquoi: "Fondé par alumni Ubisoft Casablanca — musique de menus/trailers", canal: "Site/LinkedIn (recherche)", source: "Game Developer + Wikipedia (subsidiaries Ubisoft)", valeurPremiere: "est. 300–800 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  // Vidéaste & événementiel (mariages = acheteurs licences fréquents)
  { nom: "Artiste Media Agency", ville: "Casablanca", type: "Vidéographie mariage/cinéma", pourquoi: "Films de mariage — licences musicales à chaque prestation", canal: "Instagram (DM pro)", source: "Instagram public — vitrine", valeurPremiere: "est. 50–150 $/licence", statut: "non-contacte", prochaine: "Après autorisation — offre mariage/cinéma" },
  { nom: "UMI Visuals", ville: "Casablanca", type: "Vidéaste freelance", pourquoi: "Tournage & montage — fond musical systématique", canal: "Instagram (DM)", source: "Instagram public", valeurPremiere: "est. 50–150 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
  { nom: "Liveshow.ma", ville: "Casablanca", type: "Plateforme événementielle", pourquoi: "Agence d'événements & prestataires — contenus vidéo récurrents", canal: "liveshow.ma", source: "liveshow.ma", valeurPremiere: "est. 100–300 $/licence", statut: "non-contacte", prochaine: "Après autorisation" },
];

/* ---------- F. Vérité revenue — trois états séparés ---------- */

export const REVENUE_TRUTH = [
  { etat: "Pipeline projeté (estimations)", valeur: "≈ 5 800–17 000 $ (scénarios 1re licence par prospect — NON contractuel)", note: "Somme des fourchettes du pipeline si chaque prospect convertissait — hypothèse haut de fourchette b2b basique" },
  { etat: "Facturé (devis accepté, signé)", valeur: "0 $", note: "Aucun devis envoyé ni accepté à ce jour" },
  { etat: "Encaissé (argent reçu)", valeur: "0 $", note: "Compteur de vérité — il ne bouge que sur preuve de paiement" },
];

/* ---------- F2. Validation v6 — revue musicale + QC maîtrise (23 déc. 2026) ---------- */

export const V6_VALIDATION = {
  revue: {
    verdicts: [
      { id: "STB-01", titre: "Rain on Tape", note: "4/5", verdict: "solide, idiomatique, honnête — commercialisable en l'état pour usages de fond" },
      { id: "STB-02", titre: "Corner Café", note: "4/5", verdict: "la mieux réalisée du lot pour son lane (ambience retail)" },
      { id: "STB-04", titre: "Night Bus Home", note: "4/5", verdict: "intime, l'arc dynamique le plus vivant — podcast/éditorial confirmé" },
      { id: "EMB-01", titre: "Glacier Letters", note: "4,5/5", verdict: "la plus originale — flagship premium réservé à la vente directe" },
    ],
    decision: "Ne PAS rendre 6 titres de plus pour grossir le catalogue : corriger les 2 réserves, faire valider par 3 auditeurs humains, puis engager la vente directe B2B.",
    docs: "TIVELA_v6_Revue_Musicale.docx · TIVELA_v6_Fiche_Ecoute.docx · TIVELA_v6_Dossier_Droits.docx · TIVELA_v6_Revue_AudioSparx.docx (download/)",
  },
  qcMastering: [
    { id: "STB-01", lufs: -16.9, lra: 0.9, tp: -7.0, corr: 0.8, sous500: "86 %", plus2k: "1,3 %" },
    { id: "STB-02", lufs: -16.6, lra: 4.3, tp: -5.4, corr: 0.82, sous500: "87 %", plus2k: "1,2 %" },
    { id: "STB-04", lufs: -16.4, lra: 13.0, tp: -6.3, corr: 0.77, sous500: "86 %", plus2k: "1,9 %" },
    { id: "EMB-01", lufs: -16.8, lra: 9.6, tp: -5.7, corr: 0.62, sous500: "87 %", plus2k: "0,2 %" },
  ],
  ameliorations: [
    "1 · Remontée de présence 2-6 kHz (+1,5 à +2 dB shelf) — à confirmer par A/B en panel d'écoute",
    "2 · Cut 15 s d'EMB-01 : envisager la fenêtre LIFT plutôt que l'intro clairsemée",
    "3 · Variante STB-04 sans sirène pour usage podcast strict",
    "4 · Boucle 60 s seamless pour l'in-store (Vague suivante)",
    "5 · Édits étendus 3 min+ à la demande client",
    "6 · Diversification instrumentale Vague 2 (briefs Cassette Royale / Nourbahja déjà écrits)",
  ],
  protocoleEcoute: "Panel de 3 auditeurs (dirigeant + 2 externes), écoute en aveugle codes A/B/C/D/E, comparaison à 2 références commerciales, règle de sortie : moyenne ≥ 3,5/5 = Go externe ; tout critère ≤ 2 chez 2 auditeurs = blocage.",
};

/* ---------- G. Règles d'outreach (non-négociables) ---------- */

export const OUTREACH_RULES = [
  "Aucun message, email, DM ou soumission envoyé sans autorisation explicite du dirigeant.",
  "Aucun contact inventé : chaque entrée du pipeline vient d'une source publique citée.",
  "Aucun contrat signé, aucun frais engagé (budget > 0 $) sans approbation.",
  "Toute valeur « estimée » est marquée comme telle — jamais présentée comme acquise.",
  "Les soumissions places de marché (AudioSparx) passent aussi par autorisation — le dossier est prêt, l'envoi attend le feu vert.",
];

/* ---------- H. Vérification des affirmations recherche (v5) ---------- */

export const CLAIM_CHECK = [
  { claim: "Les bibliothèques stock traditionnelles rejettent la musique AI (2026)", verdict: "VÉRIFIÉ", preuve: "Pond5 help center (interdiction explicite) + dynamoi (rev. oct. 2026) + Soundstripe public anti-AI + Bandcamp janv. 2026" },
  { claim: "AudioSparx accepte le contenu AI et paie ~50 %", verdict: "CORRIGÉ (v6)", preuve: "Accord de licence officiel relu intégralement le 23 déc. 2026 : la part du concédant est 40 % des recettes brutes — l'ancienne fourchette ~50 % venait de sources secondaires. Position AI confirmée ouverte sous garantie d'autorial humain + indemnisation" },
  { claim: "Songtradr fermé aux dépôts self-serve", verdict: "VÉRIFIÉ", preuve: "support.songtradr.com + groupes pros (sept. 2026)" },
  { claim: "Sync indie film/documentaire 500–2 500 $/placement", verdict: "PARTIELLEMENT VÉRIFIÉ", preuve: "retours superviseurs + guides pros (2025-26) — fourchette US/EU, pas de donnée MENA dure" },
  { claim: "Licence directe B2B 25–500 $+", verdict: "VÉRIFIÉ", preuve: "niew.ai modèle revenus + dynamoi (50–200 $+) — convergence multi-sources" },
  { claim: "RPM YouTube lofi 0,5–1,2 $", verdict: "ESTIMATION", preuve: "données créateurs anecdotiques agrégées — pas de dataset public fermé" },
  { claim: "Spotify ~3 $/1 000 streams côté enregistrement", verdict: "VÉRIFIÉ", preuve: "niew.ai ~2,97 $ + Loud&Clear — cohérent" },
  { claim: "Œuvres 100 % AI sans copyright US (droits faibles pour licencier)", verdict: "VÉRIFIÉ", preuve: "US Copyright Office — guideline IA ; c'est POURQUOI la chaîne humaine documentée TIVELA est structurelle" },
];

/* ---------- I. Modèles d'outreach — PRÊTS, jamais envoyés (autorisation requise) ---------- */

export interface OutreachTemplate {
  id: string;
  cible: string;
  objet: string;
  corps: string[];
}

export const OUTREACH_TEMPLATES: OutreachTemplate[] = [
  {
    id: "A",
    cible: "Agences com / pub / digital (Maroc)",
    objet: "Musique originale sous licence — catalogue TIVELA (cuts 15/30/60 s)",
    corps: [
      "Bonjour [Prénom / équipe],",
      "Je suis [Prénom], fondateur de TIVELA LABEL (Casablanca) — label instrumental ambient/lofi, production AI-assistée pleinement déclarée, masters et publishing 100 % maison. Concrètement : one-stop, une seule signature, aucun tiers à clearer.",
      "Je repère votre travail sur [projet/campagne précis] — je vous écris parce que vos films de marque consomment des cues musicales en continu.",
      "Quatre cues sont déjà rendues et écoutables : tivela-label.vercel.app/licensing (master + cuts 15/30/60 s). Licences web dès 150 $, corporate dès 300 $, devis écrit sous 48 h.",
      "Si un brief musique arrive sur un prochain film, je peux envoyer une sélection ciblée — ou produire une cue sur mesure (tonalité, tempo, instrumentation ajustables).",
      "Bien à vous,",
      "[Prénom] — TIVELA LABEL · [email de contact]",
    ],
  },
  {
    id: "B",
    cible: "Maisons de production audiovisuelle / cinéma",
    objet: "Cues instrumentaux one-stop pour vos films — 4 masters déjà rendus",
    corps: [
      "Bonjour [Prénom / équipe],",
      "TIVELA LABEL (Casablanca) produit des cues instrumentaux originaux — ambient cinématique et lofi — avec une chaîne d'auteur documentée et une production AI-assistée déclarée. Masters et publishing détenus à 100 % par le label : une licence, une signature.",
      "Quatre masters Vague 1 sont rendus et écoutables : tivela-label.vercel.app/licensing — chaque cue livre master + stems + cuts 15/30/60 s. Film indépendant / documentaire dès 600 $ par placement, campagne TV sur devis.",
      "Je peux préparer une sélection alignée sur vos projets en cours ([référence de film/série]) — ou un cue sur mesure si le brief l'exige.",
      "Bien à vous,",
      "[Prénom] — TIVELA LABEL · [email de contact]",
    ],
  },
  {
    id: "C",
    cible: "Relance courte (J+7)",
    objet: "Re: Musique originale sous licence — catalogue TIVELA",
    corps: [
      "Bonjour [Prénom],",
      "Je me permets une relance — je sais que les briefs musique arrivent souvent au dernier moment. Le catalogue (4 masters + cuts 15/30/60 s) reste écoutable ici : tivela-label.vercel.app/licensing.",
      "Un simple « envoyez une sélection » suffit pour recevoir 3 cues ciblées. Sinon, dites-moi simplement « pas maintenant » et je ne reviendrai qu'au prochain trimestre.",
      "[Prénom] — TIVELA LABEL",
    ],
  },
  {
    id: "D",
    cible: "Gaming / studios internationaux (EN)",
    objet: "Original instrumental cues — one-stop licensing (4 masters online)",
    corps: [
      "Hi [First name],",
      "I run TIVELA LABEL (Casablanca) — an instrumental label (ambient / lofi / retro grooves) with fully disclosed AI-assisted production and 100% in-house masters and publishing: one signature clears both sides.",
      "Four Wave-1 masters with 15/30/60 s cuts are live at tivela-label.vercel.app/licensing. Trailer / in-game licenses from $300, custom cues on brief (key, tempo, instrumentation adjustable).",
      "If a project needs music, I can send a targeted selection — or produce to brief.",
      "Best,",
      "[First name] — TIVELA LABEL · [contact email]",
    ],
  },
];
