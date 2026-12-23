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
  /** real background footage (Pexels) shown as an accent band on the artist page */
  video?: string;
  videoPoster?: string;
  videoCaption?: string;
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
    image: "/images/odella-june.jpg",
    heroImage: "/images/hero-odella.jpg",
    video: "/videos/vinyl-spin.mp4",
    videoPoster: "/images/poster-vinyl-spin.jpg",
    videoCaption: "The needle finds the groove — every TIVELA master cut for warmth.",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Brand flagship — Wave 1. Persona vitrine : croissance par canaux propres (TikTok 'parents react', YouTube), les recommandations algorithmiques Spotify étant fermées par défaut aux personas IA.",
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
    image: "/images/cassette-royale.jpg",
    heroImage: "/images/hero-cassette.jpg",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Wave 2. Retro gaming / brand-content sync + playlists conduite — versions instrumentales d'abord.",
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
    image: "/images/static-bloom.jpg",
    heroImage: "/images/hero-static.jpg",
    video: "/videos/rain-window.mp4",
    videoPoster: "/images/poster-rain-window.jpg",
    videoCaption: "2 a.m. somewhere — the sound the catalog is built for.",
    platforms: ["Spotify", "YouTube", "Apple Music"],
    strategy:
      "Priority 2 — Volume engine. Lofi/soul : 2–3 sorties/mois, mixes longs YouTube 3×/semaine, playlists algorithmiques instrumentales — zéro exposition vocal-IA.",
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
    image: "/images/embernorth.jpg",
    heroImage: "/images/hero-ember.jpg",
    video: "/videos/ember-fog.mp4",
    videoPoster: "/images/poster-ember-fog.jpg",
    videoCaption: "Glacial valleys, one warm ember — the sound of Glacier Letters.",
    platforms: ["Spotify", "YouTube", "Apple Music"],
    strategy:
      "Priority 1 — sync-first. Ambient/cinematic : la ligne la plus bankable du label (sync + long-form + zéro risque vocal). 1–2 sorties/mois + catalogue non-exclusif en libraries.",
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
    image: "/images/malima.jpg",
    heroImage: "/images/hero-malima.jpg",
    platforms: ["Spotify", "YouTube", "TikTok", "Apple Music"],
    strategy:
      "Wave 3. Afropop vocal = pari le plus dur (badge persona + détection vocale) — on attend que les audiences des canaux propres existent.",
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
    image: "/images/nourbahja.jpg",
    heroImage: "/images/hero-nourbahja.jpg",
    platforms: ["Spotify", "YouTube", "TikTok", "Deezer", "Apple Music"],
    strategy:
      "Wave 2. Marché domicile : B2B direct Maroc/MENA (publicités, OTT, tourisme, hôtellerie) + Deezer francophone avec chaîne humaine documentée — différenciation maximale, pool mondial plus petit.",
  },
];

