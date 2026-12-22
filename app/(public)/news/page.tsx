import type { Metadata } from "next";
import Link from "next/link";
import { NEWS } from "@/lib/data";

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest news from TIVELA LABEL: roster announcements, release dates, distribution partnerships and label policy.",
};

export default function NewsPage() {
  const years = [...new Set(NEWS.map((n) => n.year))].sort((a, b) => (a < b ? 1 : -1));

  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
      <p className="eyebrow fade-up">Newsroom</p>
      <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)]">
        Latest News
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-xl">
        Announcements, milestones and releases from the house — straight from
        the label, in chronological order.
      </p>

      {/* ---------- filtres années façon UMG ---------- */}
      <div className="mt-16 border-b border-line flex gap-10">
        {years.map((y) => (
          <a
            key={y}
            href={`#${y}`}
            className="pb-4 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-black border-b-2 border-black -mb-[1px] hover:text-accent transition-colors"
          >
            {y}
          </a>
        ))}
      </div>

      {/* ---------- liste par année ---------- */}
      {years.map((y) => (
        <div key={y} id={y} className="mt-4 scroll-mt-32 divide-y divide-line">
          {NEWS.filter((n) => n.year === y).map((n) => (
            <Link
              key={n.slug}
              href={`/news/${n.slug}`}
              className="group py-10 grid md:grid-cols-[130px_1fr_250px] gap-8 items-center hover:bg-band transition-colors"
            >
              <p className="text-sm text-muted">{n.date}</p>
              <div>
                <h2 className="text-[1.3rem] lg:text-[1.45rem] font-bold leading-snug group-hover:text-accent transition-colors">
                  {n.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mt-3 line-clamp-2 max-w-2xl">
                  {n.excerpt}
                </p>
                <span className="link-arrow mt-4">
                  Read Article
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                    <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </div>
              <div className="hidden md:block overflow-hidden aspect-[4/3] justify-self-end w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={n.image}
                  alt={n.title}
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
            </Link>
          ))}
        </div>
      ))}
    </section>
  );
}
