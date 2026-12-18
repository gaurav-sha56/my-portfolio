export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  hook: string;
  description: string;
  tech: string;
  imageFile: string;
  linkUrl?: string;
  linkLabel?: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  category: string;
  items: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

/**
 * Exactly four projects: Kurio & Co, Royal Palm — Event Experience, Taskora, CommitLens.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "kurio-and-co",
    title: "Kurio & Co",
    hook: "Production D2C storefront — 3D canvas scroll choreography, Supabase & Cloudflare R2.",
    description:
      "Digital storefront for a contemporary collectible art and dimensional shadow-box brand.",
    tech: "Next.js, React, Tailwind CSS, GSAP, Lenis, Supabase, Cloudflare R2",
    imageFile: "kurio.jpg",
    linkUrl: "https://kurioandco.in",
    linkLabel: "Visit site",
    caseStudy: {
      problem:
        "Collectible shadow-box art loses its physical depth in flat product grids. Kurio & Co needed a production D2C storefront that conveys dimensional framing while staying fast on mobile.",
      architecture: [
        "Built scroll-driven 3D canvas choreography with GSAP and Lenis for smooth frame pacing.",
        "Backed product catalog, orders, and authentication with Supabase.",
        "Served high-resolution product media and 3D assets via Cloudflare R2 edge storage.",
      ],
      tags: ["Next.js", "React", "GSAP", "Lenis", "Supabase", "Cloudflare R2"],
      liveUrl: "https://kurioandco.in",
    },
  },
  {
    id: "royal-palm",
    title: "Royal Palm — Event Experience",
    hook: "Interactive 3D event showcase with real-time registration tracking.",
    description:
      "Designed to turn visitors into confirmed guests through a fast, mobile-first scroll experience.",
    tech: "Responsive Web, 3D Scroll Animation, Google Sheets",
    imageFile: "party.jpg",
    linkUrl: "https://party-website-liard.vercel.app/",
    linkLabel: "Visit site",
    caseStudy: {
      problem:
        "Event organizers needed a distinctive interactive showcase for guests paired with a zero-ops registration pipeline they could track live in spreadsheets.",
      architecture: [
        "Engineered a responsive 3D scroll-animated event experience for desktop and mobile.",
        "Integrated an automated booking and RSVP pipeline writing directly to Google Sheets.",
        "Deployed on Vercel with lightweight asset loading for instant mobile link sharing.",
      ],
      tags: ["Responsive Web", "3D Scroll Animation", "Google Sheets", "Vercel"],
      liveUrl: "https://party-website-liard.vercel.app/",
    },
  },
  {
    id: "taskora",
    title: "Taskora",
    hook: "Local voice agent — Faster-Whisper + Qwen 2.5 1.5B (GGUF) with Modal fallback (~3.99s E2E latency).",
    description:
      "Privacy-first local voice agent designed for autonomous desktop automation.",
    tech: "Faster-Whisper, Qwen 2.5 1.5B (GGUF), Modal, Desktop Automation",
    imageFile: "taskora.jpg",
    linkUrl: "https://github.com/gaurav-sha56/taskora",
    linkLabel: "GitHub",
    caseStudy: {
      problem:
        "Cloud voice assistants introduce network latency and privacy exposure for routine desktop tasks. Taskora runs speech recognition and intent routing locally.",
      architecture: [
        "Transcribed voice commands on-device using Faster-Whisper.",
        "Routed intent through Qwen 2.5 1.5B (GGUF) with automatic Modal cloud fallback (~3.99s E2E latency).",
        "Executed autonomous desktop automation via structured local action handlers.",
      ],
      tags: ["Python", "Faster-Whisper", "Qwen 2.5 1.5B", "GGUF", "Modal"],
      githubUrl: "https://github.com/gaurav-sha56/taskora",
    },
  },
  {
    id: "commitlens",
    title: "CommitLens",
    hook: "Cross-platform Git CLI running local GGUF models for 2–3s automated commit generation.",
    description:
      "Developer tool for inspecting repository changes and commit context.",
    tech: "Git CLI, Local GGUF Models, Cross-Platform",
    imageFile: "commitlens.jpg",
    linkUrl: "https://github.com/gaurav-sha56/commitlens",
    linkLabel: "GitHub",
    caseStudy: {
      problem:
        "Writing clear commit messages from multi-file diffs slows down shipping, while cloud LLM CLIs leak repository context and require API keys.",
      architecture: [
        "Parsed staged Git diffs and repository context across macOS, Linux, and Windows.",
        "Ran local GGUF models to generate concise commit messages in 2–3 seconds offline.",
        "Designed a zero-config CLI workflow that drops directly into standard Git usage.",
      ],
      tags: ["Git CLI", "Local LLM", "GGUF", "Cross-Platform"],
      githubUrl: "https://github.com/gaurav-sha56/commitlens",
    },
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: "AI / LLM",
    items: "Agentic AI, LangChain, LangGraph, CrewAI, RAG, Fine-tuning",
  },
  {
    category: "Web & Backend",
    items: "FastAPI, Next.js, React, Django",
  },
  {
    category: "Languages",
    items: "Python, C++, JavaScript, TypeScript",
  },
  {
    category: "Data & Tools",
    items: "MongoDB, ChromaDB, Supabase, Docker, Git",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discover",
    description: "Understand the problem, the user, and the constraints.",
  },
  {
    title: "Design",
    description: "Map data flow, agent boundaries, and system structure.",
  },
  {
    title: "Build",
    description: "Prototype the core first, then write clean, solid code.",
  },
  {
    title: "Ship",
    description: "Test edge cases, refine interactions, and deploy.",
  },
];
