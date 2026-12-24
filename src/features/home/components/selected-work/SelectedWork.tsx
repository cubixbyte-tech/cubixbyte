import { Container } from "@/components/shared/Container";
import { ThemeScope } from "@/components/ui/theme-scope";
import { TextLink } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { ArrowUpRight } from "lucide-react";
import { ProjectShowcase } from "@/components/work/ProjectShowcase";
import { projects, selectedWorkContent } from "@/content/projects";
import { navEntry, type NavigationMode } from "@/config/navigation";
import styles from "./selected-work.module.css";
export function SelectedWork({
  mode = "published",
}: {
  mode?: NavigationMode;
}) {
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  // All current screenshot clearances and case studies remain pending.
  if (!preview) return null;
  const action = navEntry(selectedWorkContent.action.routeId, mode);
  return (
    <ThemeScope theme="light">
      <section
        id={selectedWorkContent.id}
        className={styles.section}
        aria-labelledby={`${selectedWorkContent.id}-title`}
        data-testid="selected-work"
      >
        <Container>
          <header className={styles.header}>
            <h2 id={`${selectedWorkContent.id}-title`}>
              {selectedWorkContent.headline}
            </h2>
            {action && (
              <TextLink
                href={action.href}
                prefetch={false}
                className={styles.action}
              >
                {selectedWorkContent.action.label}
                <Icon icon={ArrowUpRight} />
              </TextLink>
            )}
          </header>
          <div className={styles.composition}>
            <ProjectShowcase
              project={projects[0]}
              variant="featured"
              mode={mode}
            />
            <div className={styles.supporting}>
              {projects.slice(1).map((project) => (
                <ProjectShowcase
                  key={project.id}
                  project={project}
                  variant="compact"
                  mode={mode}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </ThemeScope>
  );
}
