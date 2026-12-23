"use client";
import { useState, useSyncExternalStore } from "react";
const subscribe = () => () => {};
/** SSR leaves recommendations readable; enhancement can hide inactive content safely. */
export function useProgressiveSelection<T extends string>(initial: T) {
  const [selected, setSelected] = useState<T>(initial);
  const enhanced = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return { selected, setSelected, enhanced };
}
