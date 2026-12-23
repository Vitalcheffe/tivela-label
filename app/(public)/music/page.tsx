import type { Metadata } from "next";
import Link from "next/link";
import { ARTISTS, getArtist } from "@/lib/data";
import { WAVE1_AUDIO } from "@/lib/catalog-audio";
import { AudioPlayer } from "@/components/audio-player";

export const metadata: Metadata = {
  title: "Music — Full Catalog",
  description:
    "Every finished TIVELA master with its commercial cuts — the complete Wave 1 catalog of Static Bloom and Embernorth, listenable in one place.",
};

/* Full catalog view: everything the label can actually play today, by artist.
   Owner + fan-friendly language; the licensing page stays the buyer-facing view. */

const CATALOG = [
  {
    artist: "Static Bloom",
    slug: "static-bloom",
    genre: "Lofi Soul",
    pitch: "Warm tape loops, felt piano, rain and city nights. Three finished masters, nine commercial cuts — the label's most licensable line today.",
  },
  {
    artist: "Embernorth",
    slug: "embernorth",
    genre: "Ambient Cinematic",
    pitch: "Glacial pads, piano letters, one warm ember crossing a white valley. One finished master, three cuts — the premium sync line.",
  },
];

export default function MusicPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16 lg:py-24">
      <p className="eyebrow fade-up">Music — Full Catalog</p>
      <h1 className="heading-lg fade-up mt-4 text-[clamp(2.2rem,5vw,4rem)]">
        Everything we've finished, in one place.
      </h1>
      <p className="text-sm text-muted mt-6 max-w-2xl leading-relaxed">
        Four masters and twelve commercial cuts — the complete Wave 1 catalog,
        playable here with every version. Lines still in production
        (Cassette Royale, Nourbahja and the vocal artists) are listed at the
        bottom with their current status, so this page always tells the truth
        about what exists.
      </p>

      {/* ---------- Wave 1 masters, by artist ---------- */}
      {CATALOG.map((line) => {
        const artist = getArtist(line.slug);
        const tracks = WAVE1_AUDIO.filter((t) => t.artiste === line.artist);
        return (
          <section key={line.slug} className="mt-20">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <div>
                <p className="eyebrow">{line.genre}</p>
                <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-[-0.02em] mt-2">
                  {line.artist}
                </h2>
                <p className="text-sm text-muted mt-3 max-w-xl leading-relaxed">
                  {line.pitch}
                </p>
              </div>
              <Link
                href={`/artists/${line.slug}`}
                className="link-arrow text-sm shrink-0"
              >
                Artist page
              </Link>
            </div>
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
              {tracks.map((t) => (
                <div key={t.id} className="card p-0">
                  <div className="px-6 pt-6 pb-0 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="eyebrow">{t.ligne}</p>
                      <h3 className="text-[1.15rem] font-bold tracking-[-0.01em] mt-1.5">
                        {t.titre}
                      </h3>
                      <p className="text-xs text-muted mt-2 leading-relaxed">
                        {t.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {t.moods.map((m) => (
                          <span
                            key={m}
                            className="text-[0.68rem] font-bold uppercase tracking-[0.12em] bg-band border border-line px-3 py-1.5 text-muted"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-faint font-mono shrink-0">
                      {t.bpm} BPM
                      <br />
                      {t.tonalite}
                    </p>
                  </div>
                  <div className="px-3 pb-3 pt-4">
                    <AudioPlayer
                      src={t.mp3}
                      title={t.titre}
                      artist={t.artiste}
                      duration={t.duration}
                      cuts={t.cuts}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      {/* ---------- Coming catalog: written, not rendered ---------- */}
      <section className="mt-24 border-t border-line pt-16">
        <p className="eyebrow">Written &amp; Scheduled — Not Yet Rendered</p>
        <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-[-0.02em] mt-3">
          The cues that come next.
        </h2>
        <p className="text-sm text-muted mt-4 max-w-2xl leading-relaxed">
          These exist today as locked creative briefs — tempo, key,
          instrumentation and use cases are written and archived. No audio
          exists yet, and we don't pretend otherwise.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {[
            ["STB-03 · Golden Hour Loop", "Static Bloom · Lofi & Chill", "80 BPM · G maj · seamless 60 s loop — in-store standard"],
            ["EMB-02 · Harbor Lights", "Embernorth · Ambient & Cinematic", "84 BPM · A min · warm pads, crystal arps — corporate & tourism"],
            ["EMB-03 · Slow Signal", "Embernorth · Ambient & Cinematic", "66 BPM · E min · drone, radio textures — SaaS & museum"],
            ["EMB-04 · White Season", "Embernorth · Ambient & Cinematic", "90 BPM · C maj · ice bells, airy pads — hospitality"],
            ["CAS-01 · Electric Boulevard", "Cassette Royale · Retro Grooves", "102 BPM · E min · 80s synth stabs, gated drums — gaming"],
            ["CAS-02 · Arcade Safari", "Cassette Royale · Retro Grooves", "96 BPM · A min · FM arcade funk — esports & social"],
            ["NOU-01 · Nuit de Casablanca", "Nourbahja · Maghrebi Electronic", "100 BPM · D phrygian · oud, darbuka, night synths — Morocco tourism"],
            ["NOU-02 · Medina Sunrise", "Nourbahja · Maghrebi Electronic", "88 BPM · G min · nay echo, dawn pads — hospitality & spa"],
          ].map(([title, line, detail]) => (
            <div key={title} className="card p-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-faint">
                {line}
              </p>
              <h3 className="text-[0.95rem] font-bold mt-2">{title}</h3>
              <p className="text-xs text-muted mt-2 leading-relaxed">{detail}</p>
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-faint mt-4">
                Brief locked — audio not rendered
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Vocal artists ---------- */}
      <section className="mt-20 border-t border-line pt-16">
        <p className="eyebrow">The Roster — Voices In Writing</p>
        <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold tracking-[-0.02em] mt-3">
          Our artists without finished masters.
        </h2>
        <p className="text-sm text-muted mt-4 max-w-2xl leading-relaxed">
          {ARTISTS.length - 2} artists of the roster are voices in waiting:
          lyrics written, identities built, singles scheduled — no recordings
          released yet. Their worlds live on their artist pages.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          {ARTISTS.filter((a) => a.slug !== "static-bloom" && a.slug !== "embernorth").map(
            (a) => (
              <Link
                key={a.slug}
                href={`/artists/${a.slug}`}
                className="card-hover flex items-center gap-4 border border-line bg-white px-5 py-4"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={a.image}
                  alt={a.name}
                  className="w-12 h-12 object-cover"
                />
                <span>
                  <span className="block text-sm font-bold">{a.name}</span>
                  <span className="block text-xs text-muted mt-0.5">
                    {a.genre} · debut {a.debutDate}
                  </span>
                </span>
              </Link>
            )
          )}
        </div>
      </section>
    </div>
  );
}
