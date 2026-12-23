export function readCssPixels(token: `--${string}`): number {
  const probe = document.createElement("div");
  probe.style.position = "fixed";
  probe.style.visibility = "hidden";
  probe.style.width = `var(${token})`;
  document.body.append(probe);
  const pixels = parseFloat(getComputedStyle(probe).width);
  probe.remove();
  return pixels;
}
