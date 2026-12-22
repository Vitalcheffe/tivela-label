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
    <section className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <p className="eyebrow fade-up">Contact</p>
      <h1 className="display-hero fade-up delay-1 mt-5 text-[clamp(2.6rem,6vw,4.4rem)]">
        Get in Touch
      </h1>
      <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-6 max-w-xl">
        We read everything. Whether it&apos;s a playlist pitch, a sync request,
        a demo or a press question — reach the right door below.
      </p>

      {/* ---------- canaux ---------- */}
      <div className="grid md:grid-cols-3 gap-7 mt-14">
        {channels.map((c) => (
          <div key={c.label} className="card card-hover p-8">
            <p className="eyebrow">{c.label}</p>
            <a
              href={`mailto:${c.email}`}
              className="text-lg font-extrabold tracking-tight mt-3 block hover:text-accent transition-colors break-all"
            >
              {c.email}
            </a>
            <p className="text-sm text-muted leading-relaxed mt-3">{c.note}</p>
          </div>
        ))}
      </div>

      {/* ---------- siège ---------- */}
      <div className="mt-14 card p-9 flex flex-col sm:flex-row items-start sm:items-center gap-8 justify-between">
        <div className="flex items-center gap-5">
          <Logo compact />
          <div className="rule-vertical hidden sm:block w-px h-12 bg-line" />
          <div>
            <p className="eyebrow">Headquarters</p>
            <p className="text-lg font-bold tracking-tight mt-2">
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
