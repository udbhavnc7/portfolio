/**
 * Single source of truth for all portfolio content.
 * Everything here comes from Udbhav N Chandragiri's resume and public GitHub profile.
 */

export const profile = {
  name: "Udbhav N Chandragiri",
  shortName: "Udbhav",
  monogram: "UN",
  title: "AI & Full-Stack Developer",
  location: "Mangaluru, Karnataka, India",
  email: "chandragiriudbhav@gmail.com",
  phone: "+91 9916918871",
  github: "https://github.com/udbhavnc7",
  githubUser: "udbhavnc7",
  linkedin: "https://linkedin.com/in/udbhav-n-c-08d15h4",
  resume: "/Udbhav_N_Chandragiri_Resume.pdf",
  roles: [
    "AI & Full-Stack Developer",
    "Data Science Student",
    "Mobile App Builder",
    "Hackathon Winner",
  ],
  heroHeadline: "Hi, I'm",
  eyebrow: "Welcome to my portfolio",
  tagline:
    "Third-year Computer Science (Data Science) student building AI-powered, full-stack and mobile applications — predictive systems, healthcare tech and data-driven tools.",
};

export const about = {
  eyebrow: "About Me",
  heading: "A little about how I build things",
  intro:
    "I'm Udbhav, a third-year Computer Science Engineering (Data Science) student at St Joseph Engineering College, Mangaluru. My project work spans predictive systems, healthcare technology, personal finance, safety applications, campus wayfinding and data analytics — most of it built end-to-end, from data model to interface to deployment.",
  body: [
    "I like problems that need both a model and a product: evidence-first AutoML, backend experimentation labs, gaze-driven interfaces, milestone-delay prediction. Along the way I've picked up React, TypeScript, Python, FastAPI, Flutter and Jetpack Compose, and I ship to Render, Vercel and GitHub Pages.",
    "Outside of coursework I build for hackathons — three hackathon podiums and multiple top-30 finishes so far, including a national win with VORTEX, an AI escrow system on Algorand.",
  ],
  badges: [
    { label: "Evidence-First", note: "Explanations before predictions, always." },
    { label: "Trust & Reliability", note: "I deliver on time and communicate clearly." },
    { label: "Ship It", note: "Deployed, not just demoed." },
  ],
  strip: {
    line1: "Websites & apps that stand out",
    line2: "and make a difference",
  },
  timezone: {
    title: "I'm very flexible with time zone communications",
    zones: ["IST", "UTC", "GST"],
    active: "India",
    remote: "Remote-friendly",
  },
  contactCard: {
    eyebrow: "Connect now",
    title: "Let's work together on your next project",
  },
  services: [
    {
      title: "AI & LLM Applications",
      text: "RAG pipelines, Gemini integrations and agentic workflows with memory and tool access.",
    },
    {
      title: "Full-Stack Development",
      text: "React + TypeScript front ends on Node.js or FastAPI back ends.",
    },
    {
      title: "Predictive Systems",
      text: "Signal-driven forecasting with evidence-backed explanations.",
    },
    {
      title: "Mobile Development",
      text: "Flutter and Kotlin / Jetpack Compose apps with local persistence.",
    },
    {
      title: "Healthcare & Accessibility",
      text: "Gaze-driven communication, clinical telemetry and assistive interfaces.",
    },
    {
      title: "Data & Backends",
      text: "PostgreSQL, Firebase and Supabase schemas, auth and APIs.",
    },
    {
      title: "Deployment",
      text: "Shipping to Render, Vercel and GitHub Pages with clean, reproducible builds.",
    },
  ],
};

