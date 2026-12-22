export type Lane = "nostalgia" | "volume" | "growth";

export interface Artist {
  slug: string;
  name: string;
  lane: Lane;
  genre: string;
  genreTags: string[];
  oneLiner: string;
  universe: string[]; // paragraphs
  debutTitle: string;
  debutDate: string;
  chorus: string[] | null; // human-written lyric excerpt (null for instrumentals)
  image: string;
  heroImage: string;
  platforms: string[];
  strategy: string;
}

export const LANES: Record<Lane, { title: string; tagline: string; detail: string }> = {
  nostalgia: {
    title: "Nostalgia",
    tagline: "Proven revenue lane for AI-assisted artists",
    detail:
      "Vintage soul, 60s–80s revival. The most documented category of successful AI-assisted music: listeners aged 35+ play it on repeat and share it with family. Lowest audience resistance, strongest playlist longevity.",
  },
  volume: {
    title: "Volume",
    tagline: "Playlist economics — steady background streaming",
    detail:
      "Lofi, chill and ambient instrumental lanes where total catalogue size compounds. Music for studying, sleeping and focusing: the most reliable recurring stream profile on Spotify and YouTube.",
  },
  growth: {
    title: "Growth",
    tagline: "Rising markets, first-mover personas",
    detail:
      "Afropop and Maghreb fusion: two of the fastest-growing audiences on streaming platforms, with far fewer virtual artists competing for attention. Our Morocco home base gives Nourbahja a real local edge.",
  },
};

