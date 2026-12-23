import Link from "next/link";
import { Logo } from "./logo";
import { SubscribeForm } from "./subscribe-form";

/**
 * Pied de page — calque exact du footer UMG :
 * fond blanc, bloc d'abonnement en tête, colonnes de liens
 * (Company / Label / Social / Legal), barre légale en bas.
 */
const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/artists", label: "Artists" },
  { href: "/contact", label: "Contact" },
];

const labelLinks = [
  { href: "/manifesto", label: "Manifesto" },
  { href: "/licensing", label: "Licensing & Sync" },
  { href: "/for-artists", label: "For Artists" },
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
    <footer className="bg-white text-black border-t border-line mt-auto">
      {/* ---------- bande d'abonnement ---------- */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="eyebrow">Newsletter</p>
            <p className="text-[1.75rem] font-bold tracking-[-0.02em] leading-[1.05] mt-3">
              Subscribe to TIVELA
            </p>
            <p className="text-sm text-muted mt-3 leading-relaxed">
              Release dates, artist news and label milestones — once a month,
              no noise.
            </p>
          </div>
          <SubscribeForm />
        </div>
      </div>

      {/* ---------- colonnes ---------- */}
      <div className="border-t border-line">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-14 grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="text-sm text-muted mt-5 leading-relaxed max-w-[260px]">
              An AI-assisted music house. Human-written songs, original
              artists, full transparency — from Casablanca to the world.
            </p>
          </div>

          <div>
            <p className="footer-title mb-5">Company</p>
            <ul className="space-y-3">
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
            <p className="footer-title mb-5">Label</p>
            <ul className="space-y-3">
              {labelLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="footer-title mb-5 mt-8">Social</p>
            <ul className="space-y-3">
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
            <p className="footer-title mb-5">Legal</p>
            <ul className="space-y-3">
              {legalLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="footer-link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted mt-8 leading-relaxed max-w-[240px]">
              AI-assisted. Human-led. Original always.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- barre légale basse ---------- */}
      <div className="border-t border-line">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © 2026 TIVELA LABEL, All Rights Reserved
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link href="/legal/terms" className="footer-link">
              Terms of Service
            </Link>
            <Link href="/legal/privacy" className="footer-link">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
