import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SymphAIny — Compounding Intelligence Platform",
  description:
    "Intelligence that compounds. Governance that's built in. Humans that stay in control.",
  openGraph: {
    title: "SymphAIny — Compounding Intelligence Platform",
    description:
      "A governed intelligence platform where every operation improves the system, every decision is auditable, and human expertise is amplified — never replaced.",
    url: "https://www.symphainy.io",
    siteName: "SymphAIny",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
