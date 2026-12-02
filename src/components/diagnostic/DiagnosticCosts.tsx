import { DiagnosticCalculator } from "./DiagnosticCalculator";
import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";

const losses = [
  { number: "i.", label: "Visível", title: "A taxa da tabela", description: "Percentual mais fixa por venda. É a que você já comparou e negociou." },
  { number: "ii.", label: "Invisível", title: "A venda recusada", description: "O clique foi pago, o comprador chegou no checkout e o cartão foi negado, ou faltou o método do país dele. No relatório, parece lead ruim." },
  { number: "iii.", label: "Invisível", title: "O dinheiro parado", description: "Recebível preso por duas semanas é verba que não volta para o tráfego justamente quando a campanha está boa." },
];

export function DiagnosticCosts() {
  return (
    <section className="diagnostic-section relative" id="taxas">
      <div className="diagnostic-wrap mx-auto">
        <DiagnosticSectionHeading
          number="01"
          label="O vazamento"
          title={<>Você paga três taxas. <em>Só enxerga uma.</em></>}
          description="Comparar gateway pela tabela é olhar só para o que aparece no extrato. O que pesa numa operação grande é o que nunca chega nele."
        />
        <div className="loss-grid grid">
          {losses.map(({ number, label, title, description }) => (
            <article key={number} className={`grid content-start gap-3 ${label === "Invisível" ? "loss-invisible" : ""}`} data-reveal>
              <div className="loss-number flex items-baseline justify-between gap-3"><span>{number}</span><small>{label}</small></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <DiagnosticCalculator />
      </div>
    </section>
  );
}
