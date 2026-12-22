/**
 * TIVELA STUDIO — external API connection layer.
 * Every platform panel on the console reads from here.
 * Add real keys as environment variables (see .env.example); the dashboard
 * flips from "clés requises" to "connectée" automatically.
 */

export interface ConnectionStatus {
  id: string;
  name: string;
  purpose: string;
  envVars: string[];
  state: "ok" | "missing" | "manual" | "error";
  stateLabel: string;
  detail: string;
}

function env(...names: string[]): boolean {
  return names.every((n) => Boolean(process.env[n]));
}

export async function checkDeezerLive(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      "https://api.deezer.com/search?q=tivela%20label&limit=1",
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(timeout);
    return res.ok;
  } catch {
    return false;
  }
}

export async function getConnections(): Promise<ConnectionStatus[]> {
  const deezerLive = await checkDeezerLive();

  return [
    {
      id: "spotify",
      name: "Spotify Web API",
      purpose: "Streams, auditeurs mensuels, playlists, données par titre",
      envVars: ["SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET"],
      state: env("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET") ? "ok" : "missing",
      stateLabel: env("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET")
        ? "Connectée"
        : "Clés requises",
      detail:
        "Créer une app sur developer.spotify.com → Dashboard (Client ID + Client Secret). Les statistiques détaillées d'artistes passent par Spotify for Artists ; l'API publique couvre recherche, followers et catalogue.",
    },
    {
      id: "youtube",
      name: "YouTube Data API v3",
      purpose: "Vues, abonnés, watch time des chaînes TIVELA",
      envVars: ["YOUTUBE_API_KEY"],
      state: env("YOUTUBE_API_KEY") ? "ok" : "missing",
      stateLabel: env("YOUTUBE_API_KEY") ? "Connectée" : "Clé requise",
      detail:
        "Clé API Google Cloud (quota gratuit quotidien). Rapports de revenus complets via YouTube Analytics (compte chaîne requis).",
    },
    {
      id: "deezer",
      name: "Deezer API publique",
      purpose: "Recherche catalogue, présence des artistes TIVELA sur Deezer",
      envVars: [],
      state: deezerLive ? "ok" : "error",
      stateLabel: deezerLive ? "Connectée (test live OK)" : "Non joignable",
      detail: deezerLive
        ? "API publique sans clé — vérifiée en direct depuis le serveur (le panneau est déjà branché)."
        : "Test réseau échoué depuis le serveur (réessayer plus tard).",
    },
    {
      id: "suno",
      name: "Moteur de génération (Suno)",
      purpose: "Production des morceaux par API (pipeline automatisé)",
      envVars: ["SUNO_API_URL", "SUNO_API_KEY"],
      state: env("SUNO_API_URL", "SUNO_API_KEY") ? "ok" : "missing",
      stateLabel: env("SUNO_API_URL", "SUNO_API_KEY")
        ? "Endpoint configuré"
        : "URL + clés requises",
      detail:
        "API officielle en bêta fermée ; sunoapi.org et équivalents fournissent une API facturée aux crédits Suno. L'abonnement Suno Premier (60 téléchargements/mois) fournit les droits commerciaux.",
    },
    {
      id: "distrokid",
      name: "DistroKid (distribution)",
      purpose: "Sorties multi-plateformes, rapports de redevances",
      envVars: [],
      state: "manual",
      stateLabel: "Export CSV manuel",
      detail:
        "Pas d'API publique : les rapports de redevances s'importent en CSV depuis l'espace DistroKid (import natif dans le dashboard prévu).",
    },
    {
      id: "tiktok",
      name: "TikTok API",
      purpose: "Audience, tendances sonores, data marketing",
      envVars: ["TIKTOK_API_KEY"],
      state: env("TIKTOK_API_KEY") ? "ok" : "missing",
      stateLabel: env("TIKTOK_API_KEY") ? "Connectée" : "Clé requise",
      detail:
        "Accès développeur TikTok (approbation manuelle requise). En attendant : suivi des tendances via recherche publique et exports manuels.",
    },
  ];
}
