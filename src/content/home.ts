import type { RouteId } from "@/config/routes";
export type HomeHeroContent = {
  id: "home-hero";
  status: "preview-only" | "approved";
  headline: readonly [string, string];
  supporting: string;
  primary: { label: string; routeId: RouteId };
  secondary: { label: string; routeId: RouteId };
};
/** Owner-proposed exact copy, authorized for Phase 05A development review only. */
export const homeHeroContent = {
  id: "home-hero",
  status: "preview-only",
  headline: ["Build better products.", "Run smarter businesses."],
  supporting:
    "We bring software engineering, AI, design and digital growth together to turn business challenges into opportunities.",
  primary: { label: "Request a consultation", routeId: "contact" },
  secondary: { label: "Explore our expertise", routeId: "services" },
} as const satisfies HomeHeroContent;
