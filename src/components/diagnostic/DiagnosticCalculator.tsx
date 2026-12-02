"use client";

import type { CSSProperties } from "react";
import { DiagnosticCta } from "./DiagnosticCta";
import { useDiagnosticEstimate } from "./DiagnosticInteractions";
import { calculateEstimate, formatReais, formatShortReais, type EstimateInputs } from "./estimate";

const sliders = [
  { field: "revenuePosition", label: "Faturamento por mês", min: 0, max: 100 },
  { field: "approval", label: "Sua aprovação hoje", min: 60, max: 95 },
  { field: "days", label: "Dias até o saque hoje", min: 3, max: 30 },
] as const satisfies ReadonlyArray<{ field: keyof EstimateInputs; label: string; min: number; max: number }>;

export function DiagnosticCalculator() {
  const { inputs, setInputs } = useDiagnosticEstimate();
  const result = calculateEstimate(inputs);
  const labels = {
    revenuePosition: formatShortReais(result.revenue),
    approval: inputs.approval + "%",
    days: inputs.days + " dias",
  };

  return (
    <div id="calc" className="calculator grid overflow-hidden" data-reveal>
      <div className="calculator-fields grid content-start gap-7">
        <h3>Meça o vazamento da sua operação</h3>
        {sliders.map(({ field, label, min, max }) => {
          const id = "diagnostic-" + field;
          const progress = ((inputs[field] - min) / (max - min)) * 100;
          return (
            <div className="grid gap-2.5" key={field}>
              <div className="slider-label flex items-baseline justify-between gap-3">
                <label htmlFor={id}>{label}</label>
                <output htmlFor={id}>{labels[field]}</output>
              </div>
              <input
                id={id}
                type="range"
                min={min}
                max={max}
                value={inputs[field]}
                aria-valuetext={labels[field]}
                style={{ "--diag-range-progress": progress + "%" } as CSSProperties}
                onChange={(event) => {
                  const value = event.currentTarget.valueAsNumber;
                  setInputs((current) => ({ ...current, [field]: value }));
                }}
              />
            </div>
          );
        })}
        <p className="calculator-note">Não sabe a sua aprovação? É a resposta mais comum, e é exatamente o que o diagnóstico descobre.</p>
      </div>
      <div className="calculator-results grid content-start gap-5">
        <div className="calculator-result result-highlight grid gap-1.5">
          <span>Venda que fica na mesa, por mês</span>
          <b>{formatReais(result.lostSales)}</b>
          <em>com a mesma verba e o mesmo tráfego</em>
        </div>
        <div className="calculator-result grid gap-1.5">
          <span>Caixa que volta antes para o tráfego</span>
          <b>{formatReais(result.earlyCash)}</b>
          <em>{result.daysSaved ? result.daysSaved + " dias mais cedo, todo mês" : "você já saca em D+3"}</em>
        </div>
        <DiagnosticCta full>Quero o número exato da minha operação</DiagnosticCta>
        <p className="calculator-note">Estimativa com a aprovação média de 97% da Mundpay e saque em D+3. O diagnóstico usa os números reais da sua operação.</p>
      </div>
    </div>
  );
}
