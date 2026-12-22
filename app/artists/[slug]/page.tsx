import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTISTS, getArtist, LANES } from "@/lib/data";

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return { title: "Artist not found" };
  return {
    title: `${artist.name} — ${artist.genre}`,
    description: `${artist.oneLiner} Debut single: “${artist.debutTitle}”.`,
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();
  const lane = LANES[artist.lane];

  return (
    <div className="pt-16">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <Link href="/artists" className="text-xs tracking-[0.2em] uppercase text-[#8f8f98] link-gold">
          ← All artists
        </Link>

        <div className="mt-8 grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
          {/* Portrait */}
          <div className="fade-up relative rounded-2xl overflow-hidden border border-[rgba(201,162,39,0.2)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={artist.image}
              alt={`${artist.name} — ${artist.genre}`}
              className="w-full aspect-square object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-[#0b0b0d] to-transparent">
              <div className="flex flex-wrap gap-2">
                {artist.genreTags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Story */}
          <div>
            <p className="fade-up text-[0.7rem] tracking-[0.4em] uppercase text-[#c9a227]">
              {lane.title} lane · {artist.genre}
            </p>
            <h1 className="fade-up delay-1 font-display text-6xl mt-3 leading-none">
              {artist.name}
            </h1>
            <p className="fade-up delay-2 font-display italic text-xl text-[#e3c566] mt-4">
              {artist.oneLiner}
            </p>

            <div className="fade-up delay-3 mt-8 space-y-5 text-[#c9c9d1] leading-relaxed">
              {artist.universe.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Debut single card */}
            <div className="fade-up delay-4 card p-8 mt-10">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[0.65rem] tracking-[0.35em] uppercase text-[#c9a227]">
                    Debut single · {artist.debutDate}
                  </p>
                  <p className="font-display text-3xl mt-2">
                    “{artist.debutTitle}”
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {artist.platforms.map((p) => (
                    <span
                      key={p}
                      className="text-xs px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.12)] text-[#a9a9b1]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {artist.chorus ? (
                <blockquote className="mt-6 border-l-2 border-[rgba(201,162,39,0.5)] pl-5">
                  <p className="font-display italic text-lg leading-relaxed text-[#e9e5d8] whitespace-pre-line">
                    {artist.chorus.join("\n")}
                  </p>
                  <p className="text-xs tracking-[0.16em] uppercase text-[#8f8f98] mt-4">
                    Written by the TIVELA songwriting room
                  </p>
                </blockquote>
              ) : (
                <p className="mt-6 text-sm text-[#a9a9b1] italic">
                  Fully instrumental — human-directed arrangement and curation
                  on every piece.
                </p>
              )}
            </div>

            <p className="fade-up delay-4 text-xs text-[#8f8f98] mt-6 leading-relaxed max-w-xl">
              AI-assisted production · human-written words · original persona ·
              stylized artwork. All rights owned by TIVELA LABEL.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
