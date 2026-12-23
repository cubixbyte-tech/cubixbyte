import { TextLink } from "@/components/ui/link";
import { Icon } from "@/components/ui/icon";
import { ArrowUpRight } from "lucide-react";
import type { NavEntry } from "@/config/navigation";
import styles from "./services-preview.module.css";
export function CapabilityContent({
  headline,
  description,
  entries,
  action,
  actionLabel,
}: {
  headline: string;
  description: string;
  entries: NavEntry[];
  action: NavEntry | null;
  actionLabel: string;
}) {
  return (
    <>
      <h3>{headline}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.services}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <TextLink
              href={entry.href}
              prefetch={false}
              data-canonical={entry.canonical}
              className={styles.service}
            >
              <span>{entry.label}</span>
              <Icon icon={ArrowUpRight} size="sm" />
            </TextLink>
          </li>
        ))}
      </ul>
      {action && (
        <div className={styles.action}>
          <TextLink
            href={action.href}
            variant="action"
            size="lg"
            prefetch={false}
          >
            {actionLabel}
            <Icon icon={ArrowUpRight} size="sm" />
          </TextLink>
        </div>
      )}
    </>
  );
}
