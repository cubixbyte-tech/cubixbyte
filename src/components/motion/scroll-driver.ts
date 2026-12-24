/** GSAP owns normalized scroll progression only; consumers own rendering. */
export async function createScrollDriver(
  element: HTMLElement,
  onProgress: (progress: number) => void,
) {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const context = gsap.context(() => {
    ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => onProgress(self.progress),
      onRefresh: (self) => onProgress(self.progress),
      invalidateOnRefresh: true,
    });
  }, element);
  return () => context.revert();
}
