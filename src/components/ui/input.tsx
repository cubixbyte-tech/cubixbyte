import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input {...props} className={cn(styles.field, className)} />;
}
