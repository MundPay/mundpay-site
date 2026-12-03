export const riskExamples = [
  {
    "f": "us",
    "n": "Olivia Carter",
    "meta": "Nova York · Visa · iPhone",
    "amt": "US$ 497",
    "score": 8,
    "dec": "ok",
    "t": "Aprovada",
    "tot": "A",
    "sig": [
      [
        "ok",
        "País do cartão igual ao do acesso"
      ],
      [
        "ok",
        "Aparelho já usado em compras aprovadas"
      ],
      [
        "ok",
        "1 tentativa"
      ],
      [
        "ok",
        "E-mail com histórico"
      ]
    ]
  },
  {
    "f": "de",
    "n": "Jonas Weber",
    "meta": "Berlim · Mastercard · notebook novo",
    "amt": "€ 459",
    "score": 46,
    "dec": "auth",
    "t": "Confirmação do banco pedida · aprovada",
    "tot": "C",
    "sig": [
      [
        "ok",
        "País do cartão igual ao do acesso"
      ],
      [
        "warn",
        "Aparelho nunca visto"
      ],
      [
        "ok",
        "1 tentativa"
      ],
      [
        "warn",
        "Valor acima do habitual do cartão"
      ]
    ]
  },
  {
    "f": "xx",
    "n": "Comprador sem histórico",
    "meta": "Acesso anonimizado · 6 cartões diferentes",
    "amt": "US$ 497",
    "score": 94,
    "dec": "block",
    "t": "Golpe barrado antes do banco",
    "tot": "B",
    "sig": [
      [
        "bad",
        "País do cartão diferente do acesso"
      ],
      [
        "bad",
        "14 tentativas em 3 minutos"
      ],
      [
        "bad",
        "Cartões em sequência"
      ],
      [
        "warn",
        "E-mail criado hoje"
      ]
    ]
  },
  {
    "f": "mx",
    "n": "Sofía Hernández",
    "meta": "Cidade do México · Visa · Android",
    "amt": "MX$ 9.390",
    "score": 12,
    "dec": "retry",
    "t": "Recusa pontual · Smart Multitry aprovou",
    "tot": "M",
    "sig": [
      [
        "ok",
        "País do cartão igual ao do acesso"
      ],
      [
        "ok",
        "Aparelho conhecido"
      ],
      [
        "ok",
        "1 tentativa"
      ],
      [
        "warn",
        "Banco recusou: instabilidade do emissor"
      ]
    ]
  }
] as const;
