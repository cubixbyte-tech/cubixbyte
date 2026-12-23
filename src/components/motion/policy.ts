"use client";
import { readCssPixels } from "@/lib/css";
import { useSyncExternalStore } from "react";
const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function useMotionReduction() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => true,
  );
}
export function motionTokens() {
  const css = getComputedStyle(document.documentElement);
  const seconds = (name: string) =>
    parseFloat(css.getPropertyValue(`--motion-${name}`)) / 1000;
  const easing = (name: string) =>
    css
      .getPropertyValue(`--ease-${name}`)
      .match(/[\d.]+/g)!
      .map(Number) as [number, number, number, number];
  return {
    duration: {
      feedback: seconds("feedback"),
      micro: seconds("micro"),
      component: seconds("component"),
      reveal: seconds("reveal"),
      page: seconds("page"),
      signature: seconds("signature"),
    },
    stagger: seconds("stagger"),
    staggerMax: seconds("stagger-max"),
    enter: easing("enter"),
    standard: easing("standard"),
    exit: easing("exit"),
    distance: readCssPixels("--motion-distance"),
    distanceLarge: readCssPixels("--motion-distance-large"),
    linear: css.getPropertyValue("--ease-linear").trim() as "linear",
  };
}
