import type { Market, PaymentMethod } from "./types";

export const regions: Record<string, string> = {
  "la": "América Latina",
  "na": "América do Norte",
  "eu": "Europa",
  "as": "Ásia, Oceania e Oriente Médio",
  "af": "África"
};

export const exampleExchangeRates: Record<string, number> = {
  "USD": 1,
  "BRL": 5.35,
  "MXN": 18.9,
  "ARS": 1150,
  "COP": 4050,
  "CLP": 945,
  "PEN": 3.75,
  "UYU": 40,
  "CAD": 1.37,
  "EUR": 0.92,
  "PLN": 3.95,
  "GBP": 0.78,
  "SEK": 10.6,
  "NOK": 10.8,
  "DKK": 6.85,
  "CHF": 0.88,
  "CNY": 7.2,
  "HKD": 7.8,
  "INR": 84,
  "JPY": 147,
  "KRW": 1370,
  "SGD": 1.33,
  "MYR": 4.4,
  "IDR": 16000,
  "PHP": 57,
  "THB": 35,
  "VND": 25000,
  "TWD": 32,
  "AUD": 1.52,
  "NZD": 1.66,
  "AED": 3.67,
  "SAR": 3.75,
  "ZAR": 18,
  "NGN": 1550,
  "KES": 129,
  "EGP": 49,
  "GHS": 15,
  "XAF": 600,
  "XOF": 600,
  "UGX": 3700,
  "RWF": 1350
};

