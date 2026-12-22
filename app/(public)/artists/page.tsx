import type { Metadata } from "next";
import Link from "next/link";
import { ARTISTS, LANES } from "@/lib/data";
import type { Lane } from "@/lib/data";

export const metadata: Metadata = {
  title: "Artists",
  description:
    "The TIVELA LABEL roster: six original virtual artists across retro soul, synth-funk, lofi, ambient, afropop and Maghreb fusion.",
};

const laneOrder: Lane[] = ["nostalgia", "volume", "growth"];

export default function ArtistsPage() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
      <p className="eyebrow fade-up">The Roster</p>
      <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)]">
        Artists of the House
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-xl">
        Six original personas. Each with a universe, a sound and a strategy —
        and a debut single already written.
      </p>

      <div className="mt-24 space-y-28">
        {laneOrder.map((laneKey) => {
          const lane = LANES[laneKey];
          const artists = ARTISTS.filter((a) => a.lane === laneKey);
          return (
            <section key={laneKey}>
              <div className="flex items-baseline gap-6 flex-wrap border-t-2 border-black pt-6">
                <h2 className="text-[clamp(1.4rem,2.6vw,2rem)] font-bold tracking-[-0.02em]">
                  {lane.title} Line
                </h2>
                <p className="text-sm text-muted">{lane.tagline}</p>
                <span className="ml-auto eyebrow">
                  {artists.length} artist{artists.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-10 mt-12">
                {artists.map((artist) => (
                  <Link
                    key={artist.slug}
                    href={`/artists/${artist.slug}`}
                    className="group flex flex-col"
                  >
                    <div className="overflow-hidden aspect-[4/5] bg-band">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full h-full object-cover img-zoom"
                      />
                    </div>
                    <div className="pt-6">
                      <p className="eyebrow">{artist.genre}</p>
                      <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] mt-2 group-hover:text-accent transition-colors">
                        {artist.name}
                      </h3>
                      <p className="text-sm text-muted mt-2 leading-relaxed">
                        {artist.oneLiner}
                      </p>
                      <p className="mt-4 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-faint">
                        Debut · {artist.debutTitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
