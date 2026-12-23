import type { Metadata } from "next";
import Link from "next/link";
import { LICENSING_CATALOG, RATE_CARD } from "@/lib/commercial";

export const metadata: Metadata = {
  title: "Licensing & Sync",
  description:
    "One-stop licensing from the TIVELA LABEL catalog — ambient, lofi and retro instrumentals cleared for film, TV, advertising, OTT and brand content. Masters and publishing owned 100% in-house.",
};

const catalogs = [
  {
    artist: "Embernorth",
    lane: "Ambient & Cinematic",
    desc: "Glacial pads, piano, slow-burn swells. Built for landscape, documentary, tech and premium brand films.",
    tags: ["Focus", "Documentary", "Premium"],
    image: "/images/embernorth.jpg",
  },
  {
    artist: "Static Bloom",
    lane: "Lofi & Chill",
    desc: "Warm tape loops for lifestyle, vlogs, hospitality and in-store background. Extended edits on request.",
    tags: ["Lifestyle", "In-store", "Vlog"],
    image: "/images/static-bloom.jpg",
  },
  {
    artist: "Cassette Royale",
    lane: "Retro Grooves",
    desc: "80s synth-funk cues for gaming, sport retros, launches and nostalgia-driven campaigns.",
    tags: ["Gaming", "Sport", "Launch"],
    image: "/images/cassette-royale.jpg",
  },
];

const advantages = [
  {
    title: "One-stop. Every track.",
    detail:
      "Masters and publishing are owned 100% by the label — no third-party clears, no sub-publishers, one signature.",
  },
  {
    title: "Documented human writing",
    detail:
      "Every composition starts as a human-written brief and melody file in the TIVELA songwriting room — the authorship chain is archived and dated.",
  },
  {
    title: "Full DDEX disclosure",
    detail:
      "AI-assisted credits are declared per track on every release — compliant with 2026 platform policy for production music.",
  },
  {
    title: "Fast delivery",
    detail:
      "Quote within 48 hours, stems and alternate cuts (15s / 30s / 60s) delivered with the master.",
  },
];

const steps = [
  { n: "01", title: "Brief", detail: "Send the usage — media, territory, duration and term." },
  { n: "02", title: "Quote", detail: "Written quote within 48 hours: fee and license scope." },
  { n: "03", title: "License", detail: "One-page agreement, one signature, worldwide option." },
  { n: "04", title: "Delivery", detail: "Master + stems + alternate lengths, within days." },
];



