import type { RouteId } from "@/config/routes";
import type { ServiceCategoryId } from "@/content/services";
export const HOME_EXPERTISE_ID = "expertise";
export type HomeHeroContent = {
  id: "home-hero";
  status: "preview-only" | "approved";
  headline: readonly [string, string];
  supporting: string;
  primary: { label: string; routeId: RouteId };
  secondary: { label: string; anchor: string };
};
/** Owner-proposed exact copy, authorized for Phase 05A development review only. */
export const homeHeroContent = {
  id: "home-hero",
  status: "preview-only",
  headline: ["Build better products.", "Run smarter businesses."],
  supporting:
    "We bring software engineering, AI, design and digital growth together to turn business challenges into opportunities.",
  primary: { label: "Request a consultation", routeId: "contact" },
  secondary: {
    label: "Explore our expertise",
    anchor: HOME_EXPERTISE_ID,
  },
} as const satisfies HomeHeroContent;

export type ServicesPreviewContent = {
  id: typeof HOME_EXPERTISE_ID;
  status: "preview-only" | "approved";
  headline: string;
  descriptions: Record<ServiceCategoryId, string>;
  contextualHeadlines: Record<ServiceCategoryId, string>;
  action: { label: string; routeId: RouteId };
};
/** Owner-approved Phase 05B copy; category labels/services remain in the sitemap. */
export const servicesPreviewContent = {
  id: HOME_EXPERTISE_ID,
  status: "preview-only",
  headline: "Connected expertise. From product to growth.",
  contextualHeadlines: {
    engineering: "Build what comes next.",
    intelligence: "Make complexity work for you.",
    design: "Make every interaction matter.",
    growth: "Be found. Be chosen.",
    delivery: "Extend what's possible.",
  },
  descriptions: {
    engineering:
      "Build, modernize and scale the digital systems your business depends on.",
    intelligence:
      "Simplify operations through intelligent automation and informed technology decisions.",
    design:
      "Create distinctive brands and digital experiences built around people.",
    growth:
      "Reach the right audiences, strengthen visibility and generate demand.",
    delivery:
      "Extend your team's capabilities with the technical expertise your project needs.",
  },
  action: { label: "Explore all services", routeId: "services" },
} as const satisfies ServicesPreviewContent;
