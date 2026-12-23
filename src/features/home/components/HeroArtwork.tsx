import Image from "next/image";
import type { HeroArtworkAsset } from "@/config/assets";
import styles from "./hero.module.css";
/** Lightweight planar composition. Decorative placeholder, not a logo or final 3D asset. */
export function HeroArtwork({ asset }: { asset: HeroArtworkAsset }) {
  if (asset.kind === "image")
    return (
      <Image
        src={asset.src}
        width={asset.width}
        height={asset.height}
        alt=""
        className={styles.artworkImage}
        sizes="100vw"
      />
    );
  return (
    <svg
      className={styles.placeholder}
      viewBox={`0 0 ${asset.width} ${asset.height}`}
      fill="none"
      aria-hidden="true"
      focusable="false"
      data-asset-id={asset.id}
    >
      <path
        className={styles.artShadow}
        d="M230 650 870 560 1170 690 510 790Z"
      />
      <path
        className={styles.artMineral}
        d="M180 290 790 130 1130 590 510 750Z"
      />
      <path
        className={styles.artJade}
        d="M790 130 1130 590 1080 650 740 190Z"
      />
      <path
        className={styles.artIvory}
        fillRule="evenodd"
        d="M300 80 920 0 1110 550 490 650ZM420 190 840 140 980 470 560 540Z"
      />
      <path
        className={styles.artEdge}
        d="M490 650 1110 550 1080 590 460 690Z"
      />
      <path
        className={styles.artSurface}
        fillRule="evenodd"
        d="M300 80 920 0 1110 550 490 650ZM340 100 900 28 1074 530 510 620Z"
      />
      <path
        className={styles.artLine}
        d="M180 290 510 750 1130 590M420 190 560 540 980 470"
      />
    </svg>
  );
}
