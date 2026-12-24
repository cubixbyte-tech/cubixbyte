import type { ProjectRecord } from "@/content/projects";
import { getRoute, isPublished } from "@/config/routes";
import { navEntry, type NavigationMode } from "@/config/navigation";
import { TextLink } from "@/components/ui/link";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ImageReveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { ProjectScreenshot } from "./ProjectScreenshot";
import styles from "./work.module.css";
export function ProjectShowcase({
  project,
  variant = "compact",
  mode = "published",
}: {
  project: ProjectRecord;
  variant?: "featured" | "compact";
  mode?: NavigationMode;
}) {
  const preview = mode === "preview" && process.env.NODE_ENV === "development";
  const route = getRoute(`project:${project.id}`);
  if (!preview && !isPublished(route)) return null;
  const destination = isPublished(route) ? navEntry(route.id, mode) : null;
  return (
    <article
      className={cn(styles.project, styles[variant])}
      aria-labelledby={`project-${project.id}`}
      data-project-id={project.id}
      data-case-study={route.canonical}
      data-variant={variant}
    >
      <div className={styles.gallery}>
        <MotionProvider>
          {project.screenshots.map((id) => (
            <figure key={id} className={styles.shot}>
              <ImageReveal>
                <ProjectScreenshot id={id} mode={mode} variant={variant} />
              </ImageReveal>
            </figure>
          ))}
        </MotionProvider>
      </div>
      <div className={styles.caption}>
        <h3 id={`project-${project.id}`}>
          {destination ? (
            <TextLink href={destination.href}>{project.title}</TextLink>
          ) : (
            project.title
          )}
        </h3>
        <p className={styles.category}>{project.category}</p>
        <p className={styles.description}>{project.description}</p>
      </div>
    </article>
  );
}