export type Project = {
  number: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  bullets: string[];
  tags: string[];
  platform: string;
  href?: string;
  liveUrl?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "lume",
    name: "LUME",
    tagline: "Predicting land-acquisition delays before they cost a quarter.",
    category: "Predictive Systems",
    platform: "Render",
    description:
      "LUME is a predictive intelligence layer for land acquisition. Instead of only reporting what already happened, it analyzes project and acquisition signals to forecast milestone delays and explains the evidence behind each prediction.",
    bullets: [
      "Built a milestone-delay prediction model driven by project and acquisition signals.",
      "Surfaces evidence-backed explanations showing which signals moved each risk score.",
      "Helps officers compare cases and intervene before delays compound.",
      "Shipped as a TypeScript application deployed on Render.",
    ],
    tags: ["TypeScript", "Prediction", "Render"],
    href: "https://github.com/udbhavnc7/LUME",
    gradient: "linear-gradient(135deg, #3d2f17 0%, #5c4423 55%, #241a0d 100%)",
  },
  {
    number: "02",
    slug: "darwin",
    name: "DARWIN",
    tagline: "Better backends. Built on evidence.",
    category: "Systems & Infrastructure",
    platform: "Python / React",
    description:
      "DARWIN is an architecture experimentation laboratory that designs, deploys, breaks, verifies, and ranks real checkout backends — measuring trade-offs under load and chaos instead of guessing them.",
    bullets: [
      "Evaluates candidate backend architectures alongside Redis, Locust, Prometheus and chaos tooling.",
      "Coordinates load tests, failure verification and trade-off ranking for real checkout flows.",
      "Built with Python 3.11+, FastAPI and React 19 with 158 passing tests and 14 integration suites.",
      "Published a read-only hosted showcase of recorded benchmark evidence on GitHub Pages.",
    ],
    tags: ["Python", "FastAPI", "React", "GitHub Pages"],
    href: "https://github.com/udbhavnc7/DARWIN",
    liveUrl: "https://udbhavnc7.github.io/DARWIN/",
    gradient: "linear-gradient(135deg, #1f2b38 0%, #344d63 55%, #111922 100%)",
  },
  {
    number: "03",
    slug: "nayana",
    name: "NAYANA",
    tagline: "Eye-driven communication with live clinician telemetry.",
    category: "Healthcare Tech",
    platform: "Vercel",
    description:
      "NAYANA — Sanskrit for \"eye\" — is a gaze-tracking clinical platform that gives people with mobility and speech impairments eye-driven communication, while streaming real-time telemetry to clinicians during a session.",
    bullets: [
      "Implemented gaze tracking so users can communicate by looking, without motor input.",
      "Streams real-time session telemetry to a clinician dashboard.",
      "Designed for patients with combined mobility and speech impairments.",
      "Deployed as a JavaScript web platform on Vercel.",
    ],
    tags: ["JavaScript", "Gaze Tracking", "Vercel"],
    href: "https://github.com/udbhavnc7/Nayana",
    gradient: "linear-gradient(135deg, #2a2b33 0%, #454150 55%, #17141a 100%)",
  },
  {
    number: "04",
    slug: "kawach",
    name: "KAWACH",
    tagline: "A smart women-safety system that works when speaking isn't safe.",
    category: "Safety",
    platform: "React / Flutter",
    description:
      "KAWACH is a smart women-safety system built on React and Flutter with Firebase and Supabase. It combines silent SOS, guardian alerts, live location and emergency communication in one app.",
    bullets: [
      "Built a silent SOS flow that raises an alert without drawing attention.",
      "Sends guardian alerts with live location via Google Maps and Geolocator.",
      "Added a fake-call feature for escaping uncomfortable situations.",
      "Wired emergency communication through FCM notifications and speech recognition.",
    ],
    tags: ["React", "Flutter", "Firebase", "Supabase", "Google Maps"],
    href: "https://github.com/udbhavnc7/KAWACH",
    gradient: "linear-gradient(135deg, #3a2420 0%, #5b3327 55%, #20110e 100%)",
  },
  {
    number: "05",
    slug: "safar",
    name: "SAFAR",
    tagline: "AI trip planner, travel buddies, live trip tools and personal albums.",
    category: "Mobile · AI Travel",
    platform: "Flutter / FastAPI",
    description:
      "SAFAR is a full-stack travel companion built with Flutter and FastAPI (SQLAlchemy + Alembic). It pairs Gemini-powered trip planning with open group trips, live check-ins, shared expenses and private filtered photo albums.",
    bullets: [
      "Generates day-by-day itineraries, stays, food, budgets and map checks using Gemini 2.5 Flash with Ollama fallback.",
      "Supports open trips, host-approved join requests, invite codes, live check-ins, expenses and group chat.",
      "Builds private per-member Yaadein albums with EXIF/GPS-stripped media streaming and PDF export.",
      "Enforces central access control (policy.py) with durable background album jobs.",
    ],
    tags: ["Flutter", "Dart", "FastAPI", "Gemini", "PostgreSQL"],
    href: "https://github.com/S1ddharthS/SAFAR",
    gradient: "linear-gradient(135deg, #1d312c 0%, #2f544a 55%, #0f1b18 100%)",
  },
  {
    number: "06",
    slug: "sanchay",
    name: "SANCHAY",
    tagline: "An Android finance app built on my own terms.",
    category: "Mobile · Finance",
    platform: "Kotlin / Render",
    description:
      "SANCHAY is an open-source Android personal finance application for managing income, expenses, accounts, budgets, planned payments and financial goals — built with Jetpack Compose, Room and Hilt.",
    bullets: [
      "Built a Kotlin and Jetpack Compose interface for intuitive everyday money management.",
      "Tracks income, expenses, accounts and budgets with local Room persistence.",
      "Adds planned payments and financial goal tracking without clutter.",
      "Uses Hilt for dependency injection across the app, with a companion site live on Render.",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Render"],
    href: "https://github.com/udbhavnc7/Sanchay",
    liveUrl: "https://sanchay-raib.onrender.com/",
    gradient: "linear-gradient(135deg, #2b2a35 0%, #45435c 55%, #16151c 100%)",
  },
  {
    number: "07",
    slug: "sjec-atlas",
    name: "SJEC ATLAS",
    tagline: "Indoor + outdoor campus map, wayfinding and directory for SJEC.",
    category: "Maps & Wayfinding",
    platform: "TypeScript / GitHub Pages",
    description:
      "SJEC ATLAS provides an interactive indoor and outdoor campus map, wayfinding, shop/menu discovery, and an official department and staff directory for St Joseph Engineering College, Mangaluru.",
    bullets: [
      "Built outdoor routing on MapLibre GL JS with light/dark styles and an offline schematic SVG fallback.",
      "Mapped per-building indoor floor stacks across AB-I, AB-II, AB-III and Administrative Block.",
      "Tags every shop price, hour and contact record with explicit verification metadata so nothing unconfirmed looks verified.",
      "Deployed as a fast static web app on GitHub Pages.",
    ],
    tags: ["TypeScript", "MapLibre", "React", "GitHub Pages"],
    href: "https://github.com/udbhavnc7/SJEC-ATLAS",
    liveUrl: "https://udbhavnc7.github.io/SJEC-ATLAS/",
    gradient: "linear-gradient(135deg, #26313a 0%, #3d5261 55%, #131a20 100%)",
  },
  {
    number: "08",
    slug: "prism",
    name: "PRISM",
    tagline: "Evidence-first data analytics and leakage-aware AutoML.",
    category: "Data & AutoML",
    platform: "Python / DuckDB",
    description:
      "PRISM compiles natural-language questions into typed, validated AnalysisPlan ASTs and executes them safely over immutable, hashed Parquet dataset versions — backing every chart, report and model with replayable evidence.",
    bullets: [
      "Quarantines raw CSV/TSV/XLSX/Parquet/JSON uploads into immutable hashed Parquet versions.",
      "Validates every query plan before executing bounded read-only parameterized DuckDB queries.",
      "Runs leakage-aware AutoML with pre-split Scikit-Learn pipelines, target-leakage checks, CV leaderboards and downloadable .joblib cards.",
      "Includes FDR insight discovery, rolling forecast backtesting, anomaly detection, clustering, what-if levers and PII detection.",
    ],
    tags: ["Python", "DuckDB", "Scikit-Learn", "AutoML", "Parquet"],
    href: "https://github.com/udbhavnc7/prism",
    gradient: "linear-gradient(135deg, #32243b 0%, #523b61 55%, #19121e 100%)",
  },
];

