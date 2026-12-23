import type { BusinessObjective } from "@/content/business-objectives";
import type { NavEntry } from "@/config/navigation";
import { TextLink } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { ArrowRight } from "lucide-react";
import styles from "./objectives.module.css";
export function ObjectiveRecommendation({
  objective,
  entries,
  contact,
  actionLabel,
}: {
  objective: BusinessObjective;
  entries: NavEntry[];
  contact: NavEntry | null;
  actionLabel: string;
}) {
  return (
    <>
      <h3 id={`${objective.id}-headline`}>{objective.headline}</h3>
      <p className={styles.description}>{objective.description}</p>
      <ul className={styles.services} aria-label={objective.label}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <TextLink
              href={entry.href}
              prefetch={false}
              data-canonical={entry.canonical}
            >
              {entry.label}
            </TextLink>
          </li>
        ))}
      </ul>
      {contact && (
        <div className={styles.action}>
          <TextLink
            href={contact.href}
            variant="action"
            tone="contrast"
            size="lg"
            prefetch={false}
            data-objective-id={objective.id}
          >
            {actionLabel}
            <Icon icon={ArrowRight} />
          </TextLink>
        </div>
      )}
    </>
  );
}
