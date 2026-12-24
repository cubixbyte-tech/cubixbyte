/* eslint-disable @next/next/no-img-element -- pre-encoded private screenshots must use the guarded allowlisted handler, not a public image optimizer */
import type { NavigationMode } from "@/config/navigation";
import {
  workScreenshots,
  workScreenshotUrl,
  workScreenshotDescriptions,
  type WorkScreenshotId,
} from "@/config/work-screenshots";
import styles from "./work.module.css";
/** Already encoded, private media; no image proxy can expose it in production. */
export function ProjectScreenshot({
  id,
  mode,
  variant,
}: {
  id: WorkScreenshotId;
  mode: NavigationMode;
  variant: "featured" | "compact";
}) {
  if (mode !== "preview" || process.env.NODE_ENV !== "development") return null;
  const asset = workScreenshots[id];
  return (
    <img
      src={workScreenshotUrl(id, asset.variants[0].width)}
      srcSet={asset.variants
        .map((item) => `${workScreenshotUrl(id, item.width)} ${item.width}w`)
        .join(", ")}
      sizes={
        variant === "featured"
          ? "(min-width: 1024px) 50vw, 100vw"
          : "(min-width: 1024px) 26vw, (min-width: 768px) 50vw, 100vw"
      }
      width={asset.width}
      height={asset.height}
      alt={workScreenshotDescriptions[id]}
      loading="lazy"
      decoding="async"
      className={styles.image}
      data-screenshot-id={id}
    />
  );
}