/** Projects shown in Home -> "Projects I've built" (01, 02, 03, 06, 07). */
export const homeProjectSlugs = ["lume", "darwin", "nayana", "sanchay", "sjec-atlas"];

export const skillGroups = [
  {
    title: "Languages & Databases",
    level: 88,
    items: [
      "JavaScript",
      "TypeScript",
      "Python",
      "C",
      "SQL",
      "PostgreSQL",
      "Firebase",
      "Supabase",
    ],
  },
  {
    title: "Frontend & Mobile",
    level: 86,
    items: ["React", "HTML", "CSS", "Flutter", "Jetpack Compose"],
  },
  {
    title: "Backend & Data",
    level: 84,
    items: ["Node.js", "FastAPI", "Room", "Hilt"],
  },
  {
    title: "AI & Integrations",
    level: 90,
    items: [
      "Retrieval-Augmented Generation",
      "Gemini",
      "AI/ML Application Development",
      "API Integration",
      "Database Integration",
    ],
  },
];

export const marqueeIcons = [
  "react/react-original.svg",
  "javascript/javascript-original.svg",
  "typescript/typescript-original.svg",
  "python/python-original.svg",
  "nodejs/nodejs-original.svg",
  "fastapi/fastapi-original.svg",
  "postgresql/postgresql-original.svg",
  "firebase/firebase-plain.svg",
  "supabase/supabase-original.svg",
  "flutter/flutter-original.svg",
  "kotlin/kotlin-original.svg",
  "c/c-original.svg",
  "html5/html5-original.svg",
  "css3/css3-original.svg",
  "git/git-original.svg",
  "github/github-original.svg",
];

