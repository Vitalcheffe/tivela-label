import Link from "next/link";
import { ARTISTS, LANES, NEWS } from "@/lib/data";
import type { Lane } from "@/lib/data";
import { HeroCarousel } from "@/components/hero-carousel";
import type { Slide } from "@/components/hero-carousel";

const laneOrder: Lane[] = ["nostalgia", "volume", "growth"];

const slides: Slide[] = [
  {
    image: "/images/hero-studio.png",
    name: "TIVELA LABEL",
    sub: "AI-assisted music house · Casablanca",
  },
  ...ARTISTS.map((a) => ({
    image: a.image,
    name: a.name,
    sub: `${a.genre} · ${LANES[a.lane].title} line`,
    href: `/artists/${a.slug}`,
  })),
];

const badges = [
  {
    title: "DDEX Credit Disclosure",
    sub: "AI + human credits declared on every release",
  },
  {
    title: "Human-Written Lyrics",
    sub: "Every song starts in the TIVELA songwriting room",
  },
  {
    title: "100% Rights Retained",
    sub: "Masters & publishing owned by the label",
  },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/tivela.label" },
  { label: "TikTok", href: "https://tiktok.com/@tivela.label" },
  { label: "YouTube", href: "https://youtube.com/@tivelalabel" },
  { label: "Spotify", href: "https://open.spotify.com" },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO CAROUSEL ================= */}
      <HeroCarousel slides={slides} />

      {/* ================= INTRO ================= */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <p className="eyebrow fade-up">TIVELA LABEL · EST. 2026</p>
          <h1 className="display-hero fade-up delay-1 mt-5 text-[clamp(2.8rem,6vw,4.6rem)]">
            We are TIVELA LABEL, an AI-assisted music house.
          </h1>
          <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-2xl mx-auto">
            We build original artists, write our songs with people first, craft
            them with machines, and own every right in between — a catalog
            designed to compound, from Casablanca to the world.
          </p>
          <div className="fade-up delay-3 mt-10 flex flex-wrap gap-4 justify-center">
            <Link href="/about" className="btn">
              Read About Us
            </Link>
            <Link href="/news" className="btn-outline">
              Discover What&apos;s New
            </Link>
          </div>
        </div>
      </section>

      {/* ================= BANDE RECONNAISSANCE ================= */}
      <section className="band">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 grid sm:grid-cols-3 gap-8">
          {badges.map((b) => (
            <div key={b.title} className="text-center sm:text-left">
              <p className="text-[0.78rem] font-extrabold uppercase tracking-[0.08em]">
                {b.title}
              </p>
              <p className="text-sm text-muted mt-2 leading-relaxed">{b.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WHAT'S NEW ================= */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow">Newsroom</p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-3">
              What&apos;s New
            </h2>
          </div>
          <Link href="/news" className="link-arrow">
            Explore All News
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
              <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-7 mt-12">
          {NEWS.slice(0, 3).map((n) => (
            <Link key={n.slug} href={`/news/${n.slug}`} className="group card card-hover overflow-hidden flex flex-col">
              <div className="overflow-hidden aspect-[16/10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={n.image}
                  alt={n.title}
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-faint uppercase tracking-[0.16em]">{n.date}</p>
                <h3 className="text-xl font-bold leading-snug mt-3 group-hover:text-accent transition-colors">
                  {n.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-3 line-clamp-3">{n.excerpt}</p>
                <span className="mt-auto pt-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] group-hover:text-accent transition-colors">
                  Read Article →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= ARTISTS ================= */}
      <section className="band">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="eyebrow">The Roster</p>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-3">
                Six Artists. Three Lines.
              </h2>
            </div>
            <Link href="/artists" className="link-arrow">
              Explore All Artists
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">
            {ARTISTS.map((artist) => (
              <Link
                key={artist.slug}
                href={`/artists/${artist.slug}`}
                className="group card card-hover overflow-hidden"
              >
                <div className="overflow-hidden aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={artist.image}
                    alt={`${artist.name} — ${artist.genre}`}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs text-faint uppercase tracking-[0.16em]">
                    {artist.genre}
                  </p>
                  <h3 className="text-2xl font-extrabold tracking-tight mt-2 group-hover:text-accent transition-colors">
                    {artist.name}
                  </h3>
                  <p className="text-sm text-muted mt-2">{artist.oneLiner}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LINES (STRATÉGIE) ================= */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <p className="eyebrow">The Strategy</p>
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-3 max-w-2xl">
          Three lines, one compass: real listening.
        </h2>
        <div className="grid md:grid-cols-3 gap-7 mt-12">
          {laneOrder.map((key) => {
            const lane = LANES[key];
            const count = ARTISTS.filter((a) => a.lane === key).length;
            return (
              <div key={key} className="card p-8">
                <p className="eyebrow">
                  {count} artist{count > 1 ? "s" : ""}
                </p>
                <h3 className="text-2xl font-extrabold tracking-tight mt-2">
                  {lane.title}
                </h3>
                <p className="text-sm font-semibold mt-1">{lane.tagline}</p>
                <div className="rule my-5" />
                <p className="text-sm text-muted leading-relaxed">{lane.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= SOCIAL ================= */}
      <section className="band">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24 text-center">
          <p className="eyebrow">Social Feed</p>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight mt-3">
            Follow TIVELA
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto leading-relaxed">
            Behind every release: studio notes, artwork drops, artist stories
            and the moments between the singles.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="btn-outline !px-8"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
