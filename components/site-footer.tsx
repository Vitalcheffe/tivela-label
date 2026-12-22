import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(201,162,39,0.12)] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="wordmark text-2xl font-semibold">TIVELA</p>
          <p className="mt-2 text-sm text-[#8f8f98] max-w-sm leading-relaxed">
            A house of digital artists. Every song is written by humans and
            produced with AI-assisted workflows — original personas, zero
            imitation, full transparency.
          </p>
        </div>
        <div className="text-sm text-[#8f8f98] flex flex-col gap-2 sm:text-right">
          <div className="flex gap-6 sm:justify-end">
            <Link href="/artists" className="link-gold">
              Artists
            </Link>
            <Link href="/manifesto" className="link-gold">
              Manifesto
            </Link>
          </div>
          <p>© 2026 TIVELA LABEL · tivela.ma</p>
          <p className="text-xs tracking-wide">
            AI-ASSISTED · HUMAN-LED · ORIGINAL ALWAYS
          </p>
        </div>
      </div>
    </footer>
  );
}
