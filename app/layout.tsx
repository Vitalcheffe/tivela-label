import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TIVELA LABEL — AI-Assisted Music House",
    template: "%s — TIVELA LABEL",
  },
  description:
    "TIVELA LABEL is an AI-assisted music house based in Morocco: human-written songs, AI-crafted production and six original virtual artists across retro soul, synth-funk, lofi, ambient, afropop and Maghreb fusion.",
  keywords: [
    "TIVELA",
    "TIVELA LABEL",
    "music label",
    "AI-assisted music",
    "virtual artists",
    "retro soul",
    "lofi",
    "afropop",
    "Maghreb fusion",
    "Casablanca",
  ],
  openGraph: {
    title: "TIVELA LABEL — AI-Assisted Music House",
    description:
      "Six original artists. Human-written songs. AI-assisted production. A catalog built to last.",
    type: "website",
    siteName: "TIVELA LABEL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
