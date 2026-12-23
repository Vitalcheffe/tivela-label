"use client";

import { useEffect, useRef, useState } from "react";

interface PlayerProps {
  src: string;
  title: string;
  artist: string;
  duration: string;
  cuts?: { label: string; file: string }[];
  compact?: boolean;
}

export function AudioPlayer({ src, title, artist, duration, cuts = [], compact = false }: PlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [currentLabel, setCurrentLabel] = useState<string>("Master");
  const [elapsed, setElapsed] = useState(0);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => {
      setProgress(a.currentTime / (a.duration || 1));
      setElapsed(a.currentTime);
      setDur(a.duration || 0);
    };
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onTime);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onTime);
      a.removeEventListener("ended", onEnd);
    };
  }, [currentSrc]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().catch(() => setPlaying(false));
      setPlaying(true);
    }
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !dur) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    a.currentTime = ratio * a.duration;
    setProgress(ratio);
  };

  const switchCut = (file: string, label: string) => {
    const a = audioRef.current;
    setCurrentSrc(file);
    setCurrentLabel(label);
    setPlaying(false);
    setProgress(0);
    if (!a) return;
    a.src = file;
    a.load();
    const tryPlay = () =>
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    a.addEventListener("canplay", tryPlay, { once: true });
    tryPlay(); // if already loaded, start immediately
  };

  const fmt = (s: number) => {
    if (!isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, "0")}`;
  };

  return (
    <div className={compact ? "border-t border-line py-5" : "border border-line bg-white"}>
      <audio ref={audioRef} src={currentSrc} preload="metadata" />
      <div className="flex items-center gap-5 px-5 py-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          className="w-11 h-11 shrink-0 rounded-full bg-black text-white flex items-center justify-center hover:bg-[#c8102e] transition-colors"
        >
          {playing ? (
            <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
              <rect x="0" y="0" width="4" height="14" />
              <rect x="8" y="0" width="4" height="14" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <path d="M1 0.8v12.4c0 .7.8 1.1 1.4.7l10.2-6.2c.6-.4.6-1.3 0-1.7L2.4 0.1C1.8-.3 1 .1 1 .8Z" />
            </svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted truncate">
              {currentLabel === "Master" ? `Master · ${artist}` : currentLabel}
            </p>
            <p className="text-xs font-mono text-faint shrink-0">
              {fmt(playing || dur ? elapsed : 0)} / {dur ? fmt(dur) : duration}
            </p>
          </div>
          <div
            onClick={seek}
            role="presentation"
            className="group mt-2 h-1.5 w-full bg-band border border-line cursor-pointer"
          >
            <div
              className="h-full bg-black group-hover:bg-[#c8102e] transition-[width] duration-150"
              style={{ width: `${(progress * 100).toFixed(2)}%` }}
            />
          </div>
        </div>
      </div>
      {cuts.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-5 pb-4 pt-1">
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-faint mr-1">
            Cuts
          </span>
          <button
            type="button"
            onClick={() => switchCut(src, "Master")}
            className={`text-[0.68rem] font-bold uppercase tracking-[0.1em] px-3 py-1.5 border transition-colors ${
              currentLabel === "Master"
                ? "bg-black text-white border-black"
                : "bg-white text-muted border-line hover:border-black hover:text-black"
            }`}
          >
            Master {duration}
          </button>
          {cuts.map((c) => (
            <button
              key={c.file}
              type="button"
              onClick={() => switchCut(c.file, c.label)}
              className={`text-[0.68rem] font-bold uppercase tracking-[0.1em] px-3 py-1.5 border transition-colors ${
                currentLabel === c.label
                  ? "bg-black text-white border-black"
                  : "bg-white text-muted border-line hover:border-black hover:text-black"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
