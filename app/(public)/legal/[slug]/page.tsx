export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ slug: "terms" }, { slug: "privacy" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug === "privacy" ? "Privacy Policy" : "Terms of Service",
    robots: { index: false, follow: true },
  };
}

const terms = {
  title: "Terms of Service",
  intro:
    "These terms govern the use of the TIVELA LABEL website and the content published on it.",
  sections: [
    {
      h: "1. The catalog",
      p: "All recordings, artworks, artist personas and texts published on this site are the property of TIVELA LABEL. Reproduction, public performance or commercial use without written authorization is prohibited.",
    },
    {
      h: "2. AI-assisted production",
      p: "TIVELA releases are produced with AI-assisted workflows under full credit disclosure. Production credits for each track are declared at release time, per the DDEX standard.",
    },
    {
      h: "3. Demo submissions",
      p: "Material sent to the label is reviewed for evaluation only. Submitting it does not create any obligation for TIVELA LABEL, and the author retains full rights to their work.",
    },
    {
      h: "4. Contact",
      p: "Questions about these terms can be sent to contact@tivela.ma.",
    },
  ],
};

const privacy = {
  title: "Privacy Policy",
  intro:
    "This policy explains what data the TIVELA LABEL website collects and how it is used.",
  sections: [
    {
      h: "1. Data collected",
      p: "The site collects only the email address you voluntarily provide when subscribing to the newsletter, and standard anonymous visit statistics.",
    },
    {
      h: "2. Use of data",
      p: "The email address is used exclusively to send the TIVELA newsletter. It is never sold, rented or shared with third parties.",
    },
    {
      h: "3. Withdrawal of consent",
      p: "You can unsubscribe from the newsletter at any time; questions about your data can be sent to contact@tivela.ma.",
    },
    {
      h: "4. Cookies",
      p: "Only technical cookies necessary for the site to function are used. No advertising tracking is performed.",
    },
  ],
};

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = slug === "privacy" ? privacy : slug === "terms" ? terms : null;
  if (!doc) notFound();

  return (
    <section className="max-w-[760px] mx-auto px-6 py-24 lg:py-32">
      <p className="eyebrow">Legal</p>
      <h1 className="heading-xl mt-6 text-[clamp(1.9rem,4.4vw,3.2rem)]">{doc.title}</h1>
      <p className="text-lg text-muted leading-relaxed mt-7">{doc.intro}</p>
      <div className="rule my-12" />
      <div className="space-y-10">
        {doc.sections.map((s) => (
          <div key={s.h}>
            <h2 className="text-lg font-bold tracking-[-0.01em]">{s.h}</h2>
            <p className="text-[0.95rem] text-muted leading-relaxed mt-3">{s.p}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-faint mt-16">TIVELA LABEL · Casablanca · 2026</p>
    </section>
  );
}