export const marqueeRows = [
  [
    "HTML",
    "CSS",
    "React",
    "TypeScript",
    "JavaScript",
    "Flutter",
    "Jetpack Compose",
  ],
  [
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Firebase",
    "Supabase",
    "RAG",
    "Gemini",
  ],
  ["Python", "C", "Kotlin", "SQL", "Render", "Vercel", "Git", "GitHub"],
];

export const education = [
  {
    period: "Present",
    title: "B.E. in Computer Science Engineering (Data Science)",
    org: "St Joseph Engineering College, Mangaluru",
    meta: "3rd Year · In progress",
    points: [
      "Coursework across data science, algorithms and software engineering.",
      "Building AI-powered, full-stack and data-driven academic applications alongside study.",
    ],
  },
  {
    period: "Pre-University",
    title: "Pre-University Education",
    org: "Sharada PU College",
    meta: "Grade: 90%",
    points: [],
  },
  {
    period: "Classes 1–10",
    title: "Schooling",
    org: "Canara High School",
    meta: "Grade: 93%",
    points: [],
  },
];

export const experience = {
  period: "2025 — Present",
  company: "Independent builder & hackathon teams",
  location: "Mangaluru, India",
  role: "Full-Stack, AI & Mobile Projects",
  points: [
    "Designed and built end-to-end applications across predictive analytics, healthcare, personal finance, safety, campus wayfinding and AutoML.",
    "Won REVA RIFT HACK.ALGO with VORTEX, an AI escrow system on Algorand with AI verification, sandbox code testing and on-chain payouts.",
    "Took Best Startup Award at AAKRITHI '26 (AETHERION) and 2nd place at Sambhram '25 (Line Quest).",
    "Worked in teams of varying size — top 30 finishes at Build for Bengaluru, Coastal India Hackathon and SYNERGIA '25.",
  ],
  stack: ["React", "TypeScript", "Python", "Node.js", "FastAPI", "Flutter", "Kotlin"],
};

export const certifications = [
  {
    index: "01",
    title: "Full Stack Web Development",
    issuer: "Udemy",
    covers: ["Frontend", "Backend", "REST APIs"],
  },
  {
    index: "02",
    title: "Flutter App Development",
    issuer: "Udemy",
    covers: ["Dart", "Widgets", "Cross-platform apps"],
  },
];

