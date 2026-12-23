import type { ComponentProps } from "react";
import { shellCopy } from "@/config/navigation";
import styles from "./shell.module.css";
export const MAIN_CONTENT_ID = "main-content";
export function SkipLink() {
  return (
    <a href={`#${MAIN_CONTENT_ID}`} className={styles.skip}>
      {shellCopy.skip}
    </a>
  );
}
export function MainContent(props: ComponentProps<"main">) {
  return (
    <main
      {...props}
      id={MAIN_CONTENT_ID}
      tabIndex={-1}
      className={styles.main}
    />
  );
}
