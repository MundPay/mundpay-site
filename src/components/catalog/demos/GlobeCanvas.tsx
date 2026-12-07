"use client";

import { useCatalogHomeCopy } from "../CatalogHomeTranslations";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import { useEffect, useRef } from "react";
import { checkoutMarkets } from "@/lib/catalog/checkout-examples";
import type { CheckoutCountryCode } from "./CheckoutMethods";

const radians = Math.PI / 180;
const markers = Object.values(checkoutMarkets).map(({ ll }) => ({ location: ll, size: .045 }));

export function GlobeCanvas({ code, spinning }: { code: CheckoutCountryCode; spinning: boolean }) {
  const { locale } = useCatalogHomeCopy();
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useRef({ code, spinning, dragStart: null as number | null, dragAngle: 0, rotation: 0 });
  useEffect(() => {
    motion.current.code = code;
    motion.current.spinning = spinning;
    motion.current.rotation = 0;
  }, [code, spinning]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let globe: { destroy: () => void } | undefined;
    let starting = false;
    let stopped = false;
    let visible = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible || starting || globe) return;
      starting = true;
      try {
        const { default: createGlobe } = await import("../vendor/cobe");
        if (stopped) return;
        const pixelRatio = Math.min(2, devicePixelRatio || 1);
        let width = element.offsetWidth * pixelRatio;
        let phi = 0;
        let theta = .25;
        globe = createGlobe(element, {
          devicePixelRatio: pixelRatio, width, height: width, phi, theta,
          dark: 1, diffuse: 1.4, mapSamples: 22000, mapBrightness: 7, mapBaseBrightness: .02,
          baseColor: [.16, .2, .09], markerColor: [.64, .82, .21], glowColor: [.13, .18, .05], scale: 1, opacity: .95, markers,
          onRender: (frame) => {
            if (visible) {
              const view = motion.current;
              if (view.dragStart === null) {
                const [latitude, longitude] = checkoutMarkets[view.code].ll;
                if (view.spinning && !reducedMotion) {
                  phi += .0032;
                } else {
                  const target = Math.PI * 1.5 - longitude * radians + view.rotation;
                  const distance = Math.atan2(Math.sin(target - phi), Math.cos(target - phi));
                  phi += distance * (reducedMotion ? 1 : .075);
                  theta += (latitude * radians - theta) * (reducedMotion ? 1 : .075);
                }
              }
              width = element.offsetWidth * pixelRatio;
              frame.phi = phi + view.dragAngle;
              frame.theta = theta;
              frame.width = width;
              frame.height = width;
            }
          },
        });
        element.classList.add("ready");
      } catch {
        element.classList.add("catalog-globe-fallback");
      }
    }, { rootMargin: "220px" });

    observer.observe(element);
    return () => {
      stopped = true;
      observer.disconnect();
      globe?.destroy();
    };
  }, []);

  function endDrag() {
    const view = motion.current;
    view.rotation += view.dragAngle;
    view.dragAngle = 0;
    view.dragStart = null;
  }

  return (
    <canvas id="globe" ref={canvas} aria-label={getCatalogPageUi(locale).globeLabel}
      onPointerDown={(event) => {
        motion.current.dragStart = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (motion.current.dragStart !== null) motion.current.dragAngle = (event.clientX - motion.current.dragStart) / 180;
      }}
      onPointerUp={endDrag} onPointerCancel={endDrag}
    />
  );
}
