import type { SellerAgreementContent } from "../en/seller-agreement";

export const sellerAgreement = {
  title: "Contrato do Vendedor",
  lastUpdated: "Última atualização em 7 de setembro de 2025",
  introduction: {
    title: "Introdução",
    terms: "Estes Termos regem toda a sua experiência como Vendedor na Plataforma Mundpay. Ao acessar ou usar o painel, " +
      "as APIs, o checkout e os demais recursos (os “Serviços”), você concorda com este Contrato e com as Políticas " +
      "Complementares nele referenciadas (Termos de Uso, Política de Privacidade, Política de Reembolso, Devolução " +
      "e Cancelamento, Política de Produtos Proibidos, Política de Uso Aceitável – PUA, Política de Publicidade e " +
      "Mídia, Pagamentos, Taxas e outras políticas).",
    platform: "A Plataforma Mundpay compreende o site mundpay.com e seus subdomínios, as interfaces, os aplicativos e " +
      "quaisquer outros meios pelos quais a Mundpay disponibiliza os Serviços.",
  },
  entities: {
    title: "Empresa responsável (empresas do grupo Mundpay)",
    counterparty: "A depender da Transação e da jurisdição, a sua contraparte no Contrato será uma das empresas do grupo " +
      "Mundpay:",
    countries: {
      brazil: "Brasil",
      unitedStates: "EUA",
      estonia: "Estônia",
    },
    contactLabel: "Canais de contato (suporte e compliance):",
  },
  parties: {
    title: "1) Partes e escopo",
    scope: "Este Contrato rege a relação entre a Mundpay (“Mundpay” ou “nós”) e cada vendedor ou fornecedor que utiliza " +
      "os Serviços para comercializar produtos e serviços (“Vendedor”). Aplica-se ao uso do painel, das APIs, do " +
      "checkout e dos sistemas relacionados, incluindo o cadastro de ofertas, o processamento de pedidos, a " +
      "cobrança, os repasses, os reembolsos, as disputas e os chargebacks.",
  },
  operationalModel: {
    title: "2) Modelo operacional — Merchant of Record (MoR)",
    paragraphs: [
      "2.1 MoR e revenda. Nas transações processadas pelo checkout, a Mundpay atua como Merchant of Record (MoR). " +
        "Quando o pedido é concluído, a Mundpay compra o produto do Vendedor, revende-o ao comprador final e emite " +
        "a documentação fiscal aplicável.",
      "2.2 Responsabilidades do Vendedor. O Vendedor continua integralmente responsável pelo conteúdo, pela " +
        "qualidade, pela conformidade, pelo suporte e pela entrega dos produtos e serviços (físicos e digitais) que " +
        "fornece à Mundpay para revenda.",
      "2.3 Ausência de exclusividade. Este Contrato não estabelece exclusividade. O Vendedor pode atuar em outros " +
        "canais, e a Mundpay pode trabalhar com diversos Vendedores.",
    ],
  },
  definitions: {
    title: "3) Definições",
    items: [
      "Comprador/Cliente: pessoa que adquire um Produto pelo checkout da Mundpay.",
      "Vendedor: pessoa física legalmente capaz ou pessoa jurídica, incluindo produtor, coprodutor, " +
        "estabelecimento, comerciante e/ou afiliado, quando aplicável.",
      "Produto: bem físico (material) ou digital (download, licença ou chave, SaaS, acesso em nuvem ou por " +
        "streaming).",
      "Assinatura: fornecimento contínuo ou recorrente com cobrança periódica.",
      "Transação: compra concluída pelo checkout da Mundpay.",
      "Chargeback: contestação ou reembolso iniciado pelo emissor do cartão ou pela bandeira.",
      "Conta Mundpay: ambiente ou conta operacional do Vendedor para liquidação e relatórios.",
      "Atividades Restritas: aquelas descritas na Política de Produtos Proibidos e na PUA.",
      "Portal do Cliente: order.mundpay.com (gestão de pedidos, assinaturas e solicitações).",
    ],
  },
  registration: {
    title: "4) Cadastro, admissão, KYC/KYB e segurança",
    paragraphs: [
      "4.1 Elegibilidade. O Vendedor pode se cadastrar como pessoa física legalmente capaz ou como pessoa " +
        "jurídica, por meio de seu representante legal, com poderes e licenças para contratar e oferecer Produtos.",
      "4.2 Verificação (KYC/KYB). O Vendedor fornecerá documentos societários, identificação dos sócios e " +
        "beneficiários finais (UBOs), comprovante de endereço e informações sobre PEPs e sanções. A Mundpay pode " +
        "consultar bases de dados públicas e privadas e provedores de serviços de verificação.",
      "4.3 Análise e prazos. A análise do cadastro pode levar até 72 (setenta e duas) horas úteis após o envio " +
        "completo do cadastro. Esse prazo é estimado e pode variar conforme a complexidade.",
      "4.4 Atualização. O Vendedor deve manter seus dados, contas bancárias e documentos atualizados.",
      "4.5 Segurança e credenciais. O Código de Acesso (login, senha e autenticação em dois fatores) é pessoal e " +
        "intransferível. O Vendedor é responsável por protegê-lo.",
      "4.6 Prevenção de fraudes. Ao identificar riscos, a Mundpay pode empregar ferramentas antifraude, 3DS, " +
        "pré-autorização, análises automáticas ou manuais e bloqueios preventivos de pedidos ou contas.",
    ],
  },
  pep: {
    title: "4.7 PEP (Pessoa Exposta Politicamente) — Inelegibilidade absoluta",
    paragraphs: [
      "(a) Proibição. A Mundpay não aceita o cadastro, a ativação ou a manutenção de Vendedores que sejam Pessoas " +
        "Expostas Politicamente (PEPs). A mesma regra se aplica aos Vendedores cujos sócios, administradores, " +
        "procuradores, beneficiários finais (UBOs), representantes ou controladores sejam PEPs, familiares " +
        "imediatos de PEPs ou seus colaboradores próximos.",
      "(b) Definição. Para os fins deste Contrato, considera-se PEP qualquer pessoa física que exerça ou tenha " +
        "exercido, nos últimos 5 anos, cargo público de destaque no Brasil ou no exterior. Isso inclui, entre " +
        "outros, chefes de Estado, membros dos Poderes Executivo, Legislativo ou Judiciário em cargos de alto " +
        "nível, executivos de empresas estatais, oficiais militares de alta patente, dirigentes partidários " +
        "relevantes e membros de Tribunais de Contas e de agências reguladoras. A definição abrange também seus " +
        "familiares imediatos (cônjuge ou companheiro, pais, filhos e parentes) e seus colaboradores próximos.",
      "(c) Declaração e dever de informar. O Vendedor declara que não é PEP e que nenhum de seus beneficiários " +
        "finais (UBOs), administradores, procuradores, representantes ou controladores se enquadra como PEP ou " +
        "colaborador próximo. O Vendedor deve comunicar imediatamente à Mundpay qualquer mudança que resulte no " +
        "enquadramento como PEP.",
      "(d) Recusa, suspensão e encerramento. A identificação, a qualquer momento, de enquadramento como PEP (ou " +
        "de omissão ou informação inexata) autoriza a Mundpay, a seu exclusivo critério, a recusar a admissão, " +
        "suspender ou encerrar a conta, bloquear ou reter valores por prazo razoável para gestão de riscos e " +
        "conformidade regulatória, cancelar ou reembolsar transações futuras e rescindir este Contrato por motivo " +
        "justificado, sem indenização.",
      "(e) Medidas de conformidade. A Mundpay pode realizar verificações e revalidações periódicas em bases de " +
        "dados públicas e privadas, solicitar documentos adicionais (KYC/KYB) e comunicar atividades suspeitas às " +
        "autoridades competentes quando exigido por lei ou regulamento.",
      "(f) Descumprimento relevante e indenização. A violação desta cláusula constitui descumprimento relevante " +
        "do Contrato. O Vendedor deverá indenizar a Mundpay por perdas, custos, multas, despesas e honorários " +
        "advocatícios decorrentes da violação.",
      "(g) Prevalência. Em caso de conflito de interpretação, prevalecem a política da Mundpay de prevenção à " +
        "lavagem de dinheiro e ao financiamento do terrorismo (AML/CFT) e eventuais Anexos Regionais, preservada a " +
        "inelegibilidade de PEPs estabelecida nesta cláusula.",
    ],
  },
  editorialNote: "O texto disponível nesta página termina na seção 4.7. As seções 5 a 24 e o Anexo I ainda não estão " +
    "disponíveis.",
} satisfies SellerAgreementContent;
