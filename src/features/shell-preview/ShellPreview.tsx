import { SiteShell } from "@/components/shell/SiteShell";
import { Container } from "@/components/shared/Container";
import { TextLink } from "@/components/ui/link";
import { getRoute, routes, routePatterns, type RouteId } from "@/config/routes";
import { serviceCategories } from "@/content/services";
import type { SectionTheme } from "@/components/ui/theme-scope";
import styles from "./preview.module.css";
export function ShellPreview({
  routeId = "home",
  category,
  theme = "light",
}: {
  routeId?: RouteId;
  category?: string;
  theme?: SectionTheme;
}) {
  const route = getRoute(routeId);
  const group = serviceCategories.find((item) => item.id === category);
  return (
    <SiteShell mode="preview" activeRouteId={routeId} headerTheme={theme}>
      <Container>
        <div className={styles.preview}>
          <p className="font-mono text-label text-muted-foreground">
            Phase 03 · Development-only shell preview
          </p>
          <h1>Application shell</h1>
          <p className="text-muted-foreground">
            Planned destinations open this technical inspector. They are not
            published pages.
          </p>
          <section
            className={styles.inspector}
            aria-labelledby="destination-title"
          >
            <h2 id="destination-title">Destination inspection</h2>
            <dl>
              <div>
                <dt>Navigation label</dt>
                <dd>{group?.title ?? route.label}</dd>
              </div>
              <div>
                <dt>Canonical URL</dt>
                <dd>
                  <code data-testid="canonical">
                    {route.canonical}
                    {group ? `#${group.anchor}` : ""}
                  </code>
                </dd>
              </div>
              <div>
                <dt>Stable route ID</dt>
                <dd>{route.id}</dd>
              </div>
              <div>
                <dt>Publication / readiness</dt>
                <dd>
                  {route.status} / {route.readiness}
                </dd>
              </div>
              <div>
                <dt>Template contract</dt>
                <dd>{route.template}</dd>
              </div>
            </dl>
          </section>
          <div className={styles.links}>
            <TextLink
              href={theme === "light" ? "/dev/shell?theme=dark" : "/dev/shell"}
            >
              {theme === "light"
                ? "Inspect inverse header"
                : "Inspect light header"}
            </TextLink>
            <TextLink href="/dev/ui">Inspect UI components</TextLink>
            <TextLink href="/dev/design-system">Inspect design tokens</TextLink>
          </div>
          <p className="text-small text-muted-foreground">
            Technical preview only. No production content, contact endpoint or
            legal policies are published.
          </p>
          <script
            id="route-contracts"
            type="application/json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                routes,
                patterns: routePatterns,
                categories: serviceCategories,
              }).replace(/</g, "\\u003c"),
            }}
          />
        </div>
      </Container>
    </SiteShell>
  );
}
