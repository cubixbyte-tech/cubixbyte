import { SelectedWork } from "@/features/home/components/selected-work/SelectedWork";
import { BusinessObjectives } from "@/features/home/components/business-objectives/BusinessObjectives";
import { businessObjectivesContent } from "@/content/business-objectives";
import { SiteShell } from "@/components/shell/SiteShell";
import { HomeHero } from "@/features/home/components/HomeHero";
import { homeHeroContent, servicesPreviewContent } from "@/content/home";
import { ServicesPreview } from "@/features/home/components/ServicesPreview";
import { siteAssets } from "@/config/assets";
export function HomePreview() {
  return (
    <SiteShell mode="preview" activeRouteId="home">
      <HomeHero
        content={homeHeroContent}
        artwork={siteAssets.homeHero}
        mode="preview"
      />
      <ServicesPreview content={servicesPreviewContent} mode="preview" />
      <BusinessObjectives content={businessObjectivesContent} mode="preview" />
      <SelectedWork mode="preview" />
    </SiteShell>
  );
}
