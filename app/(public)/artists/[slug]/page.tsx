export const instant = false;

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTISTS, getArtist, LANES } from "@/lib/data";
import { VideoBand } from "@/components/video-band";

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
      {/* ---------- scène héro ---------- */}
      <section className="relative bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={artist.heroImage}
          alt={`${artist.name} — ${artist.genre}`}
          className="w-full h-[56vh] min-h-[380px] max-h-[640px] object-cover object-[center_32%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
        <div className="absolute bottom-0 inset-x-0">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-16 pb-12">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-white/80">
              {lane.title} Line · {artist.genre}
            </p>
            <h1 className="text-white text-[clamp(2.6rem,7vw,5.6rem)] font-extrabold tracking-[-0.03em] leading-[0.95] mt-3">
              {artist.name}
            </h1>
          </div>
        </div>
      </section>

      {/* ---------- bandeau vidéo (footage réel si disponible) ---------- */}
      {artist.video && artist.videoPoster ? (
        <VideoBand
          video={artist.video}
          poster={artist.videoPoster}
          eyebrow={`${artist.name} · In Frame`}
          title={artist.videoCaption ?? artist.oneLiner}
          height="h-[46vh] min-h-[320px] max-h-[560px]"
        />
      ) : null}

      {/* ---------- corps ---------- */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-20 lg:py-28">
        <Link href="/artists" className="link-arrow">
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
            <path d="M11 5H1m0 0l4-4m-4 4l4 4" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          All Artists
        </Link>

        <div className="mt-14 grid lg:grid-cols-[1.25fr_1fr] gap-20">
          {/* story */}
          <div>
            <p className="text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-snug tracking-[-0.015em]">
              {artist.oneLiner}
            </p>
            <div className="space-y-7 text-[1.05rem] leading-[1.8] text-body mt-10">
              {artist.universe.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="border-t-2 border-black pt-6 mt-14">
              <p className="eyebrow">Release Strategy</p>
              <p className="text-sm text-muted leading-relaxed mt-4 max-w-xl">
                {artist.strategy}
              </p>
            </div>
          </div>

          {/* fiche single */}
          <div className="lg:sticky lg:top-28 h-fit space-y-8">
            <div className="border border-line p-8">
              <p className="eyebrow">Debut Single · {artist.debutDate}</p>
              <p className="text-[1.9rem] font-extrabold tracking-[-0.02em] mt-4">
                &ldquo;{artist.debutTitle}&rdquo;
              </p>
              <div className="rule my-7" />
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
              <div className="border border-line p-8">
                <p className="eyebrow">Chorus · Human-Written</p>
                <blockquote className="mt-5 border-l-[3px] border-black pl-6">
                  <p className="text-lg leading-relaxed italic whitespace-pre-line">
                    {artist.chorus.join("\n")}
                  </p>
                  <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted mt-5 not-italic font-bold">
                    Written by the TIVELA songwriting room
                  </p>
                </blockquote>
              </div>
            ) : (
              <div className="border border-line p-8">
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
