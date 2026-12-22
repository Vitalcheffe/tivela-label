import Link from "next/link";

/**
 * Logo TIVELA LABEL — wordmark maison de disques.
 * « TIVELA » graisse maximale, carré rouge signature,
 * « LABEL » médium à interlettré large. Calque du style
 * wordmark corporate de Universal Music Group.
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center select-none text-black" aria-label="TIVELA LABEL">
      <span
        className={
          compact
            ? "text-[17px] font-black tracking-[-0.03em] leading-none"
            : "text-[21px] font-black tracking-[-0.03em] leading-none"
        }
      >
        TIVELA
      </span>
      <span
        aria-hidden
        className={
          compact
            ? "w-[5px] h-[5px] bg-accent mx-[7px] mb-[3px]"
            : "w-[7px] h-[7px] bg-accent mx-[9px] mb-[4px]"
        }
      />
      <span
        className={
          compact
            ? "text-[11px] font-medium tracking-[0.34em] leading-none translate-y-[2px]"
            : "text-[13px] font-medium tracking-[0.34em] leading-none translate-y-[2px]"
        }
      >
        LABEL
      </span>
    </span>
  );
}

export function LogoLink() {
  return (
    <Link href="/" aria-label="TIVELA LABEL — home" className="flex items-center">
      <Logo />
    </Link>
  );
}
