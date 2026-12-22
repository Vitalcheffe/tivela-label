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
    description: `${artist.oneLiner} Debut single: "${artist.debutTitle}".`,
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
    <>
      {/* ---------- portrait pleine largeur ---------- */}
      <section className="relative bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artist.image}
          alt={`${artist.name} — ${artist.genre}`}
          className="w-full max-h-[72vh] object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-10">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-white/70">
              {lane.title} Line · {artist.genre}
            </p>
            <h1 className="display-hero text-white text-[clamp(2.8rem,7vw,6rem)] mt-3">
              {artist.name}
            </h1>
          </div>
        </div>
      </section>

      {/* ---------- corps ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <Link href="/artists" className="link-arrow">
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
            <path d="M11 5H1m0 0l4-4m-4 4l4 4" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          All Artists
        </Link>

        <div className="mt-12 grid lg:grid-cols-[1.3fr_1fr] gap-14">
          {/* story */}
          <div>
            <p className="text-2xl font-bold leading-snug tracking-tight">
              {artist.oneLiner}
            </p>
            <div className="space-y-6 text-[1.05rem] leading-[1.75] text-body mt-8">
              {artist.universe.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="rule mt-10 mb-8" />
            <p className="eyebrow">Release Strategy</p>
            <p className="text-sm text-muted leading-relaxed mt-4 max-w-xl">
              {artist.strategy}
            </p>
          </div>

          {/* fiche single */}
          <div className="lg:sticky lg:top-28 h-fit space-y-7">
            <div className="card p-8">
              <p className="eyebrow">Debut Single · {artist.debutDate}</p>
              <p className="text-3xl font-black tracking-tight mt-3">
                &ldquo;{artist.debutTitle}&rdquo;
              </p>
              <div className="rule my-6" />
              <p className="eyebrow">Platforms</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {artist.platforms.map((p) => (
                  <span
                    key={p}
                    className="text-[0.7rem] font-bold uppercase tracking-[0.1em] border border-line2 px-3 py-1.5"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {artist.chorus ? (
              <div className="card p-8">
                <p className="eyebrow">Chorus · Human-Written</p>
                <blockquote className="mt-4 border-l-[3px] border-black pl-5">
                  <p className="text-lg leading-relaxed italic whitespace-pre-line">
                    {artist.chorus.join("\n")}
                  </p>
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted mt-4 not-italic font-bold">
                    Written by the TIVELA songwriting room
                  </p>
                </blockquote>
              </div>
            ) : (
              <div className="card p-8">
                <p className="eyebrow">Instrumental</p>
                <p className="text-sm text-muted leading-relaxed mt-4">
                  Fully instrumental — human-directed arrangement and curation
                  on every piece.
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {artist.genreTags.map((t) => (
                <span
                  key={t}
                  className="text-[0.68rem] font-bold uppercase tracking-[0.12em] bg-band border border-line px-3 py-1.5 text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="text-xs text-faint leading-relaxed">
              AI-assisted production · human-written words · original persona ·
              all rights owned by TIVELA LABEL.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
