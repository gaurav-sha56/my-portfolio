export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string;
  imageFile: string;
  linkUrl?: string;
  linkLabel?: string;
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
 * Exactly four projects: Kurio & Co, Party Website, Taskora, CommitLens.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "kurio-and-co",
    title: "Kurio & Co",
    description:
      "Digital storefront for a contemporary collectible art and dimensional shadow-box brand.",
    tech: "Next.js, React, Tailwind CSS, GSAP, Lenis",
    imageFile: "kurio.jpg",
    linkUrl: "https://kurioandco.in",
    linkLabel: "Visit site",
  },
  {
    id: "party-website",
    title: "Party Website",
    description:
      "Event and party website with an integrated booking flow saved to Google Sheets.",
    tech: "Responsive Web, Google Sheets",
    imageFile: "party.jpg",
    linkUrl: "https://party-website-liard.vercel.app/",
    linkLabel: "Visit site",
  },
  {
    id: "taskora",
    title: "Taskora",
    description:
      "Privacy-first local voice agent designed for autonomous desktop automation.",
    tech: "Local AI, Voice Agent, Desktop Automation",
    imageFile: "taskora.jpg",
    linkUrl: "https://github.com/gaurav-sha56/taskora",
    linkLabel: "GitHub",
  },
  {
    id: "commitlens",
    title: "CommitLens",
    description:
      "Developer tool for inspecting repository changes and commit context.",
    tech: "Developer Tooling",
    imageFile: "commitlens.jpg",
    linkUrl: "https://github.com/gaurav-sha56/commitlens",
    linkLabel: "GitHub",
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
