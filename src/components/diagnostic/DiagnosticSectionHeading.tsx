import type { ReactNode } from "react";

export function DiagnosticSectionHeading({
  number,
  label,
  title,
  description,
  children,
  className = "",
}: {
  number: string;
  label: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-heading grid gap-[22px] ${className}`} data-reveal>
      <p className="section-label"><b>{number}</b> {label}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
      {children}
    </div>
  );
}
