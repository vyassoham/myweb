export type StationId =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "timeline"
  | "contact";

export type ProjectCategory = "systems" | "ai" | "data";

export type Project = {
  id: string;
  slug?: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  stars: number;
  glyph: "shield" | "server" | "table" | "wave" | "medical" | "orbit" | "chart";
  accent: string;
  highlights: string[];
};

export type SkillTier = "core" | "working" | "exploring";

export type Skill = {
  name: string;
  tier: SkillTier;
};

export type SkillGroup = {
  id: string;
  title: string;
  icon: "code" | "database" | "brain" | "sparkles" | "server" | "wrench";
  description: string;
  skills: Skill[];
};

export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  status: "ongoing" | "active" | "next";
  description: string;
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

export const PROFILE = {
  name: "Soham Vyas",
  firstName: "Soham",
  lastName: "Vyas",
  role: "Data Science × Applied AI",
  headline: "Exploring intelligence. Engineering possibilities.",
  shortBio:
    "Data Science & Applied AI undergraduate at IIT Jodhpur. I build production AI systems, contribute upstream to SymPy, and experiment across machine learning, backend infrastructure and the web.",
  longBio:
    "I'm Soham Vyas, a technology-driven student and developer based in Jodhpur, Rajasthan, pursuing a Bachelor of Science (Hons) in Data Science & AI at the Indian Institute of Technology Jodhpur. My work sits at the intersection of applied machine learning, symbolic computation and systems engineering. I care about rigorous foundations, reproducible code and software that ships.",
  location: "Jodhpur, Rajasthan, India",
  timezone: "Asia/Kolkata (IST)",
  email: "hello@soham.lol",
  resume: "/resume.pdf",
  github: "https://github.com/vyassoham",
  linkedin: "https://www.linkedin.com/in/vyassoham/",
  x: "https://x.com/vyasoham",
  orcid: "https://orcid.org/0009-0007-4450-4226",
  linktree: "https://linktr.ee/vyassoham",
  university: "Indian Institute of Technology Jodhpur",
  universityShort: "IIT Jodhpur",
  degree: "BSc (Hons) Data Science & Artificial Intelligence",
  availability: "Open to GSoC 2027 mentorship & AI systems roles",
  statsAsOf: "Dec 2026",
  stats: {
    sympyPrs: 7,
    publicRepos: 25,
    flagshipStars: 31,
  },
};

export const SOCIALS = [
  {
    label: "GitHub",
    handle: "@vyassoham",
    href: PROFILE.github,
    icon: "github" as const,
  },
  {
    label: "LinkedIn",
    handle: "/in/vyassoham",
    href: PROFILE.linkedin,
    icon: "linkedin" as const,
  },
  {
    label: "X",
    handle: "@vyasoham",
    href: PROFILE.x,
    icon: "x" as const,
  },
  {
    label: "Email",
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: "mail" as const,
  },
  {
    label: "ORCID",
    handle: "0009-0007-4450-4226",
    href: PROFILE.orcid,
    icon: "orcid" as const,
  },
  {
    label: "Linktree",
    handle: "vyassoham",
    href: PROFILE.linktree,
    icon: "link" as const,
  },
];

export const STATIONS: {
  id: StationId;
  index: string;
  label: string;
  short: string;
  code: string;
}[] = [
  { id: "home", index: "00", label: "Origin", short: "Home", code: "ORIGIN" },
  { id: "about", index: "01", label: "Profile", short: "About", code: "PROFILE" },
  { id: "projects", index: "02", label: "Systems", short: "Projects", code: "SYSTEMS" },
  { id: "skills", index: "03", label: "Capability", short: "Skills", code: "CAPABILITY" },
  { id: "timeline", index: "04", label: "Trajectory", short: "Timeline", code: "TRAJECTORY" },
  { id: "contact", index: "05", label: "Comms", short: "Contact", code: "COMMS" },
];

