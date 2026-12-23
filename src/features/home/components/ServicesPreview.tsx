import { Container } from "@/components/shared/Container";
import { ThemeScope } from "@/components/ui/theme-scope";
import { navigation, navEntry, type NavigationMode } from "@/config/navigation";
import { siteAssets } from "@/config/assets";
import type { ServicesPreviewContent } from "@/content/home";
import { CapabilityExperience } from "./CapabilityExperience";
import { CapabilityContent } from "./CapabilityContent";
import styles from "./services-preview.module.css";
/** Server publication boundary; all service data is resolved by the shared sitemap. */
export function ServicesPreview({
  content,
  mode = "published",
}: {
  content: ServicesPreviewContent;
  mode?: NavigationMode;
}) {
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  if (content.status !== "approved" && !preview) return null;
  const groups = navigation(mode).groups;
  const action = navEntry(content.action.routeId, mode);
  return (
    <ThemeScope theme="dark">
      <section
        id={content.id}
        tabIndex={-1}
        aria-labelledby={`${content.id}-title`}
        className={styles.section}
        data-testid="services-preview"
      >
        <Container className={styles.composition}>
          <h2 id={`${content.id}-title`} className={styles.headline}>
            {content.headline}
          </h2>
          <CapabilityExperience
            id={content.id}
            groups={groups}
            artwork={siteAssets.expertise}
            panels={groups.map((group) => (
              <CapabilityContent
                key={group.id}
                headline={content.contextualHeadlines[group.id]}
                description={content.descriptions[group.id]}
                entries={group.items}
                action={action}
                actionLabel={content.action.label}
              />
            ))}
          />
        </Container>
      </section>
    </ThemeScope>
  );
}
