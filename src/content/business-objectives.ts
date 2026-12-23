import type { ServiceId } from "@/content/services";
export const BUSINESS_OBJECTIVE_IDS = [
  "launch-product",
  "modernize-systems",
  "automate-operations",
  "grow-presence",
  "extend-team",
] as const;
export type BusinessObjectiveId = (typeof BUSINESS_OBJECTIVE_IDS)[number];
export type BusinessObjective = {
  id: BusinessObjectiveId;
  label: string;
  headline: string;
  description: string;
  serviceIds: readonly ServiceId[];
};
export const businessObjectives = [
  {
    id: "launch-product",
    label: "Launch a digital product",
    headline: "From idea to digital product.",
    description:
      "Shape your concept, validate the experience and build the technology behind it.",
    serviceIds: ["ux", "custom-software", "saas"],
  },
  {
    id: "modernize-systems",
    label: "Modernize existing systems",
    headline: "Make your technology work better.",
    description:
      "Improve existing software, strengthen infrastructure and align technology with your evolving business needs.",
    serviceIds: ["custom-software", "cloud", "consulting"],
  },
  {
    id: "automate-operations",
    label: "Automate business operations",
    headline: "Less manual work. More meaningful work.",
    description:
      "Connect fragmented workflows, reduce repetitive tasks and identify practical opportunities for intelligent automation.",
    serviceIds: ["ai", "custom-software", "consulting"],
  },
  {
    id: "grow-presence",
    label: "Grow my digital presence",
    headline: "Reach the right people.",
    description:
      "Strengthen your brand, improve online visibility and create digital experiences that support customer acquisition.",
    serviceIds: ["seo", "marketing", "branding", "web"],
  },
  {
    id: "extend-team",
    label: "Extend my engineering team",
    headline: "The expertise your team needs.",
    description:
      "Bring additional technical capabilities into your existing team to support your delivery priorities.",
    serviceIds: ["augmentation"],
  },
] as const satisfies readonly BusinessObjective[];
export type BusinessObjectivesContent = {
  id: string;
  status: "preview-only" | "approved";
  headline: readonly [string, string];
  supporting: string;
  objectives: readonly BusinessObjective[];
  actionLabel: string;
};
export const businessObjectivesContent = {
  id: "business-objectives",
  status: "preview-only",
  headline: ["What are you", "looking to achieve?"],
  supporting:
    "Start with your business goal. We'll connect it with the right expertise.",
  objectives: businessObjectives,
  actionLabel: "Discuss this objective",
} as const satisfies BusinessObjectivesContent;
