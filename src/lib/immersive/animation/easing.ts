export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function smoothstep(value: number) {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
}

export function rangeProgress(progress: number, start: number, end: number) {
  return smoothstep((progress - start) / (end - start));
}

export function bellProgress(progress: number, start: number, peak: number, end: number) {
  if (progress <= peak) return rangeProgress(progress, start, peak);
  return 1 - rangeProgress(progress, peak, end);
}
