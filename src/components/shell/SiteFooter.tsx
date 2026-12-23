import { Container } from "@/components/shared/Container";
import { ThemeScope } from "@/components/ui/theme-scope";
import { shellCopy, type NavigationData } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import { NavLink } from "./NavLink";
import { BrandLink } from "./BrandLink";
import styles from "./shell.module.css";
export function SiteFooter({
  data,
  activeRouteId,
}: {
  data: NavigationData;
  activeRouteId: RouteId;
}) {
  if (!data.home && !data.services && !data.contact) return null;
  return (
    <footer>
      <ThemeScope theme="dark" className={styles.footer}>
        <Container>
          <div className={styles.footerGrid}>
            {data.home && (
              <div className={styles.brand}>
                <BrandLink entry={data.home} />
              </div>
            )}
            {data.services && (
              <nav aria-label="Footer services">
                <h2>
                  <NavLink entry={data.services}>{data.services.label}</NavLink>
                </h2>
                <ul>
                  {data.groups.map(
                    (group) =>
                      group.entry && (
                        <li key={group.id}>
                          <NavLink
                            entry={{ ...group.entry, label: group.title }}
                            activeRouteId={activeRouteId}
                          />
                        </li>
                      ),
                  )}
                </ul>
              </nav>
            )}
            {data.explore.length > 0 && (
              <nav aria-label="Footer explore">
                <h2>{shellCopy.explore}</h2>
                <ul>
                  {data.explore.map((entry) => (
                    <li key={entry.id}>
                      <NavLink entry={entry} activeRouteId={activeRouteId} />
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {data.contact && (
              <nav aria-label="Footer contact">
                <h2>{shellCopy.contact}</h2>
                <NavLink entry={data.contact} activeRouteId={activeRouteId} />
              </nav>
            )}
          </div>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} {shellCopy.brand}
          </p>
        </Container>
      </ThemeScope>
    </footer>
  );
}
