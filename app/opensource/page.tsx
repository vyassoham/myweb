import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navigation from "../components/Navigation";
import OpenSource from "../components/OpenSource";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import InteractiveBackground from "../components/InteractiveBackground";
import CommandPalette from "../components/CommandPalette";

export const metadata: Metadata = {
  title: "Open Source Contributions — SymPy, ArviZ & xarray",
  description:
    "Verified December 2026 open-source contributions by Soham Vyas at IIT Jodhpur: 7 merged and 4 open SymPy PRs, 3 merged ArviZ PRs, 1 merged xarray PR, plus open PRs in sktime and CVXPY.",
  alternates: {
    canonical: "https://www.soham.lol/opensource/",
  },
  openGraph: {
    title: "Open Source Contributions — SymPy, ArviZ & xarray | Soham Vyas",
    description:
      "Upstream PRs by Soham Vyas: 7 merged SymPy PRs (#31317, #31311, #31303, #31284, #31207, #31011, #31010), 4 open SymPy PRs, 3 merged ArviZ PRs, and 1 merged xarray PR.",
    url: "https://www.soham.lol/opensource/",
    images: [{ url: "https://www.soham.lol/assets/og/og-opensource.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Source Contributions — SymPy, ArviZ & xarray | Soham Vyas",
    description: "Upstream open-source contributions by Soham Vyas at IIT Jodhpur, verified December 2026.",
    images: ["https://www.soham.lol/assets/og/og-opensource.png"],
  },
};

const openSourceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemPage",
      "@id": "https://www.soham.lol/opensource/#webpage",
      "url": "https://www.soham.lol/opensource/",
      "name": "Open Source Contributions — SymPy, ArviZ & xarray | Soham Vyas",
      "description":
        "Verified December 2026 upstream contributions by Soham Vyas: 7 merged SymPy PRs, 4 open SymPy PRs, 3 merged ArviZ PRs, 1 merged xarray PR, and open PRs in sktime and CVXPY.",
      "isPartOf": { "@id": "https://www.soham.lol/#website" },
      "about": { "@id": "https://www.soham.lol/#person" },
      "mainEntity": { "@id": "https://www.soham.lol/#person" },
      "dateModified": "2026-12-23",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "@id": "https://www.soham.lol/opensource/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Portfolio", "item": "https://www.soham.lol/" },
          { "@type": "ListItem", "position": 2, "name": "Open Source", "item": "https://www.soham.lol/opensource/" },
        ],
      },
    },
  ],
};

export default function OpenSourcePage(): React.JSX.Element {
  return (
    <div className="min-h-screen flex flex-col bg-[#07070a] text-slate-100 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(openSourceSchema) }}
      />
      <InteractiveBackground />
      <CommandPalette />
      <Navigation />
      <main className="flex-1 pt-28">
        <h1 className="sr-only">Open Source Contributions — SymPy, ArviZ, xarray, sktime &amp; CVXPY — Soham Vyas</h1>
        <div className="max-w-7xl mx-auto px-6 py-2">
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-xs font-medium text-zinc-400">
            <Link
              href="/"
              className="hover:text-emerald-400 transition-colors bg-white/[0.03] border border-white/[0.08] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>← Return to Full Portfolio</span>
            </Link>
            <span>/</span>
            <span className="text-zinc-200">Open Source (SymPy)</span>
          </nav>
        </div>
        <OpenSource />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
