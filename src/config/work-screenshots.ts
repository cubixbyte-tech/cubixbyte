import manifest from "./work-screenshots.generated.json";
export const workScreenshots = manifest.assets;
export type WorkScreenshotId = keyof typeof workScreenshots;
export const workScreenshotReview = {
  delivery: "development-only",
  publicUse: "pending-clearance",
} as const;
export const workScreenshotDescriptions: Record<WorkScreenshotId, string> = {
  "unblok-issues": "Unblok project issues interface.",
  "unblok-roadmap": "Unblok roadmap interface.",
  "safawells-search": "Safawells travel search interface.",
  "safawells-destinations": "Safawells destination browsing interface.",
  "seyloq-conversation": "Seyloq messaging and collaboration interface.",
};
export function workScreenshotUrl(id: WorkScreenshotId, width: number) {
  return `/dev/work-assets/${id}/${width}`;
}