export const markets: Market[] = [
  {
    "slug": "brasil",
    "region": "la",
    "name": "Brasil",
    "article": "o",
    "currency": "BRL",
    "flag": "br",
    "codes": [
      "BR"
    ],
    "language": "pt-BR",
    "methods": [
      "Pix",
      "PicPay",
      "Boleto"
    ],
    "description": "No Brasil, o Pix virou o jeito padrão de pagar online, e o cartão parcelado ainda decide a compra de ticket alto."
  },
  {
    "slug": "mexico",
    "region": "la",
    "name": "México",
    "article": "o",
    "currency": "MXN",
    "flag": "mx",
    "codes": [
      "MX"
    ],
    "language": "es",
    "methods": [
      "OXXO",
      "SPEI",
      "CoDi",
      "Mercado Pago"
    ],
    "description": "No México, boa parte dos compradores paga em dinheiro no OXXO ou por transferência SPEI. Muita gente nem usa cartão online."
  },
  {
    "slug": "argentina",
    "region": "la",
    "name": "Argentina",
    "article": "a",
    "currency": "ARS",
    "flag": "ar",
    "codes": [
      "AR"
    ],
    "language": "es",
    "methods": [
      "Rapipago",
      "Pago Fácil",
      "QR interoperável",
      "Transferência bancária"
    ],
    "description": "Na Argentina, pagamento em dinheiro nas redes Rapipago e Pago Fácil e o QR que qualquer carteira lê convivem com o cartão."
  },
  {
    "slug": "colombia",
    "region": "la",
    "name": "Colômbia",
    "article": "a",
    "currency": "COP",
    "flag": "co",
    "codes": [
      "CO"
    ],
    "language": "es",
    "methods": [
      "PSE",
      "Efecty",
      "Nequi"
    ],
    "description": "Na Colômbia, o PSE debita direto da conta, o Nequi domina o celular e o Efecty atende quem paga em dinheiro."
  },
  {
    "slug": "chile",
    "region": "la",
    "name": "Chile",
    "article": "o",
    "currency": "CLP",
    "flag": "cl",
    "codes": [
      "CL"
    ],
    "language": "es",
    "methods": [
      "Khipu",
      "Fintoc",
      "Servipag",
      "MACH"
    ],
    "description": "No Chile, a transferência bancária simplificada de Khipu e Fintoc disputa espaço com o cartão e a conta digital MACH."
  },
  {
    "slug": "peru",
    "region": "la",
    "name": "Peru",
    "article": "o",
    "currency": "PEN",
    "flag": "pe",
    "codes": [
      "PE"
    ],
    "language": "es",
    "methods": [
      "PagoEfectivo",
      "Yape",
      "Plin"
    ],
    "description": "No Peru, Yape e Plin viraram o jeito de pagar pelo celular, e o PagoEfectivo atende quem prefere código e dinheiro."
  },
  {
    "slug": "uruguai",
    "region": "la",
    "name": "Uruguai",
    "article": "o",
    "currency": "UYU",
    "flag": "uy",
    "codes": [
      "UY"
    ],
    "language": "es",
    "methods": [
      "Abitab",
      "Redpagos",
      "Transferência bancária"
    ],
    "description": "No Uruguai, as redes Abitab e Redpagos recebem pagamento em dinheiro em todo o país."
  },
  {
    "slug": "equador",
    "region": "la",
    "name": "Equador",
    "article": "o",
    "currency": "USD",
    "flag": "ec",
    "codes": [
      "EC"
    ],
    "language": "es",
    "methods": [
      "Banco Pichincha",
      "Banco Guayaquil",
      "Mi Vecino",
      "Red Activa"
    ],
    "description": "O Equador usa o dólar americano, e o pagamento direto pelos grandes bancos e pelas redes de bairro é comum."
  },
  {
    "slug": "estados-unidos",
    "region": "na",
    "name": "Estados Unidos",
    "article": "os",
    "currency": "USD",
    "flag": "us",
    "codes": [
      "US"
    ],
    "language": "en",
    "methods": [
      "ACH Direct Debit",
      "Cash App Pay",
      "Venmo",
      "Klarna"
    ],
    "description": "Nos Estados Unidos o cartão é o padrão, com Apple Pay, Cash App e Venmo como atalhos e o parcelamento pelo Klarna."
  },
  {
    "slug": "canada",
    "region": "na",
    "name": "Canadá",
    "article": "o",
    "currency": "CAD",
    "flag": "ca",
    "codes": [
      "CA"
    ],
    "language": "en",
    "methods": [
      "Débito pré-autorizado (PAD)"
    ],
    "description": "No Canadá, o cartão lidera e o débito pré-autorizado em conta é o caminho natural da assinatura."
  },
  {
    "slug": "portugal",
    "region": "eu",
    "name": "Portugal",
    "article": "",
    "currency": "EUR",
    "flag": "pt",
    "codes": [
      "PT"
    ],
    "language": "pt-PT",
    "methods": [
      "Multibanco",
      "MB WAY"
    ],
    "description": "Em Portugal, o MB WAY pelo telemóvel e a referência Multibanco são tão comuns quanto o cartão."
  },
  {
    "slug": "espanha",
    "region": "eu",
    "name": "Espanha",
    "article": "a",
    "currency": "EUR",
    "flag": "es",
    "codes": [
      "ES"
    ],
    "language": "es",
    "methods": [
      "Bizum"
    ],
    "description": "Na Espanha, o Bizum está dentro do app de praticamente todo banco e resolve a compra em segundos."
  },
  {
    "slug": "paises-baixos",
    "region": "eu",
    "name": "Países Baixos",
    "article": "os",
    "currency": "EUR",
    "flag": "nl",
    "codes": [
      "NL"
    ],
    "language": "en",
    "methods": [
      "iDEAL"
    ],
    "description": "Nos Países Baixos, o iDEAL é o método online mais usado: o comprador paga direto no app do banco."
  },
  {
    "slug": "belgica",
    "region": "eu",
    "name": "Bélgica",
    "article": "a",
    "currency": "EUR",
    "flag": "be",
    "codes": [
      "BE"
    ],
    "language": "fr",
    "methods": [
      "Bancontact"
    ],
    "description": "Na Bélgica, o Bancontact é o jeito de pagar do dia a dia, no cartão ou pelo app."
  },
  {
    "slug": "alemanha",
    "region": "eu",
    "name": "Alemanha",
    "article": "a",
    "currency": "EUR",
    "flag": "de",
    "codes": [
      "DE"
    ],
    "language": "de",
    "methods": [
      "Trustly",
      "Pay upon Invoice"
    ],
    "description": "Na Alemanha, muita gente evita cartão de crédito: paga direto do banco ou compra com fatura para pagar depois."
  },
  {
    "slug": "franca",
    "region": "eu",
    "name": "França",
    "article": "a",
    "currency": "EUR",
    "flag": "fr",
    "codes": [
      "FR"
    ],
    "language": "fr",
    "methods": [
      "Alma"
    ],
    "description": "Na França, o cartão Cartes Bancaires lidera e o parcelamento em 3 ou 4 vezes pelo Alma ajuda o ticket alto."
  },
  {
    "slug": "italia",
    "region": "eu",
    "name": "Itália",
    "article": "a",
    "currency": "EUR",
    "flag": "it",
    "codes": [
      "IT"
    ],
    "language": "it",
    "methods": [
      "MyBank",
      "Satispay"
    ],
    "description": "Na Itália, o Satispay pelo celular e o MyBank pelo banco completam o cartão."
  },
  {
    "slug": "austria",
    "region": "eu",
    "name": "Áustria",
    "article": "a",
    "currency": "EUR",
    "flag": "at",
    "codes": [
      "AT"
    ],
    "language": "de",
    "methods": [
      "EPS"
    ],
    "description": "Na Áustria, o EPS leva o comprador direto ao internet banking do banco dele."
  },
  {
    "slug": "polonia",
    "region": "eu",
    "name": "Polônia",
    "article": "a",
    "currency": "PLN",
    "flag": "pl",
    "codes": [
      "PL"
    ],
    "language": "en",
    "methods": [
      "BLIK",
      "Przelewy24"
    ],
    "description": "Na Polônia, o BLIK é o método mais usado online: um código de 6 dígitos gerado no app do banco."
  },
  {
    "slug": "reino-unido",
    "region": "eu",
    "name": "Reino Unido",
    "article": "o",
    "currency": "GBP",
    "flag": "gb",
    "codes": [
      "GB"
    ],
    "language": "en",
    "methods": [
      "Bacs Direct Debit",
      "Pay by Bank"
    ],
    "description": "No Reino Unido, o cartão lidera, o Pay by Bank cresce e o Direct Debit sustenta as assinaturas."
  },
  {
    "slug": "suecia",
    "region": "eu",
    "name": "Suécia",
    "article": "a",
    "currency": "SEK",
    "flag": "se",
    "codes": [
      "SE"
    ],
    "language": "en",
    "methods": [
      "Swish"
    ],
    "description": "Na Suécia, o Swish está no celular de quase todo mundo e virou sinônimo de pagar."
  },
  {
    "slug": "noruega",
    "region": "eu",
    "name": "Noruega",
    "article": "a",
    "currency": "NOK",
    "flag": "no",
    "codes": [
      "NO"
    ],
    "language": "en",
    "methods": [
      "Vipps"
    ],
    "description": "Na Noruega, o Vipps é o app de pagamento que todo mundo usa."
  },
  {
    "slug": "dinamarca",
    "region": "eu",
    "name": "Dinamarca",
    "article": "a",
    "currency": "DKK",
    "flag": "dk",
    "codes": [
      "DK"
    ],
    "language": "en",
    "methods": [
      "MobilePay"
    ],
    "description": "Na Dinamarca, o MobilePay é o jeito padrão de pagar pelo celular."
  },
  {
    "slug": "finlandia",
    "region": "eu",
    "name": "Finlândia",
    "article": "a",
    "currency": "EUR",
    "flag": "fi",
    "codes": [
      "FI"
    ],
    "language": "en",
    "methods": [
      "MobilePay"
    ],
    "description": "Na Finlândia, o MobilePay divide com o cartão as compras online."
  },
  {
    "slug": "suica",
    "region": "eu",
    "name": "Suíça",
    "article": "a",
    "currency": "CHF",
    "flag": "ch",
    "codes": [
      "CH"
    ],
    "language": "de",
    "methods": [
      "TWINT"
    ],
    "description": "Na Suíça, o TWINT é o app de pagamento mais usado, ligado à conta bancária."
  },
  {
    "slug": "paises-balticos",
    "region": "eu",
    "name": "Países Bálticos",
    "article": "os",
    "currency": "EUR",
    "flag": "ee",
    "codes": [
      "EE",
      "LV",
      "LT"
    ],
    "language": "en",
    "methods": [
      "Transferência bancária",
      "Paysera"
    ],
    "description": "Na Estônia, na Letônia e na Lituânia, o pagamento direto pelo banco é o hábito e a Paysera completa o leque."
  },
  {
    "slug": "zona-sepa",
    "region": "eu",
    "name": "Zona SEPA",
    "article": "a",
    "currency": "EUR",
    "flag": "eu",
    "codes": [
      "EU"
    ],
    "language": "en",
    "methods": [
      "SEPA Direct Debit"
    ],
    "description": "Nos 36 países da zona SEPA, o débito direto em euro cobra de qualquer conta bancária da região."
  },
  {
    "slug": "china",
    "region": "as",
    "name": "China",
    "article": "a",
    "currency": "CNY",
    "flag": "cn",
    "codes": [
      "CN"
    ],
    "language": "zh",
    "methods": [
      "Alipay",
      "WeChat Pay"
    ],
    "description": "Na China, quase tudo se paga com Alipay ou WeChat Pay. O cartão internacional é exceção."
  },
  {
    "slug": "hong-kong",
    "region": "as",
    "name": "Hong Kong",
    "article": "",
    "currency": "HKD",
    "flag": "hk",
    "codes": [
      "HK"
    ],
    "language": "zh",
    "methods": [
      "AlipayHK",
      "FPS"
    ],
    "description": "Em Hong Kong, a carteira AlipayHK e a transferência instantânea FPS andam junto com o cartão."
  },
  {
    "slug": "india",
    "region": "as",
    "name": "Índia",
    "article": "a",
    "currency": "INR",
    "flag": "in",
    "codes": [
      "IN"
    ],
    "language": "en",
    "methods": [
      "UPI",
      "NetBanking",
      "RuPay"
    ],
    "description": "Na Índia, o UPI domina: o comprador paga do app do banco em segundos, com um QR ou um ID."
  },
  {
    "slug": "japao",
    "region": "as",
    "name": "Japão",
    "article": "o",
    "currency": "JPY",
    "flag": "jp",
    "codes": [
      "JP"
    ],
    "language": "ja",
    "methods": [
      "Konbini",
      "Pay-easy"
    ],
    "description": "No Japão, pagar em dinheiro na loja de conveniência (konbini) ainda é comum na compra online."
  },
  {
    "slug": "coreia-do-sul",
    "region": "as",
    "name": "Coreia do Sul",
    "article": "a",
    "currency": "KRW",
    "flag": "kr",
    "codes": [
      "KR"
    ],
    "language": "ko",
    "methods": [
      "Kakao Pay",
      "Naver Pay",
      "Toss Pay",
      "Cartões coreanos"
    ],
    "description": "Na Coreia do Sul, as carteiras Kakao Pay, Naver Pay e Toss Pay e os cartões locais dividem a compra online."
  },
  {
    "slug": "singapura",
    "region": "as",
    "name": "Singapura",
    "article": "",
    "currency": "SGD",
    "flag": "sg",
    "codes": [
      "SG"
    ],
    "language": "en",
    "methods": [
      "PayNow",
      "GrabPay"
    ],
    "description": "Em Singapura, o PayNow por QR e a carteira GrabPay completam o cartão."
  },
  {
    "slug": "malasia",
    "region": "as",
    "name": "Malásia",
    "article": "a",
    "currency": "MYR",
    "flag": "my",
    "codes": [
      "MY"
    ],
    "language": "en",
    "methods": [
      "FPX",
      "DuitNow",
      "Touch ’n Go",
      "Boost"
    ],
    "description": "Na Malásia, o FPX pelo banco e as carteiras Touch ’n Go e Boost são o dia a dia."
  },
  {
    "slug": "indonesia",
    "region": "as",
    "name": "Indonésia",
    "article": "a",
    "currency": "IDR",
    "flag": "id",
    "codes": [
      "ID"
    ],
    "language": "en",
    "methods": [
      "DANA",
      "OVO",
      "GoPay",
      "DOKU Wallet"
    ],
    "description": "Na Indonésia, as carteiras DANA, OVO e GoPay atendem um público que em boa parte não tem cartão."
  },
  {
    "slug": "filipinas",
    "region": "as",
    "name": "Filipinas",
    "article": "as",
    "currency": "PHP",
    "flag": "ph",
    "codes": [
      "PH"
    ],
    "language": "en",
    "methods": [
      "GCash",
      "Dragonpay"
    ],
    "description": "Nas Filipinas, o GCash está no celular da maioria dos compradores."
  },
  {
    "slug": "tailandia",
    "region": "as",
    "name": "Tailândia",
    "article": "a",
    "currency": "THB",
    "flag": "th",
    "codes": [
      "TH"
    ],
    "language": "en",
    "methods": [
      "PromptPay",
      "TrueMoney"
    ],
    "description": "Na Tailândia, o PromptPay por QR e a carteira TrueMoney são o padrão."
  },
  {
    "slug": "vietna",
    "region": "as",
    "name": "Vietnã",
    "article": "o",
    "currency": "VND",
    "flag": "vn",
    "codes": [
      "VN"
    ],
    "language": "en",
    "methods": [
      "ShopeePay"
    ],
    "description": "No Vietnã, as carteiras digitais como a ShopeePay crescem mais rápido que o cartão."
  },
  {
    "slug": "taiwan",
    "region": "as",
    "name": "Taiwan",
    "article": "",
    "currency": "TWD",
    "flag": "tw",
    "codes": [
      "TW"
    ],
    "language": "zh",
    "methods": [
      "JKOPay",
      "E.SUN"
    ],
    "description": "Em Taiwan, a carteira JKOPay e o pagamento pelo banco completam o cartão."
  },
  {
    "slug": "australia",
    "region": "as",
    "name": "Austrália",
    "article": "a",
    "currency": "AUD",
    "flag": "au",
    "codes": [
      "AU"
    ],
    "language": "en",
    "methods": [
      "BECS Direct Debit",
      "Afterpay"
    ],
    "description": "Na Austrália, o Afterpay popularizou o compre agora e pague depois, e o débito BECS sustenta assinaturas."
  },
  {
    "slug": "nova-zelandia",
    "region": "as",
    "name": "Nova Zelândia",
    "article": "a",
    "currency": "NZD",
    "flag": "nz",
    "codes": [
      "NZ"
    ],
    "language": "en",
    "methods": [
      "Afterpay"
    ],
    "description": "Na Nova Zelândia, o cartão lidera e o Afterpay ajuda no ticket mais alto."
  },
  {
    "slug": "emirados-arabes-unidos",
    "region": "as",
    "name": "Emirados Árabes Unidos",
    "article": "os",
    "currency": "AED",
    "flag": "ae",
    "codes": [
      "AE"
    ],
    "language": "ar",
    "methods": [
      "Tabby"
    ],
    "description": "Nos Emirados, o Tabby em 4 parcelas é um dos métodos que mais crescem, ao lado do cartão e do Apple Pay."
  },
  {
    "slug": "arabia-saudita",
    "region": "as",
    "name": "Arábia Saudita",
    "article": "a",
    "currency": "SAR",
    "flag": "sa",
    "codes": [
      "SA"
    ],
    "language": "ar",
    "methods": [
      "Tabby"
    ],
    "description": "Na Arábia Saudita, o Tabby parcela a compra em 4 vezes sem juros."
  },
  {
    "slug": "africa-do-sul",
    "region": "af",
    "name": "África do Sul",
    "article": "a",
    "currency": "ZAR",
    "flag": "za",
    "codes": [
      "ZA"
    ],
    "language": "en",
    "methods": [
      "Ozow",
      "Capitec Pay",
      "Payflex",
      "Mobicred"
    ],
    "description": "Na África do Sul, o pagamento instantâneo pelo banco com Ozow e Capitec Pay compete com o cartão."
  },
  {
    "slug": "nigeria",
    "region": "af",
    "name": "Nigéria",
    "article": "a",
    "currency": "NGN",
    "flag": "ng",
    "codes": [
      "NG"
    ],
    "language": "en",
    "methods": [
      "OPay",
      "Paga",
      "Transferência bancária",
      "Verve"
    ],
    "description": "Na Nigéria, transferência bancária e carteiras como OPay são tão comuns quanto o cartão Verve."
  },
  {
    "slug": "quenia",
    "region": "af",
    "name": "Quênia",
    "article": "o",
    "currency": "KES",
    "flag": "ke",
    "codes": [
      "KE"
    ],
    "language": "en",
    "methods": [
      "M-Pesa",
      "Airtel Money"
    ],
    "description": "No Quênia, o M-Pesa é como a maioria paga: dinheiro móvel, direto no celular."
  },
  {
    "slug": "egito",
    "region": "af",
    "name": "Egito",
    "article": "o",
    "currency": "EGP",
    "flag": "eg",
    "codes": [
      "EG"
    ],
    "language": "ar",
    "methods": [
      "Fawry",
      "Meeza",
      "ValU"
    ],
    "description": "No Egito, o Fawry recebe em dinheiro e online, e o ValU parcela a compra."
  },
  {
    "slug": "gana",
    "region": "af",
    "name": "Gana",
    "article": "",
    "currency": "GHS",
    "flag": "gh",
    "codes": [
      "GH"
    ],
    "language": "en",
    "methods": [
      "MTN Mobile Money"
    ],
    "description": "Em Gana, o MTN Mobile Money é o principal jeito de pagar."
  },
  {
    "slug": "camaroes",
    "region": "af",
    "name": "Camarões",
    "article": "",
    "currency": "XAF",
    "flag": "cm",
    "codes": [
      "CM"
    ],
    "language": "fr",
    "methods": [
      "Orange Money",
      "MTN Mobile Money"
    ],
    "description": "Em Camarões, Orange Money e MTN Mobile Money dividem os pagamentos pelo celular."
  },
  {
    "slug": "costa-do-marfim",
    "region": "af",
    "name": "Costa do Marfim",
    "article": "a",
    "currency": "XOF",
    "flag": "ci",
    "codes": [
      "CI"
    ],
    "language": "fr",
    "methods": [
      "Orange Money",
      "MTN Mobile Money",
      "Moov"
    ],
    "description": "Na Costa do Marfim, o dinheiro móvel da Orange, da MTN e da Moov é o padrão."
  },
  {
    "slug": "senegal",
    "region": "af",
    "name": "Senegal",
    "article": "o",
    "currency": "XOF",
    "flag": "sn",
    "codes": [
      "SN"
    ],
    "language": "fr",
    "methods": [
      "Orange Money",
      "Wave"
    ],
    "description": "No Senegal, o Wave e o Orange Money dominam o pagamento pelo celular."
  },
  {
    "slug": "uganda",
    "region": "af",
    "name": "Uganda",
    "article": "",
    "currency": "UGX",
    "flag": "ug",
    "codes": [
      "UG"
    ],
    "language": "en",
    "methods": [
      "Airtel Money",
      "MTN Mobile Money"
    ],
    "description": "Em Uganda, Airtel Money e MTN Mobile Money são o jeito de pagar da maioria."
  },
  {
    "slug": "ruanda",
    "region": "af",
    "name": "Ruanda",
    "article": "",
    "currency": "RWF",
    "flag": "rw",
    "codes": [
      "RW"
    ],
    "language": "en",
    "methods": [
      "MTN Mobile Money",
      "Airtel Money",
      "SPENN"
    ],
    "description": "Em Ruanda, o dinheiro móvel da MTN e da Airtel e a carteira SPENN atendem quase todo mundo."
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    "slug": "pix",
    "name": "Pix",
    "type": "instantaneo",
    "description": "O pagamento instantâneo do Banco Central do Brasil, por QR Code ou copia e cola, 24 horas por dia.",
    "logo": "pix",
    "initials": "PIX",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "brasil"
    ]
  },
  {
    "slug": "picpay",
    "name": "PicPay",
    "type": "carteira",
    "description": "Carteira digital brasileira: o comprador paga com o saldo ou o cartão salvo no app.",
    "logo": "picpay",
    "initials": "PICPA",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "brasil"
    ]
  },
  {
    "slug": "boleto",
    "name": "Boleto",
    "type": "dinheiro",
    "description": "O boleto bancário brasileiro, pago no app do banco, no internet banking ou na lotérica até o vencimento.",
    "logo": null,
    "initials": "BOLETO",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "brasil"
    ]
  },
  {
    "slug": "oxxo",
    "name": "OXXO",
    "type": "dinheiro",
    "description": "Pagamento em dinheiro nas lojas de conveniência OXXO, com um código de referência gerado no checkout.",
    "logo": null,
    "initials": "OXXO",
    "background": "#d6001c",
    "global": false,
    "countries": [
      "mexico"
    ]
  },
  {
    "slug": "spei",
    "name": "SPEI",
    "type": "instantaneo",
    "description": "O sistema de transferências eletrônicas do Banco de México, usado direto do app do banco.",
    "logo": null,
    "initials": "SPEI",
    "background": "#1f3b73",
    "global": false,
    "countries": [
      "mexico"
    ]
  },
  {
    "slug": "codi",
    "name": "CoDi",
    "type": "instantaneo",
    "description": "A cobrança digital do Banco de México: o comprador lê um QR Code e paga pelo app do banco.",
    "logo": null,
    "initials": "CoDi",
    "background": "#00507a",
    "global": false,
    "countries": [
      "mexico"
    ]
  },
  {
    "slug": "mercado-pago",
    "name": "Mercado Pago",
    "type": "carteira",
    "description": "A carteira do Mercado Livre, com saldo em conta e cartões salvos, usada em toda a América Latina.",
    "logo": "mercadopago",
    "initials": "MERCA",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "mexico"
    ]
  },
  {
    "slug": "rapipago",
    "name": "Rapipago",
    "type": "dinheiro",
    "description": "Rede argentina de pontos de pagamento em dinheiro, com código gerado no checkout.",
    "logo": null,
    "initials": "RAPI",
    "background": "#e30613",
    "global": false,
    "countries": [
      "argentina"
    ]
  },
  {
    "slug": "pago-facil",
    "name": "Pago Fácil",
    "type": "dinheiro",
    "description": "Rede argentina de pagamento em dinheiro com código de barras.",
    "logo": null,
    "initials": "PF",
    "background": "#f7a600",
    "global": false,
    "countries": [
      "argentina"
    ]
  },
  {
    "slug": "qr-interoperavel",
    "name": "QR interoperável",
    "type": "instantaneo",
    "description": "O QR Code da Argentina que qualquer carteira ou app de banco consegue ler e pagar.",
    "logo": null,
    "initials": "QR",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "argentina"
    ]
  },
  {
    "slug": "transferencia-bancaria",
    "name": "Transferência bancária",
    "type": "banco",
    "description": "O comprador transfere do próprio banco usando os dados gerados no checkout.",
    "logo": null,
    "initials": "TED",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "argentina",
      "uruguai",
      "paises-balticos",
      "nigeria"
    ]
  },
  {
    "slug": "pse",
    "name": "PSE",
    "type": "banco",
    "description": "O botão de pagamento colombiano que debita direto da conta bancária do comprador.",
    "logo": null,
    "initials": "PSE",
    "background": "#003a8c",
    "global": false,
    "countries": [
      "colombia"
    ]
  },
  {
    "slug": "efecty",
    "name": "Efecty",
    "type": "dinheiro",
    "description": "Rede colombiana de pagamento em dinheiro, presente em todo o país.",
    "logo": null,
    "initials": "EFECTY",
    "background": "#f6c200",
    "global": false,
    "countries": [
      "colombia"
    ]
  },
  {
    "slug": "nequi",
    "name": "Nequi",
    "type": "carteira",
    "description": "A carteira digital do Bancolombia, usada pelo celular por milhões de colombianos.",
    "logo": null,
    "initials": "NEQUI",
    "background": "#da0081",
    "global": false,
    "countries": [
      "colombia"
    ]
  },
  {
    "slug": "khipu",
    "name": "Khipu",
    "type": "banco",
    "description": "Pagamento por transferência bancária simplificada no Chile, sem digitar dados da conta.",
    "logo": null,
    "initials": "KHIPU",
    "background": "#8a2be2",
    "global": false,
    "countries": [
      "chile"
    ]
  },
  {
    "slug": "fintoc",
    "name": "Fintoc",
    "type": "banco",
    "description": "Pagamento direto da conta bancária no Chile, sem cartão.",
    "logo": null,
    "initials": "FINTOC",
    "background": "#1d4ed8",
    "global": false,
    "countries": [
      "chile"
    ]
  },
  {
    "slug": "servipag",
    "name": "Servipag",
    "type": "dinheiro",
    "description": "Rede chilena de pagamento de contas, em dinheiro ou online.",
    "logo": null,
    "initials": "SERVI",
    "background": "#0055a4",
    "global": false,
    "countries": [
      "chile"
    ]
  },
  {
    "slug": "mach",
    "name": "MACH",
    "type": "carteira",
    "description": "A conta digital chilena com cartão pré-pago, usada por quem não tem cartão de crédito.",
    "logo": null,
    "initials": "MACH",
    "background": "#6c2bd9",
    "global": false,
    "countries": [
      "chile"
    ]
  },
  {
    "slug": "pagoefectivo",
    "name": "PagoEfectivo",
    "type": "dinheiro",
    "description": "Código de pagamento peruano, quitado em dinheiro, no app do banco ou em agência.",
    "logo": null,
    "initials": "PAGO",
    "background": "#f5a800",
    "global": false,
    "countries": [
      "peru"
    ]
  },
  {
    "slug": "yape",
    "name": "Yape",
    "type": "carteira",
    "description": "A carteira do BCP no Peru: paga pelo número de celular ou por QR.",
    "logo": null,
    "initials": "YAPE",
    "background": "#742284",
    "global": false,
    "countries": [
      "peru"
    ]
  },
  {
    "slug": "plin",
    "name": "Plin",
    "type": "instantaneo",
    "description": "A rede peruana de pagamentos pelo celular entre bancos.",
    "logo": null,
    "initials": "PLIN",
    "background": "#00b2a9",
    "global": false,
    "countries": [
      "peru"
    ]
  },
  {
    "slug": "abitab",
    "name": "Abitab",
    "type": "dinheiro",
    "description": "Rede uruguaia de pagamento em dinheiro, em todo o país.",
    "logo": null,
    "initials": "ABITAB",
    "background": "#1c3f94",
    "global": false,
    "countries": [
      "uruguai"
    ]
  },
  {
    "slug": "redpagos",
    "name": "Redpagos",
    "type": "dinheiro",
    "description": "Rede uruguaia de pagamento em dinheiro.",
    "logo": null,
    "initials": "REDP",
    "background": "#e2001a",
    "global": false,
    "countries": [
      "uruguai"
    ]
  },
  {
    "slug": "banco-pichincha",
    "name": "Banco Pichincha",
    "type": "banco",
    "description": "Pagamento direto pela conta do Banco Pichincha, o maior banco do Equador.",
    "logo": null,
    "initials": "PICH",
    "background": "#ffd100",
    "global": false,
    "countries": [
      "equador"
    ]
  },
  {
    "slug": "banco-guayaquil",
    "name": "Banco Guayaquil",
    "type": "banco",
    "description": "Pagamento direto pela conta do Banco Guayaquil, no Equador.",
    "logo": null,
    "initials": "BG",
    "background": "#e4007c",
    "global": false,
    "countries": [
      "equador"
    ]
  },
  {
    "slug": "mi-vecino",
    "name": "Mi Vecino",
    "type": "dinheiro",
    "description": "A rede de correspondentes do Banco Pichincha em lojas de bairro no Equador.",
    "logo": null,
    "initials": "MIV",
    "background": "#ffd100",
    "global": false,
    "countries": [
      "equador"
    ]
  },
  {
    "slug": "red-activa",
    "name": "Red Activa",
    "type": "dinheiro",
    "description": "Rede equatoriana de pontos de pagamento em dinheiro.",
    "logo": null,
    "initials": "RA",
    "background": "#00a651",
    "global": false,
    "countries": [
      "equador"
    ]
  },
  {
    "slug": "ach-direct-debit",
    "name": "ACH Direct Debit",
    "type": "debito",
    "description": "O débito direto em conta bancária americana, pela rede ACH.",
    "logo": null,
    "initials": "ACH",
    "background": "#1f3b73",
    "global": false,
    "countries": [
      "estados-unidos"
    ]
  },
  {
    "slug": "cash-app-pay",
    "name": "Cash App Pay",
    "type": "carteira",
    "description": "O pagamento pelo Cash App, da Block, com um toque no celular ou por QR.",
    "logo": "cashapp",
    "initials": "CASH ",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "estados-unidos"
    ]
  },
  {
    "slug": "venmo",
    "name": "Venmo",
    "type": "carteira",
    "description": "A carteira do PayPal que os americanos usam no dia a dia.",
    "logo": "venmo",
    "initials": "VENMO",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "estados-unidos"
    ]
  },
  {
    "slug": "klarna",
    "name": "Klarna",
    "type": "parcelado",
    "description": "Compre agora e pague depois: a compra é dividida em parcelas, sem cartão de crédito.",
    "logo": "klarna",
    "initials": "KLARN",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "estados-unidos"
    ]
  },
  {
    "slug": "debito-pre-autorizado",
    "name": "Débito pré-autorizado (PAD)",
    "type": "debito",
    "description": "O débito pré-autorizado em conta bancária canadense (PAD/ACSS).",
    "logo": null,
    "initials": "PAD",
    "background": "#d52b1e",
    "global": false,
    "countries": [
      "canada"
    ]
  },
  {
    "slug": "multibanco",
    "name": "Multibanco",
    "type": "dinheiro",
    "description": "A referência Multibanco, paga no caixa automático ou no homebanking em Portugal.",
    "logo": null,
    "initials": "MB",
    "background": "#1a5fb4",
    "global": false,
    "countries": [
      "portugal"
    ]
  },
  {
    "slug": "mb-way",
    "name": "MB WAY",
    "type": "carteira",
    "description": "O app português de pagamentos pelo número de telemóvel.",
    "logo": null,
    "initials": "MB WAY",
    "background": "#d0021b",
    "global": false,
    "countries": [
      "portugal"
    ]
  },
  {
    "slug": "bizum",
    "name": "Bizum",
    "type": "carteira",
    "description": "O pagamento por celular integrado aos principais bancos espanhóis.",
    "logo": null,
    "initials": "BIZUM",
    "background": "#05c3dd",
    "global": false,
    "countries": [
      "espanha"
    ]
  },
  {
    "slug": "ideal",
    "name": "iDEAL",
    "type": "banco",
    "description": "O pagamento direto pelo app do banco, o método online mais usado nos Países Baixos.",
    "logo": "ideal",
    "initials": "IDEAL",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "paises-baixos"
    ]
  },
  {
    "slug": "bancontact",
    "name": "Bancontact",
    "type": "carteira",
    "description": "A rede de pagamento mais usada na Bélgica, no cartão ou pelo app.",
    "logo": "bancontact",
    "initials": "BANCO",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "belgica"
    ]
  },
  {
    "slug": "trustly",
    "name": "Trustly",
    "type": "banco",
    "description": "Pagamento direto da conta bancária, sem cartão, com login no banco do comprador.",
    "logo": null,
    "initials": "TRUSTLY",
    "background": "#0ee06e",
    "global": false,
    "countries": [
      "alemanha"
    ]
  },
  {
    "slug": "pay-upon-invoice",
    "name": "Pay upon Invoice",
    "type": "parcelado",
    "description": "A compra com fatura para pagar depois, hábito comum na Alemanha (Kauf auf Rechnung).",
    "logo": null,
    "initials": "RECH",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "alemanha"
    ]
  },
  {
    "slug": "alma",
    "name": "Alma",
    "type": "parcelado",
    "description": "Parcelamento em 2, 3 ou 4 vezes para compradores na França.",
    "logo": null,
    "initials": "ALMA",
    "background": "#fa5022",
    "global": false,
    "countries": [
      "franca"
    ]
  },
  {
    "slug": "mybank",
    "name": "MyBank",
    "type": "banco",
    "description": "Pagamento por transferência bancária online na Itália.",
    "logo": null,
    "initials": "MYBANK",
    "background": "#0b5394",
    "global": false,
    "countries": [
      "italia"
    ]
  },
  {
    "slug": "satispay",
    "name": "Satispay",
    "type": "carteira",
    "description": "O app italiano de pagamento pelo celular, ligado à conta bancária.",
    "logo": null,
    "initials": "SATIS",
    "background": "#ef3e42",
    "global": false,
    "countries": [
      "italia"
    ]
  },
  {
    "slug": "eps",
    "name": "EPS",
    "type": "banco",
    "description": "O pagamento online pelos bancos austríacos, direto no internet banking.",
    "logo": null,
    "initials": "EPS",
    "background": "#c8036f",
    "global": false,
    "countries": [
      "austria"
    ]
  },
  {
    "slug": "blik",
    "name": "BLIK",
    "type": "banco",
    "description": "Um código de 6 dígitos gerado no app do banco: o método online mais usado na Polônia.",
    "logo": null,
    "initials": "BLIK",
    "background": "#111",
    "global": false,
    "countries": [
      "polonia"
    ]
  },
  {
    "slug": "przelewy24",
    "name": "Przelewy24",
    "type": "banco",
    "description": "Pagamento por transferência instantânea entre bancos poloneses.",
    "logo": null,
    "initials": "P24",
    "background": "#d13239",
    "global": false,
    "countries": [
      "polonia"
    ]
  },
  {
    "slug": "bacs-direct-debit",
    "name": "Bacs Direct Debit",
    "type": "debito",
    "description": "O débito direto em conta bancária no Reino Unido.",
    "logo": null,
    "initials": "BACS",
    "background": "#1d70b8",
    "global": false,
    "countries": [
      "reino-unido"
    ]
  },
  {
    "slug": "pay-by-bank",
    "name": "Pay by Bank",
    "type": "banco",
    "description": "O pagamento por open banking direto da conta, no Reino Unido.",
    "logo": null,
    "initials": "BANK",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "reino-unido"
    ]
  },
  {
    "slug": "swish",
    "name": "Swish",
    "type": "carteira",
    "description": "O pagamento por celular dos bancos suecos.",
    "logo": null,
    "initials": "SWISH",
    "background": "#e8403f",
    "global": false,
    "countries": [
      "suecia"
    ]
  },
  {
    "slug": "vipps",
    "name": "Vipps",
    "type": "carteira",
    "description": "O app norueguês de pagamento pelo celular.",
    "logo": null,
    "initials": "VIPPS",
    "background": "#ff5b24",
    "global": false,
    "countries": [
      "noruega"
    ]
  },
  {
    "slug": "mobilepay",
    "name": "MobilePay",
    "type": "carteira",
    "description": "O app de pagamento pelo celular da Dinamarca e da Finlândia.",
    "logo": null,
    "initials": "MPAY",
    "background": "#5a78ff",
    "global": false,
    "countries": [
      "dinamarca",
      "finlandia"
    ]
  },
  {
    "slug": "twint",
    "name": "TWINT",
    "type": "carteira",
    "description": "O app suíço de pagamento pelo celular, ligado à conta bancária.",
    "logo": null,
    "initials": "TWINT",
    "background": "#111",
    "global": false,
    "countries": [
      "suica"
    ]
  },
  {
    "slug": "paysera",
    "name": "Paysera",
    "type": "banco",
    "description": "Conta e pagamento online muito usados nos países bálticos.",
    "logo": null,
    "initials": "PAYS",
    "background": "#0b6cff",
    "global": false,
    "countries": [
      "paises-balticos"
    ]
  },
  {
    "slug": "sepa-direct-debit",
    "name": "SEPA Direct Debit",
    "type": "debito",
    "description": "O débito direto em euro, de qualquer conta bancária da zona SEPA.",
    "logo": "sepa",
    "initials": "SEPA ",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "zona-sepa"
    ]
  },
  {
    "slug": "alipay",
    "name": "Alipay",
    "type": "carteira",
    "description": "A carteira digital da Ant Group, a mais usada na China.",
    "logo": "alipay",
    "initials": "ALIPA",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "china"
    ]
  },
  {
    "slug": "wechat-pay",
    "name": "WeChat Pay",
    "type": "carteira",
    "description": "O pagamento dentro do WeChat, o app que os chineses usam para tudo.",
    "logo": "wechat",
    "initials": "WECHA",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "china"
    ]
  },
  {
    "slug": "alipayhk",
    "name": "AlipayHK",
    "type": "carteira",
    "description": "A versão do Alipay para Hong Kong.",
    "logo": "alipay",
    "initials": "ALIPA",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "hong-kong"
    ]
  },
  {
    "slug": "fps",
    "name": "FPS",
    "type": "instantaneo",
    "description": "O Faster Payment System, a transferência instantânea de Hong Kong.",
    "logo": null,
    "initials": "FPS",
    "background": "#e60012",
    "global": false,
    "countries": [
      "hong-kong"
    ]
  },
  {
    "slug": "upi",
    "name": "UPI",
    "type": "instantaneo",
    "description": "O pagamento instantâneo da Índia, pelo app do banco ou carteira, com QR ou ID.",
    "logo": null,
    "initials": "UPI",
    "background": "#097939",
    "global": false,
    "countries": [
      "india"
    ]
  },
  {
    "slug": "netbanking",
    "name": "NetBanking",
    "type": "banco",
    "description": "O pagamento pelo internet banking dos bancos indianos.",
    "logo": null,
    "initials": "NET",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "india"
    ]
  },
  {
    "slug": "rupay",
    "name": "RuPay",
    "type": "cartao",
    "description": "A rede nacional de cartões da Índia.",
    "logo": null,
    "initials": "RUPAY",
    "background": "#0b5aa6",
    "global": false,
    "countries": [
      "india"
    ]
  },
  {
    "slug": "konbini",
    "name": "Konbini",
    "type": "dinheiro",
    "description": "Pagamento em dinheiro nas lojas de conveniência do Japão, como 7-Eleven, Lawson e FamilyMart.",
    "logo": null,
    "initials": "コンビニ",
    "background": "#00a040",
    "global": false,
    "countries": [
      "japao"
    ]
  },
  {
    "slug": "pay-easy",
    "name": "Pay-easy",
    "type": "banco",
    "description": "O pagamento pelo caixa eletrônico ou pelo internet banking no Japão.",
    "logo": null,
    "initials": "PAYE",
    "background": "#0070c0",
    "global": false,
    "countries": [
      "japao"
    ]
  },
  {
    "slug": "kakao-pay",
    "name": "Kakao Pay",
    "type": "carteira",
    "description": "A carteira do KakaoTalk, o mensageiro mais usado da Coreia do Sul.",
    "logo": null,
    "initials": "KAKAO",
    "background": "#ffcd00",
    "global": false,
    "countries": [
      "coreia-do-sul"
    ]
  },
  {
    "slug": "naver-pay",
    "name": "Naver Pay",
    "type": "carteira",
    "description": "A carteira do portal Naver, na Coreia do Sul.",
    "logo": null,
    "initials": "NAVER",
    "background": "#03c75a",
    "global": false,
    "countries": [
      "coreia-do-sul"
    ]
  },
  {
    "slug": "toss-pay",
    "name": "Toss Pay",
    "type": "carteira",
    "description": "A carteira do app financeiro Toss, na Coreia do Sul.",
    "logo": null,
    "initials": "TOSS",
    "background": "#0064ff",
    "global": false,
    "countries": [
      "coreia-do-sul"
    ]
  },
  {
    "slug": "cartoes-coreanos",
    "name": "Cartões coreanos",
    "type": "cartao",
    "description": "Os cartões emitidos pelos bancos da Coreia do Sul.",
    "logo": null,
    "initials": "KR",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "coreia-do-sul"
    ]
  },
  {
    "slug": "paynow",
    "name": "PayNow",
    "type": "instantaneo",
    "description": "O pagamento instantâneo de Singapura, por QR ou número de celular.",
    "logo": null,
    "initials": "PAYNOW",
    "background": "#7b2f8e",
    "global": false,
    "countries": [
      "singapura"
    ]
  },
  {
    "slug": "grabpay",
    "name": "GrabPay",
    "type": "carteira",
    "description": "A carteira do app Grab, usada em todo o Sudeste Asiático.",
    "logo": "grab",
    "initials": "GRABP",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "singapura"
    ]
  },
  {
    "slug": "fpx",
    "name": "FPX",
    "type": "banco",
    "description": "O pagamento online direto pelos bancos da Malásia.",
    "logo": null,
    "initials": "FPX",
    "background": "#003d7c",
    "global": false,
    "countries": [
      "malasia"
    ]
  },
  {
    "slug": "duitnow",
    "name": "DuitNow",
    "type": "instantaneo",
    "description": "O pagamento instantâneo por QR da Malásia.",
    "logo": null,
    "initials": "DUIT",
    "background": "#ed1c24",
    "global": false,
    "countries": [
      "malasia"
    ]
  },
  {
    "slug": "touch-n-go",
    "name": "Touch ’n Go",
    "type": "carteira",
    "description": "A carteira eWallet mais usada da Malásia.",
    "logo": null,
    "initials": "TNG",
    "background": "#005abb",
    "global": false,
    "countries": [
      "malasia"
    ]
  },
  {
    "slug": "boost",
    "name": "Boost",
    "type": "carteira",
    "description": "Carteira digital da Malásia.",
    "logo": null,
    "initials": "BOOST",
    "background": "#ee2e24",
    "global": false,
    "countries": [
      "malasia"
    ]
  },
  {
    "slug": "dana",
    "name": "DANA",
    "type": "carteira",
    "description": "Carteira digital da Indonésia.",
    "logo": null,
    "initials": "DANA",
    "background": "#118eea",
    "global": false,
    "countries": [
      "indonesia"
    ]
  },
  {
    "slug": "ovo",
    "name": "OVO",
    "type": "carteira",
    "description": "Carteira digital da Indonésia.",
    "logo": null,
    "initials": "OVO",
    "background": "#4c2a86",
    "global": false,
    "countries": [
      "indonesia"
    ]
  },
  {
    "slug": "gopay",
    "name": "GoPay",
    "type": "carteira",
    "description": "A carteira do app Gojek, na Indonésia.",
    "logo": null,
    "initials": "GOPAY",
    "background": "#00aa13",
    "global": false,
    "countries": [
      "indonesia"
    ]
  },
  {
    "slug": "doku-wallet",
    "name": "DOKU Wallet",
    "type": "carteira",
    "description": "Carteira digital indonésia.",
    "logo": null,
    "initials": "DOKU",
    "background": "#e1251b",
    "global": false,
    "countries": [
      "indonesia"
    ]
  },
  {
    "slug": "gcash",
    "name": "GCash",
    "type": "carteira",
    "description": "A carteira digital mais usada nas Filipinas.",
    "logo": null,
    "initials": "GCASH",
    "background": "#007dfe",
    "global": false,
    "countries": [
      "filipinas"
    ]
  },
  {
    "slug": "dragonpay",
    "name": "Dragonpay",
    "type": "banco",
    "description": "Pagamento por banco online ou em dinheiro nas Filipinas.",
    "logo": null,
    "initials": "DRAGON",
    "background": "#c8102e",
    "global": false,
    "countries": [
      "filipinas"
    ]
  },
  {
    "slug": "promptpay",
    "name": "PromptPay",
    "type": "instantaneo",
    "description": "O pagamento instantâneo por QR da Tailândia.",
    "logo": null,
    "initials": "PROMPT",
    "background": "#1a3e6f",
    "global": false,
    "countries": [
      "tailandia"
    ]
  },
  {
    "slug": "truemoney",
    "name": "TrueMoney",
    "type": "carteira",
    "description": "Carteira digital da Tailândia.",
    "logo": null,
    "initials": "TRUE",
    "background": "#ff8300",
    "global": false,
    "countries": [
      "tailandia"
    ]
  },
  {
    "slug": "shopeepay",
    "name": "ShopeePay",
    "type": "carteira",
    "description": "A carteira da Shopee, no Vietnã e no Sudeste Asiático.",
    "logo": null,
    "initials": "SHOPEE",
    "background": "#ee4d2d",
    "global": false,
    "countries": [
      "vietna"
    ]
  },
  {
    "slug": "jkopay",
    "name": "JKOPay",
    "type": "carteira",
    "description": "Carteira digital de Taiwan.",
    "logo": null,
    "initials": "JKO",
    "background": "#e60012",
    "global": false,
    "countries": [
      "taiwan"
    ]
  },
  {
    "slug": "e-sun",
    "name": "E.SUN",
    "type": "banco",
    "description": "O pagamento pelo E.SUN Bank, em Taiwan.",
    "logo": null,
    "initials": "E.SUN",
    "background": "#00866f",
    "global": false,
    "countries": [
      "taiwan"
    ]
  },
  {
    "slug": "becs-direct-debit",
    "name": "BECS Direct Debit",
    "type": "debito",
    "description": "O débito direto em conta bancária australiana.",
    "logo": null,
    "initials": "BECS",
    "background": "#00843d",
    "global": false,
    "countries": [
      "australia"
    ]
  },
  {
    "slug": "afterpay",
    "name": "Afterpay",
    "type": "parcelado",
    "description": "Compre agora e pague em 4 parcelas, na Austrália e na Nova Zelândia.",
    "logo": "afterpay",
    "initials": "AFTER",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "australia",
      "nova-zelandia"
    ]
  },
  {
    "slug": "tabby",
    "name": "Tabby",
    "type": "parcelado",
    "description": "Compre agora e pague depois em 4 parcelas, nos Emirados e na Arábia Saudita.",
    "logo": null,
    "initials": "TABBY",
    "background": "#3bffc1",
    "global": false,
    "countries": [
      "emirados-arabes-unidos",
      "arabia-saudita"
    ]
  },
  {
    "slug": "ozow",
    "name": "Ozow",
    "type": "banco",
    "description": "O pagamento instantâneo direto da conta bancária na África do Sul.",
    "logo": null,
    "initials": "OZOW",
    "background": "#00b2a9",
    "global": false,
    "countries": [
      "africa-do-sul"
    ]
  },
  {
    "slug": "capitec-pay",
    "name": "Capitec Pay",
    "type": "banco",
    "description": "O pagamento pelo app do Capitec Bank, na África do Sul.",
    "logo": null,
    "initials": "CAPI",
    "background": "#0a3d91",
    "global": false,
    "countries": [
      "africa-do-sul"
    ]
  },
  {
    "slug": "payflex",
    "name": "Payflex",
    "type": "parcelado",
    "description": "Compre agora e pague depois em 4 parcelas, na África do Sul.",
    "logo": null,
    "initials": "FLEX",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "africa-do-sul"
    ]
  },
  {
    "slug": "mobicred",
    "name": "Mobicred",
    "type": "parcelado",
    "description": "Crédito rotativo para compras online na África do Sul.",
    "logo": null,
    "initials": "MOBI",
    "background": "#00a0df",
    "global": false,
    "countries": [
      "africa-do-sul"
    ]
  },
  {
    "slug": "opay",
    "name": "OPay",
    "type": "carteira",
    "description": "Carteira digital da Nigéria.",
    "logo": null,
    "initials": "OPAY",
    "background": "#1dcf9f",
    "global": false,
    "countries": [
      "nigeria"
    ]
  },
  {
    "slug": "paga",
    "name": "Paga",
    "type": "carteira",
    "description": "Carteira e transferências na Nigéria.",
    "logo": null,
    "initials": "PAGA",
    "background": "#ff6a13",
    "global": false,
    "countries": [
      "nigeria"
    ]
  },
  {
    "slug": "verve",
    "name": "Verve",
    "type": "cartao",
    "description": "A rede nacional de cartões da Nigéria.",
    "logo": null,
    "initials": "VERVE",
    "background": "#00425f",
    "global": false,
    "countries": [
      "nigeria"
    ]
  },
  {
    "slug": "m-pesa",
    "name": "M-Pesa",
    "type": "movel",
    "description": "O dinheiro móvel da Safaricom, no Quênia: o comprador paga do saldo do celular.",
    "logo": null,
    "initials": "M-PESA",
    "background": "#4caf50",
    "global": false,
    "countries": [
      "quenia"
    ]
  },
  {
    "slug": "airtel-money",
    "name": "Airtel Money",
    "type": "movel",
    "description": "O dinheiro móvel da Airtel, no Quênia, em Uganda e em Ruanda.",
    "logo": null,
    "initials": "AIRTEL",
    "background": "#e40000",
    "global": false,
    "countries": [
      "quenia",
      "uganda",
      "ruanda"
    ]
  },
  {
    "slug": "fawry",
    "name": "Fawry",
    "type": "dinheiro",
    "description": "A rede egípcia de pagamento em dinheiro e online.",
    "logo": null,
    "initials": "FAWRY",
    "background": "#ffce00",
    "global": false,
    "countries": [
      "egito"
    ]
  },
  {
    "slug": "meeza",
    "name": "Meeza",
    "type": "cartao",
    "description": "A rede nacional de cartões do Egito.",
    "logo": null,
    "initials": "MEEZA",
    "background": "#0b5394",
    "global": false,
    "countries": [
      "egito"
    ]
  },
  {
    "slug": "valu",
    "name": "ValU",
    "type": "parcelado",
    "description": "Compre agora e pague depois, no Egito.",
    "logo": null,
    "initials": "VALU",
    "background": "#00b5ad",
    "global": false,
    "countries": [
      "egito"
    ]
  },
  {
    "slug": "mtn-mobile-money",
    "name": "MTN Mobile Money",
    "type": "movel",
    "description": "O dinheiro móvel da MTN, em Gana, Camarões, Uganda, Ruanda e Costa do Marfim.",
    "logo": null,
    "initials": "MoMo",
    "background": "#ffcb05",
    "global": false,
    "countries": [
      "gana",
      "camaroes",
      "costa-do-marfim",
      "uganda",
      "ruanda"
    ]
  },
  {
    "slug": "orange-money",
    "name": "Orange Money",
    "type": "movel",
    "description": "O dinheiro móvel da Orange, na África Ocidental e Central.",
    "logo": null,
    "initials": "ORANGE",
    "background": "#ff7900",
    "global": false,
    "countries": [
      "camaroes",
      "costa-do-marfim",
      "senegal"
    ]
  },
  {
    "slug": "moov",
    "name": "Moov",
    "type": "movel",
    "description": "O dinheiro móvel da Moov Africa, na Costa do Marfim.",
    "logo": null,
    "initials": "MOOV",
    "background": "#0066b3",
    "global": false,
    "countries": [
      "costa-do-marfim"
    ]
  },
  {
    "slug": "wave",
    "name": "Wave",
    "type": "movel",
    "description": "O dinheiro móvel que se espalhou pelo Senegal com taxas baixas.",
    "logo": null,
    "initials": "WAVE",
    "background": "#1dc8ff",
    "global": false,
    "countries": [
      "senegal"
    ]
  },
  {
    "slug": "spenn",
    "name": "SPENN",
    "type": "carteira",
    "description": "Carteira digital de Ruanda.",
    "logo": null,
    "initials": "SPENN",
    "background": "#2b3321",
    "global": false,
    "countries": [
      "ruanda"
    ]
  },
  {
    "slug": "visa",
    "name": "Visa",
    "type": "cartao",
    "description": "O cartão Visa de crédito e débito, aceito nos 190+ países.",
    "logo": "visa",
    "initials": "VISA",
    "background": "#2b3321",
    "global": true,
    "countries": []
  },
  {
    "slug": "mastercard",
    "name": "Mastercard",
    "type": "cartao",
    "description": "O cartão Mastercard de crédito e débito, aceito nos 190+ países.",
    "logo": "mastercard",
    "initials": "MASTE",
    "background": "#2b3321",
    "global": true,
    "countries": []
  },
  {
    "slug": "american-express",
    "name": "American Express",
    "type": "cartao",
    "description": "O cartão American Express, forte entre compradores de ticket alto.",
    "logo": "americanexpress",
    "initials": "AMERI",
    "background": "#2b3321",
    "global": true,
    "countries": []
  },
  {
    "slug": "apple-pay",
    "name": "Apple Pay",
    "type": "carteira",
    "description": "O pagamento com um toque no iPhone, no Mac ou no Apple Watch, sem digitar o cartão.",
    "logo": "applepay",
    "initials": "APPLE",
    "background": "#2b3321",
    "global": true,
    "countries": []
  },
  {
    "slug": "google-pay",
    "name": "Google Pay",
    "type": "carteira",
    "description": "O pagamento com um toque no Android ou no Chrome, sem digitar o cartão.",
    "logo": "googlepay",
    "initials": "GOOGL",
    "background": "#2b3321",
    "global": true,
    "countries": []
  }
];

export const marketsBySlug = new Map(markets.map((market) => [market.slug, market]));
export const marketsByCode = new Map(markets.flatMap((market) => market.codes.map((code) => [code, market] as const)));
export const paymentMethodsByName = new Map(paymentMethods.map((method) => [method.name, method]));
export const paymentMethodsBySlug = new Map(paymentMethods.map((method) => [method.slug, method]));
export const globalPaymentMethods = paymentMethods.filter((method) => method.global);

const locationPrepositions = { "": "em", o: "no", a: "na", os: "nos", as: "nas" } as const;

export function marketLocation(market: Market) {
  return locationPrepositions[market.article] + " " + market.name;
}
