export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function easeInOutQuart(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 8 * clamped * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 4) / 2;
}

/**
 * Converts a user-facing speed multiplier (0.25x to 4x) into step duration in ms.
 */
export function speedToIntervalMs(speed: number): number {
  const safeSpeed = Math.max(0.25, Math.min(4, speed));
  return Math.round(950 / safeSpeed);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
