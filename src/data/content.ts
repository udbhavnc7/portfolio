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
    "I'm Udbhav, a third-year Computer Science Engineering (Data Science) student at St Joseph Engineering College, Mangaluru. My project work spans predictive systems, healthcare technology, personal finance, safety applications and AI agents — most of it built end-to-end, from data model to interface to deployment.",
  body: [
    "I like problems that need both a model and a product: retrieval-augmented generation, deterministic symptom triage, gaze-driven interfaces, milestone-delay prediction. Along the way I've picked up React, TypeScript, Python, FastAPI, Flutter and Jetpack Compose, and I ship to Render and Vercel.",
    "Outside of coursework I build for hackathons — seven podium and top-30 finishes so far, including a national win with VORTEX, an AI escrow system on Algorand.",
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
      text: "Shipping to Render and Vercel with clean, reproducible builds.",
    },
  ],
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  bullets: string[];
  tags: string[];
  platform: string;
  href?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "lume",
    name: "LUME",
    tagline: "Predicting land-acquisition delays before they cost a quarter.",
    category: "Predictive Systems",
    platform: "Render",
    description:
      "LUME is a land-acquisition milestone delay prediction application built on project signals. Instead of a bare risk score, it returns evidence-backed explanations so teams can see which signals moved the prediction.",
    bullets: [
      "Built a milestone-delay prediction model driven by project signals rather than manual judgement.",
      "Surfaces evidence-backed explanations for every predicted delay, not just a score.",
      "Shipped as a TypeScript application deployed on Render.",
      "Advanced to the next round of Smart India Hackathon 2026 with LUME.",
    ],
    tags: ["TypeScript", "Prediction", "Render"],
    gradient: "linear-gradient(135deg, #3d2f17 0%, #5c4423 55%, #241a0d 100%)",
  },
  {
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
    gradient: "linear-gradient(135deg, #3a2420 0%, #5b3327 55%, #20110e 100%)",
  },
  {
    slug: "vioris",
    name: "VIORIS",
    tagline: "A private, auditable voice-first agent — not another chatbot.",
    category: "AI Agents",
    platform: "Python",
    description:
      "VIORIS is a private, auditable voice-first personal operating agent. It coordinates planning, memory, specialist agents, connectors and device control behind an explicit permission model.",
    bullets: [
      "Coordinates a planner, persistent memory and specialist agents from a single voice entry point.",
      "Connects to external services through connectors and controls device actions.",
      "Gates every capability behind an explicit, inspectable permission model.",
      "Built privacy-first and auditable by design — no silent actions.",
    ],
    tags: ["Python", "Agents", "Voice", "RAG"],
    href: "https://github.com/udbhavnc7/VIORIS",
    gradient: "linear-gradient(135deg, #2b3327 0%, #3f4b36 55%, #161a13 100%)",
  },
  {
    slug: "saathi",
    name: "SAATHI",
    tagline: "A multilingual companion for the weeks after discharge.",
    category: "Healthcare Tech",
    platform: "React / Node.js",
    description:
      "SAATHI is a voice-first recovery companion for post-discharge care. It combines prescription OCR, medication inventory, deterministic symptom triage and caretaker synchronisation across languages.",
    bullets: [
      "Reads prescriptions through OCR to build a structured medication schedule.",
      "Tracks medication inventory and prompts refills before a course runs out.",
      "Uses deterministic symptom triage instead of free-form guessing for escalation.",
      "Keeps caretakers in sync and supports multilingual, voice-first interaction.",
    ],
    tags: ["React", "TypeScript", "Node.js", "Gemini"],
    gradient: "linear-gradient(135deg, #2e2429 0%, #4a3941 55%, #191216 100%)",
  },
  {
    slug: "sanchay",
    name: "SANCHAY",
    tagline: "An Android finance app built on my own terms.",
    category: "Mobile · Finance",
    platform: "Kotlin / Jetpack Compose",
    description:
      "SANCHAY is a customised Ivy Wallet-based Android finance application for managing income, expenses, budgets and financial goals, built with Jetpack Compose, Room and Hilt.",
    bullets: [
      "Built a Kotlin and Jetpack Compose interface for daily money management.",
      "Tracks income, expenses and budgets with local Room persistence.",
      "Added financial goal tracking on top of the Ivy Wallet foundation.",
      "Uses Hilt for dependency injection across the app.",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Room", "Hilt"],
    href: "https://github.com/udbhavnc7/Sanchay",
    gradient: "linear-gradient(135deg, #2b2a35 0%, #45435c 55%, #16151c 100%)",
  },
];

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
    "Designed and shipped six end-to-end applications across predictive analytics, healthcare, personal finance and safety.",
    "Won REVA RIFT HACK.ALGO with VORTEX, an AI escrow system on Algorand with AI verification, sandbox code testing and on-chain payouts.",
    "Took Best Startup Award at AAKRITHI '26 (AETHERION) and advanced to the next round of Smart India Hackathon 2026.",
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

