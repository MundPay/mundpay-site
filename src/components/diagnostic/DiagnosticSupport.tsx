import Image from "next/image";
import { diagnosticAssets } from "./assets";
import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";

const messages = [
  { text: "Abro carrinho sexta. Espero 3x o volume normal, metade de fora.", reply: false },
  { text: "Fechado. Subi a regra de tentativa e separei a rota de adquirente para o seu pico.", reply: true },
  { text: "Deixei OXXO e SEPA na frente para o México e a Europa.", reply: true },
  { text: "Perfeito. Era isso que eu não tinha.", reply: false },
];

const comparison = [
  ["Uma regra de aprovação para todos", "Fluxo desenhado para a sua operação"],
  ["Suporte por ticket", "Especialista no WhatsApp"],
  ["Recusou, perdeu", "Nova tentativa automática"],
  ["Checkout em real", "190+ países, moeda e método local"],
  ["Recebível preso por semanas", "Saque em D+3"],
  ["Regra descoberta no meio do lançamento", "Nicho analisado antes, regra escrita"],
] as const;

function SpecialistConversation() {
  return (
    <div className="support-conversation overflow-hidden" data-reveal>
      <div className="conversation-heading flex items-center gap-3">
        <span className="conversation-avatar grid place-items-center">
          <Image src={diagnosticAssets.symbol} alt="" width={20} height={20} unoptimized />
        </span>
        <div><b>Especialista Mundpay</b><small>online</small></div>
      </div>
      <div className="conversation-messages grid gap-2.5">
        {messages.map(({ text, reply }) => (
          <p key={text} className={`message-bubble ${reply ? "message-outgoing" : "message-incoming"}`}>{text}</p>
        ))}
      </div>
    </div>
  );
}

function GatewayComparison() {
  return (
    <div className="comparison overflow-hidden" role="table" aria-label="Gateway comum e Mundpay" data-reveal>
      <div className="comparison-row comparison-header grid grid-cols-2" role="row">
        <span role="columnheader">Gateway comum</span><b role="columnheader">Mundpay</b>
      </div>
      {comparison.map(([common, mundpay]) => (
        <div className="comparison-row grid grid-cols-2" role="row" key={common}>
          <span role="cell">{common}</span><b role="cell">{mundpay}</b>
        </div>
      ))}
    </div>
  );
}

export function DiagnosticSupport() {
  return (
    <section className="diagnostic-section relative" id="atendimento">
      <div className="diagnostic-wrap mx-auto">
        <DiagnosticSectionHeading
          number="03"
          label="O atendimento"
          title={<>Gateway comum usa uma regra para todo mundo. <em>Aqui ela é sua.</em></>}
          description="Lançamento, perpétuo, high ticket e assinatura pedem fluxos diferentes de adquirente e de tentativa. Um especialista em direct response desenha o da sua operação e acompanha no pico."
        />
        <div className="support-layout grid">
          <SpecialistConversation />
          <GatewayComparison />
        </div>
      </div>
    </section>
  );
}
