import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
const tones = {
  neutral: "",
  success: styles.badgeSuccess,
  warning: styles.badgeWarning,
  danger: styles.badgeDanger,
  info: styles.badgeInfo,
};
export function Badge({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: keyof typeof tones }) {
  return (
    <span {...props} className={cn(styles.badge, tones[tone], className)} />
  );
}
