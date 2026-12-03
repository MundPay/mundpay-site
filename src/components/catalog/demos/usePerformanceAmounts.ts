"use client";

import { useEffect, useRef, useState } from "react";
import type { comparePerformance } from "./performance";

type PerformanceAmounts = ReturnType<typeof comparePerformance> & { revenue: number };

export function usePerformanceAmounts(target: PerformanceAmounts, animated: boolean) {
  const [displayed, setDisplayed] = useState(target);
  const shown = useRef(target);

  useEffect(() => {
    const start = shown.current;
    if (!animated || target === start) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTime = performance.now();
    let frame = requestAnimationFrame(update);

    function update(timestamp: number) {
      const progress = reduced ? 1 : Math.min(1, (timestamp - startTime) / 550);
      const ease = 1 - (1 - progress) ** 3;
      const interpolate = (from: number, to: number) => from + (to - from) * ease;
      const next = progress === 1 ? target : {
        revenue: interpolate(start.revenue, target.revenue),
        currentFee: interpolate(start.currentFee, target.currentFee),
        mundpayFee: interpolate(start.mundpayFee, target.mundpayFee),
        currentNet: interpolate(start.currentNet, target.currentNet),
        mundpayNet: interpolate(start.mundpayNet, target.mundpayNet),
        mundpayGross: interpolate(start.mundpayGross, target.mundpayGross),
        delta: interpolate(start.delta, target.delta),
        recovered: interpolate(start.recovered, target.recovered),
      };

      shown.current = next;
      setDisplayed(next);
      if (progress < 1) frame = requestAnimationFrame(update);
    }

    return () => cancelAnimationFrame(frame);
  }, [animated, target]);

  return animated ? displayed : target;
}
