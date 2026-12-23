/* ================================================================== */
/* TIVELA LABEL — WAVE 1 AUDIO (masters rendered 23 déc. 2026)        */
/* Production chain: human-written composition scores (archived in   */
/* label scripts, dated) rendered by the in-house synthesis engine —  */
/* AI-assisted production, disclosed per label policy (DDEX).         */
/* ================================================================== */

export interface AudioTrack {
  id: string;
  titre: string;
  artiste: string;
  slug: string;
  mp3: string;
  duration: string;
  bpm: number;
  tonalite: string;
  ligne: string;
  desc: string;
  moods: string[];
  cuts: { label: string; file: string }[];
}

export const WAVE1_AUDIO: AudioTrack[] = [
  {
    id: "STB-01",
    titre: "Rain on Tape",
    artiste: "Static Bloom",
    slug: "stb-01-rain-on-tape",
    mp3: "/audio/stb-01-rain-on-tape.mp3",
    duration: "2:30",
    bpm: 82,
    tonalite: "F Maj",
    ligne: "Lofi & Chill",
    desc: "Vinyl piano and rhodes over rain and soft drums — cosy, nostalgic, focus.",
    moods: ["Cosy", "Nostalgic", "Focus"],
    cuts: [
      { label: "15 s", file: "/audio/cuts/stb-01-rain-on-tape-15s.mp3" },
      { label: "30 s", file: "/audio/cuts/stb-01-rain-on-tape-30s.mp3" },
      { label: "60 s", file: "/audio/cuts/stb-01-rain-on-tape-60s.mp3" },
    ],
  },
  {
    id: "STB-02",
    titre: "Corner Café",
    artiste: "Static Bloom",
    slug: "stb-02-corner-cafe",
    mp3: "/audio/stb-02-corner-cafe.mp3",
    duration: "2:30",
    bpm: 76,
    tonalite: "Bb Maj",
    ligne: "Lofi & Chill",
    desc: "Morning rhodes, felt piano and café ambience on a bossa-lite pulse.",
    moods: ["Morning", "Friendly", "Relaxed"],
    cuts: [
      { label: "15 s", file: "/audio/cuts/stb-02-corner-cafe-15s.mp3" },
      { label: "30 s", file: "/audio/cuts/stb-02-corner-cafe-30s.mp3" },
      { label: "60 s", file: "/audio/cuts/stb-02-corner-cafe-60s.mp3" },
    ],
  },
  {
    id: "STB-04",
    titre: "Night Bus Home",
    artiste: "Static Bloom",
    slug: "stb-04-night-bus-home",
    mp3: "/audio/stb-04-night-bus-home.mp3",
    duration: "2:40",
    bpm: 68,
    tonalite: "D Min",
    ligne: "Lofi & Chill",
    desc: "Felt piano and sub bass over the night city — intimate, sparse, returning.",
    moods: ["Nocturnal", "Intimate", "Homecoming"],
    cuts: [
      { label: "15 s", file: "/audio/cuts/stb-04-night-bus-home-15s.mp3" },
      { label: "30 s", file: "/audio/cuts/stb-04-night-bus-home-30s.mp3" },
      { label: "60 s", file: "/audio/cuts/stb-04-night-bus-home-60s.mp3" },
    ],
  },
  {
    id: "EMB-01",
    titre: "Glacier Letters",
    artiste: "Embernorth",
    slug: "emb-01-glacier-letters",
    mp3: "/audio/emb-01-glacier-letters.mp3",
    duration: "2:40",
    bpm: 72,
    tonalite: "D Min",
    ligne: "Ambient & Cinematic",
    desc: "Felt-piano letters over glacial pads and ice bells — vast, contemplative.",
    moods: ["Contemplative", "Vast", "Luminous melancholy"],
    cuts: [
      { label: "15 s", file: "/audio/cuts/emb-01-glacier-letters-15s.mp3" },
      { label: "30 s", file: "/audio/cuts/emb-01-glacier-letters-30s.mp3" },
      { label: "60 s", file: "/audio/cuts/emb-01-glacier-letters-60s.mp3" },
    ],
  },
];

export const WAVE1_STATS = {
  masters: 4,
  cuts: 12,
  lignes: ["Lofi & Chill (Static Bloom)", "Ambient & Cinematic (Embernorth)"],
  noteProduction:
    "Composed note-by-note in the TIVELA songwriting room, rendered by the label's own production engine — 100% in-house, no third-party samples, one-stop masters + publishing.",
};