export const PROJECTS: Project[] = [
  {
    id: "cybersecurity-risk-analyzer",
    slug: "cybersecurity-risk-analyzer",
    title: "Cybersecurity Risk Analyzer",
    category: "systems",
    categoryLabel: "Security Engineering",
    description:
      "A Streamlit risk assessment engine that scores cybersecurity habits, models password crack times with Shannon entropy, and returns actionable mitigations.",
    tech: ["Python", "Streamlit", "Cryptography", "NIST SP 800-63B"],
    github: "https://github.com/vyassoham/Cybersecurity-Risk-Analyzer",
    stars: 31,
    glyph: "shield",
    accent: "#8b5cf6",
    highlights: [
      "Shannon entropy engine with real-time crack-time estimation",
      "Risk posture scoring with actionable mitigations",
      "31 GitHub stars and active community adoption",
    ],
  },
  {
    id: "ai-rate-limiter-shield",
    slug: "ai-rate-limiter-shield",
    title: "AI Rate Limiter Shield",
    category: "systems",
    categoryLabel: "Distributed Systems",
    description:
      "A FastAPI and Redis API shield built around an atomic Lua sliding window, Isolation Forest anomaly detection, and a live WebSocket attack dashboard.",
    tech: ["FastAPI", "Redis", "Lua", "scikit-learn", "WebSockets"],
    github: "https://github.com/vyassoham/ai-rate-limiter-shield",
    stars: 1,
    glyph: "server",
    accent: "#22d3ee",
    highlights: [
      "Single-turn atomic Lua sliding window",
      "Unsupervised anomaly detection without a database round-trip",
      "8/8 tests passing with fakeredis verification",
    ],
  },
  {
    id: "schemaguard",
    title: "SchemaGuard",
    category: "data",
    categoryLabel: "Data Engineering",
    description:
      "A universal schema and data-quality engine for CSV, Excel, JSON and PDF, with structural anomaly detection, drift checks and a CLI plus Python SDK.",
    tech: ["Python", "Pandas", "OpenPyXL", "pytest"],
    github: "https://github.com/vyassoham/SchemaGuard",
    stars: 1,
    glyph: "table",
    accent: "#34d399",
    highlights: [
      "Heterogeneous tabular parsing and schema drift detection",
      "25/25 tests passing across four input formats",
      "Programmatic SDK and production-oriented CLI",
    ],
  },
  {
    id: "neural-tts",
    title: "Neural TTS",
    category: "ai",
    categoryLabel: "Applied Machine Learning",
    description:
      "A modular speech synthesis pipeline spanning phoneme processing, acoustic modelling and neural vocoding, with control over pitch, speed and timbre.",
    tech: ["Python", "PyTorch", "Audio DSP", "Neural Vocoders"],
    github: "https://github.com/vyassoham/neural-tts",
    stars: 1,
    glyph: "wave",
    accent: "#a78bfa",
    highlights: [
      "End-to-end phonemizer → acoustic model → vocoder pipeline",
      "Custom audio DSP and multi-speaker synthesis",
      "Modular architecture for latency and voice experiments",
    ],
  },
  {
    id: "medipro",
    title: "MediPro",
    category: "data",
    categoryLabel: "Desktop Intelligence",
    description:
      "An offline desktop medicine intelligence suite covering composition, dosage, side effects and interactions, with Tesseract OCR prescription scanning.",
    tech: ["Python", "Tkinter", "SQLite", "Tesseract OCR"],
    github: "https://github.com/vyassoham/MediPro",
    stars: 2,
    glyph: "medical",
    accent: "#38bdf8",
    highlights: [
      "Offline SQLite knowledge base for clinical reference",
      "Cross-platform Tesseract binary discovery",
      "20/20 tests covering OCR, scheduling and data integrity",
    ],
  },
  {
    id: "sociallogger",
    slug: "sociallogger",
    title: "SocialLogger",
    category: "ai",
    categoryLabel: "AI Product Engineering",
    description:
      "An AI-assisted social operations dashboard with scheduling, multi-platform publishing and Gemini-powered content analytics.",
    tech: ["Python", "FastAPI", "Gemini API", "SaaS"],
    github: "https://github.com/vyassoham/SocialLogger",
    stars: 1,
    glyph: "orbit",
    accent: "#fb7185",
    highlights: [
      "Gemini-powered, tone-adaptive content generation",
      "Queued multi-platform distribution engine",
      "Glassmorphic analytics dashboard",
    ],
  },
  {
    id: "soham-crypto-tracker",
    slug: "soham-crypto-tracker",
    title: "Soham Crypto Tracker",
    category: "data",
    categoryLabel: "Market Data",
    description:
      "Real-time cryptocurrency analytics with CoinGecko feeds, interactive Plotly charts, caching and 429-aware retry handling.",
    tech: ["Python", "Streamlit", "Plotly", "CoinGecko API"],
    github: "https://github.com/vyassoham/soham-crypto-tracker",
    stars: 2,
    glyph: "chart",
    accent: "#fbbf24",
    highlights: [
      "HTTP 429 interceptors with exponential retry handling",
      "Multi-timeframe Plotly market charts",
      "Verified with Streamlit AppTest",
    ],
  },
];

