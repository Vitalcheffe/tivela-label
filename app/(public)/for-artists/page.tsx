import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "For Artists & Songwriters",
  description:
    "Tools and services TIVELA LABEL provides to its artists and writers: release pipeline, royalty visibility, analytics and demo submissions.",
};

const tools = [
  {
    title: "Release Pipeline",
    sub: "Every TIVELA release, tracked",
    d: "From writing room to platform: brief, production, curation, mastering, DDEX credits, distribution date. One status per single, per artist.",
    tag: "Studio",
  },
  {
    title: "Royalty Window",
    sub: "Transparent earnings view",
    d: "Streams, revenue and splits per artist and per track — the same numbers the label reads, visible to the people who create them.",
    tag: "2027",
  },
  {
    title: "Artist Analytics",
    sub: "Global streaming & social data",
    d: "Spotify for Artists, YouTube Studio and TikTok metrics consolidated per persona — to grow what listeners actually respond to.",
    tag: "Live",
  },
  {
    title: "Demo Submission",
    sub: "Writers welcome",
    d: "Lyricists and topliners can submit writing for the roster's genres. Human-written material only — AI-assisted production stays in-house.",
    tag: "Open",
  },
];

export default function ForArtistsPage() {
  return (
    <>
      <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
        <p className="eyebrow fade-up">For Artists & Songwriters</p>
        <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2rem,4.6vw,3.6rem)] max-w-4xl">
          We empower our artists with world-class support, cutting-edge tools
          and transparent royalty insight.
        </h1>
        <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-2xl">
          The label runs as one studio: writing, production, release and data
          under one roof — here is what that means for the artists in it.
        </p>
      </section>

      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24">
          <div className="grid md:grid-cols-2 gap-10">
            {tools.map((t) => (
              <div key={t.title} className="border-t-2 border-black pt-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-[1.6rem] font-bold tracking-[-0.02em]">{t.title}</h2>
                    <p className="text-sm font-semibold mt-2">{t.sub}</p>
                  </div>
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] bg-black text-white px-3 py-1.5">
                    {t.tag}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed mt-5">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 text-center">
          <p className="eyebrow">Submit Your Writing</p>
          <h2 className="heading-lg mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] max-w-2xl mx-auto">
            Bring words. We&rsquo;ll bring the orchestra.
          </h2>
          <div className="mt-12 flex flex-wrap gap-4 justify-center">
            <a href="mailto:demo@tivela.ma" className="btn">
              Submit A Demo
            </a>
            <Link href="/manifesto" className="btn-outline">
              How We Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
