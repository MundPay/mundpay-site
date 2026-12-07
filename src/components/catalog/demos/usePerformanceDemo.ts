"use client";

import { useEffect, useRef, useState } from "react";
import type { ComparisonSlug } from "@/lib/catalog/comparisons";
import { platforms, type PlatformKey } from "./performance";
import { useDemoVisibility } from "./useDemoAutoplay";

type Cursor = { x: number; y: number; active: boolean; followingSlider?: boolean };
type DemoControls = {
  choose: (platform: PlatformKey) => void;
  setRevenue: (value: number) => void;
  setApproval: (value: number) => void;
  initialPlatform?: ComparisonSlug;
};

export function usePerformanceDemo({ choose, setRevenue, setApproval, initialPlatform }: DemoControls) {
  const { ref, visible } = useDemoVisibility<HTMLDivElement>(.4, Boolean(initialPlatform));
  const [cursor, setCursor] = useState<Cursor | null>(null);
  const [typedRevenue, setTypedRevenue] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const demonstrated = useRef(false);

  function interrupt() {
    setManual(true);
    setCursor(null);
    setTypedRevenue(null);
  }

  useEffect(() => {
    const calculator = ref.current;
    if (!calculator || !visible || manual || demonstrated.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    demonstrated.current = true;

    function move(selector: string, active = false, offset = 0) {
      const bounds = calculator!.getBoundingClientRect();
      const target = calculator!.querySelector(selector)?.getBoundingClientRect();
      if (target) setCursor({ x: target.left - bounds.left + target.width * .5 + offset, y: target.top - bounds.top + target.height * .55, active });
    }

    let frame = 0;
    function slideApproval(from: number, to: number) {
      const input = calculator!.querySelector<HTMLInputElement>("#pfAppr");
      if (!input) return;
      const first = performance.now();

      function step(timestamp: number) {
        const progress = Math.min(1, (timestamp - first) / 1300);
        const value = Math.round(from + (to - from) * (1 - (1 - progress) ** 3));
        const slider = input!.getBoundingClientRect();
        const bounds = calculator!.getBoundingClientRect();
        const fraction = (value - Number(input!.min)) / (Number(input!.max) - Number(input!.min));
        setApproval(value);
        setCursor({ x: slider.left - bounds.left + slider.width * fraction,
          y: slider.top - bounds.top + slider.height * .5, active: false, followingSlider: true });

        if (progress < 1) frame = requestAnimationFrame(step);
      }

      frame = requestAnimationFrame(step);
    }

    const digits = [2, 25, 250, 2500, 25000, 250000];
    const actions: [number, () => void][] = initialPlatform ? [
      [700, () => move("#pfRev")],
      [1600, () => move("#pfRev", true)],
      [1800, () => setTypedRevenue(0)],
      ...digits.map<[number, () => void]>((value, index) => [1950 + index * 150, () => setTypedRevenue(value)]),
      [2700, () => setRevenue(250000)],
      [3000, () => { setTypedRevenue(null); move("#pfAppr", false, -40); }],
      [3900, () => slideApproval(platforms[initialPlatform].approval, 80)],
      [5800, () => slideApproval(80, 90)],
      [7500, () => setCursor(null)],
    ] : [
      [700, () => move('[data-platform="hotmart"]')],
      [1600, () => { move('[data-platform="hotmart"]', true); choose("hotmart"); }],
      [2700, () => move('[data-platform="kiwify"]')],
      [3600, () => { move('[data-platform="kiwify"]', true); choose("kiwify"); }],
      [4700, () => move("#pfRev")],
      [5600, () => move("#pfRev", true)],
      ...digits.map<[number, () => void]>((value, index) => [5800 + index * 150, () => setRevenue(value)]),
      [7000, () => move("#pfAppr")],
      [7900, () => { move("#pfAppr", true); setApproval(80); }],
      [9800, () => setApproval(90)],
      [10200, () => setCursor(null)],
    ];

    const timers = actions.map(([delay, action]) => setTimeout(() => { if (!document.hidden) action(); }, delay));

    function stop() {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
    }

    function handleVisibility() {
      if (!document.hidden) return;
      stop();
      setCursor(null);
      setTypedRevenue(null);
    }

    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [choose, initialPlatform, manual, ref, setApproval, setRevenue, visible]);

  return { calculator: ref, cursor: visible ? cursor : null, typedRevenue, interrupt };
}
