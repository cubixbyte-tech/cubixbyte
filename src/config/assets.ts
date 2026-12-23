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
} as const satisfies { homeHero: HeroArtworkAsset };
