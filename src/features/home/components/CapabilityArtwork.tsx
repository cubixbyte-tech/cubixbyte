import type { ResponsiveArtworkAsset } from "@/config/assets";
import styles from "./services-preview.module.css";
/** Pre-encoded transparent variants use their exact intrinsic width descriptors. */
export function CapabilityArtwork({
  asset,
}: {
  asset: ResponsiveArtworkAsset;
}) {
  const fallback = asset.variants[0];
  return (
    <div
      className={styles.artwork}
      aria-hidden="true"
      data-testid="capability-artwork"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- responsive source is already encoded offline; no runtime optimizer required */}
      <img
        src={fallback.src}
        srcSet={asset.variants
          .map((item) => `${item.src} ${item.width}w`)
          .join(", ")}
        sizes="(min-width: 1440px) 930px, (min-width: 1280px) 65vw, (min-width: 768px) 55vw, 100vw"
        width={asset.width}
        height={asset.height}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