export function getArtist(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Console data (French) — private operations dashboard               */
/* ------------------------------------------------------------------ */

export const PIPELINE = [
  { artist: "Embernorth", lane: "Volume", genre: "Ambient", single: "Glacier Letters", cible: "Vague 1 · Q1 2027", statut: "Écriture & démo" },
  { artist: "Static Bloom", lane: "Volume", genre: "Lofi Soul", single: "Rain on Tape", cible: "Vague 1 · Q1 2027", statut: "Écriture & démo" },
  { artist: "Odella June", lane: "Nostalgie", genre: "Retro Soul", single: "Slow Gold", cible: "Vague 1 · Q1 2027", statut: "Écriture & démo" },
  { artist: "Cassette Royale", lane: "Nostalgie", genre: "Synth-Funk", single: "Electric Boulevard", cible: "Vague 2 · Q2 2027", statut: "Écriture & démo" },
  { artist: "Nourbahja", lane: "Croissance", genre: "Maghreb Fusion", single: "Nuit de Casablanca", cible: "Vague 2 · Q2 2027", statut: "Écriture & démo" },
  { artist: "Malima", lane: "Croissance", genre: "Afropop", single: "Accra Sunrise", cible: "Vague 3 · Q3 2027", statut: "Écriture & démo" },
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
    slug: "tivela-sequences-first-releases-in-three-waves",
    title: "TIVELA Sequences Its First Releases in Three Commercial Waves",
    date: "December 23, 2026",
    year: "2026",
    excerpt:
      "Instrumentals first, personas second, vocal afropop last: the label sequences its launch around verified platform economics rather than a simultaneous splash.",
    image: "/images/news-roster.jpg",
    body: [
      "TIVELA LABEL has sequenced its launch into three waves. Wave 1 (Q1 2027) opens with the two instrumental lines — Embernorth's ambient 'Glacier Letters' and Static Bloom's lofi 'Rain on Tape' — alongside Odella June's 'Slow Gold' as the label's brand flagship.",
      "Wave 2 (Q2 2027) follows with Cassette Royale's synth-funk and Nourbahja's Maghreb fusion, the label's home-market artist. Wave 3 (Q3 2027) completes the founding slate with Malima's afropop debut, timed to audiences the label will have built by then.",
      "The sequence follows the label's reading of 2026 platform economics: instrumental catalogs carry zero vocal-detection risk, compound fastest across playlists and long-form listening, and are the most licensable asset class — while vocal personas are excluded by default from algorithmic recommendations and must be grown through owned channels first.",
    ],
  },
  {
    slug: "sync-desk-opens-for-the-instrumental-catalog",
    title: "Sync Desk Opens for the Instrumental Catalog",
    date: "December 23, 2026",
    year: "2026",
    excerpt:
      "One-stop licensing is live: masters and publishing owned 100% in-house, written quotes within 48 hours, stems and alternate cuts with every master.",
    image: "/images/hero-ember.jpg",
    body: [
      "TIVELA LABEL's sync desk is open for business. The instrumental catalog — Embernorth's ambient and cinematic line, Static Bloom's lofi and chill cuts, Cassette Royale's retro grooves — is available for advertising, OTT, documentary, brand content and in-store use, worldwide.",
      "Every track in the catalog is one-stop: masters and publishing are owned entirely by the label, with no third-party clears and no sub-publishers. Compositions originate as human-written briefs in the TIVELA songwriting room, and AI-assisted credits are declared per track through DDEX metadata on every release.",
      "Written quotes are returned within 48 hours of a brief, with stems and 15/30/60-second alternate cuts delivered alongside the master. Requests: sync@tivela.ma.",
    ],
  },
  {
    slug: "tivela-label-unveils-founding-roster",
    title: "TIVELA LABEL Unveils Its Founding Roster of Six Artists",
    date: "December 22, 2026",
    year: "2026",
    excerpt:
      "Six original virtual artists across three strategic lines — Nostalgia, Volume and Growth — mark the first slate of the Casablanca-based AI-assisted music house.",
    image: "/images/news-roster.jpg",
    body: [
      "TIVELA LABEL today presents its founding roster: six original virtual artists — Odella June, Cassette Royale, Static Bloom, Embernorth, Malima and Nourbahja — each with a defined universe, a debut single already written and a clear lane strategy.",
      "The roster is deliberately built across three lines. Nostalgia pairs retro soul and synth-funk with the audiences most loyal to catalog listening. Volume powers lofi and ambient lanes where consistent output compounds playlist surface. Growth positions afropop and Maghreb fusion where streaming rises fastest and virtual competition is thinnest.",
      "Every artist follows the same production model: lyrics written by the TIVELA songwriting room, AI-assisted production under full DDEX credit disclosure, and human curation on every release decision. The first singles are scheduled for Q1 2027.",
    ],
  },
  {
    slug: "first-singles-scheduled-q1-2027",
    title: "Six Debut Singles Scheduled Across Three 2027 Waves",
    date: "December 18, 2026",
    year: "2026",
    excerpt:
      "Six debut singles enter final production across three launch waves — see today's sequencing announcement for the calendar.",
    image: "/images/news-singles.jpg",
    body: [
      "TIVELA LABEL confirms its first release windows: the founding roster debuts across 2027 in three commercial waves — instrumentals first in Q1, Cassette Royale and Nourbahja in Q2, Malima in Q3 — distributed globally on all major platforms.",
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
    image: "/images/news-disclosure.jpg",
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
    image: "/images/news-studio.jpg",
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
    image: "/images/news-distro.jpg",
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
    image: "/images/hero-odella.jpg",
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