export type Achievement = {
  title: string;
  issuer: string;
  description: string;
  tags: string[];
  year: string;
  rank: string;
  icon: "trophy" | "sparkles" | "medal" | "target" | "flag";
  winner?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "REVA RIFT — HACK.ALGO",
    issuer: "REVA University",
    description:
      "Winner with VORTEX, an AI escrow system on Algorand featuring AI verification, sandboxed code testing and on-chain payouts.",
    tags: ["Winner", "AI", "Web3"],
    year: "2026",
    rank: "1st",
    icon: "trophy",
    winner: true,
  },
  {
    title: "AAKRITHI '26 — AETHERION",
    issuer: "Aakrithi",
    description: "Awarded Best Startup for the AETHERION build at AAKRITHI '26.",
    tags: ["Best Startup"],
    year: "2026",
    rank: "Best Startup",
    icon: "sparkles",
    winner: true,
  },
  {
    title: "Sambhram '25 — Line Quest",
    issuer: "Sambhram",
    description: "Placed second in the Line Quest challenge at Sambhram '25.",
    tags: ["2nd Place"],
    year: "2025",
    rank: "2nd",
    icon: "medal",
    winner: true,
  },
  {
    title: "Build for Bengaluru",
    issuer: "Hackathon",
    description: "Finished in the Top 30 of 2,000 competing teams.",
    tags: ["Top 30", "2,000 teams"],
    year: "2026",
    rank: "Top 30 / 2000",
    icon: "target",
  },
  {
    title: "Coastal India Hackathon",
    issuer: "Hackathon",
    description: "Finished in the Top 30 of 800 competing teams.",
    tags: ["Top 30", "800 teams"],
    year: "2025",
    rank: "Top 30 / 800",
    icon: "target",
  },
  {
    title: "SYNERGIA '25",
    issuer: "Hackathon",
    description: "Finished in the Top 30 of 1,500 competing teams.",
    tags: ["Top 30", "1,500 teams"],
    year: "2025",
    rank: "Top 30 / 1500",
    icon: "target",
  },
];

export const journal = [
  {
    category: "AI",
    title: "Building SAATHI: a recovery companion that refuses to guess",
    excerpt:
      "Notes on combining prescription OCR, medication inventory and deterministic symptom triage into one voice-first loop.",
    read: "6 min read",
  },
  {
    category: "Accessibility",
    title: "What gaze tracking taught me about interface design",
    excerpt:
      "Dwell time, calibration drift and telemetry: the constraints behind NAYANA's clinician dashboard.",
    read: "5 min read",
  },
  {
    category: "Kotlin",
    title: "Room, Hilt and the anatomy of a small Android app",
    excerpt:
      "How SANCHAY keeps income, budgets and goals consistent with local persistence and dependency injection.",
    read: "4 min read",
  },
];

export type Repo = {
  number?: string;
  name: string;
  description: string;
  language: string;
  url: string;
  liveUrl?: string;
  updated: string;
};

/** Code Chronicles featured repos: projects 02 (DARWIN), 06 (Sanchay), 07 (SJEC-ATLAS). */
export const fallbackRepos: Repo[] = [
  {
    number: "02",
    name: "DARWIN",
    description:
      "An architecture experimentation laboratory that designs, deploys, breaks, verifies and ranks real checkout backends — built on evidence.",
    language: "Python",
    url: "https://github.com/udbhavnc7/DARWIN",
    liveUrl: "https://udbhavnc7.github.io/DARWIN/",
    updated: "2026-11-20",
  },
  {
    number: "06",
    name: "Sanchay",
    description:
      "An open-source Android personal finance application for income, expenses, budgets, planned payments and financial goals.",
    language: "Kotlin",
    url: "https://github.com/udbhavnc7/Sanchay",
    liveUrl: "https://sanchay-raib.onrender.com/",
    updated: "2026-11-12",
  },
  {
    number: "07",
    name: "SJEC-ATLAS",
    description:
      "Indoor + outdoor campus map, wayfinding, shop/menu discovery and official department/staff directory for SJEC, Mangaluru.",
    language: "TypeScript",
    url: "https://github.com/udbhavnc7/SJEC-ATLAS",
    liveUrl: "https://udbhavnc7.github.io/SJEC-ATLAS/",
    updated: "2026-12-10",
  },
];

export const navLinks = [
  { label: "Home", to: "/#home" },
  { label: "About", to: "/#about" },
  { label: "Projects", to: "/#projects" },
  { label: "Contact", to: "/#contact" },
];

export const moreLinks = [
  { label: "Skills", to: "/#skills" },
  { label: "Journey", to: "/#journey" },
  { label: "Certifications", to: "/#certifications" },
  { label: "Achievements", to: "/#achievements" },
  { label: "Code Chronicles", to: "/codechronicles" },
  { label: "Journal", to: "/blogs" },
];
