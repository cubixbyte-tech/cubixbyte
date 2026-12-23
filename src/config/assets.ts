import heroManifest from "../../public/images/hero/manifest.json";
import expertiseManifest from "../../public/images/expertise/manifest.json";
import type { ServiceCategoryId } from "@/content/services";
export type ResponsiveArtworkAsset = {
  id: string;
  width: number;
  height: number;
  variants: readonly { src: string; width: number }[];
  decorative: true;
};
export type CapabilityArtworkConfig = {
  default: ResponsiveArtworkAsset;
  byCapability?: Partial<Record<ServiceCategoryId, ResponsiveArtworkAsset>>;
};
export type HeroArtworkAsset = ResponsiveArtworkAsset & {
  kind: "scene";
  status: "approved";
  mobile: ResponsiveArtworkAsset;
};
/** Owner-supplied assets; generated manifests are the single responsive dimension source. */
export const siteAssets = {
  homeHero: {
    id: "signature-hero",
    kind: "scene",
    status: "approved",
    width: heroManifest.width,
    height: heroManifest.height,
    variants: heroManifest.variants,
    decorative: true,
    mobile: {
      id: "signature-hero-mobile",
      width: heroManifest.mobile.width,
      height: heroManifest.mobile.height,
      variants: heroManifest.mobile.variants,
      decorative: true,
    },
  },
  expertise: {
    default: {
      id: "signature-jade",
      width: expertiseManifest.width,
      height: expertiseManifest.height,
      decorative: true,
      variants: expertiseManifest.variants,
    },
  },
} as const satisfies {
  homeHero: HeroArtworkAsset;
  expertise: CapabilityArtworkConfig;
};
