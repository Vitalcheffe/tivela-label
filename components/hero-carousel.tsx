"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface Slide {
  image: string;
  name: string;
  sub: string; // genre · lane
  href?: string; // lien vers page artiste
}

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (next: number) => setI((prev) => (next + n) % n),
    [n]
  );

  useEffect(() => {
    timer.current = setInterval(() => setI((v) => (v + 1) % n), 5200);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [n]);

  return (
    <section
      className="relative h-[86vh] min-h-[560px] overflow-hidden bg-black group/car"
      aria-roledescription="carousel"
      aria-label="Featured artists"
    >
      {slides.map((s, idx) => (
        <div
          key={s.image + idx}
          className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
            idx === i ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={idx !== i}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.image}
            alt={s.name}
            className="w-full h-full object-cover object-[center_30%]"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
      ))}

      {/* ---------- légende ---------- */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-10">
          {slides[i].href ? (
            <Link href={slides[i].href!} className="group block w-fit max-w-full">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-white/80">
                {slides[i].sub}
              </p>
              <p className="display-hero text-white text-[clamp(2.2rem,6.2vw,5rem)] mt-2 group-hover:text-accent transition-colors break-words">
                {slides[i].name}
              </p>
            </Link>
          ) : (
            <div className="max-w-full">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.26em] text-white/80">
                {slides[i].sub}
              </p>
              <p className="display-hero text-white text-[clamp(2.2rem,6.2vw,5rem)] mt-2 break-words">
                {slides[i].name}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ---------- contrôles ---------- */}
      <div className="absolute bottom-10 right-6 lg:right-10 z-30 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(i - 1)}
          className="w-11 h-11 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
        >
          <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden>
            <path d="M13 6H1m0 0l5-5m-5 5l5 5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <span className="text-white text-xs font-bold tracking-[0.2em] tabular-nums">
          {i + 1} / {n}
        </span>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(i + 1)}
          className="w-11 h-11 border border-white/40 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
        >
          <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden>
            <path d="M1 6h12m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      {/* ---------- points ---------- */}
      <div className="absolute top-8 right-6 lg:right-10 z-30 flex gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-[3px] transition-all ${
              idx === i ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
