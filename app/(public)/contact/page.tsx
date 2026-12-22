import type { Metadata } from "next";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with TIVELA LABEL — general inquiries, demo submissions and press contact.",
};

const channels = [
  {
    label: "General",
    email: "contact@tivela.ma",
    note: "Partnerships, licensing, press and label inquiries.",
  },
  {
    label: "Demos",
    email: "demo@tivela.ma",
    note: "Artists & songwriters — see the For Artists page before sending.",
  },
  {
    label: "Licensing",
    email: "sync@tivela.ma",
    note: "Sync and licensing requests for the TIVELA catalog.",
  },
];

export default function ContactPage() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
      <p className="eyebrow fade-up">Contact</p>
      <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2.2rem,5vw,4rem)]">
        Get in Touch
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-xl">
        We read everything. Whether it&rsquo;s a playlist pitch, a sync request,
        a demo or a press question — reach the right door below.
      </p>

      {/* ---------- canaux ---------- */}
      <div className="grid md:grid-cols-3 gap-10 mt-16">
        {channels.map((c) => (
          <div key={c.label} className="border-t-2 border-black pt-6">
            <p className="eyebrow">{c.label}</p>
            <a
              href={`mailto:${c.email}`}
              className="text-lg font-bold tracking-[-0.01em] mt-3 block hover:text-accent transition-colors break-all"
            >
              {c.email}
            </a>
            <p className="text-sm text-muted leading-relaxed mt-3">{c.note}</p>
          </div>
        ))}
      </div>

      {/* ---------- siège ---------- */}
      <div className="hairline-t mt-24 pt-12 flex flex-col sm:flex-row items-start sm:items-center gap-8 justify-between">
        <div className="flex items-center gap-6">
          <Logo compact />
          <div className="hidden sm:block w-px h-12 bg-line" />
          <div>
            <p className="eyebrow">Headquarters</p>
            <p className="text-lg font-bold tracking-[-0.01em] mt-2">
              Casablanca, Morocco
            </p>
          </div>
        </div>
        <p className="text-sm text-muted leading-relaxed max-w-sm">
          The songwriting room and the label operations run from Casablanca;
          the catalog plays everywhere.
        </p>
      </div>
    </section>
  );
}
