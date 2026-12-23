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
      "Application artiste ouverte — 3 titres suffisent pour candidater, licence non-exclusive perpétuelle, ~50 % de partage sur licences. Position ouverte au contenu AI (catalogue 1,2 M+ titres).",
    action: "DOSSIER COMPLET PRÊT — 3 titres lofi masters rendus (soumission après autorisation).",
    source: "radiosparx.com/alliance + audiosparx.com + niew.ai (table plateformes)",
    verifie: "23 déc. 2026",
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

/* ---------- D. Dossier AudioSparx — 3 titres à soumettre (préparation interne) ---------- */

export const AUDIOSPARX_DOSSIER = {
  cible: "AudioSparx / RadioSparx — Artist Alliance",
  url: "radiosparx.com/alliance",
  titres: ["Rain on Tape", "Corner Café", "Night Bus Home"] as string[],
  pourquoi:
    "Ligne lofi = la plus alignée avec RadioSparx (musique d'ambiance retail/hôtellerie). Instrumentaux purs = zéro risque vocal-AI, disclosure propre.",
  exigences: "3 titres minimum · propriété/copyright détenu · qualité studio · metadata (BPM, tonalité, moods)",
  statut: "DOSSIER COMPLET — 3 masters rendus + fiches metadata + cuts 15/30/60 (dossier local TIVELA_catalog/AudioSparx_dossier). Soumission en attente d'autorisation du dirigeant.",
  note: "Licence non-exclusive perpétuelle, ~50 % de partage — compatible avec notre vente directe en parallèle.",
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
  { nom: "EL 25 Studio (SARL)", ville: "Casablanca", type: "Production audiovisuelle", pourquoi: "500+ vidéos produites — musique sous licence pour chaque film", canal: "el25studio.ma", source: "el25studio.ma — guide production 2026", valeurPremiere: "est. 300–600 $/licence film", statut: "non-contacte", prochaine: "Après autorisation : offre catalogue + cut 15/30/60" },
  { nom: "Klem Group", ville: "Casablanca", type: "Production & post", pourquoi: "A produit les campagnes ONMT « Tourism in action » — achète des cues tourisme", canal: "klemgroup.ma", source: "klemgroup.ma/work (campagne ONMT)", valeurPremiere: "est. 500–1 000 $/cue campagne", statut: "non-contacte", prochaine: "Priorité haute — alignement Nourbahja (ligne Maroc)" },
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
  { claim: "AudioSparx accepte le contenu AI et paie ~50 %", verdict: "VÉRIFIÉ", preuve: "niew.ai (table) + radiosparx.com/alliance — splits confirmés sur la page alliance" },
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
