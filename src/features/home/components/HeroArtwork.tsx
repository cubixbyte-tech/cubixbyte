import type { HeroArtworkAsset } from "@/config/assets";
import styles from "./hero.module.css";
/** Primary scene is statically discoverable, preloaded, eager and high priority. */
export function HeroArtwork({ asset }: { asset: HeroArtworkAsset }) {
  const desktop = asset.variants
    .map((item) => `${item.src} ${item.width}w`)
    .join(", ");
  const mobile = asset.mobile.variants
    .map((item) => `${item.src} ${item.width}w`)
    .join(", ");
  return (
    <>
      <link
        rel="preload"
        as="image"
        imageSrcSet={desktop}
        imageSizes="100vw"
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        imageSrcSet={mobile}
        imageSizes="100vw"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <picture className={styles.picture}>
        <source
          media="(max-width: 767px)"
          srcSet={mobile}
          sizes="100vw"
          width={asset.mobile.width}
          height={asset.mobile.height}
        />
        {/* Pre-encoded art-directed sources preserve exact crop and responsive dimensions. */}
        <img
          src={asset.variants[1].src}
          srcSet={desktop}
          sizes="100vw"
          width={asset.width}
          height={asset.height}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className={styles.artworkImage}
        />
      </picture>
    </>
  );
}
