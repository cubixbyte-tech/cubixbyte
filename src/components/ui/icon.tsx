import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Icon({
  icon: Component,
  size = "md",
  className,
  ...props
}: Omit<LucideProps, "size"> & { icon: LucideIcon; size?: "sm" | "md" }) {
  return (
    <Component
      aria-hidden="true"
      focusable="false"
      {...props}
      className={cn(styles.icon, size === "sm" && styles.iconSmall, className)}
    />
  );
}
