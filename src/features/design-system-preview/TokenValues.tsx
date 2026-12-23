"use client";

import { useSyncExternalStore } from "react";
import styles from "./preview.module.css";

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

/** Preview-only inspection of the actual CSS source; no parallel token values. */
export function TokenValues({ names }: { names: readonly string[] }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      const css = getComputedStyle(document.documentElement);
      return names
        .map((name) => css.getPropertyValue(`--${name}`).trim())
        .join("|");
    },
    () => "",
  );
  const values = snapshot.split("|");
  return (
    <dl className={styles.tokenList}>
      {names.map((name, index) => (
        <div key={name}>
          <dt>
            <code>--{name}</code>
          </dt>
          <dd>{values[index] || "CSS token"}</dd>
        </div>
      ))}
    </dl>
  );
}
