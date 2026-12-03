import { DiagnosticCta } from "./DiagnosticCta";
import { DiagnosticSectionHeading } from "./DiagnosticSectionHeading";

const faq = [
  ["Preciso parar de vender para migrar?", "Não. O nosso time migra produtos e links sem custo, e a sua operação segue rodando durante a troca. Você não refaz link nenhum."],
  ["Meu nicho é aceito?", "O seu nicho e o seu histórico são analisados antes da migração, com a regra escrita. Você sabe o que é aceito antes de decidir, não no meio de um lançamento."],
  ["Quais são as taxas?", "Venda global: 9,90% + US$ 0,50, com saque em D+3. Cartão no Brasil: 7,99% + R$ 1,50. Pix: 5,99% + R$ 1,50. Para operações maiores, a taxa é desenhada para o seu volume no diagnóstico."],
  ["O diagnóstico tem custo?", "Não. Você recebe a conta com os seus números e decide depois. Não existe mensalidade na Mundpay: você paga só por venda aprovada."],
  ["E se eu ainda não vendo para fora?", "A Mundpay também processa Pix, cartão e boleto no Brasil. Quando você quiser atravessar, o checkout já vende na língua, na moeda e no método de mais de 190 países."],
] as const;

export function DiagnosticFaq() {
  return (
    <section className="diagnostic-section section-alternate relative">
      <div className="diagnostic-wrap faq-layout mx-auto grid gap-10">
        <DiagnosticSectionHeading
          number="06"
          label="Antes de decidir"
          title={<>O que todo dono de operação <em>pergunta.</em></>}
        >
          <DiagnosticCta className="justify-self-start" outline arrow={false}>Prefiro perguntar ao especialista</DiagnosticCta>
        </DiagnosticSectionHeading>
        <div className="faq-list grid" data-reveal>
          {faq.map(([question, answer], index) => (
            <details key={question} open={index === 0 || undefined}>
              <summary>{question}<i aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
