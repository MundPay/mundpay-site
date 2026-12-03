"use client";

import type { MouseEvent, ReactNode } from "react";
import { DiagnosticArrowIcon } from "./icons/DiagnosticArrowIcon";

export function DiagnosticCta({
  children,
  outline = false,
  full = false,
  arrow = true,
  className = "",
  tabIndex,
}: {
  children: ReactNode;
  outline?: boolean;
  full?: boolean;
  arrow?: boolean;
  className?: string;
  tabIndex?: number;
}) {
  function scrollToForm(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const form = document.getElementById("form");
    if (!form) return;
    event.preventDefault();
    form.scrollIntoView({ block: "start" });
  }

  const variant = outline ? "button-outline" : "button-primary";
  return (
    <a
      href="#form"
      className={`diagnostic-button ${variant} inline-flex items-center justify-center gap-3 ${full ? "w-full" : ""} ${className}`}
      tabIndex={tabIndex}
      onClick={scrollToForm}
    >
      <span>{children}</span>
      {arrow && <DiagnosticArrowIcon />}
    </a>
  );
}
