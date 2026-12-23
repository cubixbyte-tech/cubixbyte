import { SiteShell } from "@/components/shell/SiteShell";
import { HomeHero } from "@/features/home/components/HomeHero";
import { homeHeroContent } from "@/content/home";
import { siteAssets } from "@/config/assets";
export function HomePreview() {
  return (
    <SiteShell mode="preview" activeRouteId="home">
      <HomeHero
        content={homeHeroContent}
        artwork={siteAssets.homeHero}
        mode="preview"
      />
    </SiteShell>
  );
}
