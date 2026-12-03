"use client";

import { useEffect, useRef } from "react";

export function HeroWave() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const hero = element.closest(".hero");
    const video = hero?.querySelector("video");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = -Infinity;

    function draw(time: number) {
      if (!context || !width || !height) return;
      context.clearRect(0, 0, width, height);
      const rows = 26;
      const columns = Math.max(1, Math.min(150, Math.round(width / 9)));

      for (let row = 0; row < rows; row++) {
        const edge = 1 - Math.abs(row - rows / 2) / (rows / 2);
        const offset = Math.sin(time * .0003 + row) * 6;
        for (let column = 0; column <= columns; column++) {
          const position = column / columns;
          const spread = 7 + 10 * Math.sin(position * 3.1 + time * .00025);
          const y = height * (.86 - .52 * position) +
            Math.sin(position * 5.2 + time * .00045 + row * .12) * height * .07 + (row - rows / 2) * spread;
          const alpha = (.08 + .5 * edge * edge) * (.35 + .65 * Math.sin(position * Math.PI));
          context.fillStyle = "rgba(162,208,53," + alpha.toFixed(3) + ")";
          context.fillRect(position * width + offset, y, 1.6, 1.6);
        }
      }
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
      element.width = Math.round(width * pixelRatio);
      element.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(0);
    });
    resize.observe(element);

    function animate(timestamp: number) {
      if (timestamp - last > 33) {
        draw(timestamp);
        last = timestamp;
      }
      frame = requestAnimationFrame(animate);
    }

    let visible = false;
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !media.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
        if (video) void video.play().catch(() => undefined);
      } else {
        video?.pause();
        if (media.matches) draw(0);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas className="hero__wave" aria-hidden="true" ref={canvas} />;
}
