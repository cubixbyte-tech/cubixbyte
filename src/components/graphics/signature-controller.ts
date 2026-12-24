import { createSignatureEngine } from "./signature-engine";
import { createScrollDriver } from "@/components/motion/scroll-driver";
import { motionTokens } from "@/components/motion/policy";
import type { Palette } from "./signature-settings";
export async function createSignatureController(
  host: HTMLElement,
  scroll: HTMLElement,
  palette: Palette,
  onFailure: () => void,
) {
  const [{ gsap }, { CustomEase }] = await Promise.all([
    import("gsap"),
    import("gsap/CustomEase"),
  ]);
  gsap.registerPlugin(CustomEase);
  const engine = createSignatureEngine(host, palette, onFailure);
  const tokens = motionTokens();
  let tween: gsap.core.Tween | undefined;
  let disposed = false;
  let stopScroll: () => void;
  try {
    stopScroll = await createScrollDriver(scroll, (progress) => {
      tween?.kill();
      engine.setProgress(progress);
    });
  } catch (error) {
    engine.dispose();
    throw error;
  }
  const observer = new IntersectionObserver((entries) =>
    engine.setVisible(entries.some((entry) => entry.isIntersecting)),
  );
  observer.observe(host);
  return {
    replay() {
      if (disposed) return;
      tween?.kill();
      const state = { value: 0 };
      engine.setProgress(0);
      tween = gsap.to(state, {
        value: 0.6,
        duration: tokens.duration.signature,
        ease: CustomEase.create("", tokens.enter.join(",")),
        onUpdate: () => engine.setProgress(state.value),
      });
    },
    dispose() {
      disposed = true;
      tween?.kill();
      stopScroll();
      observer.disconnect();
      engine.dispose();
    },
  };
}
