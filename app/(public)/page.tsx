import Link from "next/link";
import { ARTISTS, LANES, NEWS } from "@/lib/data";
import type { Lane } from "@/lib/data";
import { HeroCarousel } from "@/components/hero-carousel";
import type { Slide } from "@/components/hero-carousel";
import { VideoBand } from "@/components/video-band";

const laneOrder: Lane[] = ["nostalgia", "volume", "growth"];

const slides: Slide[] = [
  {
    image: "/images/hero-studio.jpg",
    name: "TIVELA LABEL",
    sub: "AI-Assisted Music House · Casablanca",
    href: "/about",
  },
  ...ARTISTS.map((a) => ({
    image: a.heroImage,
    name: a.name,
    sub: `${a.genre} · ${LANES[a.lane].title} Line`,
    href: `/artists/${a.slug}`,
  })),
];

const socials = [
  {
    label: "Instagram",
    handle: "@tivela.label",
    desc: "Studio notes, artwork drops and artist moments.",
    href: "https://instagram.com/tivela.label",
  },
  {
    label: "TikTok",
    handle: "@tivela.label",
    desc: "Snippets, behind-the-scenes and release teasers.",
    href: "https://tiktok.com/@tivela.label",
  },
  {
    label: "YouTube",
    handle: "@tivelalabel",
    desc: "Official audio, visuals and long-form mixes.",
    href: "https://youtube.com/@tivelalabel",
  },
  {
    label: "Spotify",
    handle: "TIVELA LABEL",
    desc: "Follow the label profile and its playlist ecosystem.",
    href: "https://open.spotify.com",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO CAROUSEL ================= */}
      <HeroCarousel slides={slides} />

      {/* ================= DÉCLARATION DE MISSION ================= */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
        <div className="max-w-5xl mx-auto text-center">
          <p className="eyebrow fade-up">TIVELA LABEL · Est. 2026</p>
          <h1 className="statement fade-up delay-1 mt-6 text-[clamp(2.1rem,4.6vw,3.7rem)]">
            We exist to build artists that last — songs written by people,
            voiced by machines we direct, and owned end to end.
          </h1>
          <div className="fade-up delay-2 mt-12 flex flex-wrap gap-4 justify-center">
            <Link href="/about" className="btn">
              About Us
            </Link>
            <Link href="/news" className="btn-outline">
              What&rsquo;s New
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CINEMA BAND (FOOTAGE RÉEL) ================= */}
      <VideoBand
        video="/videos/studio-console.mp4"
        poster="/images/poster-studio-console.jpg"
        eyebrow="The House · Casablanca"
        title="A working studio, a label desk, and six artists on the board."
        text="Real desks, real decisions, real masters — human direction on every release the machines perform."
        cta={{ label: "How We Work", href: "/about" }}
        align="bottom"
      />

      {/* ================= WHAT'S NEW ================= */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <div>
              <p className="eyebrow">Newsroom</p>
              <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
                Latest News
              </h2>
            </div>
            <Link href="/news" className="link-arrow">
              Explore All News
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {NEWS.slice(0, 3).map((n) => (
              <Link key={n.slug} href={`/news/${n.slug}`} className="group flex flex-col">
                <div className="overflow-hidden aspect-[16/10] bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={n.image}
                    alt={n.title}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="pt-7 flex flex-col flex-1">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-faint">
                    {n.date}
                  </p>
                  <h3 className="text-[1.3rem] font-bold leading-snug tracking-[-0.01em] mt-3 group-hover:text-accent transition-colors">
                    {n.title}
                  </h3>
                  <span className="mt-5 link-arrow">
                    Read Article
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                      <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ROSTER ================= */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <div>
              <p className="eyebrow">The Roster</p>
              <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-14">
            {ARTISTS.map((artist) => (
              <Link
                key={artist.slug}
                href={`/artists/${artist.slug}`}
                className="group flex flex-col"
              >
                <div className="overflow-hidden aspect-[4/5] bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={artist.image}
                    alt={`${artist.name} — ${artist.genre}`}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="pt-6">
                  <p className="eyebrow">{artist.genre}</p>
                  <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] mt-2 group-hover:text-accent transition-colors">
                    {artist.name}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{artist.oneLiner}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LINES (STRATÉGIE ÉDITORIALE) ================= */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <p className="eyebrow">The Strategy</p>
          <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] max-w-2xl">
            Three lines, one compass: real listening.
          </h2>

          <div className="grid md:grid-cols-3 gap-12 mt-16">
            {laneOrder.map((key, idx) => {
              const lane = LANES[key];
              const count = ARTISTS.filter((a) => a.lane === key).length;
              return (
                <div key={key} className="border-t-2 border-black pt-7">
                  <p className="text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-faint">
                    0{idx + 1} · {count} artist{count > 1 ? "s" : ""}
                  </p>
                  <h3 className="text-[1.6rem] font-bold tracking-[-0.02em] mt-3">
                    {lane.title}
                  </h3>
                  <p className="text-sm font-semibold mt-2">{lane.tagline}</p>
                  <p className="text-sm text-muted leading-relaxed mt-5">{lane.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SOCIAL FEED ================= */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow">Social Feed</p>
            <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
              Follow TIVELA
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group border-t-2 border-black pt-6 block"
              >
                <h3 className="text-lg font-bold tracking-[-0.01em] group-hover:text-accent transition-colors">
                  {s.label}
                </h3>
                <p className="text-sm font-medium text-muted mt-1">{s.handle}</p>
                <p className="text-sm text-muted leading-relaxed mt-4">{s.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
