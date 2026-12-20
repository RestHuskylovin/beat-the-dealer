import { useEffect, useRef, useState } from 'react';

/**
 * Smoothly rolls a displayed number toward `target` over `durationMs`.
 * Uses logarithmic interpolation for large multiplicative jumps so digits visibly
 * rocket through orders of magnitude; snaps immediately when resetting downward.
 */
export function useRollingNumber(target: number, durationMs = 110): number {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const startVal = currentRef.current;
    if (!Number.isFinite(target) || target <= startVal || durationMs <= 0) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    const startTime = performance.now();
    const useLog = startVal >= 1 && target / startVal >= 4;
    const logStart = useLog ? Math.log(startVal) : 0;
    const logEnd = useLog ? Math.log(target) : 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = useLog
        ? Math.exp(logStart + (logEnd - logStart) * eased)
        : startVal + (target - startVal) * eased;

      currentRef.current = t >= 1 ? target : next;
      setDisplay(currentRef.current);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, durationMs]);

  return display;
}
