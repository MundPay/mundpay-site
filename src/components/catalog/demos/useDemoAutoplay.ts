"use client";

import { useEffect, useRef, useState } from "react";

export function useDemoVisibility<T extends HTMLElement>(threshold = .25, once = false) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!once) {
        setVisible(entry.isIntersecting);
      } else if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold]);

  return { ref, visible };
}

export function useDemoAutoplay<T extends HTMLElement>(enabled: boolean, interval: number, advance: () => void) {
  const { ref, visible } = useDemoVisibility<T>();

  useEffect(() => {
    if (!enabled || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) advance();
    }, interval);
    return () => window.clearInterval(timer);
  }, [enabled, interval, visible, advance]);

  return ref;
}
