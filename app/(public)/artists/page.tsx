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
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <p className="eyebrow fade-up">The Roster</p>
      <h1 className="display-hero fade-up delay-1 mt-5 text-[clamp(2.6rem,6vw,4.4rem)]">
        Artists of the House
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-6 max-w-xl">
        Six original personas. Each with a universe, a sound and a strategy —
        and a debut single already written.
      </p>

      <div className="mt-20 space-y-20">
        {laneOrder.map((laneKey) => {
          const lane = LANES[laneKey];
          const artists = ARTISTS.filter((a) => a.lane === laneKey);
          return (
            <section key={laneKey}>
              <div className="flex items-baseline gap-5 flex-wrap">
                <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight">
                  {lane.title} Line
                </h2>
                <p className="text-sm text-muted">{lane.tagline}</p>
                <div className="rule flex-1 min-w-[60px]" />
                <span className="eyebrow">
                  {artists.length} artist{artists.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-7 mt-9">
                {artists.map((artist) => (
                  <Link
                    key={artist.slug}
                    href={`/artists/${artist.slug}`}
                    className="group card card-hover overflow-hidden flex flex-col sm:flex-row"
                  >
                    <div className="sm:w-[42%] shrink-0 overflow-hidden aspect-square sm:aspect-auto">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-full h-full object-cover img-zoom"
                      />
                    </div>
                    <div className="p-6 lg:p-7 flex flex-col flex-1">
                      <p className="text-xs text-faint uppercase tracking-[0.16em]">
                        {artist.genre}
                      </p>
                      <h3 className="text-2xl font-extrabold tracking-tight mt-2 group-hover:text-accent transition-colors">
                        {artist.name}
                      </h3>
                      <p className="text-sm text-muted mt-2 leading-relaxed">
                        {artist.oneLiner}
                      </p>
                      <p className="mt-auto pt-5 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted">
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
