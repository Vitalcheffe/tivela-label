"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { LogoLink } from "./logo";

/**
 * Barre de navigation — calque exact de l'en-tête UMG :
 * barre blanche fine, wordmark à gauche, liens capitales
 * espacées à droite, aucun menu déroulant, aucun bouton.
 */
const NAV = [
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/artists", label: "Artists" },
  { href: "/music", label: "Music" },
  { href: "/licensing", label: "Licensing" },
  { href: "/for-artists", label: "For Artists" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/tivela.label" },
  { label: "TikTok", href: "https://tiktok.com/@tivela.label" },
  { label: "YouTube", href: "https://youtube.com/@tivelalabel" },
  { label: "Spotify", href: "https://open.spotify.com" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="h-[72px] flex items-center justify-between">
          <LogoLink />

          {/* ---------- navigation desktop — plat, style UMG ---------- */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                    ? "active"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* ---------- burger mobile ---------- */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[6px]"
          >
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "translate-y-[8px] rotate-45" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "-translate-y-[8px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* ---------- panneau mobile plein écran ---------- */}
      {open && (
        <div className="lg:hidden border-t border-line bg-white">
          <nav className="max-w-[1440px] mx-auto px-6 py-10 flex flex-col gap-7" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[1.7rem] font-bold tracking-[-0.02em]"
              >
                {item.label}
              </Link>
            ))}
            <div className="rule" />
            <span className="eyebrow">Social</span>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
