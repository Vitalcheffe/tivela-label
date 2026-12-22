import Link from "next/link";

/**
 * Logo TIVELA — wordmark original.
 * marque : disque vinyl stylisé (cercle + point central décentré)
 * typographie : grotesque 900, interlettré resserré.
 */
export function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="16" cy="16" r="5.6" fill="currentColor" />
      <circle cx="16" cy="16" r="1.8" fill="#ffffff" />
      {/* encoche bras de lecture */}
      <rect x="28.4" y="6.4" width="3.2" height="7" fill="currentColor" transform="rotate(35 28.4 6.4)" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-black">
      <LogoMark className={compact ? "w-6 h-6" : "w-8 h-8"} />
      <span className="flex flex-col leading-none">
        <span
          className={
            compact
              ? "text-lg font-black tracking-tight"
              : "text-xl font-black tracking-tight"
          }
        >
          TIVELA
        </span>
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.42em] text-muted mt-0.5">
          LABEL
        </span>
      </span>
    </span>
  );
}

export function LogoLink() {
  return (
    <Link href="/" aria-label="TIVELA LABEL — accueil" className="flex items-center">
      <Logo />
    </Link>
  );
}
