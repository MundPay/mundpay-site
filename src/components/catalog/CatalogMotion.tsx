"use client";

import { useEffect, useState } from "react";
import { captureCampaignParams } from "@/libs/campaignParams";

export function CatalogMotion() {
  useEffect(() => {
    captureCampaignParams();
    const page = document.querySelector<HTMLElement>(".catalog-page");
    if (!page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = new IntersectionObserver((entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.setAttribute("data-catalog-revealed", "");
        observer.unobserve(target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: .08 });

    page.querySelectorAll<HTMLElement>(".rv,.split,[data-how],.final__h").forEach((element) => {
      if (element.classList.contains("rv") && !element.style.getPropertyValue("--rd")) {
        const siblings = Array.from(element.parentElement?.children ?? []).filter((item) => item.classList.contains("rv"));
        element.style.setProperty("--rd", Math.max(0, Math.min(siblings.indexOf(element), 6)) * 70 + "ms");
      }
      reveal.observe(element);
    });

    function spot(event: PointerEvent) {
      if (!(event.target instanceof Element) || event.pointerType === "touch") return;
      const target = event.target.closest<HTMLElement>(".spot");
      if (!target) return;
      const box = target.getBoundingClientRect();
      target.style.setProperty("--mx", event.clientX - box.left + "px");
      target.style.setProperty("--my", event.clientY - box.top + "px");
    }

    const earth = page.querySelector<HTMLElement>(".final__bg img");
    const closing = earth?.closest(".final");
    let frame = 0;
    function parallax() {
      if (frame || !closing || !earth) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = closing.getBoundingClientRect();
        if (box.bottom > 0 && box.top < innerHeight) {
          earth.style.transform = "translate3d(0," + box.top / innerHeight * 90 + "px,0) scale(1.04)";
        }
      });
    }

    page.addEventListener("pointermove", spot, { passive: true });
    window.addEventListener("scroll", parallax, { passive: true });
    parallax();
    return () => {
      reveal.disconnect();
      cancelAnimationFrame(frame);
      page.removeEventListener("pointermove", spot);
      window.removeEventListener("scroll", parallax);
    };
  }, []);

  return null;
}

export function CatalogClocks({ zone, city }: { zone: string; city?: string }) {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: zone });
    const update = () => setTime(format.format());
    update();
    const timer = setInterval(update, 15_000);
    return () => clearInterval(timer);
  }, [zone]);
  return city ? <span className="ent__clock"><b>{time}</b> {city}</span> : <time>{time}</time>;
}
