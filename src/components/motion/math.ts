export function clampProgress(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}
export function staggerDelay(index: number, step: number, max: number) {
  return Math.min(Math.max(0, index) * step, max);
}
export function assemblyState(progress: number) {
  const p = clampProgress(progress);
  return {
    assembly: Math.min(1, p / 0.55),
    rotation: Math.max(0, (p - 0.55) / 0.45) * 0.65,
  };
}