export const ARCHIVE = [
  {
    title: "QuickDrop",
    description:
      "On-demand delivery and fleet management SPA with package tracking, driver dispatch and analytics.",
    tech: "JavaScript · SPA",
    href: "https://github.com/vyassoham/quickdrop",
  },
  {
    title: "GoLiftNGo",
    description:
      "Hyperlocal marketplace and logistics platform with a Next.js web app and native Kotlin delivery app.",
    tech: "Next.js · Kotlin · TypeScript",
    href: "https://github.com/vyassoham/liftngo-marketplace",
  },
  {
    title: "TalentAI",
    description:
      "AI recruitment platform with semantic CV parsing, pgvector candidate ranking and a FastAPI backend.",
    tech: "Python · pgvector · Next.js",
    href: "https://github.com/vyassoham/talentai-recruitment",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    description:
      "Languages I reach for across systems work, data pipelines and interfaces.",
    skills: [
      { name: "Python", tier: "core" },
      { name: "C", tier: "working" },
      { name: "C++", tier: "working" },
      { name: "JavaScript / TypeScript", tier: "working" },
      { name: "SQL", tier: "working" },
      { name: "R", tier: "working" },
      { name: "Bash / Shell", tier: "working" },
    ],
  },
  {
    id: "data-science",
    title: "Data Science",
    icon: "database",
    description:
      "Turning messy data into validated, testable and presentable systems.",
    skills: [
      { name: "Pandas", tier: "core" },
      { name: "NumPy", tier: "core" },
      { name: "Statistical analysis", tier: "working" },
      { name: "Data validation", tier: "core" },
      { name: "Plotly", tier: "working" },
      { name: "Streamlit", tier: "working" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    icon: "brain",
    description:
      "Applied modelling, anomaly detection and audio/signal experiments.",
    skills: [
      { name: "scikit-learn", tier: "core" },
      { name: "Isolation Forest", tier: "working" },
      { name: "PyTorch", tier: "working" },
      { name: "NLP", tier: "working" },
      { name: "Anomaly detection", tier: "working" },
      { name: "Audio DSP", tier: "working" },
    ],
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: "sparkles",
    description:
      "Applied AI systems, LLM integrations and symbolic computation.",
    skills: [
      { name: "Applied ML systems", tier: "core" },
      { name: "LLM integration", tier: "working" },
      { name: "Gemini API", tier: "working" },
      { name: "Neural speech synthesis", tier: "working" },
      { name: "Symbolic computation", tier: "working" },
      { name: "SymPy internals", tier: "working" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "server",
    description:
      "Persistence choices from embedded stores to cache and vector search.",
    skills: [
      { name: "SQLite", tier: "core" },
      { name: "Redis", tier: "core" },
      { name: "MySQL", tier: "working" },
      { name: "PostgreSQL / pgvector", tier: "working" },
    ],
  },
  {
    id: "infrastructure",
    title: "Tools & Infrastructure",
    icon: "wrench",
    description:
      "The engineering surface around the code: testing, shipping and the web.",
    skills: [
      { name: "Git", tier: "core" },
      { name: "pytest", tier: "core" },
      { name: "FastAPI", tier: "core" },
      { name: "Linux", tier: "working" },
      { name: "Docker", tier: "working" },
      { name: "GitHub Actions", tier: "working" },
      { name: "Next.js / React", tier: "working" },
      { name: "Tailwind CSS", tier: "working" },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "ONGOING",
    title: "BSc (Hons) Data Science & Artificial Intelligence",
    org: "Indian Institute of Technology Jodhpur",
    status: "ongoing",
    description:
      "Coursework across programming, statistics, machine learning, databases and computer networks. My focus is the overlap between mathematical foundations, applied AI and systems engineering.",
    tags: ["Data Science", "AI", "Machine Learning", "Networks"],
    href: "https://www.iitj.ac.in/",
    hrefLabel: "IIT Jodhpur",
  },
  {
    period: "2026 — PRESENT",
    title: "Open Source Contributor",
    org: "SymPy",
    status: "active",
    description:
      "Seven merged pull requests across matrix algebra and assumptions: diagonal matrix calculus, Kronecker product powers and traces, MatrixUnit evaluation, and predicate handlers. Reviewed by SymPy maintainers.",
    tags: ["Python", "SymPy", "Computer Algebra", "Open Source"],
    href: "https://github.com/sympy/sympy/pulls?q=is%3Apr+author%3Avyassoham+is%3Amerged",
    hrefLabel: "Merged PRs",
  },
  {
    period: "2025 — PRESENT",
    title: "Independent Developer",
    org: "Building in public",
    status: "active",
    description:
      "Designing and shipping open-source systems across AI security, data validation, speech synthesis, desktop tooling and full-stack products. 24 public repositories on GitHub.",
    tags: ["Python", "FastAPI", "Redis", "Next.js", "SQL"],
    href: "https://github.com/vyassoham?tab=repositories",
    hrefLabel: "Repositories",
  },
  {
    period: "NEXT // 2027",
    title: "GSoC Preparation",
    org: "SymPy track",
    status: "next",
    description:
      "Preparing a Google Summer of Code proposal around matrix algebra and symbolic computation. Open to mentorship, research conversations and AI systems roles.",
    tags: ["GSoC", "SymPy", "Research"],
    href: "mailto:hello@soham.lol?subject=GSoC%202027%20%2F%20SymPy",
    hrefLabel: "Start a conversation",
  },
];

export const NAV_LINKS = STATIONS.filter((s) => s.id !== "home");
