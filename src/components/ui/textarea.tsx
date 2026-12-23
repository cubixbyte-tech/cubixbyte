import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={cn(styles.field, styles.textarea, className)}
    />
  );
}
