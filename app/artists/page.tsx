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
    <div className="pt-16">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="fade-up text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
          The roster
        </p>
        <h1 className="fade-up delay-1 font-display text-5xl mt-3">
          Artists of the house.
        </h1>
        <p className="fade-up delay-2 text-[#a9a9b1] max-w-2xl leading-relaxed mt-5">
          Six original personas. Each with a universe, a sound, a strategy —
          and a debut single already written.
        </p>

        <div className="mt-14 space-y-16">
          {laneOrder.map((laneKey) => {
            const lane = LANES[laneKey];
            const artists = ARTISTS.filter((a) => a.lane === laneKey);
            return (
              <section key={laneKey}>
                <div className="flex items-baseline gap-4 mb-6">
                  <h2 className="font-display text-2xl text-[#e3c566]">
                    {lane.title} lane
                  </h2>
                  <div className="gold-rule flex-1" />
                  <span className="text-xs tracking-[0.2em] uppercase text-[#8f8f98] hidden sm:block">
                    {artists.length} artist{artists.length > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {artists.map((artist) => (
                    <Link
                      key={artist.slug}
                      href={`/artists/${artist.slug}`}
                      className="card card-hover overflow-hidden group flex"
                    >
                      <div className="w-40 sm:w-44 shrink-0 relative overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={artist.image}
                          alt={artist.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                      </div>
                      <div className="p-5 flex flex-col">
                        <div>
                          <span className="tag">{artist.genre}</span>
                          <h3 className="font-display text-2xl mt-3 group-hover:text-[#e3c566] transition-colors">
                            {artist.name}
                          </h3>
                          <p className="text-sm text-[#a9a9b1] italic mt-1">
                            {artist.oneLiner}
                          </p>
                        </div>
                        <p className="mt-auto pt-4 text-xs text-[#8f8f98]">
                          Debut single ·{" "}
                          <span className="text-[#e3c566]">
                            “{artist.debutTitle}”
                          </span>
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
    </div>
  );
}
