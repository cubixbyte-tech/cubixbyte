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
export type HeroArtworkAsset =
  | {
      id: string;
      kind: "placeholder";
      status: "replaceable";
      width: number;
      height: number;
      decorative: true;
    }
  | {
      id: string;
      kind: "image";
      status: "approved";
      src: string;
      width: number;
      height: number;
      decorative: true;
    };
/** Asset replacement is configuration-only; final architectural artwork is not approved. */
export const siteAssets = {
  homeHero: {
    id: "home-hero-artwork",
    kind: "placeholder",
    status: "replaceable",
    width: 1200,
    height: 800,
    decorative: true,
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
