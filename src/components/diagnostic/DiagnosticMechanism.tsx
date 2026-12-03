import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";
import { DiagnosticCheckoutDemo } from "./demos/DiagnosticCheckoutDemo";
import { DiagnosticMultitryDemo } from "./demos/DiagnosticMultitryDemo";
import { DiagnosticPaymentDemo } from "./demos/DiagnosticPaymentDemo";
import { DiagnosticSettlementDemo } from "./demos/DiagnosticSettlementDemo";

const features = [
  {
    label: "Checkout global",
    title: "O comprador de fora vê o seu produto como se fosse de lá.",
    description: "Idioma, moeda e formato de preço trocam sozinhos pelo país de quem chega. Sem conta de câmbio na cabeça dele, sem desconfiança, sem abandono.",
    bullets: ["Mais de 190 países e 130 moedas", "Preço exibido na moeda local"],
    Demo: DiagnosticCheckoutDemo,
  },
  {
    label: "Smart Multitry",
    title: "Cartão negado deixa de ser venda perdida.",
    description: "Quando uma adquirente recusa, a Mundpay tenta de novo por outra rota, na hora, sem o comprador perceber. É daí que vêm os 97%.",
    bullets: ["Nova tentativa automática", "Antifraude com IA em cada transação"],
    Demo: DiagnosticMultitryDemo,
  },
  {
    label: "Método local",
    title: "Cada país paga do seu jeito. Seu checkout aceita todos.",
    description: "No México é OXXO, em Portugal é MB WAY, na Europa é SEPA. Sem o método que ele usa, o comprador fecha a aba e você paga pelo clique do mesmo jeito.",
    Demo: DiagnosticPaymentDemo,
    visual: "payment-demo content-center gap-3",
  },
  {
    label: "Saque em D+3",
    title: "Vendeu segunda, sacou quinta.",
    description: "Em dólar, euro ou real, na moeda que você escolher. O caixa volta para a campanha na mesma semana em que a venda aconteceu.",
    Demo: DiagnosticSettlementDemo,
    visual: "settlement-demo content-center gap-5",
  },
];

const extras = [
  ["Order bump e upsell de 1 clique", "Mais ticket do mesmo clique pago, sem pedir o cartão de novo."],
  ["Afiliados e coprodução", "Comissão dividida automaticamente em cada venda."],
  ["Relatórios por país", "Aprovação, método e moeda de cada mercado num painel só."],
] as const;

export function DiagnosticMechanism() {
  return (
    <section className="diagnostic-section section-alternate relative" id="recursos">
      <div className="diagnostic-wrap mx-auto">
        <DiagnosticSectionHeading
          number="02"
          label="O mecanismo"
          title={<>Tudo que faz a venda passar. <em>Em qualquer país.</em></>}
          description="Você continua no que sabe fazer: oferta, criativo e tráfego. Do checkout ao saque, cada etapa foi desenhada para aprovar."
        />
        <div className="feature-list grid">
          {features.map(({ label, title, description, bullets, visual, Demo }) => (
            <article className="feature-card grid items-center gap-7" key={label} data-reveal>
              <div className={`feature-visual grid place-items-center overflow-hidden ${visual ?? ""}`} aria-hidden="true">
                <Demo />
              </div>
              <div className="feature-copy grid gap-3.5">
                <p className="feature-label">{label}</p>
                <h3>{title}</h3>
                <p>{description}</p>
                {bullets && <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              </div>
            </article>
          ))}
        </div>
        <div className="feature-extras grid overflow-hidden" data-reveal>
          {extras.map(([title, description]) => (
            <div key={title}><b>{title}</b><span>{description}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
