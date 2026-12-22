import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS, getNews } from "@/lib/data";

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) return { title: "Article not found" };
  return { title: item.title, description: item.excerpt };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) notFound();

  const more = NEWS.filter((n) => n.slug !== slug).slice(0, 2);

  return (
    <article>
      {/* ---------- entête ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 lg:pt-28 pb-12">
        <Link href="/news" className="link-arrow">
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
            <path d="M11 5H1m0 0l4-4m-4 4l4 4" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          All News
        </Link>
        <p className="eyebrow mt-10">{item.date}</p>
        <h1 className="display-hero mt-5 text-[clamp(2rem,5vw,3.8rem)] max-w-4xl">
          {item.title}
        </h1>
      </section>

      {/* ---------- image ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-12">
        <div className="overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full aspect-[21/9] object-cover"
          />
        </div>
      </section>

      {/* ---------- corps ---------- */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-20">
        <div className="max-w-[760px] space-y-7 text-[1.05rem] leading-[1.8] text-body">
          <p className="text-xl leading-relaxed font-medium">{item.excerpt}</p>
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* ---------- plus ---------- */}
      <section className="band">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-tight">
              More News
            </h2>
            <Link href="/news" className="link-arrow">
              Explore All News
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none" aria-hidden>
                <path d="M1 5h10m0 0L7 1m4 4L7 9" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-7 mt-10">
            {more.map((n) => (
              <Link key={n.slug} href={`/news/${n.slug}`} className="group card card-hover overflow-hidden flex flex-col">
                <div className="overflow-hidden aspect-[16/9]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={n.image} alt={n.title} className="w-full h-full object-cover img-zoom" />
                </div>
                <div className="p-6">
                  <p className="text-xs text-faint uppercase tracking-[0.16em]">{n.date}</p>
                  <h3 className="text-xl font-bold leading-snug mt-3 group-hover:text-accent transition-colors">
                    {n.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
