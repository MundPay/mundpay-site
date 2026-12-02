import Image from "next/image";
import { diagnosticAssets } from "./assets";
import { DiagnosticCta } from "./DiagnosticCta";
import { DiagnosticForm } from "./form/DiagnosticForm";

const heroMetrics = [
  { value: "97%", label: "de aprovação nas vendas" },
  { value: "190+", label: "países comprando no seu checkout" },
  { value: "D+3", label: "saque em dólar, euro ou real" },
];

export function DiagnosticHeader() {
  return (
    <header className="diagnostic-header absolute inset-x-0 top-0 z-5">
      <div className="diagnostic-wrap mx-auto flex items-center justify-between gap-4">
        <Image className="header-logo" src={diagnosticAssets.logo} alt="Mundpay" width={136} height={24} unoptimized loading="eager" />
        <div className="header-actions flex items-center gap-[22px]">
          <span className="header-tag">O gateway de direct response</span>
          <DiagnosticCta outline arrow={false}>Solicitar diagnóstico</DiagnosticCta>
        </div>
      </div>
    </header>
  );
}

export function DiagnosticHero() {
  return (
    <section className="diagnostic-hero relative isolate overflow-hidden">
      <div className="hero-background absolute inset-0 -z-1" aria-hidden="true">
        <Image src={diagnosticAssets.globe} alt="" width={1600} height={900} unoptimized preload />
      </div>
      <div className="diagnostic-wrap hero-layout mx-auto grid items-center gap-11">
        <div className="hero-copy grid">
          <span className="hero-badge"><i aria-hidden="true" />Para operações acima de R$ 50 mil por mês</span>
          <h1 className="hero-title">O mundo quer comprar seu produto. <em>Seu checkout recusa.</em></h1>
          <p className="hero-description">
            Cada cartão negado é um clique que você pagou e jogou fora. A Mundpay vende em <b>mais de 190 países</b>, na língua, na moeda e no método de quem compra, <b>aprova 97% das vendas</b> e paga em D+3.
          </p>
          <dl className="hero-metrics grid grid-cols-3">
            {heroMetrics.map(({ value, label }, index) => (
              <div key={value}>
                <dt className={index === 0 ? "text-lime" : undefined}>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <DiagnosticForm />
      </div>
    </section>
  );
}