export const ARTISTS: Artist[] = [
  {
    slug: "odella-june",
    name: "Odella June",
    lane: "nostalgia",
    genre: "Retro Soul",
    genreTags: ["Retro Soul", "60s Revival", "Vinyl Warmth"],
    oneLiner: "A voice like slow honey over vinyl crackle.",
    universe: [
      "Odella June sings the golden Sunday your parents still remember — Motown strings, gospel-tinged backing vocals, handclaps and a warmth you can almost touch. Her songs live in that rare place where a scar becomes a melody.",
      "She is TIVELA's flagship artist: the first voice of the label and the spearhead of our 'play it for your parents' strategy. Deceptively simple melodies, unmistakably human words, produced with a reverent, tape-saturated 60s soul hand.",
    ],
    debutTitle: "Slow Gold",
    debutDate: "Q1 2027",
    chorus: [
      "Pour it slow like gold, let the morning break,",
      "Every scar I wear is a song I make,",
      "Hold the last note long, let the needle find",
      "The sweetest hurt I know — your heart next to mine.",
    ],
    image: "/images/odella-june.png",
    heroImage: "/images/hero-odella.png",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Flagship. Nostalgia lane leader: TikTok 'parents react' content angle, editorial soul playlists, vinyl-crackle visual identity.",
  },
  {
    slug: "cassette-royale",
    name: "Cassette Royale",
    lane: "nostalgia",
    genre: "Synth-Funk",
    genreTags: ["Synth-Funk", "80s Disco Revival", "Neon Groove"],
    oneLiner: "Chrome sunsets, keytar solos, electric boulevards.",
    universe: [
      "Cassette Royale is what happens when a 1985 arcade falls in love with a funk band. Slap bass, talk-box hooks, neon synth stabs and a bass drum that sounds like a chrome door closing on a summer night.",
      "Built for dance floors and driving playlists, for everyone who ever rewound a cassette with a pen. High-energy, radio-ready, engineered for repeat plays and TikTok sync moments.",
    ],
    debutTitle: "Electric Boulevard",
    debutDate: "Q1 2027",
    chorus: [
      "We drive the boulevard on electric light,",
      "Chrome hearts burning like a neon night,",
      "Play it back, play it back on the radio,",
      "We were gold, we were chrome, we were electric.",
    ],
    image: "/images/cassette-royale.png",
    heroImage: "/images/hero-cassette.png",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Second flagship of the nostalgia lane: driving/dance playlists, 80s-nostalgia TikTok trends, high BPM content sync.",
  },
  {
    slug: "static-bloom",
    name: "Static Bloom",
    lane: "volume",
    genre: "Lofi Soul",
    genreTags: ["Lofi Soul", "Chillhop", "Study & Sleep"],
    oneLiner: "Rainy windows, warm tape hiss, a cat asleep on the sill.",
    universe: [
      "Static Bloom is the label's late-night heartbeat: lofi soul chords, dusty drums, rain sounds and a warmth that makes 2 a.m. feel like home. No rush, no noise — just loops that hold you gently.",
      "Purpose-built for study, sleep and chill playlists — the most reliable recurring streaming profile in the business. Volume lane workhorse: short tracks, high catalogue velocity, endless playlist surface.",
    ],
    debutTitle: "Rain on Tape",
    debutDate: "Q1 2027",
    chorus: [
      "Rain on tape, keep the city low,",
      "Coffee steam and a gentle glow,",
      "One more loop before I sleep,",
      "Rain on tape, the night runs deep.",
    ],
    image: "/images/static-bloom.png",
    heroImage: "/images/hero-static.png",
    platforms: ["Spotify", "YouTube", "Apple Music"],
    strategy:
      "Volume engine: 2–3 releases per month, targeting lofi/study/sleep algorithmic playlists + long-form YouTube mixes.",
  },
  {
    slug: "embernorth",
    name: "Embernorth",
    lane: "volume",
    genre: "Ambient Cinematic",
    genreTags: ["Ambient", "Cinematic", "Focus & Sleep"],
    oneLiner: "Embers drifting over glacial valleys.",
    universe: [
      "Embernorth writes film scores for feelings that don't have names yet: glacial pads, piano notes like falling snow, and one warm ember of hope moving slowly across a white landscape.",
      "Ambient and cinematic instrumental for focus, sleep and sync licensing — long-form YouTube listening and background playlists. Human-directed curation and arrangement on every piece.",
    ],
    debutTitle: "Glacier Letters",
    debutDate: "Q1 2027",
    chorus: null,
    image: "/images/embernorth.png",
    heroImage: "/images/hero-ember.png",
    platforms: ["Spotify", "YouTube", "Apple Music"],
    strategy:
      "Volume + sync lane: 1–2 releases per month, long-form YouTube mixes, ambient/focus playlists, sync licensing catalogue.",
  },
  {
    slug: "malima",
    name: "Malima",
    lane: "growth",
    genre: "Afropop",
    genreTags: ["Afropop", "Afrobeats", "Highlife Flavour"],
    oneLiner: "Golden-hour dancer, drums like a sunrise.",
    universe: [
      "Malima means 'the moment the sun decides to stay'. Highlife-flavoured afrobeats with warm guitar lines, rolling percussion and choruses made for dancing until the morning comes.",
      "Afropop is one of the fastest-growing genres on streaming, with global playlist infrastructure — and almost no virtual artists competing in it. Malima is our first-mover bet on that wave.",
    ],
    debutTitle: "Accra Sunrise",
    debutDate: "Q1 2027",
    chorus: [
      "Wake the drums, let the sun rise slow,",
      "Accra gold on the radio,",
      "Move with me 'til the morning comes,",
      "We are young, we are drums, we are one.",
    ],
    image: "/images/malima.png",
    heroImage: "/images/hero-malima.png",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Growth lane lead: afrobeats playlists (global + diaspora), dance challenge formats on TikTok, summer seasonal pushes.",
  },
  {
    slug: "nourbahja",
    name: "Nourbahja",
    lane: "growth",
    genre: "Maghreb Fusion",
    genreTags: ["Maghreb Fusion", "Raï Pop", "Darija & French"],
    oneLiner: "Lanterns in a riad, raï hearts, modern pop bones.",
    universe: [
      "Nourbahja — from nour (light) and bahja (joy) — fuses Moroccan raï warmth with modern pop production: zellige-patterned melodies, French and Darija lyrics, and a chorus built for Casablanca nights.",
      "Our home-market signature. Maghreb and francophone audiences are massively underserved by virtual artists, and TIVELA's Moroccan roots give this artist an authentic cultural anchor no offshore label can copy.",
    ],
    debutTitle: "Nuit de Casablanca",
    debutDate: "Q1 2027",
    chorus: [
      "Nuit de Casablanca, les lanternes respirent,",
      "La ville chante en or sous le ciel qui m'attend,",
      "Danse avec moi jusqu'au matin du monde,",
      "Nuit de Casablanca — mon cœur est ton port.",
    ],
    image: "/images/nourbahja.png",
    heroImage: "/images/hero-nourbahja.png",
    platforms: ["Spotify", "YouTube", "TikTok", "Deezer", "Apple Music"],
    strategy:
      "Growth lane, home market: Morocco + francophone Europe playlists, Deezer (strong Maghreb presence), local TikTok scenes.",
  },
];

