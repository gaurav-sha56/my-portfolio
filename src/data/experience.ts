export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  linkUrl?: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "safar",
    organization: "Safar",
    role: "Software Developer Intern",
  },
  {
    id: "kurio",
    organization: "Kurio & Co",
    role: "Part of the team, developed and maintained the website",
    linkUrl: "https://kurioandco.in",
  },
];