export default function LicensingPage() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-32">
        <p className="eyebrow fade-up">Licensing &amp; Sync</p>
        <h1 className="heading-xl fade-up delay-1 mt-6 text-[clamp(2.2rem,5vw,4rem)] max-w-3xl">
          Music built to clear.
        </h1>
        <p className="fade-up delay-2 text-lg text-muted leading-relaxed mt-7 max-w-2xl">
          A catalog of original instrumentals — written by people, produced
          in-house, owned end to end. One license, one signature, no
          third-party rights. Cleared for advertising, OTT, documentary,
          brand content and in-store use, worldwide.
        </p>
        <div className="fade-up delay-3 mt-10 flex flex-wrap gap-4">
          <a href="mailto:sync@tivela.ma?subject=Sync%20request%20—%20TIVELA%20catalog" className="btn">
            Request a Quote
          </a>
          <Link href="/contact" className="btn-outline">
            Talk to the Label
          </Link>
        </div>
      </section>

      {/* ---------- catalogs ---------- */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <p className="eyebrow">The Catalog</p>
          <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
            Three instrumental lines, one brief away.
          </h2>
          <div className="grid md:grid-cols-3 gap-10 mt-14">
            {catalogs.map((c) => (
              <div key={c.artist} className="group flex flex-col">
                <div className="overflow-hidden aspect-[4/3] bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={`${c.artist} — ${c.lane}`}
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="pt-6">
                  <p className="eyebrow">{c.lane}</p>
                  <h3 className="text-[1.5rem] font-bold tracking-[-0.02em] mt-2">
                    {c.artist}
                  </h3>
                  <p className="text-sm text-muted mt-3 leading-relaxed">{c.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[0.68rem] font-bold uppercase tracking-[0.12em] bg-band border border-line px-3 py-1.5 text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- track catalog ---------- */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <p className="eyebrow">Track Catalog — 12 cues</p>
          <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
            Written, specified, cleared.
          </h2>
          <p className="text-sm text-muted mt-4 max-w-2xl leading-relaxed">
            Every cue is briefed to the bar: BPM, key, instrumentation, moods
            and target usages. Each delivers 15s / 30s / 60s cuts plus master.
            Pre-production briefs — masters land with Wave 1.
          </p>
          <div className="card overflow-x-auto mt-10">
            <table className="ops">
              <thead>
                <tr>
                  <th>Cue</th>
                  <th>Title</th>
                  <th>Artist / Line</th>
                  <th>BPM · Key</th>
                  <th>Moods</th>
                  <th>Target usages</th>
                  <th>Cuts</th>
                </tr>
              </thead>
              <tbody>
                {LICENSING_CATALOG.map((t) => (
                  <tr key={t.id}>
                    <td className="text-faint font-mono text-xs">{t.id}</td>
                    <td className="text-black font-bold whitespace-nowrap">{t.titre}</td>
                    <td className="text-xs text-muted whitespace-nowrap">
                      <span className="text-black font-semibold">{t.artiste}</span> · {t.ligne}
                    </td>
                    <td className="text-xs text-muted whitespace-nowrap">{t.bpm} · {t.tonalite}</td>
                    <td className="text-xs text-muted">{t.moods.join(" / ")}</td>
                    <td className="text-xs text-muted leading-relaxed max-w-[240px]">{t.usages.join(" · ")}</td>
                    <td className="text-xs text-muted whitespace-nowrap">{t.cuts.split(" + master")[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-faint mt-4 max-w-2xl leading-relaxed">
            Metadata above is the brief each cue is produced against — the same
            sheet travels with the master on delivery. Alternate keys, tempos
            and instrumentation on request at briefing.
          </p>
        </div>
      </section>

      {/* ---------- why we clear fast ---------- */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28">
          <p className="eyebrow">Why TIVELA</p>
          <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] max-w-2xl">
            The shortest path between a brief and a master.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
            {advantages.map((a) => (
              <div key={a.title} className="border-t-2 border-black pt-6">
                <h3 className="text-[1.15rem] font-bold leading-snug tracking-[-0.01em]">
                  {a.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-3">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- process + rate card ---------- */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-24 lg:py-28 grid lg:grid-cols-[1fr_1.2fr] gap-16">
          <div>
            <p className="eyebrow">Process</p>
            <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)]">
              Brief to stems in days.
            </h2>
            <div className="mt-12 space-y-9">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-6">
                  <p className="text-[0.7rem] font-bold tracking-[0.2em] text-faint pt-1">{s.n}</p>
                  <div>
                    <h3 className="text-[1.15rem] font-bold tracking-[-0.01em]">{s.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mt-2">{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Indicative Rate Card</p>
            <h2 className="heading-lg fade-up mt-4 text-[clamp(1.7rem,3vw,2.3rem)]">
              Standard usages.
            </h2>
            <div className="card mt-8 overflow-x-auto">
              <table className="ops">
                <thead>
                  <tr>
                    <th>Usage</th>
                    <th>Term</th>
                    <th>Fee</th>
                  </tr>
                </thead>
                <tbody>
                  {RATE_CARD.map((r) => (
                    <tr key={r.usage}>
                      <td className="text-black font-semibold">{r.usage}</td>
                      <td className="text-muted">{r.terme}</td>
                      <td className="font-bold whitespace-nowrap">{r.tarif}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-faint leading-relaxed mt-4 max-w-md">
              Indicative starting fees for non-exclusive licenses; advertising
              and OTT quoted per campaign. Custom terms, buyouts and
              exclusivity available. Masters and publishing stay with the
              label — usage rights only.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="hairline-t">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-20 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <p className="eyebrow">Sync Desk</p>
              <h2 className="heading-lg fade-up mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] max-w-xl">
                Send the brief — we answer within 48 hours.
              </h2>
            </div>
            <a
              href="mailto:sync@tivela.ma?subject=Sync%20request%20—%20TIVELA%20catalog"
              className="btn"
            >
              sync@tivela.ma
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
