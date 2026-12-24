import { serviceCategories, services } from "@/content/services";
import {
  getRoute,
  isPublished,
  type RouteId,
  type RouteDefinition,
} from "./routes";
export type NavigationMode = "published" | "preview";
export type NavEntry = {
  id: RouteId;
  label: string;
  href: string;
  canonical: string;
  status: RouteDefinition["status"];
};
export const navigationOrder = [
  "services",
  "work",
  "industries",
  "company",
  "insights",
] as const satisfies readonly RouteId[];
export const footerExplore = [
  "home",
  "work",
  "industries",
  "company",
  "insights",
] as const satisfies readonly RouteId[];
export const shellCopy = {
  brand: "CubixByte",
  brandName: "CubixByte — Home",
  servicesDescription: "Find the right expertise for your next project.",
  allServices: "All services",
  menu: "Menu",
  closeMenu: "Close menu",
  skip: "Skip to content",
  explore: "Explore",
  contact: "Contact",
} as const;
export function navEntry(
  id: RouteId,
  mode: NavigationMode,
  anchor?: string,
): NavEntry | null {
  const route = getRoute(id);
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  if (!preview && !isPublished(route)) return null;
  const canonical = route.canonical + (anchor ? `#${anchor}` : "");
  const href = preview
    ? route.previewPath
      ? route.previewPath + (anchor ? `#${anchor}` : "")
      : `/dev/shell?route=${encodeURIComponent(id)}${anchor ? `&category=${encodeURIComponent(anchor)}` : ""}`
    : canonical;
  return { id, label: route.label, canonical, href, status: route.status };
}
export function navigation(mode: NavigationMode) {
  const entry = (id: RouteId) => navEntry(id, mode);
  const groups = serviceCategories
    .map((category) => ({
      ...category,
      entry: navEntry("services", mode, category.anchor),
      items: services
        .filter((service) => service.categoryId === category.id)
        .map((service) => entry(`service:${service.id}`))
        .filter((item): item is NavEntry => item !== null),
    }))
    .filter((group) => group.items.length > 0);
  return {
    home: entry("home"),
    items: navigationOrder
      .map(entry)
      .filter((item): item is NavEntry => item !== null),
    services: entry("services"),
    groups,
    contact: entry("contact"),
    explore: footerExplore
      .map(entry)
      .filter((item): item is NavEntry => item !== null),
    legal: [] as NavEntry[],
  };
}
export type NavigationData = ReturnType<typeof navigation>;
/** Breadcrumb consumers resolve this same route record; no extra label/URL inventory. */
export function breadcrumbEntries(id: RouteId, mode: NavigationMode) {
  return (
    id.startsWith("project:")
      ? ["home", "work", id]
      : id.startsWith("service:")
        ? ["home", "services", id]
        : id === "home"
          ? [id]
          : ["home", id]
  )
    .map((routeId) => navEntry(routeId as RouteId, mode))
    .filter((entry): entry is NavEntry => entry !== null);
}
