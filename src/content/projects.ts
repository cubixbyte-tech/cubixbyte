import type { WorkScreenshotId } from "@/config/work-screenshots";
export const PROJECT_IDS = ["unblok", "safawells", "seyloq"] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];
export type ProjectRecord = {
  id: ProjectId;
  slug: string;
  title: string;
  category: string;
  description: string;
  screenshots: readonly WorkScreenshotId[];
};
/** Owner-approved project descriptions only. No client, launch or outcome assertions. */
export const projects = [
  {
    id: "unblok",
    slug: "unblok",
    title: "Unblok",
    category: "Productivity SaaS",
    description:
      "Making blockers and dependencies visible so teams can keep work moving.",
    screenshots: ["unblok-issues"],
  },
  {
    id: "safawells",
    slug: "safawells",
    title: "Safawells",
    category: "TravelTech",
    description:
      "Simplifying travel discovery and booking through AI-assisted search.",
    screenshots: ["safawells-search", "safawells-destinations"],
  },
  {
    id: "seyloq",
    slug: "seyloq",
    title: "Seyloq",
    category: "Communication",
    description:
      "Bringing messaging, community and everyday collaboration into one experience.",
    screenshots: ["seyloq-conversation"],
  },
] as const satisfies readonly ProjectRecord[];
export const selectedWorkContent = {
  id: "selected-work",
  status: "preview-only",
  headline: "Ideas made real.",
  action: { label: "Explore our work.", routeId: "work" },
} as const;