export const achievements = [
  {
    title: "REVA RIFT — HACK.ALGO",
    issuer: "REVA University",
    description:
      "Winner with VORTEX, an AI escrow system on Algorand featuring AI verification, sandboxed code testing and on-chain payouts.",
    tags: ["Winner", "AI", "Web3"],
    year: "2026",
    rank: "1st",
    icon: "trophy",
  },
  {
    title: "AAKRITHI '26 — AETHERION",
    issuer: "Aakrithi",
    description: "Awarded Best Startup for the AETHERION build at AAKRITHI '26.",
    tags: ["Best Startup"],
    year: "2026",
    rank: "Best Startup",
    icon: "sparkles",
  },
  {
    title: "Smart India Hackathon 2026",
    issuer: "Government of India",
    description:
      "Advanced to the next round with LUME and SwasthyaSetu as part of a team project.",
    tags: ["Team Project", "National"],
    year: "2026",
    rank: "Advanced",
    icon: "flag",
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
  {
    title: "Sambhram '25 — Line Quest",
    issuer: "Sambhram",
    description: "Placed second in the Line Quest challenge at Sambhram '25.",
    tags: ["2nd Place"],
    year: "2025",
    rank: "2nd",
    icon: "medal",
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
  name: string;
  description: string;
  language: string;
  url: string;
  updated: string;
};

/** Snapshot of github.com/udbhavnc7, refreshed live at runtime. */
export const fallbackRepos: Repo[] = [
  {
    name: "VIORIS",
    description:
      "A private, auditable, voice-first personal operating agent coordinating planning, memory and specialist agents.",
    language: "Python",
    url: "https://github.com/udbhavnc7/VIORIS",
    updated: "2026-11-24",
  },
  {
    name: "Sanchay",
    description:
      "An open-source Android personal finance application for income, expenses, budgets and goals.",
    language: "Kotlin",
    url: "https://github.com/udbhavnc7/Sanchay",
    updated: "2026-11-12",
  },
  {
    name: "Nayana",
    description:
      "A high-fidelity clinical platform built around gaze tracking and real-time clinician telemetry.",
    language: "JavaScript",
    url: "https://github.com/udbhavnc7/Nayana",
    updated: "2026-10-08",
  },
  {
    name: "ROUTELESS",
    description:
      "A simulated rural student transport recovery demo built for Aerophi.",
    language: "TypeScript",
    url: "https://github.com/udbhavnc7/ROUTELESS",
    updated: "2026-11-14",
  },
  {
    name: "DARWIN",
    description:
      "An architecture experimentation laboratory — better backends built on evidence.",
    language: "Python",
    url: "https://github.com/udbhavnc7/DARWIN",
    updated: "2026-11-20",
  },
  {
    name: "neetcode-submissions",
    description: "My NeetCode.io problem submissions.",
    language: "Python",
    url: "https://github.com/udbhavnc7/neetcode-submissions",
    updated: "2026-10-25",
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
