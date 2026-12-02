export const aiExamples = {
  "oferta": {
    "title": "Lançar oferta global",
    "prompt": "Crie minha Mentoria High Ticket por US$ 997, vendendo nos EUA, México e Portugal. Inclua o Workbook de Precificação como order bump de US$ 47.",
    "intro": "Vou criar o produto, abrir o checkout nos três mercados e conectar o order bump.",
    "tools": [
      {
        "name": "create_product",
        "request": "› Mentoria High Ticket · US$ 997,00",
        "event": [
          "＋",
          "Produto criado",
          "Mentoria High Ticket · US$ 997,00"
        ]
      },
      {
        "name": "create_checkout",
        "request": "› idiomas: EN, ES, PT-PT\n› moedas: USD, MXN, EUR\n› métodos: cartão, Apple Pay, OXXO, SPEI, SEPA",
        "event": [
          "◎",
          "Checkout publicado",
          "3 idiomas · 3 moedas · métodos locais"
        ]
      },
      {
        "name": "add_order_bump",
        "request": "› Workbook de Precificação · + US$ 47,00",
        "event": [
          "↗",
          "Order bump ativo",
          "Workbook de Precificação · + US$ 47,00"
        ]
      }
    ],
    "result": "Pronto. A mentoria já vende nos três mercados, cada um na moeda e no método de pagamento que o comprador conhece."
  },
  "vendas": {
    "title": "Vendas por país",
    "prompt": "Quais países mais compraram minha mentoria nos últimos 30 dias? E onde estou perdendo mais venda no pagamento?",
    "intro": "Vou puxar as vendas por país e cruzar com as recusas do mesmo período.",
    "tools": [
      {
        "name": "get_sales",
        "request": "› período: últimos 30 dias\n› agrupar por: país",
        "event": [
          "▤",
          "Relatório gerado",
          "Vendas por país · últimos 30 dias"
        ]
      },
      {
        "name": "get_declined_payments",
        "request": "› período: últimos 30 dias\n› detalhar: motivo e país",
        "event": [
          "!",
          "Recusas analisadas",
          "Maior taxa: México · cartão"
        ]
      }
    ],
    "result": "Os Estados Unidos lideram. O México tem a maior taxa de recusa, e quase toda ela vem do cartão."
  },
  "local": {
    "title": "Método local no México",
    "prompt": "Quero. No checkout do México, mostre OXXO e SPEI antes do cartão.",
    "intro": "Vou mudar a ordem dos métodos só no checkout do México. Os outros países continuam como estão.",
    "tools": [
      {
        "name": "update_checkout",
        "request": "› checkout: mentoria · México\n› ordem: OXXO, SPEI, cartão, Apple Pay",
        "event": [
          "◎",
          "Checkout atualizado",
          "México · OXXO e SPEI primeiro"
        ]
      }
    ],
    "result": "Pronto. Quem abre o checkout no México agora vê OXXO e SPEI antes do cartão. Acompanho a aprovação do país nos próximos dias."
  }
} as const;
