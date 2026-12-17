export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

/**
 * Exactly four projects in the requested order.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "kurio-and-co",
    title: "Kurio & Co",
    category: "E-commerce · Client work",
    description: "Storefront for collectible statement objects.",
    liveUrl: "https://kurioandco.in",
  },
  {
    id: "party-website",
    title: "Party Website",
    category: "Web · Google Sheets",
    description: "Event site with booking saved to Google Sheets.",
  },
  {
    id: "taskora",
    title: "Taskora",
    category: "Local AI · Voice agent",
    description: "Local, privacy-first voice agent for desktop automation.",
  },
  {
    id: "commitlens",
    title: "CommitLens",
    category: "Developer tool",
    description: "Tool for inspecting repository changes and commits.",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: "AI / LLM",
    items: [
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "RAG",
      "fine-tuning",
    ],
  },
  {
    category: "Web",
    items: ["FastAPI", "Next.js", "React", "Django"],
  },
  {
    category: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript"],
  },
  {
    category: "Tools",
    items: ["ChromaDB", "Supabase", "Docker", "Git"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Discover",
    description: "Understand the problem, the user and the limits.",
  },
  {
    title: "Design",
    description: "Map the data flow, agents and system structure.",
  },
  {
    title: "Build",
    description: "Prototype the core first, then write clean, solid code.",
  },
  {
    title: "Ship",
    description: "Test edge cases, measure, deploy.",
  },
];
