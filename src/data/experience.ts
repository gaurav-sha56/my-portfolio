export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  description?: string;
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
    role: "Technical Lead",
    description:
      "Architected and built the full-stack 3D scroll-driven D2C storefront (Next.js, GSAP, Supabase, Cloudflare R2).",
    linkUrl: "https://kurioandco.in",
  },
];
