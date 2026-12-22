import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="absolute inset-0 bg-[#0b0b0d]/80 backdrop-blur-md border-b border-[rgba(201,162,39,0.12)]" />
      <div className="relative max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/emblem.png"
            alt="TIVELA emblem"
            className="w-8 h-8 object-contain"
          />
          <span className="wordmark text-lg font-semibold">TIVELA</span>
        </Link>
        <nav className="flex items-center gap-7 text-sm tracking-wide text-[#b9b9c1]">
          <Link href="/artists" className="link-gold">
            Artists
          </Link>
          <Link href="/manifesto" className="link-gold">
            Manifesto
          </Link>
          <Link
            href="/#roster"
            className="hidden sm:inline link-gold"
          >
            Roster
          </Link>
        </nav>
      </div>
    </header>
  );
}
