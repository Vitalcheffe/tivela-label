import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TIVELA LABEL is an AI-assisted music house based in Casablanca: original artists, human-written songs, full AI-credit transparency and a catalog built to compound.",
};

const paragraphs = [
  "We are TIVELA LABEL, an AI-assisted music house based in Casablanca, Morocco. We build original virtual artists and run every step of their careers in-house: songwriting, production, artwork, release strategy and rights management.",
  "Our model is deliberately hybrid. Every song begins as a human-written lyric and arrangement brief from the TIVELA songwriting room; AI-assisted tools then perform and produce what the room imagines, under strict curation and full credit disclosure. We call this AI-assisted, human-led — and it is the only version of this model we consider durable.",
  "The roster is organized across three strategic lines — Nostalgia, Volume and Growth — targeting the listening behaviors that actually pay: catalog loyalty on retro soul, playlist surface on lofi and ambient, and fast-rising underserved audiences on afropop and Maghreb fusion.",
  "We own what we build. Every master, every publishing share and every artist persona in the catalog belongs to the label. Distribution is a service we rent; the asset is ours to keep.",
  "We respect the rules of every platform we operate on, declare our AI credits track by track, never imitate real artists, never clone real voices, and never buy a single stream. Trust — from listeners, curators and platforms — is the compounding asset behind all the others.",
];

const leadership = [
  {
    initials: "V",
    name: "Vitalcheffe",
    role: "Founder & Chief Executive Officer",
    bio: "Architect of the TIVELA model: roster strategy, songwriting direction and label operations.",
  },
  {
    initials: "SR",
    name: "The Songwriting Room",
    role: "Creative Direction & A&R",
    bio: "The human writing heart of the house — every lyric, topline and arrangement brief starts here.",
  },
  {
    initials: "ST",
    name: "The Production Studio",
    role: "AI-Assisted Production & Mastering",
    bio: "Turns written briefs into finished records — multi-candidate generation, human curation, final mastering.",
  },
  {
    initials: "DO",
    name: "Data & Operations",
    role: "Analytics, Distribution & Rights",
    bio: "Streams the numbers back from every platform, schedules releases and guards the rights ledger.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ---------- entête ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-16">
        <p className="eyebrow fade-up">About</p>
        <h1 className="display-hero fade-up delay-1 mt-5 text-[clamp(2.6rem,6vw,4.8rem)] max-w-4xl">
          We are TIVELA LABEL, an AI-assisted music house.
        </h1>
        <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-2xl">
          Six original artists, three strategic lines, one catalog built to
          last — engineered in Casablanca for the world&apos;s playlists.
        </p>
      </section>

      {/* ---------- image bande ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-20">
        <div className="overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/about-studio.png"
            alt="The TIVELA songwriting studio"
            className="w-full aspect-[21/9] object-cover"
          />
        </div>
      </section>

      {/* ---------- corps ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-20">
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-12">
          <div>
            <div className="lg:sticky lg:top-28">
              <Logo />
              <p className="text-sm text-muted mt-5 leading-relaxed max-w-xs">
                Original artists. Human-written songs. AI-assisted production.
                Full disclosure, everywhere.
              </p>
              <Link href="/manifesto" className="link-arrow mt-8">
                Read Our Manifesto
                <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                  <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="space-y-6 text-[1.05rem] leading-[1.75] text-body">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- leadership ---------- */}
      <section className="band">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <p className="eyebrow">Leadership</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-3">
            The Team Behind The House
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7 mt-12">
            {leadership.map((m) => (
              <div key={m.name} className="card p-7">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-black">
                  {m.initials}
                </div>
                <h3 className="text-lg font-extrabold tracking-tight mt-5">{m.name}</h3>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-muted mt-1">
                  {m.role}
                </p>
                <p className="text-sm text-muted leading-relaxed mt-4">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA final ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 text-center">
        <p className="eyebrow">The Home For</p>
        <h2 className="text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-tight mt-3 max-w-2xl mx-auto">
          Music&apos;s next generation of original digital artists.
        </h2>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link href="/artists" className="btn">
            Explore The Roster
          </Link>
          <Link href="/news" className="btn-outline">
            Latest News
          </Link>
        </div>
      </section>
    </>
  );
}
