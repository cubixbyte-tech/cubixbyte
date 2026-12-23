import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./layout.module.css";
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={cn(styles.container, className)} />;
}
