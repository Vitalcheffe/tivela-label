"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { LogoLink } from "./logo";

const companyMenu = [
  { href: "/about", label: "About Us" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/for-artists", label: "For Artists" },
  { href: "/contact", label: "Contact" },
];

const socials = [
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
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="h-[76px] flex items-center justify-between">
          <LogoLink />

          {/* ---------- desktop nav ---------- */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Principal">
            <div className="relative group">
              <button className="nav-link flex items-center gap-1.5 py-3" type="button">
                Company
                <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden>
                  <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                <div className="bg-white border border-line shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)] min-w-[210px] py-2">
                  {companyMenu.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-6 py-2.5 text-[0.78rem] font-medium tracking-wide hover:text-accent transition-colors ${
                        pathname === item.href ? "text-accent" : "text-black"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/artists" className={`nav-link py-3 ${pathname.startsWith("/artists") ? "text-accent" : ""}`}>
              Artists
            </Link>
            <Link href="/news" className={`nav-link py-3 ${pathname.startsWith("/news") ? "text-accent" : ""}`}>
              News
            </Link>
            <div className="relative group">
              <button className="nav-link flex items-center gap-1.5 py-3" type="button">
                Social
                <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden>
                  <path d="M1 1l3.5 3.5L8 1" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                <div className="bg-white border border-line shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)] min-w-[210px] py-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block px-6 py-2.5 text-[0.78rem] font-medium tracking-wide text-black hover:text-accent transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/contact" className="btn !py-2.5 !px-5 text-[0.68rem]">
              Get in touch
            </Link>
          </nav>

          {/* ---------- burger mobile ---------- */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
          >
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* ---------- panneau mobile ---------- */}
      {open && (
        <div className="lg:hidden border-t border-line bg-white">
          <nav className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col gap-5" aria-label="Mobile">
            <span className="eyebrow">Company</span>
            {companyMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-lg font-bold tracking-tight"
              >
                {item.label}
              </Link>
            ))}
            <div className="rule" />
            <span className="eyebrow">Explore</span>
            <Link href="/artists" onClick={() => setOpen(false)} className="text-lg font-bold tracking-tight">
              Artists
            </Link>
            <Link href="/news" onClick={() => setOpen(false)} className="text-lg font-bold tracking-tight">
              News
            </Link>
            <div className="rule" />
            <span className="eyebrow">Social</span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-sm font-medium">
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
