import { DiagnosticCta } from "./DiagnosticCta";
import { DiagnosticOfferCost, DiagnosticOfferEstimate } from "./DiagnosticOfferEstimate";
import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";

const inclusions = [
  ["Migração feita pelo nosso time", "Produtos e links migrados sem você parar de vender e sem refazer link."],
  ["Especialista dedicado à sua operação", "Desenha o fluxo de adquirente e de tentativa do seu lançamento, perpétuo ou high ticket."],
  ["Checkout pronto para 190+ países", "Idioma, moeda e método local ligados desde a primeira venda."],
  ["Smart Multitry e antifraude", "Nova tentativa automática e análise de risco em cada transação."],
  ["Saque em D+3", "Em dólar, euro ou real, na moeda que você escolher."],
  ["Taxa sob medida", "Desenhada para o volume que a sua operação já fatura."],
] as const;

const steps = [
  ["Diagnóstico no WhatsApp", "6 perguntas aqui na página. O especialista monta a conta com os seus números."],
  ["Fluxo desenhado para você", "Regras de adquirente e de tentativa pensadas para o seu tipo de venda."],
  ["Migração sem parar", "O time migra produtos e links enquanto você continua vendendo."],
  ["Primeira venda no mundo", "O checkout já vende em 190+ países. O dinheiro cai em D+3."],
] as const;

export function DiagnosticOffer() {
  return (
    <section className="diagnostic-section offer-section relative" id="comecar">
      <div className="diagnostic-wrap mx-auto">
        <DiagnosticSectionHeading
          number="05"
          label="A entrada"
          title={<>Começar custa <span className="whitespace-nowrap">R$ 0.</span> <em>Ficar onde está custa <DiagnosticOfferCost /> por mês.</em></>}
          description="Sem mensalidade e sem parar a operação. Você só paga quando vende, e o nosso time faz o trabalho pesado da troca."
        />
        <div className="offer-layout grid gap-5">
          <div className="offer-inclusions" data-reveal>
            <p className="inclusions-title">O que você recebe ao entrar</p>
            <ul>
              {inclusions.map(([title, body]) => (
                <li key={title}><i aria-hidden="true" /><span><b>{title}</b>{body}</span><em>Incluso</em></li>
              ))}
            </ul>
            <div className="inclusions-total"><span>Mensalidade</span><b>R$ 0</b></div>
            <p className="inclusions-note">Você paga só um percentual por venda aprovada.</p>
          </div>
          <div className="grid gap-5">
            <DiagnosticOfferEstimate />
            <ol className="onboarding-steps grid" data-reveal>
              {steps.map(([title, body]) => <li key={title}><b>{title}</b><span>{body}</span></li>)}
            </ol>
            <div data-reveal><DiagnosticCta full>Quero começar a rodar na Mundpay</DiagnosticCta></div>
          </div>
        </div>
      </div>
    </section>
  );
}
