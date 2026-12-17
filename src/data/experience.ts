export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  type: string;
  description?: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "safar",
    organization: "Safar",
    role: "Software Developer Intern",
    type: "Internship",
  },
  {
    id: "kurio-client",
    organization: "Kurio & Co",
    role: "Ongoing client project (Kaizenics)",
    type: "Client project",
    description: "Redesigning and re-hosting the storefront.",
  },
];
