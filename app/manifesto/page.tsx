import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Manifesto",
  description:
    "Why TIVELA LABEL exists: a transparent, human-led, AI-assisted music house built for real listeners.",
};

const principles = [
  {
    n: "01",
    t: "The machines play. The humans write.",
    d: "Every song begins as a human-written lyric, melody idea and arrangement brief. AI is the orchestra that performs what our songwriting room imagines — never the composer of record, never the author of the words.",
  },
  {
    n: "02",
    t: "Original personas only.",
    d: "We never imitate existing artists, never clone real voices, never trade on anyone's name or likeness. Every TIVELA artist is an original character with an original universe — and deliberately stylized, non-photorealistic visuals.",
  },
  {
    n: "03",
    t: "Full disclosure, everywhere.",
    d: "AI credits are declared on every release (DDEX standard: vocals, instrumentation, composition, post-production, lyrics) alongside the human credits. Listeners deserve to know exactly what they are listening to.",
  },
  {
    n: "04",
    t: "Real listeners or nothing.",
    d: "We never buy streams, never use bots, never run artificial engagement. Streams that don't come from real people are not revenue — they are a liability. We earn placement on playlists, one listener at a time.",
  },
  {
    n: "05",
    t: "The catalog is a compounding asset.",
    d: "Rights ownership is the foundation of this house. Every master and every publishing share we create stays with the label — catalog value compounds over years, not weeks.",
  },
  {
    n: "06",
    t: "Respect the platforms' rules.",
    d: "Spotify, YouTube, Deezer, Tidal, TikTok and our distributor all set rules about AI-assisted music — and we follow them to the letter. Being a trusted partner of the platforms is a competitive advantage we refuse to gamble away.",
  },
];

export default function ManifestoPage() {
  return (
    <div className="pt-16">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="fade-up text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
          Manifesto
        </p>
        <h1 className="fade-up delay-1 font-display text-5xl mt-3 max-w-3xl leading-tight">
          A music house that says exactly what it is.
        </h1>
        <p className="fade-up delay-2 text-[#a9a9b1] max-w-2xl leading-relaxed mt-6">
          TIVELA LABEL is a home for digital artists: original personas,
          human-written songs, AI-assisted production, and absolute
          transparency. We exist to make music people genuinely love — and to
          build a catalog that pays for years.
        </p>

        <div className="gold-rule my-14" />

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {principles.map((p) => (
            <div key={p.n} className="card p-8">
              <p className="font-display text-[#c9a227] text-sm tracking-[0.3em]">
                {p.n}
              </p>
              <h2 className="font-display text-2xl mt-3">{p.t}</h2>
              <p className="text-sm text-[#a9a9b1] leading-relaxed mt-4">
                {p.d}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="font-display italic text-2xl text-[#e3c566]">
            “Nuit de Casablanca — mon cœur est ton port.”
          </p>
          <p className="text-xs tracking-[0.18em] uppercase text-[#8f8f98] mt-4">
            Nourbahja — debut single, Q1 2027
          </p>
          <Link
            href="/artists"
            className="inline-block mt-10 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8f6f14] via-[#c9a227] to-[#8f6f14] text-[#141419] font-semibold text-sm tracking-wide hover:brightness-110 transition"
          >
            Meet the six artists
          </Link>
        </div>
      </section>
    </div>
  );
}
