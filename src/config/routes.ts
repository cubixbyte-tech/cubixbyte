import { projects, type ProjectId } from "@/content/projects";
import { services, type ServiceId } from "@/content/services";
export type PublicationStatus = "planned" | "draft" | "published";
export type CoreRouteId =
  | "home"
  | "services"
  | "work"
  | "industries"
  | "company"
  | "insights"
  | "contact";
export type RouteId =
  CoreRouteId | `service:${ServiceId}` | `project:${ProjectId}`;
export type RouteDefinition = {
  id: RouteId;
  label: string;
  canonical: string;
  previewPath?: `/dev/${string}`;
  template: string;
  status: PublicationStatus;
  readiness: "metadata-only" | "technical-scaffold" | "approved-content";
};
const coreRoutes: readonly RouteDefinition[] = [
  {
    id: "home",
    label: "Home",
    canonical: "/",
    previewPath: "/dev/home",
    template: "Home",
    status: "draft",
    readiness: "technical-scaffold",
  },
  {
    id: "services",
    label: "Services",
    canonical: "/services",
    template: "ServiceIndex",
    status: "planned",
    readiness: "metadata-only",
  },
  {
    id: "work",
    label: "Work",
    canonical: "/work",
    template: "WorkIndex",
    status: "planned",
    readiness: "metadata-only",
  },
  {
    id: "industries",
    label: "Industries",
    canonical: "/industries",
    template: "IndustryIndex",
    status: "planned",
    readiness: "metadata-only",
  },
  {
    id: "company",
    label: "Company",
    canonical: "/company",
    template: "Company",
    status: "planned",
    readiness: "metadata-only",
  },
  {
    id: "insights",
    label: "Insights",
    canonical: "/insights",
    template: "InsightsIndex",
    status: "planned",
    readiness: "metadata-only",
  },
  {
    id: "contact",
    label: "Start a project",
    canonical: "/contact",
    template: "Contact",
    status: "planned",
    readiness: "metadata-only",
  },
];
export const routes: readonly RouteDefinition[] = [
  ...coreRoutes,
  ...projects.map((project) => ({
    id: `project:${project.id}` as const,
    label: project.title,
    canonical: `/work/${project.slug}`,
    template: "CaseStudyDetail",
    status: "planned" as const,
    readiness: "metadata-only" as const,
  })),
  ...services.map((service) => ({
    id: `service:${service.id}` as const,
    label: service.title,
    canonical: `/services/${service.slug}`,
    template: "ServiceDetail",
    status: service.status,
    readiness: service.readiness,
  })),
];
export function getRoute(id: RouteId): RouteDefinition {
  const route = routes.find((route) => route.id === id);
  if (!route) throw new Error(`Unknown route ID: ${id}`);
  return route;
}
export function isRouteId(id: string): id is RouteId {
  return routes.some((route) => route.id === id);
}
export function isPublished(route: RouteDefinition) {
  return route.status === "published" && route.readiness === "approved-content";
}
const plannedPatterns = [
  {
    id: "case-study",
    pattern: "/work/[slug]",
    template: "CaseStudyDetail",
    gate: "Verified evidence, permission and approved content",
  },
  {
    id: "industry-detail",
    pattern: "/industries/[slug]",
    template: "IndustryDetail",
    gate: "Differentiated capability and approved sector content",
  },
  {
    id: "article",
    pattern: "/insights/[slug]",
    template: "ArticleDetail",
    gate: "Approved original editorial content and metadata",
  },
  {
    id: "careers",
    pattern: "/careers",
    template: "Careers",
    gate: "Optional: genuine recruiting scope approved",
  },
  {
    id: "job",
    pattern: "/careers/[slug]",
    template: "JobDetail",
    gate: "Optional: real approved posting and application process",
  },
  {
    id: "privacy",
    pattern: "/privacy",
    template: "Privacy",
    gate: "Approved notice matching real practices",
  },
  {
    id: "terms",
    pattern: "/terms",
    template: "Terms",
    gate: "Approved actual terms when required",
  },
  {
    id: "cookies",
    pattern: "/cookies",
    template: "Cookie information",
    gate: "Actual inventory and reviewed requirements",
  },
] as const;
export const routePatterns = plannedPatterns.map((pattern) => ({
  ...pattern,
  status: "planned" as const,
  readiness: "metadata-only" as const,
}));
/** Planning contracts only; never feed these patterns directly to navigation. */
export function publishedCanonicalRoutes() {
  return routes.filter(isPublished).map((route) => route.canonical);
}
