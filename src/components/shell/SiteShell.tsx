import type { ReactNode } from "react";
import { navigation, type NavigationMode } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import type { SectionTheme } from "@/components/ui/theme-scope";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MainContent, SkipLink } from "./MainContent";
export function SiteShell({
  children,
  mode = "published",
  activeRouteId = "home",
  headerTheme = "light",
}: {
  children: ReactNode;
  mode?: NavigationMode;
  activeRouteId?: RouteId;
  headerTheme?: SectionTheme;
}) {
  const data = navigation(mode);
  const hasNavigation = Boolean(data.home || data.items.length || data.contact);
  return (
    <>
      <SkipLink />
      {hasNavigation && (
        <SiteHeader
          key={activeRouteId}
          data={data}
          activeRouteId={activeRouteId}
          theme={headerTheme}
        />
      )}
      <MainContent>{children}</MainContent>
      {hasNavigation && (
        <SiteFooter data={data} activeRouteId={activeRouteId} />
      )}
    </>
  );
}
