import { Container } from "@/components/shared/Container";
import { ThemeScope } from "@/components/ui/theme-scope";
import {
  navEntry,
  type NavigationMode,
  type NavEntry,
} from "@/config/navigation";
import type { BusinessObjectivesContent } from "@/content/business-objectives";
import { ObjectiveExplorer } from "./ObjectiveExplorer";
import { ObjectiveRecommendation } from "./ObjectiveRecommendation";
import styles from "./objectives.module.css";
export function BusinessObjectives({
  content,
  mode = "published",
}: {
  content: BusinessObjectivesContent;
  mode?: NavigationMode;
}) {
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  if (content.status !== "approved" && !preview) return null;
  const contact = navEntry("contact", mode);
  const choices = content.objectives.map(({ id, label }) => ({ id, label }));
  const panels = content.objectives.map((objective) => (
    <ObjectiveRecommendation
      key={objective.id}
      objective={objective}
      entries={objective.serviceIds
        .map((id) => navEntry(`service:${id}`, mode))
        .filter((entry): entry is NavEntry => entry !== null)}
      contact={contact}
      actionLabel={content.actionLabel}
    />
  ));
  return (
    <ThemeScope theme="light">
      <section
        id={content.id}
        tabIndex={-1}
        aria-labelledby={`${content.id}-title`}
        className={styles.section}
        data-testid="business-objectives"
      >
        <Container>
          <header className={styles.header}>
            <h2 id={`${content.id}-title`}>
              {content.headline.map((line, index) => (
                <span key={line}>
                  {line}
                  {index === 0 ? " " : null}
                </span>
              ))}
            </h2>
            <p id={`${content.id}-intro`}>{content.supporting}</p>
          </header>
          <ObjectiveExplorer
            id={content.id}
            choices={choices}
            panels={panels}
          />
        </Container>
      </section>
    </ThemeScope>
  );
}
