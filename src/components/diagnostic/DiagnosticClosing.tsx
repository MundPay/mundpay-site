import Image from "next/image";
import { diagnosticAssets } from "./assets";
import { DiagnosticCta } from "./DiagnosticCta";

export function DiagnosticClosing() {
  return (
    <section className="closing-section relative isolate overflow-hidden text-center">
      <div className="diagnostic-wrap mx-auto grid justify-items-center gap-[26px]">
        <Image src={diagnosticAssets.symbol} alt="" width={1776} height={1748} unoptimized />
        <h2 className="section-title">O mundo já quer comprar de você. <em>Pare de recusar.</em></h2>
        <p className="section-description">6 perguntas, menos de 2 minutos. Um especialista te mostra no WhatsApp quanto a sua operação está deixando na mesa.</p>
        <DiagnosticCta>Solicitar meu diagnóstico</DiagnosticCta>
        <p className="closing-note">Atendimento individual para operações acima de R$ 50 mil por mês.</p>
      </div>
    </section>
  );
}
