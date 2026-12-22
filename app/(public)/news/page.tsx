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
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <p className="eyebrow fade-up">Newsroom</p>
      <h1 className="display-hero fade-up delay-1 mt-5 text-[clamp(2.6rem,6vw,4.4rem)]">
        Latest News
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-6 max-w-xl">
        Announcements, milestones and releases from the house — straight from
        the label, in chronological order.
      </p>

      {/* ---------- filtres années ---------- */}
      <div className="mt-10 flex gap-3 flex-wrap">
        {years.map((y) => (
          <a
            key={y}
            href={`#${y}`}
            className="btn-outline !py-2 !px-6 !text-[0.68rem]"
          >
            {y}
          </a>
        ))}
      </div>

      {/* ---------- liste par année ---------- */}
      {years.map((y) => (
        <div key={y} id={y} className="mt-16 scroll-mt-28">
          <div className="flex items-center gap-6">
            <p className="text-[2.6rem] font-black tracking-tight leading-none">{y}</p>
            <div className="rule flex-1" />
          </div>

          <div className="mt-9 divide-y divide-line border-t border-line">
            {NEWS.filter((n) => n.year === y).map((n) => (
              <Link
                key={n.slug}
                href={`/news/${n.slug}`}
                className="group py-8 grid md:grid-cols-[110px_1fr_260px] gap-6 items-center hover:bg-band transition-colors"
              >
                <p className="text-sm text-muted uppercase tracking-[0.08em]">{n.date}</p>
                <div>
                  <h2 className="text-xl lg:text-2xl font-bold leading-snug group-hover:text-accent transition-colors">
                    {n.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed mt-3 line-clamp-2 max-w-2xl">
                    {n.excerpt}
                  </p>
                </div>
                <div className="hidden md:block overflow-hidden aspect-[16/10] max-w-[260px] justify-self-end">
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
        </div>
      ))}
    </section>
  );
}
