"use client";
import { useEffect, useRef, useState } from "react";
/** Measure the actual nav once; share fit state with both presentations. */
export function useNavigationFit() {
  const frameRef = useRef<HTMLDivElement>(null),
    brandRef = useRef<HTMLDivElement>(null),
    desktopRef = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  useEffect(() => {
    const frame = frameRef.current,
      brand = brandRef.current,
      desktop = desktopRef.current;
    if (!frame || !brand || !desktop) return;
    const observer = new ResizeObserver(() => {
      const css = getComputedStyle(document.documentElement);
      const rem = parseFloat(css.fontSize);
      const minWidth =
        parseFloat(css.getPropertyValue("--breakpoint-lg")) * rem;
      const gap = parseFloat(getComputedStyle(frame).columnGap) || 0;
      setFits(
        innerWidth >= minWidth &&
          frame.clientWidth >=
            brand.getBoundingClientRect().width +
              desktop.getBoundingClientRect().width +
              gap,
      );
    });
    [frame, brand, desktop, document.documentElement].forEach((element) =>
      observer.observe(element),
    );
    return () => observer.disconnect();
  }, []);
  return { fits, frameRef, brandRef, desktopRef };
}