export function getArtist(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Console data (French) — private operations dashboard               */
/* ------------------------------------------------------------------ */

export const PIPELINE = [
  { artist: "Odella June", lane: "Nostalgie", genre: "Retro Soul", single: "Slow Gold", cible: "Q1 2027", statut: "Écriture & démo" },
  { artist: "Cassette Royale", lane: "Nostalgie", genre: "Synth-Funk", single: "Electric Boulevard", cible: "Q1 2027", statut: "Écriture & démo" },
  { artist: "Static Bloom", lane: "Volume", genre: "Lofi Soul", single: "Rain on Tape", cible: "Q1 2027", statut: "Écriture & démo" },
  { artist: "Embernorth", lane: "Volume", genre: "Ambient", single: "Glacier Letters", cible: "Q1 2027", statut: "Écriture & démo" },
  { artist: "Malima", lane: "Croissance", genre: "Afropop", single: "Accra Sunrise", cible: "Q1 2027", statut: "Écriture & démo" },
  { artist: "Nourbahja", lane: "Croissance", genre: "Maghreb Fusion", single: "Nuit de Casablanca", cible: "Q1 2027", statut: "Écriture & démo" },
];

export const FINANCE_COSTS = [
  { poste: "DistroKid Ultimate (multi-artistes, sorties illimitées)", cout: "≈ 90 $ / an" },
  { poste: "Suno Premier (60 téléchargements / mois, droits commerciaux)", cout: "≈ 360 $ / an" },
  { poste: "Mastering (BandLab gratuit ou eMastered illimité)", cout: "0 – 468 $ / an" },
  { poste: "Content ID DistroKid (≈ 36 singles)", cout: "≈ 180 $ / an" },
  { poste: "Pitch playlists (SubmitHub / Groover, budget test)", cout: "100 – 200 $ / an" },
  { poste: "Site + dashboard + API (Vercel, déjà en place)", cout: "0 $ / an" },
];

export const FINANCE_SCENARIOS = [
  {
    nom: "Prudent",
    hypothese: "Catalogue 60 titres, pas de percée, ~75 000 streams / mois",
    streams: "75 000 / mois",
    revenus: "≈ 225 – 375 $ / mois",
    an: "≈ 2 700 – 4 500 $ / an",
    pourcentage: 18,
  },
  {
    nom: "Réaliste",
    hypothese: "Catalogue 120 titres, 2 titres en playlists algorithmiques, ~400 000 streams / mois + YouTube",
    streams: "400 000 / mois",
    revenus: "≈ 1 200 – 2 000 $ / mois",
    an: "≈ 14 400 – 24 000 $ / an",
    pourcentage: 55,
  },
  {
    nom: "Ambitieux",
    hypothese: "1 moment viral TikTok + 2 artistes en playlists éditoriales, ~1,5 M streams / mois + YouTube 5 M vues / mois",
    streams: "1,5 M / mois",
    revenus: "≈ 4 500 – 7 500 $ / mois",
    an: "≈ 54 000 – 90 000 $ / an",
    pourcentage: 100,
  },
];

export const PLAYBOOK = [
  {
    step: "01",
    title: "Écriture humaine",
    detail:
      "Paroles et toplines écrites par le songwriting room TIVELA (humain). C'est le socle : des paroles originales signées d'un auteur humain qualifient l'œuvre en « AI-assisted » et non « full-AI » — condition indispensable pour rester monétisable sur YouTube / Tidal / Deezer fin 2026.",
  },
  {
    step: "02",
    title: "Génération multi-candidats",
    detail:
      "Génération de 20 à 50 versions par titre via Suno (API sunoapi.org ou interface) à partir des paroles et d'une fiche de style par artiste (tempo, instruments, voix, mood). Coût marginal quasi nul.",
  },
  {
    step: "03",
    title: "Curation humaine",
    detail:
      "Écoute et sélection des 1–2 meilleures versions (hook, justesse, mix). Règle : sortir seulement ce qu'on écouterait en boucle. Pas de sortie de masse non triée (anti-spam Spotify / procès UMG).",
  },
  {
    step: "04",
    title: "Finalisation",
    detail:
      "Mastering léger vers le loudness cible des plateformes (BandLab / eMastered), artwork par univers (stylisé non photoréaliste — évite le badge « AI Persona » de Spotify).",
  },
  {
    step: "05",
    title: "Métadonnées DDEX",
    detail:
      "Déclaration des crédits IA par piste (vocals / instrumentation / composition / post-production / lyrics) + crédits humains (auteur, directeur artistique). Registre : ISRC, copyright au nom du label.",
  },
  {
    step: "06",
    title: "Distribution & pitch",
    detail:
      "DistroKid Ultimate, single tous les 4–6 semaines par artiste, vendredi. Pitch Spotify for Artists ≥ 7 jours avant la sortie, SubmitHub/Groover sur curateurs « Hybrid AI+Human ».",
  },
];

/* ------------------------------------------------------------------ */
/* News (contenu original TIVELA)                                     */
/* ------------------------------------------------------------------ */

export interface NewsItem {
  slug: string;
  title: string;
  date: string; // affichage
  year: string;
  excerpt: string;
  image: string;
  body: string[];
}

export const NEWS: NewsItem[] = [
  {
    slug: "tivela-label-unveils-founding-roster",
    title: "TIVELA LABEL Unveils Its Founding Roster of Six Artists",
    date: "December 22, 2026",
    year: "2026",
    excerpt:
      "Six original virtual artists across three strategic lines — Nostalgia, Volume and Growth — mark the first slate of the Casablanca-based AI-assisted music house.",
    image: "/images/news-roster.png",
    body: [
      "TIVELA LABEL today presents its founding roster: six original virtual artists — Odella June, Cassette Royale, Static Bloom, Embernorth, Malima and Nourbahja — each with a defined universe, a debut single already written and a clear lane strategy.",
      "The roster is deliberately built across three lines. Nostalgia pairs retro soul and synth-funk with the audiences most loyal to catalog listening. Volume powers lofi and ambient lanes where consistent output compounds playlist surface. Growth positions afropop and Maghreb fusion where streaming rises fastest and virtual competition is thinnest.",
      "Every artist follows the same production model: lyrics written by the TIVELA songwriting room, AI-assisted production under full DDEX credit disclosure, and human curation on every release decision. The first singles are scheduled for Q1 2027.",
    ],
  },
  {
    slug: "first-singles-scheduled-q1-2027",
    title: "First Singles Scheduled for Q1 2027 Across All Three Lines",
    date: "December 18, 2026",
    year: "2026",
    excerpt:
      "Six debut singles enter final production, targeting a cadence of one release per artist every four to six weeks after launch.",
    image: "/images/news-singles.png",
    body: [
      "TIVELA LABEL confirms its first release window: the six debut singles of the founding roster are scheduled for the first quarter of 2027, distributed globally on all major platforms.",
      "Odella June's \u201cSlow Gold\u201d, Cassette Royale's \u201cElectric Boulevard\u201d, Static Bloom's \u201cRain on Tape\u201d, Embernorth's \u201cGlacier Letters\u201d, Malima's \u201cAccra Sunrise\u201d and Nourbahja's \u201cNuit de Casablanca\u201d will open the catalog.",
      "After launch, the label moves to a steady cadence: one single per artist every four to six weeks, released on Fridays with Spotify for Artists pitching at least seven days ahead of each drop.",
    ],
  },
  {
    slug: "tivela-commits-full-ai-credit-disclosure",
    title: "TIVELA Commits to Full AI-Credit Disclosure on Every Release",
    date: "December 10, 2026",
    year: "2026",
    excerpt:
      "The label adopts DDEX credit declarations on all tracks — stating exactly which parts of each song are AI-performed and which are human-written.",
    image: "/images/news-disclosure.png",
    body: [
      "TIVELA LABEL announces a disclosure policy it considers non-negotiable: every release carries machine-readable DDEX credits declaring the role of AI in vocals, instrumentation, composition and post-production, alongside the human credits of the songwriting room.",
      "The policy follows the direction taken by the major platforms, which in 2026 tightened monetization rules for fully-generated catalogs. TIVELA's position is simple: an honest catalog is a durable catalog.",
      "Listeners deserve to know what they are listening to, and platform partners deserve partners who follow the rules. Both are conditions for a long-term business.",
    ],
  },
  {
    slug: "songwriting-room-opens-casablanca",
    title: "The TIVELA Songwriting Room Opens in Casablanca",
    date: "December 2, 2026",
    year: "2026",
    excerpt:
      "The label's writing studio is now operational — every TIVELA song starts as a human-written lyric, melody idea and arrangement brief.",
    image: "/images/news-studio.png",
    body: [
      "TIVELA LABEL's songwriting room is officially operational in Casablanca. It is the heart of the house: every track in the catalog starts there as a human-written lyric and arrangement brief before any production begins.",
      "The room writes in English, French and Darija, matching the three markets the roster addresses — global playlists for the nostalgia lines, and home-market releases for Nourbahja's Maghreb audience.",
      "This is what separates AI-assisted from AI-generated: the words, the stories and the melodic intent are authored by people. The machines perform what the room imagines.",
    ],
  },
  {
    slug: "distrokid-ultimate-global-distribution",
    title: "TIVELA LABEL Adopts DistroKid Ultimate for Global Distribution",
    date: "November 28, 2026",
    year: "2026",
    excerpt:
      "Unlimited multi-artist releases, YouTube Content ID and full commercial rights selected as the label's distribution backbone.",
    image: "/images/news-distro.png",
    body: [
      "TIVELA LABEL has selected DistroKid Ultimate as its distribution backbone: unlimited releases across six artist accounts, YouTube Content ID on the full catalog, and full commercial rights on every master.",
      "The choice anchors the volume strategy: the lofi and ambient lines plan two to three releases per month, which requires a flat-cost distribution model rather than per-release fees.",
      "All masters and publishing shares remain owned by the label — distribution is a service, not a rights transfer.",
    ],
  },
  {
    slug: "why-we-build-artists-not-just-tracks",
    title: "Why We Build Artists, Not Just Tracks",
    date: "November 20, 2026",
    year: "2026",
    excerpt:
      "A catalog of anonymous tracks earns once; artists with names, faces and stories earn playlists, followers and repeat listens.",
    image: "/images/hero-odella.png",
    body: [
      "The cheapest way to flood streaming platforms is to publish anonymous tracks. It is also the fastest way to earn nothing: anonymous catalogs do not get followed, saved or playlisted — they get skipped.",
      "TIVELA builds artists instead: original personas with coherent universes, visual identities and stories. A listener who saves one Odella June single has a reason to look for the next one. That is the compounding effect the label is built around.",
      "Six artists, three lines, one catalog that grows more valuable every quarter — because it belongs to names people remember.",
    ],
  },
];

export function getNews(slug: string): NewsItem | undefined {
  return NEWS.find((n) => n.slug === slug);
}
