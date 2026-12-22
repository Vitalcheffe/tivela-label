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
    d: "We never imitate existing artists, never clone real voices, never trade on anyone's name or likeness. Every TIVELA artist is an original character with an original universe and a deliberately distinct visual identity.",
  },
  {
    n: "03",
    t: "Full disclosure, everywhere.",
    d: "AI credits are declared on every release — DDEX standard, track by track: vocals, instrumentation, composition, post-production, lyrics — alongside the human credits. Listeners deserve to know exactly what they are listening to.",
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
    <>
      <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
        <p className="eyebrow fade-up">Manifesto</p>
        <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2.2rem,5vw,4rem)] max-w-3xl">
          A music house that says exactly what it is.
        </h1>
        <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-2xl">
          TIVELA LABEL is a home for original digital artists: human-written
          songs, AI-assisted production and absolute transparency. We exist to
          make music people genuinely love — and to build a catalog that pays
          for years.
        </p>
      </section>

      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24">
          <div className="grid md:grid-cols-2 gap-x-16 gap-y-16">
            {principles.map((p) => (
              <div key={p.n} className="border-t-2 border-black pt-7">
                <p className="text-[0.8rem] font-black tracking-[0.2em]">{p.n}</p>
                <h2 className="text-[1.5rem] font-bold tracking-[-0.02em] leading-snug mt-4">
                  {p.t}
                </h2>
                <p className="text-sm text-muted leading-relaxed mt-5">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 text-center">
          <p className="statement text-[clamp(1.5rem,3.4vw,2.4rem)] leading-snug">
            &ldquo;Nuit de Casablanca — mon c&oelig;ur est ton port.&rdquo;
          </p>
          <p className="eyebrow mt-6">Nourbahja · Debut Single · Q1 2027</p>
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <Link href="/artists" className="btn">
              Meet The Six Artists
            </Link>
            <Link href="/about" className="btn-outline">
              About The House
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
