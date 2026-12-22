import Link from "next/link";
import { Logo } from "./logo";
import { SubscribeForm } from "./subscribe-form";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/manifesto", label: "Manifesto" },
  { href: "/news", label: "News" },
  { href: "/artists", label: "Artists" },
  { href: "/for-artists", label: "For Artists" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/tivela.label" },
  { label: "TikTok", href: "https://tiktok.com/@tivela.label" },
  { label: "YouTube", href: "https://youtube.com/@tivelalabel" },
  { label: "Spotify", href: "https://open.spotify.com" },
];

const legalLinks = [
  { href: "/legal/terms", label: "Terms of Service" },
  { href: "/legal/privacy", label: "Privacy Policy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-black text-white mt-auto">
      {/* ---------- bande d'inscription ---------- */}
      <div className="border-b border-[#1f1f1f]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div>
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-[#8f8f8f]">
              Newsletter
            </p>
            <p className="text-2xl font-extrabold tracking-tight mt-2">
              Subscribe to TIVELA
            </p>
            <p className="text-sm text-[#9a9a9a] mt-2 max-w-md">
              Release dates, artist news and label milestones — once a month, no noise.
            </p>
          </div>
          <SubscribeForm />
        </div>
      </div>

      {/* ---------- colonnes ---------- */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <div className="text-white">
            <Logo />
          </div>
          <p className="text-sm text-[#9a9a9a] mt-4 leading-relaxed max-w-[240px]">
            An AI-assisted music house. Human-written songs, original artists,
            full transparency — from Casablanca to the world.
          </p>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#8f8f8f] mb-4">
            Company
          </p>
          <ul className="space-y-2.5">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="footer-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#8f8f8f] mb-4">
            Social
          </p>
          <ul className="space-y-2.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="footer-link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#8f8f8f] mb-4">
            Legal
          </p>
          <ul className="space-y-2.5">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="footer-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- barre basse ---------- */}
      <div className="border-t border-[#1f1f1f]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#7c7c7c]">
            © 2026 TIVELA LABEL, All Rights Reserved
          </p>
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-[#7c7c7c]">
            AI-ASSISTED · HUMAN-LED · ORIGINAL ALWAYS
          </p>
        </div>
      </div>
    </footer>
  );
}
