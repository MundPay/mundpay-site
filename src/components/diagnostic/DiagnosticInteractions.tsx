"use client";

import { createContext, useContext, useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { initialEstimateInputs, type EstimateInputs } from "./estimate";

const EstimateContext = createContext<{
  inputs: EstimateInputs;
  setInputs: Dispatch<SetStateAction<EstimateInputs>>;
} | null>(null);

const FormCompletionContext = createContext<{
  completed: boolean;
  setCompleted: Dispatch<SetStateAction<boolean>>;
} | null>(null);

export function useDiagnosticEstimate() {
  const context = useContext(EstimateContext);
  if (!context) throw new Error("O cálculo depende de DiagnosticInteractions.");
  return context;
}

export function useDiagnosticFormCompletion() {
  const context = useContext(FormCompletionContext);
  if (!context) throw new Error("O formulário depende de DiagnosticInteractions.");
  return context;
}

export function DiagnosticInteractions({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const [inputs, setInputs] = useState(initialEstimateInputs);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const sections = page.current?.querySelectorAll("[data-reveal]");
    if (!sections?.length) return;
    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-visible");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <EstimateContext.Provider value={{ inputs, setInputs }}>
      <FormCompletionContext.Provider value={{ completed, setCompleted }}>
        <div className="diagnostic-page" ref={page}>
          {children}
        </div>
      </FormCompletionContext.Provider>
    </EstimateContext.Provider>
  );
}
