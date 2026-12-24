"use client";
import { useEffect, useRef } from "react";
import {
  readSignaturePalette,
  type SignatureEngine,
} from "@/components/graphics/signature-settings";
/** Deterministic development-only render target for original fallback assets. */
export function VisualCapture({ progress }: { progress: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current!;
    let cancelled = false,
      engine: SignatureEngine | undefined;
    void import("@/components/graphics/signature-engine")
      .then((module) => {
        if (cancelled) return;
        engine = module.createSignatureEngine(
          host,
          readSignaturePalette(),
          () => {
            host.dataset.error = "context-lost";
          },
        );
        engine.setProgress(progress);
      })
      .catch(() => {
        host.dataset.error = "unavailable";
      });
    return () => {
      cancelled = true;
      engine?.dispose();
    };
  }, [progress]);
  return (
    <div
      ref={ref}
      style={{ position: "fixed", inset: 0 }}
      data-testid="capture-stage"
    />
  );
}
