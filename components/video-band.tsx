import Link from "next/link";

export interface VideoBandProps {
  video: string;
  poster: string;
  eyebrow: string;
  title: string;
  text?: string;
  cta?: { label: string; href: string };
  /** content vertical alignment */
  align?: "bottom" | "center";
  height?: string;
}

/**
 * Bandeau vidéo plein cadre — footage réel (Pexels), lecture muette en boucle.
 * Poster JPEG jusqu'au premier frame décodé (fallback sans JS).
 */
export function VideoBand({
  video,
  poster,
  eyebrow,
  title,
  text,
  cta,
  align = "bottom",
  height = "h-[64vh] min-h-[440px] max-h-[760px]",
}: VideoBandProps) {
  return (
    <section className={`relative overflow-hidden bg-black ${height}`}>
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={video}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />
      <div
        className={`absolute inset-x-0 ${
          align === "bottom" ? "bottom-0" : "top-1/2 -translate-y-1/2"
        } z-10`}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-12">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-white/85">
            {eyebrow}
          </p>
          <h2 className="text-white text-[clamp(1.9rem,4.2vw,3.4rem)] font-extrabold tracking-[-0.03em] leading-[1.02] mt-4 max-w-3xl">
            {title}
          </h2>
          {text ? (
            <p className="text-white/80 text-[0.95rem] leading-relaxed max-w-xl mt-5">
              {text}
            </p>
          ) : null}
          {cta ? (
            <Link
              href={cta.href}
              className="inline-block mt-8 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-white border border-white/60 px-7 py-3.5 hover:bg-white hover:text-black transition-colors"
            >
              {cta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
