export const primitiveNames = [
  "jade-500",
  "jade-700",
  "forest-800",
  "forest-950",
  "ivory-50",
  "mineral-100",
  "white",
  "slate-600",
  "border-200",
  "forest-900",
  "forest-600",
  "jade-800",
  "jade-900",
  "jade-300",
  "red-700",
  "amber-800",
  "blue-700",
  "red-200",
  "amber-200",
  "blue-200",
] as const;

export const semanticNames = [
  "background",
  "foreground",
  "surface",
  "surface-muted",
  "muted-foreground",
  "border",
  "control-border",
  "brand-accent",
  "primary",
  "primary-foreground",
  "primary-hover",
  "primary-pressed",
  "link",
  "link-hover",
  "focus-ring",
  "success",
  "warning",
  "danger",
  "info",
  "overlay",
] as const;

export const typeSpecimens = [
  {
    name: "display",
    className: "text-display font-heading",
    text: "Manrope display",
  },
  {
    name: "h1",
    className: "text-h1 font-heading",
    text: "A longer heading across smaller viewports",
  },
  { name: "h2", className: "text-h2 font-heading", text: "Section heading" },
  { name: "h3", className: "text-h3 font-heading", text: "Subsection heading" },
  { name: "h4", className: "text-h4 font-heading", text: "Detail heading" },
  { name: "h5", className: "text-h5 font-heading", text: "Supporting heading" },
  {
    name: "body-lg",
    className: "text-body-lg font-body",
    text: "Inter · Large body text. Readable paragraphs at every viewport.",
  },
  {
    name: "body",
    className: "text-body font-body",
    text: "Inter · Body text. ABCDEFGHIJKLMNOPQRSTUVWXYZ · abcdefghijklmnopqrstuvwxyz · 0123456789",
  },
  {
    name: "small",
    className: "text-small font-body",
    text: "Inter · Supporting text, annotations and descriptions.",
  },
  {
    name: "label",
    className: "text-label font-mono tracking-technical",
    text: "IBM Plex Mono · --technical-label: 0123456789;",
  },
] as const;

export const spacingNames = [
  1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40,
] as const;
export const radiusNames = [
  "none",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "full",
] as const;
export const layerNames = [
  "base",
  "scene",
  "sticky",
  "navigation",
  "popover",
  "overlay",
  "dialog",
  "toast",
] as const;
export const breakpointNames = ["xs", "md", "lg", "xl", "2xl", "3xl"] as const;
