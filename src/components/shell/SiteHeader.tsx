"use client";
import { Container } from "@/components/shared/Container";
import { ThemeScope, type SectionTheme } from "@/components/ui/theme-scope";
import { type NavigationData } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import { BrandLink } from "./BrandLink";
import { MobileNavigation } from "./MobileNavigation";
import { DesktopNavigation } from "./DesktopNavigation";
import { useNavigationFit } from "./useNavigationFit";
import styles from "./shell.module.css";
export function SiteHeader({
  data,
  activeRouteId = "home",
  theme = "light",
}: {
  data: NavigationData;
  activeRouteId?: RouteId;
  theme?: SectionTheme;
}) {
  const { fits, frameRef, brandRef, desktopRef } = useNavigationFit();
  if (!data.home && !data.items.length && !data.contact) return null;
  return (
    <header className={styles.header} data-theme={theme}>
      <ThemeScope theme={theme}>
        <Container>
          <div
            ref={frameRef}
            className={styles.headerFrame}
            data-desktop={fits}
          >
            <div ref={brandRef} className={styles.brand}>
              {data.home ? <BrandLink entry={data.home} /> : null}
            </div>
            <div
              ref={desktopRef}
              className={styles.desktop}
              data-enabled={fits}
              inert={!fits}
            >
              <DesktopNavigation
                data={data}
                activeRouteId={activeRouteId}
                enabled={fits}
              />
            </div>
            <MobileNavigation
              data={data}
              activeRouteId={activeRouteId}
              enabled={!fits}
            />
          </div>
        </Container>
      </ThemeScope>
    </header>
  );
}
