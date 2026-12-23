import type { ReactNode } from "react";
import type { NavEntry } from "@/config/navigation";
import type { RouteId } from "@/config/routes";
import { TextLink } from "@/components/ui/link";
import { cn } from "@/lib/utils";
import styles from "./shell.module.css";
export function NavLink({
  entry,
  activeRouteId,
  onNavigate,
  children,
  action = false,
  className,
}: {
  entry: NavEntry;
  activeRouteId?: RouteId;
  onNavigate?: () => void;
  children?: ReactNode;
  action?: boolean;
  className?: string;
}) {
  return (
    <TextLink
      href={entry.href}
      variant={action ? "action" : "inline"}
      aria-current={
        entry.id === activeRouteId && !entry.canonical.includes("#")
          ? "page"
          : undefined
      }
      onClick={onNavigate}
      className={cn(!action && styles.navLink, className)}
    >
      {children ?? entry.label}
    </TextLink>
  );
}
