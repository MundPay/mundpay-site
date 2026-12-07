import type { PaymentType } from "@/lib/catalog/types";

type TextPair = [title: string, description: string];

export type PaymentTypeCopy = {
  name: string;
  shortName?: string;
  plural: string;
  steps: (method: string) => TextPair[];
  benefits: TextPair[];
};

export const paymentTypeCopy: Record<PaymentType, PaymentTypeCopy> = {
  instantaneo: {
    name: "Pagamento instantâneo",
    plural: "Pagamentos instantâneos",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "No checkout, na moeda dele."],
      ["Paga no app do banco", "Com QR Code, código ou chave, em segundos."],
      ["A confirmação chega na hora", "O acesso é liberado assim que o pagamento é confirmado."],
    ],
    benefits: [
      ["Confirmação em segundos", "Sem esperar compensação: pagou, confirmou."],
      ["Sem cartão de crédito", "Quem tem conta no banco consegue pagar, sem limite de cartão."],
      ["Menos recusa", "Não depende da aprovação de um emissor de cartão."],
    ],
  },
  dinheiro: {
    name: "Dinheiro e código de pagamento",
    shortName: "Dinheiro",
    plural: "Dinheiro e código",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "O checkout gera um código de pagamento na hora."],
      ["Paga onde preferir", "Em loja, agência, caixa ou app do banco, até a data de vencimento."],
      ["Pagamento confirmado", "Quando o pagamento é compensado, o acesso é liberado sozinho."],
    ],
    benefits: [
      ["Alcança quem não usa cartão", "Uma parte grande do público paga em dinheiro. Sem o método, essa venda não existe."],
      ["Prazo claro para pagar", "O comprador recebe o código com a data de vencimento, e a venda só conta quando o pagamento é confirmado."],
      ["Sem chargeback de cartão", "O pagamento é feito pelo próprio comprador, com o código."],
    ],
  },
  banco: {
    name: "Pagamento pelo banco",
    plural: "Pagamentos pelo banco",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "E indica o banco dele, quando é preciso."],
      ["Confirma no banco", "No app ou no internet banking, com a senha de sempre."],
      ["Volta com a compra aprovada", "O pagamento é confirmado e o acesso é liberado."],
    ],
    benefits: [
      ["Confiança do próprio banco", "O comprador paga no ambiente que ele já conhece."],
      ["Sem cartão", "Direto da conta, sem limite de crédito nem dados de cartão."],
      ["Menos fraude", "A autenticação acontece no banco do comprador."],
    ],
  },
  carteira: {
    name: "Carteira digital",
    plural: "Carteiras digitais",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "Em vez de digitar o cartão."],
      ["Confirma no celular", "Com biometria, senha ou PIN, no app que ele já usa."],
      ["Aprovado em segundos", "A compra é confirmada e o acesso é liberado."],
    ],
    benefits: [
      ["Um toque no lugar de um formulário", "Menos campos para preencher, menos abandono no checkout."],
      ["Dados protegidos", "O cartão fica guardado na carteira, e a autenticação é do lado do comprador."],
      ["O hábito do país", "É como ele já paga no dia a dia."],
    ],
  },
  debito: {
    name: "Débito em conta",
    plural: "Débitos em conta",
    steps: () => [
      ["O comprador autoriza o débito", "Informa a conta e aceita a cobrança uma vez só."],
      ["O valor é debitado na data", "Sem cartão e sem precisar pagar à mão."],
      ["Os próximos ciclos se repetem", "Ideal para assinatura: a autorização vale para as próximas cobranças."],
    ],
    benefits: [
      ["Feito para assinatura", "Nada de cartão vencido interrompendo a recorrência."],
      ["Sem limite de cartão", "Cobra direto da conta bancária."],
      ["Custo previsível", "O comprador sabe quando e quanto vai sair."],
    ],
  },
  parcelado: {
    name: "Compre agora, pague depois",
    plural: "Compre agora, pague depois",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "E vê as parcelas antes de confirmar."],
      ["A aprovação sai na hora", `Direto com ${method}, sem cartão de crédito.`],
      ["O acesso começa, as parcelas seguem", `A gestão das parcelas fica com ${method}.`],
    ],
    benefits: [
      ["Ticket alto cabe no bolso", "Parcelar tira a objeção de preço sem você dar desconto."],
      ["Sem cartão de crédito", "Alcança quem não tem limite ou prefere não usar o cartão."],
      ["Menos abandono", "Quem hesita no preço cheio conclui a compra parcelada."],
    ],
  },
  movel: {
    name: "Dinheiro móvel",
    plural: "Dinheiro móvel",
    steps: (method) => [
      [`O comprador escolhe ${method}`, "E informa o número do celular."],
      ["Confirma no celular", "Com o PIN, direto na mensagem ou no app da operadora."],
      ["Aprovado em segundos", "O pagamento sai do saldo e o acesso é liberado."],
    ],
    benefits: [
      ["É como a maioria paga", "Em boa parte da África, o celular substitui a conta bancária."],
      ["Sem cartão e sem banco", "Basta o saldo no celular."],
      ["Confirmação na hora", "O comprador aprova com o PIN e pronto."],
    ],
  },
  cartao: {
    name: "Cartão",
    plural: "Cartões",
    steps: () => [
      ["O comprador digita o cartão", "Uma vez só, no checkout na língua dele."],
      ["O banco confirma quando precisa", "Com a autenticação 3DS, se o emissor pedir."],
      ["Recusou? Tenta de novo", "O Smart Multitry reprocessa em outra adquirente em milissegundos."],
    ],
    benefits: [
      ["Aceito no mundo inteiro", "O cartão funciona em todos os países do checkout."],
      ["97% de aprovação", "Com o Smart Multitry, a recusa pontual ganha uma segunda chance."],
      ["Antifraude com IA", "O golpista fica de fora, o comprador bom passa."],
    ],
  },
};
