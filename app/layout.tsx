import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.soham.lol"),
  title: {
    default: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
    template: "%s | Soham Vyas",
  },
  description:
    "Official portfolio of Soham Vyas, a Data Science & Applied AI undergraduate at IIT Jodhpur building AI systems, open-source tools and SymPy computer algebra.",
  keywords: [
    "Soham Vyas",
    "vyassoham",
    "Soham Vyas IIT",
    "Soham Vyas IIT Jodhpur",
    "Soham Vyas AI Engineer",
    "Soham Vyas Data Science",
    "soham.lol",
    "www.soham.lol",
    "IIT Jodhpur",
    "Indian Institute of Technology Jodhpur",
    "IIT Jodhpur Data Science",
    "IIT Jodhpur AI",
    "SymPy Contributor",
    "Symbolic Computation",
    "Open-Source AI/ML",
    "Systems Engineering",
    "ArviZ",
    "xarray",
    "GSoC 2027",
    "Cybersecurity Risk Analyzer",
    "AI Rate Limiter Shield",
    "Machine Learning",
    "Distributed Systems",
    "Python",
    "FastAPI",
    "Redis",
  ],
  alternates: {
    canonical: "https://www.soham.lol/",
  },
  authors: [{ name: "Soham Vyas", url: "https://www.soham.lol" }],
  creator: "Soham Vyas",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.soham.lol/",
    title: "Soham Vyas — Data Science & Applied AI | IIT Jodhpur",
    description:
      "Data Science & Applied AI undergraduate at IIT Jodhpur. Upstream open-source contributor to SymPy, ArviZ and xarray building production AI systems.",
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
      "Data Science & Applied AI undergraduate at IIT Jodhpur. Upstream open-source contributor to SymPy, ArviZ and xarray building production AI systems.",
    images: ["https://www.soham.lol/assets/og-image.png"],
    creator: "@vyasoham",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google787667f481678cdc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#04050a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.soham.lol/#website",
      url: "https://www.soham.lol/",
      name: "Soham Vyas — Official Portfolio",
      alternateName: ["soham.lol", "Soham Vyas Portfolio"],
      description:
        "Official portfolio of Soham Vyas, a Data Science & Applied AI undergraduate at the Indian Institute of Technology Jodhpur, open-source contributor, and systems builder.",
      publisher: { "@id": "https://www.soham.lol/#person" },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": "https://www.soham.lol/#person",
      name: "Soham Vyas",
      givenName: "Soham",
      familyName: "Vyas",
      alternateName: ["vyassoham", "Soham Vyas IIT Jodhpur"],
      url: "https://www.soham.lol/",
      image: "https://www.soham.lol/assets/soham-vyas.webp",
      email: "mailto:hello@soham.lol",
      jobTitle:
        "Data Science & Applied AI Undergraduate, Software Developer & Open-Source Contributor",
      description:
        "Bachelor of Science (Hons) in Data Science & Artificial Intelligence student at IIT Jodhpur based in Rajasthan, India. Open-source contributor to SymPy, ArviZ, and xarray building production AI, data, and systems software.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jodhpur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Indian Institute of Technology Jodhpur",
        alternateName: "IIT Jodhpur",
        sameAs: "https://www.iitj.ac.in/",
        url: "https://www.iitj.ac.in/",
      },
      knowsAbout: [
        "Symbolic Computation",
        "Computer Algebra",
        "SymPy",
        "Open-Source AI/ML",
        "Applied Machine Learning",
        "Systems Engineering",
        "Distributed Systems",
        "Rate Limiting",
        "Cybersecurity",
        "Information Theory",
        "Python",
        "FastAPI",
        "Redis",
        "Next.js",
        "Data Science",
        "Artificial Intelligence",
      ],
      sameAs: [
        "https://github.com/vyassoham",
        "https://www.linkedin.com/in/cybersoham",
        "https://x.com/vyasoham",
        "https://orcid.org/0009-0007-4450-4226",
        "https://linktr.ee/vyassoham",
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.soham.lol/#sitelinks",
      name: "Portfolio Navigation & Google Sitelinks",
      itemListElement: [
        {
          "@type": "SiteNavigationElement",
          position: 1,
          name: "Featured Engineering Projects",
          description:
            "Production-grade AI systems, rate limiters, cybersecurity analyzers, and speech pipelines built by Soham Vyas.",
          url: "https://www.soham.lol/projects/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 2,
          name: "Open Source Contributions & GSoC 2027 Preparation",
          description:
            "Upstream contributions to SymPy, ArviZ, xarray, sktime, and CVXPY by Soham Vyas at IIT Jodhpur.",
          url: "https://www.soham.lol/opensource/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 3,
          name: "Interactive Engineering Labs",
          description:
            "Live client-side cybersecurity entropy calculator and atomic Lua rate limiter simulator.",
          url: "https://www.soham.lol/labs/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 4,
          name: "About Soham Vyas (IIT Jodhpur)",
          description:
            "Academic background, Bachelor of Science (Hons) in Data Science & AI at Indian Institute of Technology Jodhpur.",
          url: "https://www.soham.lol/about/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 5,
          name: "Engineering Blog & Technical Publications",
          description:
            "Deep-dive articles on SymPy Kronecker traces, distributed rate limiting, and cryptographic entropy.",
          url: "https://www.soham.lol/blog/",
        },
        {
          "@type": "SiteNavigationElement",
          position: 6,
          name: "Technical Skills & Architecture",
          description:
            "Languages, distributed systems, deep learning frameworks, and infrastructure tools.",
          url: "https://www.soham.lol/#skills",
        },
        {
          "@type": "SiteNavigationElement",
          position: 7,
          name: "Contact & Social Channels",
          description:
            "Direct communication channels, email, GitHub, LinkedIn, and X.",
          url: "https://www.soham.lol/contact/",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  // Committed dark-only design system.
                  document.documentElement.style.colorScheme = 'dark';
                  document.documentElement.classList.remove('light');
                  document.documentElement.classList.add('dark');
                  document.documentElement.setAttribute('data-theme', 'dark');
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} font-sans antialiased bg-[#04050a] text-slate-100 min-h-screen`}
      >
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
