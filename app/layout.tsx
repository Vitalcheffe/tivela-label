import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TIVELA LABEL — House of Digital Artists",
    template: "%s — TIVELA LABEL",
  },
  description:
    "TIVELA LABEL is an AI-assisted music house: human-written songs, AI-crafted production, original virtual artists. Retro soul, synth-funk, lofi, ambient, afropop and Maghreb fusion — engineered for playlists, built to be loved.",
  keywords: [
    "TIVELA",
    "digital label",
    "AI-assisted music",
    "virtual artists",
    "retro soul",
    "lofi",
    "afropop",
    "Maghreb fusion",
  ],
  openGraph: {
    title: "TIVELA LABEL — House of Digital Artists",
    description:
      "Human-written songs. AI-crafted production. Original virtual artists across six universes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
