import type { Metadata } from "next";
import React from "react";
import ExperienceShell from "./experience/ExperienceShell";
import { PROJECTS } from "@/lib/content";
import "./experience/experience.css";

export const metadata: Metadata = {
  title: {
    absolute: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
  },
  description:
    "Step inside the digital research facility of Soham Vyas, a Data Science & Applied AI undergraduate at IIT Jodhpur building AI systems, open-source tools and SymPy computer algebra.",
  alternates: {
    canonical: "https://www.soham.lol/",
  },
  openGraph: {
    type: "profile",
    title: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
    description:
      "An explorable portfolio: AI systems, data engineering, speech synthesis and upstream SymPy contributions from IIT Jodhpur.",
    url: "https://www.soham.lol/",
    siteName: "Soham Vyas",
    images: [
      {
        url: "https://www.soham.lol/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Soham Vyas — Data Science & Applied AI at IIT Jodhpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
    description:
      "An explorable portfolio: AI systems, data engineering, speech synthesis and upstream SymPy contributions.",
    creator: "@vyasoham",
    images: ["https://www.soham.lol/assets/og-image.png"],
  },
};

const projectPages: Record<string, string> = {
  "cybersecurity-risk-analyzer": "https://www.soham.lol/projects/cybersecurity-risk-analyzer/",
  "ai-rate-limiter-shield": "https://www.soham.lol/projects/ai-rate-limiter-shield/",
  sociallogger: "https://www.soham.lol/projects/sociallogger/",
  "soham-crypto-tracker": "https://www.soham.lol/projects/soham-crypto-tracker/",
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://www.soham.lol/#webpage",
      url: "https://www.soham.lol/",
      name: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
      description:
        "Official portfolio of Soham Vyas: Data Science & Applied AI undergraduate at IIT Jodhpur, open-source contributor to SymPy, ArviZ, and xarray, and builder of AI and data systems.",
      isPartOf: { "@id": "https://www.soham.lol/#website" },
      about: { "@id": "https://www.soham.lol/#person" },
      mainEntity: { "@id": "https://www.soham.lol/#person" },
      dateModified: "2026-12-23",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.soham.lol/assets/og-image.png",
        width: 1200,
        height: 630,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.soham.lol/#featured-projects",
      name: "Featured engineering projects by Soham Vyas",
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.description,
          codeRepository: project.github,
          url: projectPages[project.id] ?? project.github,
          programmingLanguage: project.tech[0],
          author: { "@id": "https://www.soham.lol/#person" },
        },
      })),
    },
  ],
};

export default function Home(): React.JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <noscript>
        <style>{`
          .exp-intro, .exp-hud, .exp-rail, .exp-explore, .exp-noise, .exp-vignette { display: none !important; }
          .exp-main { visibility: visible !important; opacity: 1 !important; }
          body { overflow: auto !important; }
        `}</style>
      </noscript>
      <ExperienceShell />
    </>
  );
}
