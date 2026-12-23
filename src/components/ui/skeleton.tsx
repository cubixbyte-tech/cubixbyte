import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Skeleton({
  className,
  label = "Loading",
  ...props
}: ComponentProps<"div"> & { label?: string }) {
  return (
    <div
      {...props}
      role="status"
      aria-label={label}
      aria-busy="true"
      className={cn(styles.skeleton, className)}
    />
  );
}
