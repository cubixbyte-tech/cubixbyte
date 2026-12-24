"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { readCssPixels } from "@/lib/css";
import { useMotionReduction } from "@/components/motion/policy";
import { readSignaturePalette } from "./signature-settings";
import type { createSignatureController } from "./signature-controller";
import styles from "./signature.module.css";
function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}
export function SignatureVisual() {
  const compact = useSyncExternalStore(
    subscribe,
    () => innerWidth < readCssPixels("--breakpoint-md"),
    () => true,
  );
  const reduced = useMotionReduction();
  const [enabled, setEnabled] = useState(false),
    [failed, setFailed] = useState(false),
    [ready, setReady] = useState(false);
  const host = useRef<HTMLDivElement>(null),
    scroll = useRef<HTMLElement>(null),
    controller = useRef<Awaited<
      ReturnType<typeof createSignatureController>
    > | null>(null);
  const active = enabled && !compact && !reduced && !failed;
  useEffect(() => {
    if (!active || !host.current || !scroll.current) return;
    let cancelled = false;
    let owned:
      Awaited<ReturnType<typeof createSignatureController>> | undefined;
    const palette = readSignaturePalette();
    const element = host.current,
      trigger = scroll.current;
    void import("./signature-controller")
      .then((module) =>
        cancelled
          ? null
          : module.createSignatureController(element, trigger, palette, () => {
              if (!cancelled) setFailed(true);
            }),
      )
      .then((instance) => {
        if (!instance) return;
        owned = instance;
        if (cancelled) {
          instance.dispose();
          return;
        }
        controller.current = instance;
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      owned?.dispose();
      controller.current = null;
    };
  }, [active]);
  return (
    <section
      ref={scroll}
      className={styles.scene}
      data-active={active}
      data-compact={compact}
      aria-label="Signature visual prototype"
    >
      <div className={styles.sticky}>
        <figure className={styles.viewport} data-testid="visual-stage">
          <Image
            className={styles.poster}
            src={
              compact
                ? "/visuals/signature-mobile.webp"
                : "/visuals/signature-desktop.webp"
            }
            alt="Original interconnected porcelain lattice with jade glass fins, frosted screens and exposed structural joints."
            width={compact ? 800 : 1440}
            height={compact ? 1000 : 1080}
            unoptimized
            priority
          />
          <div
            ref={host}
            className={styles.canvas}
            data-testid="webgl-host"
            data-visible={active && ready}
            hidden={!active}
          />
        </figure>
        <div className={styles.controls}>
          {!compact && !reduced && (
            <Button
              variant="outline"
              onClick={() => {
                setFailed(false);
                setEnabled((value) => !value);
                setReady(false);
              }}
            >
              {active ? "Use static fallback" : "Enable interactive prototype"}
            </Button>
          )}
          {active && ready && (
            <Button onClick={() => controller.current?.replay()}>
              Assemble modules
            </Button>
          )}
          <p className="text-small text-muted-foreground" aria-live="polite">
            {reduced
              ? "Reduced motion · static fallback"
              : compact
                ? "Mobile · static fallback"
                : failed
                  ? "WebGL unavailable · static fallback"
                  : active
                    ? "Interactive · scroll to transform"
                    : "Static poster · interactive enhancement optional"}
          </p>
        </div>
      </div>
    </section>
  );
}
