"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface Slide {
  image: string;
  name: string;
  sub: string;
  href?: string;
}

/**
 * Carrousel héro — calque du carrousel UMG :
 * images plein cadre, légende en bas à gauche (sur-titre + nom),
 * flèches + compteur en bas à droite, barres de progression.
 */
export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (next: number) => setI((prev) => (next + n) % n),
    [n]
  );

  useEffect(() => {
    timer.current = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [n]);

  const slide = slides[i];

  return (
    <section
      className="relative h-[64vh] min-h-[440px] max-h-[780px] overflow-hidden bg-black"
      aria-roledescription="carousel"
      aria-label="Featured artists"
    >
      {slides.map((s, idx) => (
        <div
          key={s.image + idx}
          className={`absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
            idx === i ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={idx !== i}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={s.image}
            alt={s.name}
            className={`w-full h-full object-cover object-[center_32%] ${
              idx === i ? "animate-[kenBurns_9s_ease-out_forwards]" : ""
            }`}
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25" />
        </div>
      ))}

      {/* ---------- légende ---------- */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 pb-12">
          {slide.href ? (
            <Link href={slide.href} className="group block w-fit max-w-full">
              <p key={`sub-${i}`} className="fade-up text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-white/85">
                {slide.sub}
              </p>
              <p key={`name-${i}`} className="fade-up delay-1 text-white text-[clamp(2.1rem,5vw,4.4rem)] font-extrabold tracking-[-0.03em] leading-[0.95] mt-3 break-words">
                {slide.name}
              </p>
            </Link>
          ) : (
            <div className="max-w-full">
              <p key={`sub-${i}`} className="fade-up text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-white/85">
                {slide.sub}
              </p>
              <p key={`name-${i}`} className="fade-up delay-1 text-white text-[clamp(2.1rem,5vw,4.4rem)] font-extrabold tracking-[-0.03em] leading-[0.95] mt-3 break-words">
                {slide.name}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ---------- flèches + compteur ---------- */}
      <div className="absolute bottom-12 right-6 lg:right-16 z-30 flex items-center gap-4">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(i - 1)}
          className="w-12 h-12 border border-white/50 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
        >
          <svg width="15" height="12" viewBox="0 0 15 12" fill="none" aria-hidden>
            <path d="M14 6H1m0 0l5-5m-5 5l5 5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <span className="text-white text-[0.7rem] font-bold tracking-[0.22em] tabular-nums">
          {i + 1} / {n}
        </span>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(i + 1)}
          className="w-12 h-12 border border-white/50 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors"
        >
          <svg width="15" height="12" viewBox="0 0 15 12" fill="none" aria-hidden>
            <path d="M1 6h13m0 0l-5-5m5 5l-5 5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      {/* ---------- barres de progression ---------- */}
      <div className="absolute top-8 right-6 lg:right-16 z-30 flex gap-1.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-[3px] transition-all ${
              idx === i ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
