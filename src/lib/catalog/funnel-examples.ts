export const funnelExamples = {
  "perpetuo": {
    "nodes": [
      {
        "id": "traf",
        "label": "Tráfego",
        "detail": "Meta, Google, orgânico",
        "icon": "◎",
        "column": 0,
        "row": 0,
        "count": 18400,
        "sale": false
      },
      {
        "id": "lp",
        "label": "Página de vendas",
        "detail": "visitas",
        "icon": "▭",
        "column": 1,
        "row": 0,
        "count": 12480,
        "sale": false
      },
      {
        "id": "ck",
        "label": "Checkout",
        "detail": "iniciaram",
        "icon": "▣",
        "column": 2,
        "row": 0,
        "count": 2246,
        "sale": false
      },
      {
        "id": "ok",
        "label": "Pagamento aprovado",
        "detail": "US$ 297",
        "icon": "✓",
        "column": 3,
        "row": 0,
        "count": 1078,
        "price": 297,
        "sale": true
      },
      {
        "id": "up",
        "label": "Upsell 1 clique",
        "detail": "aceitaram · US$ 197",
        "icon": "↗",
        "column": 4,
        "row": -0.95,
        "count": 334,
        "price": 197,
        "sale": false
      },
      {
        "id": "dn",
        "label": "Downsell",
        "detail": "aceitaram · US$ 97",
        "icon": "↘",
        "column": 4,
        "row": 0.95,
        "count": 171,
        "price": 97,
        "sale": false
      },
      {
        "id": "ty",
        "label": "Obrigado + acesso",
        "detail": "área de membros",
        "icon": "★",
        "column": 5,
        "row": 0,
        "count": 1078,
        "sale": false
      }
    ],
    "edges": [
      [
        "traf",
        "lp",
        "68%"
      ],
      [
        "lp",
        "ck",
        "18%"
      ],
      [
        "ck",
        "ok",
        "48%"
      ],
      [
        "ok",
        "up",
        ""
      ],
      [
        "up",
        "ty",
        "31% sim"
      ],
      [
        "up",
        "dn",
        "69% não"
      ],
      [
        "dn",
        "ty",
        "23% sim"
      ]
    ],
    "bars": [
      [
        "Tráfego",
        18400
      ],
      [
        "Página de vendas",
        12480
      ],
      [
        "Checkout",
        2246
      ],
      [
        "Pagamento aprovado",
        1078
      ]
    ],
    "insight": [
      "O maior vazamento está entre a página e o checkout: ",
      "82% sai sem clicar em comprar.",
      " É ali que a página merece o primeiro ajuste. Depois da compra, upsell e downsell somam ",
      "US$ 82 mil",
      " sem um clique a mais em anúncio."
    ]
  },
  "global": {
    "nodes": [
      {
        "id": "traf",
        "label": "Tráfego",
        "detail": "3 países",
        "icon": "◎",
        "column": 0,
        "row": 0,
        "count": 22000,
        "sale": false
      },
      {
        "id": "lp",
        "label": "Página de vendas",
        "detail": "detecta o país",
        "icon": "▭",
        "column": 1,
        "row": 0,
        "count": 15400,
        "sale": false
      },
      {
        "id": "br",
        "label": "Checkout PT-BR",
        "detail": "R$ · Pix, cartão",
        "flag": "br",
        "column": 2,
        "row": -1.05,
        "count": 1510,
        "sale": false
      },
      {
        "id": "mx",
        "label": "Checkout ES",
        "detail": "MX$ · OXXO, SPEI",
        "flag": "mx",
        "column": 2,
        "row": 0,
        "count": 1180,
        "sale": false
      },
      {
        "id": "us",
        "label": "Checkout EN",
        "detail": "US$ · Apple Pay",
        "flag": "us",
        "column": 2,
        "row": 1.05,
        "count": 930,
        "sale": false
      },
      {
        "id": "ok",
        "label": "Pagamento aprovado",
        "detail": "US$ 297",
        "icon": "✓",
        "column": 3,
        "row": 0,
        "count": 1652,
        "price": 297,
        "sale": true
      },
      {
        "id": "up",
        "label": "Upsell 1 clique",
        "detail": "aceitaram · US$ 197",
        "icon": "↗",
        "column": 4,
        "row": 0,
        "count": 512,
        "price": 197,
        "sale": false
      },
      {
        "id": "ty",
        "label": "Obrigado + acesso",
        "detail": "na língua dele",
        "icon": "★",
        "column": 5,
        "row": 0,
        "count": 1652,
        "sale": false
      }
    ],
    "edges": [
      [
        "traf",
        "lp",
        "70%"
      ],
      [
        "lp",
        "br",
        "9,8%"
      ],
      [
        "lp",
        "mx",
        "7,7%"
      ],
      [
        "lp",
        "us",
        "6%"
      ],
      [
        "br",
        "ok",
        "46%"
      ],
      [
        "mx",
        "ok",
        "46%"
      ],
      [
        "us",
        "ok",
        "44%"
      ],
      [
        "ok",
        "up",
        "31%"
      ],
      [
        "up",
        "ty",
        ""
      ]
    ],
    "bars": [
      [
        "Tráfego",
        22000
      ],
      [
        "Página de vendas",
        15400
      ],
      [
        "Checkout (3 idiomas)",
        3620
      ],
      [
        "Pagamento aprovado",
        1652
      ]
    ],
    "insight": [
      "Quem cai no checkout na própria língua converte parecido nos três países: ",
      "46%, 46% e 44%.",
      " A página detecta o país e manda cada visitante para a versão certa, com moeda e método local."
    ]
  },
  "lancamento": {
    "nodes": [
      {
        "id": "traf",
        "label": "Anúncios de captação",
        "detail": "Meta e YouTube",
        "icon": "◎",
        "column": 0,
        "row": 0,
        "count": 42000,
        "sale": false
      },
      {
        "id": "cap",
        "label": "Página de captação",
        "detail": "leads",
        "icon": "✉",
        "column": 1,
        "row": 0,
        "count": 15960,
        "sale": false
      },
      {
        "id": "aula",
        "label": "Aulas ao vivo",
        "detail": "assistiram",
        "icon": "▶",
        "column": 2,
        "row": 0,
        "count": 9100,
        "sale": false
      },
      {
        "id": "lp",
        "label": "Carta de vendas",
        "detail": "abertura do carrinho",
        "icon": "▭",
        "column": 3,
        "row": 0,
        "count": 3640,
        "sale": false
      },
      {
        "id": "ck",
        "label": "Checkout",
        "detail": "iniciaram",
        "icon": "▣",
        "column": 4,
        "row": 0,
        "count": 1456,
        "sale": false
      },
      {
        "id": "ok",
        "label": "Pagamento aprovado",
        "detail": "US$ 497",
        "icon": "✓",
        "column": 5,
        "row": 0,
        "count": 1121,
        "price": 497,
        "sale": true
      }
    ],
    "edges": [
      [
        "traf",
        "cap",
        "38%"
      ],
      [
        "cap",
        "aula",
        "57%"
      ],
      [
        "aula",
        "lp",
        "40%"
      ],
      [
        "lp",
        "ck",
        "40%"
      ],
      [
        "ck",
        "ok",
        "77%"
      ]
    ],
    "bars": [
      [
        "Anúncios de captação",
        42000
      ],
      [
        "Leads",
        15960
      ],
      [
        "Aulas ao vivo",
        9100
      ],
      [
        "Carta de vendas",
        3640
      ],
      [
        "Checkout",
        1456
      ],
      [
        "Pagamento aprovado",
        1121
      ]
    ],
    "insight": [
      "Das 15.960 inscrições, ",
      "57% chegam às aulas.",
      " Cada ponto a mais nessa etapa vale mais do que baixar o custo por lead, porque quem assiste é quem abre o carrinho."
    ]
  },
  "ht": {
    "nodes": [
      {
        "id": "traf",
        "label": "Tráfego",
        "detail": "Meta, YouTube",
        "icon": "◎",
        "column": 0,
        "row": 0,
        "count": 9800,
        "sale": false
      },
      {
        "id": "lp",
        "label": "Página + vídeo",
        "detail": "visitas",
        "icon": "▶",
        "column": 1,
        "row": 0,
        "count": 6860,
        "sale": false
      },
      {
        "id": "ap",
        "label": "Aplicação",
        "detail": "formulários",
        "icon": "✎",
        "column": 2,
        "row": 0,
        "count": 588,
        "sale": false
      },
      {
        "id": "call",
        "label": "Call de venda",
        "detail": "realizadas",
        "icon": "☏",
        "column": 3,
        "row": 0,
        "count": 352,
        "sale": false
      },
      {
        "id": "ck",
        "label": "Link de pagamento",
        "detail": "enviados",
        "icon": "▣",
        "column": 4,
        "row": 0,
        "count": 106,
        "sale": false
      },
      {
        "id": "ok",
        "label": "Pagamento aprovado",
        "detail": "US$ 2.497",
        "icon": "✓",
        "column": 5,
        "row": 0,
        "count": 98,
        "price": 2497,
        "sale": true
      }
    ],
    "edges": [
      [
        "traf",
        "lp",
        "70%"
      ],
      [
        "lp",
        "ap",
        "8,6%"
      ],
      [
        "ap",
        "call",
        "60%"
      ],
      [
        "call",
        "ck",
        "30%"
      ],
      [
        "ck",
        "ok",
        "92%"
      ]
    ],
    "bars": [
      [
        "Tráfego",
        9800
      ],
      [
        "Página + vídeo",
        6860
      ],
      [
        "Aplicação",
        588
      ],
      [
        "Call de venda",
        352
      ],
      [
        "Link de pagamento",
        106
      ],
      [
        "Pagamento aprovado",
        98
      ]
    ],
    "insight": [
      "Em high ticket a venda acontece na call. O painel mostra quantas aplicações viram conversa e quantas conversas viram pagamento: ",
      "92% dos links enviados são pagos",
      ", com aprovação de 97%."
    ]
  }
} as const;
