"use client";

import type { MouseEvent } from "react";
import { useDiagnosticEstimate } from "./DiagnosticInteractions";
import { calculateEstimate, formatReais } from "./estimate";

export function DiagnosticOfferCost() {
  const { inputs } = useDiagnosticEstimate();
  return <span className="offer-cost">{formatReais(calculateEstimate(inputs).lostSales)}</span>;
}

export function DiagnosticOfferEstimate() {
  const { inputs } = useDiagnosticEstimate();
  const { lostSales, earlyCash, daysSaved } = calculateEstimate(inputs);

  function scrollToCalculator(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const calculator = document.getElementById("calc");
    if (!calculator) return;
    event.preventDefault();
    calculator.scrollIntoView({ block: "center" });
  }

  return (
    <div className="offer-estimate grid gap-1" data-reveal>
      <p className="estimate-title">Pela sua medição, rodando na Mundpay</p>
      <div className="estimate-row"><span>Vendas a mais aprovadas</span><b>+{formatReais(lostSales)}<small>/mês</small></b></div>
      <div className="estimate-row">
        <span>Caixa de volta para o tráfego</span>
        <b>{daysSaved ? <>{formatReais(earlyCash)}<small> {daysSaved} dias antes</small></> : "D+3"}</b>
      </div>
      <div className="estimate-row"><span>Países que podem comprar</span><b>190+</b></div>
      <a className="estimate-edit underline" href="#calc" onClick={scrollToCalculator}>Ajustar meus números</a>
    </div>
  );
}
