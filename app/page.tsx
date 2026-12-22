import Link from "next/link";
import { ARTISTS, LANES } from "@/lib/data";
import type { Lane } from "@/lib/data";

const laneOrder: Lane[] = ["nostalgia", "volume", "growth"];

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* ---------------- HERO ---------------- */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.png"
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0d]/70 via-[#0b0b0d]/55 to-[#0b0b0d]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,11,13,0.55)_100%)]" />

        <div className="relative max-w-6xl mx-auto px-6 w-full py-24">
          <p className="fade-up text-[0.7rem] tracking-[0.45em] uppercase text-[#c9a227]">
            A house of digital artists
          </p>
          <h1 className="fade-up delay-1 wordmark text-[clamp(3.4rem,11vw,8.5rem)] font-bold leading-[0.95] mt-6">
            TIVELA
          </h1>
          <p className="fade-up delay-2 mt-6 max-w-xl text-lg text-[#d6d2c6] leading-relaxed">
            Human-written songs. AI-crafted production. Original virtual
            artists across six universes — engineered for playlists,{" "}
            <em className="font-display italic text-[#e3c566]">
              built to be loved.
            </em>
          </p>

          <div className="fade-up delay-3 mt-10 flex flex-wrap gap-4">
            <Link
              href="/artists"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8f6f14] via-[#c9a227] to-[#8f6f14] text-[#141419] font-semibold text-sm tracking-wide hover:brightness-110 transition"
            >
              Meet the roster
            </Link>
            <Link
              href="/manifesto"
              className="px-7 py-3.5 rounded-full border border-[rgba(201,162,39,0.35)] text-[#e3c566] text-sm tracking-wide hover:bg-[rgba(201,162,39,0.08)] transition"
            >
              Our manifesto
            </Link>
          </div>

          <div className="fade-up delay-4 mt-16 grid grid-cols-3 max-w-lg gap-6">
            {[
              { k: "6", v: "artists" },
              { k: "3", v: "strategic lanes" },
              { k: "100%", v: "AI-assisted, human-led" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-3xl text-[#e3c566]">{s.k}</p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#8f8f98] mt-1">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- LANES ---------------- */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
          The strategy
        </p>
        <h2 className="font-display text-4xl mt-3 mb-4">
          Three lanes. One compass: real listening.
        </h2>
        <p className="text-[#a9a9b1] max-w-2xl leading-relaxed">
          We do not confuse producing many tracks with earning real money.
          Every universe below exists because data says people listen to it —
          and keep listening.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {laneOrder.map((key) => {
            const lane = LANES[key];
            const count = ARTISTS.filter((a) => a.lane === key).length;
            return (
              <div key={key} className="card card-hover p-7">
                <p className="text-xs tracking-[0.3em] uppercase text-[#c9a227]">
                  {count} artist{count > 1 ? "s" : ""}
                </p>
                <h3 className="font-display text-2xl mt-2">{lane.title}</h3>
                <p className="text-sm text-[#e3c566] mt-1 italic font-display">
                  {lane.tagline}
                </p>
                <p className="text-sm text-[#a9a9b1] leading-relaxed mt-4">
                  {lane.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- ROSTER ---------------- */}
      <section id="roster" className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24">
        <p className="text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
          The roster
        </p>
        <h2 className="font-display text-4xl mt-3 mb-10">
          Six universes, six sounds.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTISTS.map((artist) => (
            <Link
              key={artist.slug}
              href={`/artists/${artist.slug}`}
              className="card card-hover overflow-hidden group"
            >
              <div className="relative aspect-square overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artist.image}
                  alt={`${artist.name} — ${artist.genre}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="tag">{artist.genre}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl group-hover:text-[#e3c566] transition-colors">
                  {artist.name}
                </h3>
                <p className="text-sm text-[#a9a9b1] mt-1 italic">
                  {artist.oneLiner}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- MANIFESTO TEASER ---------------- */}
      <section className="border-y border-[rgba(201,162,39,0.12)] bg-[#101014]">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <p className="text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
              Transparency
            </p>
            <h2 className="font-display text-4xl mt-3 leading-snug">
              The machines play. <br />
              <em className="italic text-[#e3c566]">The humans write.</em>
            </h2>
            <p className="text-[#a9a9b1] leading-relaxed mt-5 max-w-xl">
              Every TIVELA song starts as a human-written lyric. AI is our
              orchestra — it performs what our songwriting room imagines. We
              credit both, always. We never imitate real artists, never clone
              real voices, and never buy a single stream.
            </p>
            <Link href="/manifesto" className="inline-block mt-6 link-gold text-sm tracking-wide">
              Read the full manifesto →
            </Link>
          </div>
          <div className="card p-8 md:p-10">
            <p className="font-display italic text-xl leading-relaxed text-[#e9e5d8]">
              “Pour it slow like gold, let the morning break,
              <br />
              every scar I wear is a song I make.”
            </p>
            <p className="text-xs tracking-[0.18em] uppercase text-[#8f8f98] mt-6">
              Odella June — “Slow Gold” (debut single)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
