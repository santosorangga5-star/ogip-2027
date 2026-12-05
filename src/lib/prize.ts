export function easeOutCubic(progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

export function computeAnimatedPrize(
  targetAmount: number,
  elapsedMs: number,
  durationMs = 1500,
): number {
  if (durationMs <= 0) return targetAmount;
  const progress = easeOutCubic(elapsedMs / durationMs);
  return Math.round(targetAmount * progress);
}

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat("id-ID").format(Math.max(0, Math.round(amount)));
}
