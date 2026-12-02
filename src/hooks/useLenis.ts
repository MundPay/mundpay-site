import { useEffect } from "react";
import Lenis from "lenis";

export function useLenis(enabled = true, catalog = false) {
  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      lerp: catalog ? 0 : 0.09,
      ...(catalog ? { easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) } : {}),
    });

    function scrollToAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        !(event.target instanceof Element)) return;

      const link = event.target.closest<HTMLAnchorElement>('.catalog-page a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!link || !hash || hash.length < 2 || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

      const destination = document.getElementById(hash.slice(1));
      if (!destination) return;

      event.preventDefault();
      const top = window.scrollY + destination.getBoundingClientRect().top;
      if (window.location.hash !== hash) window.history.pushState(window.history.state, "", hash);

      if (event.detail === 0) {
        if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
      }
      lenis.scrollTo(top - 80);
    }

    if (catalog) document.addEventListener("click", scrollToAnchor, true);
    return () => {
      if (catalog) document.removeEventListener("click", scrollToAnchor, true);
      lenis.destroy();
    };
  }, [enabled, catalog]);
}
