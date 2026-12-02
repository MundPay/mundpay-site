export const multitryExamples = {
  "us": {
    "card": "Visa · US$ 297,00",
    "steps": [
      [
        "no",
        "do_not_honor"
      ],
      [
        "no",
        "issuer_unavailable"
      ],
      [
        "ok",
        "approved"
      ]
    ]
  },
  "mx": {
    "card": "Mastercard · MX$ 5.613,30",
    "steps": [
      [
        "no",
        "insufficient_funds_retry"
      ],
      [
        "ok",
        "approved"
      ],
      [
        "skip",
        ""
      ]
    ]
  },
  "pt": {
    "card": "Visa · € 273,24",
    "steps": [
      [
        "no",
        "authentication_required"
      ],
      [
        "ok",
        "approved · 3DS"
      ],
      [
        "skip",
        ""
      ]
    ]
  }
} as const;
