"use client";

import { useEffect, useState } from "react";
import { DiagnosticCta } from "./DiagnosticCta";
import { useDiagnosticFormCompletion } from "./DiagnosticInteractions";

export function DiagnosticMobileDock() {
  const [visible, setVisible] = useState(false);
  const { completed } = useDiagnosticFormCompletion();

  useEffect(() => {
    if (completed) return;
    const form = document.getElementById("form");
    if (!form) return;

    function update() {
      if (!form) return;
      const bounds = form.getBoundingClientRect();
      const formVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
      setVisible(window.scrollY > 500 && !formVisible);
    }

    const observer = "IntersectionObserver" in window ? new IntersectionObserver(update) : undefined;
    observer?.observe(form);
    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [completed]);

  if (completed) return null;

  return (
    <div className={`mobile-dock ${visible ? "is-active" : ""}`} aria-hidden={!visible}>
      <DiagnosticCta full arrow={false} tabIndex={visible ? undefined : -1}>Solicitar meu diagnóstico</DiagnosticCta>
    </div>
  );
}
