"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { m, useAnimationControls } from "motion/react";
import { motionTokens, useMotionReduction } from "./policy";
import { staggerDelay } from "./math";
/** SSR and no-JS content stay visible; only a newly intersecting offscreen fixture animates. */
export function Reveal({
  children,
  kind = "block",
  index = 0,
  replayKey = 0,
}: {
  children: ReactNode;
  kind?: "block" | "text" | "image";
  index?: number;
  replayKey?: number;
}) {
  const ref = useRef<HTMLDivElement>(null),
    controls = useAnimationControls();
  const reduced = useMotionReduction();
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      controls.stop();
      controls.set({ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" });
      return;
    }
    const tokens = motionTokens();
    let started = false;
    const reveal = () => {
      if (started) return;
      started = true;
      controls.set(
        kind === "image"
          ? { clipPath: "inset(0% 0% 100% 0%)" }
          : { opacity: 0, y: tokens.distance },
      );
      void controls.start({
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        transition: {
          duration: tokens.duration.reveal,
          ease: tokens.enter,
          delay: staggerDelay(index, tokens.stagger, tokens.staggerMax),
        },
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      controls.stop();
      // The control hook may already be unmounted. Preference setup restores
      // visibility on a live component; cleanup must not call controls.set().
    };
  }, [controls, reduced, kind, index, replayKey]);
  return (
    <m.div ref={ref} initial={false} animate={controls} data-motion={kind}>
      {children}
    </m.div>
  );
}
export function TextReveal({
  text,
  replayKey = 0,
}: {
  text: string;
  replayKey?: number;
}) {
  return (
    <Reveal kind="text" replayKey={replayKey}>
      <span>{text}</span>
    </Reveal>
  );
}
export function Stagger({
  items,
  replayKey = 0,
}: {
  items: readonly ReactNode[];
  replayKey?: number;
}) {
  return (
    <div>
      {items.map((item, index) => (
        <Reveal key={index} index={index} replayKey={replayKey}>
          {item}
        </Reveal>
      ))}
    </div>
  );
}
export function ImageReveal({
  children,
  replayKey = 0,
}: {
  children: ReactNode;
  replayKey?: number;
}) {
  return (
    <Reveal kind="image" replayKey={replayKey}>
      {children}
    </Reveal>
  );
}
