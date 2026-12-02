import type { CatalogEntry, CatalogGroup } from "./types";

export const catalogGroupLabels: Record<CatalogGroup, string> = {
  "sell": "Vender",
  "receive": "Receber",
  "deliver": "Entregar",
  "grow": "Crescer",
  "integrate": "Integrar",
  "global": "Global",
  "company": "Empresa"
};

export const catalogEntries: CatalogEntry[] = [
  {
    "slug": "checkout",
    "referenceSlug": "checkout",
    "name": "Checkout global",
    "group": "sell",
    "icon": "checkout",
    "summary": "Na língua, na moeda e no método de quem compra.",
    "title": "Checkout global em 10+ idiomas e 130 moedas | Mundpay",
    "description": "O checkout da Mundpay mostra o preço na moeda do comprador, o botão na língua dele e o método que ele já usa, em mais de 190 países. Carrega em menos de 1 segundo.",
    "eyebrow": "Checkout global",
    "heading": [
      "Seu checkout",
      "cobra em"
    ],
    "introduction": "O comprador vê o preço na moeda dele, o botão na língua dele e o método que ele já usa. Você configura uma vez e o checkout se ajusta a cada país.",
    "facts": [
      [
        "10+",
        "idiomas"
      ],
      [
        "130",
        "moedas"
      ],
      [
        "< 1 s",
        "para carregar"
      ]
    ],
    "demos": [
      "segments"
    ],
    "related": [
      "direct-response",
      "smart-multitry",
      "order-bump-e-upsell"
    ],
    "faq": [
      [
        "O checkout traduz sozinho?",
        "Sim. O checkout se ajusta à língua e à moeda de quem compra, em mais de 10 idiomas, entre eles inglês, espanhol, francês, alemão, italiano, japonês, mandarim, hindi e árabe."
      ],
      [
        "Todos os métodos aparecem em todos os países?",
        "Não. Os métodos variam por país e também podem depender do dispositivo, da moeda e da configuração do checkout. O checkout mostra ao comprador só o que faz sentido para ele."
      ],
      [
        "Posso continuar vendendo no Brasil também?",
        "Pode. A mesma conta vende no Pix e no cartão para o Brasil e no cartão, carteiras e métodos locais para fora. É uma operação só."
      ]
    ],
    "cta": "Criar meu checkout",
    "checkoutHero": true,
    "benefits": {
      "eyebrow": "Por que local",
      "heading": [
        "Checkout estrangeiro assusta.",
        "Checkout local vende."
      ],
      "items": [
        {
          "icon": "language",
          "title": "Na língua de quem paga",
          "description": "Botão, campos e avisos no idioma do comprador. Ninguém finaliza uma compra que não entende."
        },
        {
          "icon": "currency",
          "title": "Preço sem conta de cabeça",
          "description": "O valor aparece na moeda local, com o símbolo e o formato do país. Quem compra sabe exatamente quanto vai pagar."
        },
        {
          "icon": "payment-method",
          "title": "O método que ele já usa",
          "description": "Pix no Brasil, OXXO no México, MB WAY em Portugal, iDEAL na Holanda. O checkout mostra o que faz sentido em cada país."
        }
      ]
    },
    "steps": {
      "heading": [
        "Um produto.",
        "Um checkout para cada país."
      ],
      "items": [
        {
          "title": "Cadastre o produto",
          "description": "Nome, preço e entrega. O preço base vira a moeda de cada comprador sozinho."
        },
        {
          "title": "Ajuste com um especialista",
          "description": "Ele desenha a rota de adquirente e de tentativa da sua operação."
        },
        {
          "title": "Compartilhe um link só",
          "description": "O mesmo link detecta o país de quem abre e mostra idioma, moeda e métodos certos."
        }
      ]
    }
  },
  {
    "slug": "link-de-pagamento",
    "referenceSlug": "link-de-pagamento",
    "name": "Link de pagamento",
    "group": "sell",
    "icon": "link",
    "summary": "Venda na conversa, para qualquer país.",
    "title": "Link de pagamento internacional: venda pelo chat | Mundpay",
    "description": "Crie um link de pagamento no painel, mande na conversa e receba de quem está em qualquer país, na língua, na moeda e no método dele. Sem site e sem código.",
    "eyebrow": "Link de pagamento",
    "heading": [
      "Mande o link.",
      "O mundo paga."
    ],
    "introduction": "Crie o link no painel e mande no WhatsApp, no Direct ou no e-mail. Quem abre no México vê peso e OXXO. Em Portugal, euro e MB WAY. Sem site, sem código.",
    "facts": [
      [
        "1",
        "link para todos os países"
      ],
      [
        "190+",
        "países"
      ],
      [
        "0",
        "linhas de código"
      ]
    ],
    "demos": [
      "payment-links"
    ],
    "related": [
      "checkout",
      "direct-response",
      "cobertura"
    ],
    "faq": [
      [
        "Qual a diferença entre link de pagamento e checkout?",
        "É o mesmo checkout, sem página de vendas na frente. O link serve para vender numa conversa; o checkout, para a sua página ou o seu anúncio."
      ],
      [
        "O link mostra a moeda do comprador?",
        "Mostra. O preço base vira a moeda de quem abre, com os métodos locais do país dele."
      ],
      [
        "Posso mandar o mesmo link para vários clientes?",
        "Pode. Cada pagamento aparece separado no painel, com país, método e status."
      ]
    ],
    "cta": "Criar meu primeiro link",
    "benefits": {
      "eyebrow": "Por que um link",
      "heading": [
        "A venda acontece",
        "onde a conversa está."
      ],
      "items": [
        {
          "icon": "chat",
          "title": "Fecha no direct",
          "description": "Mentoria, consultoria e high ticket fecham na conversa. O link chega sem tirar o comprador de lá."
        },
        {
          "icon": "globe",
          "title": "Um link, cada país",
          "description": "O mesmo endereço abre no idioma, na moeda e nos métodos de quem clicou."
        },
        {
          "icon": "multitry",
          "title": "Recusou? Outra rota",
          "description": "O link passa pelo mesmo fluxo de adquirente e de tentativa do seu checkout."
        }
      ]
    },
    "steps": {
      "heading": [
        "Crie, mande,",
        "receba."
      ],
      "items": [
        {
          "title": "Crie o link",
          "description": "Produto, preço base e métodos, no painel."
        },
        {
          "title": "Mande na conversa",
          "description": "WhatsApp, Instagram, e-mail ou onde o cliente estiver."
        },
        {
          "title": "Receba",
          "description": "A venda aprovada libera o acesso e entra na sua conta."
        }
      ]
    }
  },
  {
    "slug": "order-bump-e-upsell",
    "referenceSlug": "order-bump-e-upsell",
    "name": "Order bump e upsell",
    "group": "sell",
    "icon": "bump",
    "summary": "Ticket maior com 1 clique.",
    "title": "Order bump, upsell e downsell de 1 clique | Mundpay",
    "description": "Oferta extra no checkout, upsell de 1 clique na página de obrigado e downsell quando o comprador recusa, sem digitar o cartão de novo. Em qualquer moeda.",
    "eyebrow": "Order bump e upsell",
    "heading": [
      "O cliente já disse sim.",
      "Ofereça o próximo passo."
    ],
    "introduction": "Uma oferta extra marcada com um clique no checkout e um upsell na página de obrigado, sem o comprador digitar o cartão de novo. Se ele recusar, o downsell entra no lugar.",
    "facts": [
      [
        "1 clique",
        "no upsell"
      ],
      [
        "0",
        "cartão digitado de novo"
      ],
      [
        "3",
        "ofertas por compra"
      ]
    ],
    "demos": [
      "bump"
    ],
    "related": [
      "funil-de-vendas",
      "direct-response",
      "assinaturas"
    ],
    "faq": [
      [
        "O comprador precisa digitar o cartão de novo no upsell?",
        "Não. O upsell usa o pagamento que acabou de ser aprovado e entra com um clique."
      ],
      [
        "O order bump aparece para comprador de outro país?",
        "Aparece. Ele segue o checkout: traduzido e na moeda de quem compra."
      ]
    ],
    "cta": "Criar minha oferta",
    "benefits": {
      "eyebrow": "Por que ofertar",
      "heading": [
        "Mais valor",
        "na mesma compra."
      ],
      "items": [
        {
          "icon": "bump",
          "title": "Order bump no checkout",
          "description": "Um complemento que combina com o produto principal, marcado com um clique antes de pagar."
        },
        {
          "icon": "lightning",
          "title": "Upsell de 1 clique",
          "description": "Aprovado o pagamento, a oferta seguinte aparece e entra sem formulário."
        },
        {
          "icon": "recovery",
          "title": "Downsell quando ele diz não",
          "description": "Uma alternativa menor para quem recusou o upsell. A compra não termina no não."
        }
      ]
    },
    "steps": {
      "heading": [
        "Três ofertas.",
        "Um fluxo só."
      ],
      "items": [
        {
          "title": "Escolha os produtos",
          "description": "O principal, o complemento e as ofertas de depois da compra."
        },
        {
          "title": "Escreva o convite",
          "description": "Título, preço e botão, traduzidos para cada comprador."
        },
        {
          "title": "Ligue ao funil",
          "description": "O bump entra no checkout e o upsell e o downsell no obrigado."
        }
      ]
    }
  },
  {
    "slug": "funil-de-vendas",
    "referenceSlug": "funil-de-vendas",
    "name": "Funil de vendas",
    "group": "sell",
    "icon": "conversion-funnel",
    "summary": "Do clique ao upsell, num painel.",
    "title": "Funil de vendas com checkout, upsell e downsell | Mundpay",
    "description": "Página, checkout, upsell e downsell ligados num painel só, com a conversão de cada etapa à vista. Modelos de funil perpétuo, lançamento, high ticket e global.",
    "eyebrow": "Funil de vendas",
    "heading": [
      "Veja onde a venda vaza.",
      "Corrija exatamente ali."
    ],
    "introduction": "Página, checkout, upsell e downsell ligados num lugar só, com a conversão de cada etapa à vista. Você vê onde a venda vaza e corrige exatamente ali.",
    "facts": [
      [
        "4",
        "modelos prontos"
      ],
      [
        "cada etapa",
        "medida"
      ],
      [
        "1",
        "painel"
      ]
    ],
    "demos": [
      "funnels"
    ],
    "related": [
      "order-bump-e-upsell",
      "direct-response",
      "relatorios"
    ],
    "faq": [
      [
        "Preciso de outra ferramenta para montar o funil?",
        "Não. Checkout, upsell, downsell e a leitura de cada etapa ficam na Mundpay."
      ],
      [
        "Posso ter o mesmo funil em mais de um idioma?",
        "Pode. O modelo global replica o funil em três idiomas, cada um com o seu checkout."
      ]
    ],
    "cta": "Montar meu funil",
    "benefits": {
      "eyebrow": "Por que num lugar só",
      "heading": [
        "Cada etapa ligada.",
        "Cada vazamento à vista."
      ],
      "items": [
        {
          "icon": "conversion-funnel",
          "title": "Um modelo para cada operação",
          "description": "Perpétuo, lançamento, high ticket com aplicação e funil global em três idiomas."
        },
        {
          "icon": "eye",
          "title": "O vazamento tem endereço",
          "description": "Quantos saem entre a página e o checkout, e entre o checkout e o upsell. Com número, não com palpite."
        },
        {
          "icon": "lightning",
          "title": "Upsell sem digitar o cartão",
          "description": "Depois da compra, a oferta seguinte entra com um clique."
        }
      ]
    },
    "steps": {
      "heading": [
        "Escolha, ligue,",
        "acompanhe."
      ],
      "items": [
        {
          "title": "Escolha um modelo",
          "description": "Perpétuo, lançamento, high ticket ou global."
        },
        {
          "title": "Ligue as etapas",
          "description": "Página, checkout, upsell, downsell e obrigado."
        },
        {
          "title": "Acompanhe a conversão",
          "description": "Visitas, vendas e taxa de cada etapa, em tempo real."
        }
      ]
    }
  },
  {
    "slug": "marketplace-publico",
    "referenceSlug": "marketplace",
    "name": "Marketplace com AEO/GEO",
    "group": "sell",
    "icon": "store",
    "summary": "No Google e nas respostas da IA.",
    "title": "Marketplace com AEO/GEO: seu produto no Google e na IA | Mundpay",
    "description": "Cada produto ganha uma página pública, indexada e na língua de quem procura, feita para aparecer no Google e ser citada pelo ChatGPT, pelo Gemini e pelo Perplexity.",
    "eyebrow": "Marketplace Mundpay",
    "heading": [
      "Seu produto no Google.",
      "E na resposta da IA."
    ],
    "introduction": "Cada produto ganha uma página pública, indexada e na língua de quem procura, feita para aparecer no Google e ser citada pelo ChatGPT, pelo Gemini e pelo Perplexity. Venda que chega sem você pagar o clique.",
    "facts": [
      [
        "AEO/GEO",
        "integrado"
      ],
      [
        "1 página",
        "por idioma"
      ],
      [
        "0",
        "custo por clique"
      ]
    ],
    "demos": [
      "marketplace"
    ],
    "related": [
      "afiliados-e-coproducao",
      "ia",
      "checkout"
    ],
    "faq": [
      [
        "O que é AEO e GEO?",
        "São as práticas para um conteúdo aparecer nas respostas dos assistentes de IA (AEO, Answer Engine Optimization; GEO, Generative Engine Optimization), e não só na lista de links do Google."
      ],
      [
        "A venda do marketplace cai no meu checkout?",
        "Cai. A página do marketplace leva ao seu checkout, com as suas ofertas e o seu recebimento."
      ]
    ],
    "cta": "Publicar meu produto",
    "benefits": {
      "eyebrow": "Por que agora",
      "heading": [
        "A busca mudou.",
        "Sua vitrine também."
      ],
      "items": [
        {
          "icon": "store",
          "title": "Página própria, indexada",
          "description": "Um endereço público no domínio da Mundpay, que o Google já conhece e rastreia todo dia."
        },
        {
          "icon": "language",
          "title": "Na língua de quem procura",
          "description": "Quem busca em espanhol cai na versão em espanhol, com preço em peso."
        },
        {
          "icon": "ai",
          "title": "Feita para a IA citar",
          "description": "Preço, avaliação e perguntas em dados estruturados, o formato que os assistentes usam para recomendar."
        }
      ]
    },
    "steps": {
      "heading": [
        "Publique uma vez.",
        "Seja achado no mundo."
      ],
      "items": [
        {
          "title": "Ative a vitrine",
          "description": "Escolha quais produtos entram no marketplace."
        },
        {
          "title": "Complete a página",
          "description": "Descrição, avaliações e perguntas, em cada idioma."
        },
        {
          "title": "Venda sem anúncio",
          "description": "O comprador acha no Google ou na IA e compra no seu checkout."
        }
      ]
    }
  },
  {
    "slug": "direct-response",
    "referenceSlug": "direct-response",
    "name": "Direct response",
    "group": "receive",
    "icon": "target",
    "summary": "O fluxo da sua operação, desenhado por um especialista.",
    "title": "O gateway de direct response: fluxo de adquirente sob medida | Mundpay",
    "description": "Na Mundpay, um especialista estuda a sua operação e desenha a ordem das adquirentes e as regras de nova tentativa para ela. Lançamento, perpétuo, high ticket, assinatura e venda internacional, cada um com o seu fluxo.",
    "eyebrow": "Direct response",
    "heading": [
      "Somos o gateway de direct response.",
      "Cada operação tem o seu fluxo."
    ],
    "introduction": "Um especialista estuda o seu produto, o ticket, os países e o tipo de tráfego, e desenha a ordem das adquirentes e as regras de nova tentativa para a sua operação. Depois acompanha a aprovação e ajusta a rota quando o dado pede.",
    "facts": [
      [
        "1",
        "especialista na sua operação"
      ],
      [
        "5",
        "tipos de operação"
      ],
      [
        "97%",
        "de aprovação"
      ]
    ],
    "demos": [
      "direct-response"
    ],
    "related": [
      "smart-multitry",
      "performance",
      "checkout"
    ],
    "faq": [
      [
        "O que é um fluxo de adquirente e de tentativa?",
        "É a ordem em que a venda passa pelas adquirentes e o que acontece em cada recusa: tentar de novo em outra rota, pedir a confirmação do banco ou oferecer outro meio de pagamento. Na Mundpay esse fluxo é desenhado para a sua operação, não é o mesmo para todo mundo."
      ],
      [
        "Por que lançamento e perpétuo precisam de fluxos diferentes?",
        "Porque recusam por motivos diferentes. No lançamento o risco é o volume do pico; no perpétuo, a recusa genérica do dia a dia; no high ticket, o limite do cartão; na assinatura, a renovação sem o comprador na tela."
      ],
      [
        "Quem desenha o fluxo?",
        "Um especialista da Mundpay, a partir do raio-X da sua operação. Ele acompanha a aprovação com você e ajusta a rota quando o dado pede."
      ],
      [
        "Isso tem custo a mais?",
        "O atendimento faz parte da conta. Você paga a taxa por venda aprovada, sem mensalidade."
      ]
    ],
    "cta": "Falar com um especialista",
    "benefits": {
      "eyebrow": "Por que somos melhores",
      "heading": [
        "Venda paga por tráfego",
        "não pode morrer no pagamento."
      ],
      "items": [
        {
          "icon": "target",
          "title": "Feito para quem compra tráfego",
          "description": "Cada recusa é um clique que você já pagou. O fluxo existe para essa venda não voltar para o anúncio."
        },
        {
          "icon": "multitry",
          "title": "A rota certa para cada operação",
          "description": "Pico de lançamento, ticket alto e renovação recusam por motivos diferentes. Cada um ganha regras próprias.",
          "href": "/smart-multitry/"
        },
        {
          "icon": "chat",
          "title": "Gente que conhece a sua operação",
          "description": "Um especialista acompanha a aprovação com você e muda a rota quando o dado pede. Não é ticket na fila."
        }
      ]
    },
    "steps": {
      "heading": [
        "Conte a operação.",
        "Receba o fluxo."
      ],
      "items": [
        {
          "title": "Raio-X da operação",
          "description": "Produto, ticket, países e tipo de tráfego, numa conversa com o especialista."
        },
        {
          "title": "Fluxo desenhado",
          "description": "A ordem das adquirentes e as regras de nova tentativa para a sua operação."
        },
        {
          "title": "Ajuste contínuo",
          "description": "O especialista acompanha a aprovação e ajusta a rota."
        }
      ]
    }
  },
  {
    "slug": "smart-multitry",
    "referenceSlug": "smart-multitry",
    "name": "Smart Multitry",
    "group": "receive",
    "icon": "multitry",
    "summary": "Recusou, tenta outra adquirente.",
    "title": "Smart Multitry: 97% de aprovação no cartão | Mundpay",
    "description": "Quando uma adquirente recusa o cartão, a Mundpay reprocessa a transação em outra em milissegundos, antes de o comprador desistir. Antifraude com IA incluído.",
    "eyebrow": "Smart Multitry",
    "heading": [
      "Recusou num banco.",
      "Aprova no outro."
    ],
    "introduction": "Quando uma adquirente recusa o cartão, a Mundpay reprocessa a transação em outra em milissegundos, antes de o comprador desistir. É assim que a aprovação chega a 97%.",
    "facts": [
      [
        "97%",
        "de aprovação"
      ],
      [
        "ms",
        "para tentar de novo"
      ],
      [
        "IA",
        "no antifraude"
      ]
    ],
    "demos": [
      "multitry"
    ],
    "related": [
      "direct-response",
      "performance",
      "checkout"
    ],
    "faq": [
      [
        "O que é o Smart Multitry?",
        "Quando um banco recusa o pagamento, a Mundpay reprocessa a transação em outra adquirente automaticamente. Venda que seria perdida por uma recusa pontual ganha uma segunda chance."
      ],
      [
        "O comprador vê as tentativas?",
        "Não. Para ele é uma compra só. A nova tentativa acontece por trás, em milissegundos."
      ],
      [
        "Isso pode gerar cobrança duplicada?",
        "Não. Só a tentativa aprovada vira cobrança. As recusadas não cobram nada."
      ]
    ],
    "cta": "Aprovar mais vendas",
    "benefits": {
      "eyebrow": "Por que aprova mais",
      "heading": [
        "Recusa pontual",
        "não é venda perdida."
      ],
      "items": [
        {
          "icon": "multitry",
          "title": "Mais de uma adquirente",
          "description": "Se uma recusa, a transação segue para a próxima, sem o comprador perceber."
        },
        {
          "icon": "globe",
          "title": "Feito para cartão de fora",
          "description": "Recusas comuns na venda internacional, como autenticação e emissor indisponível, ganham uma segunda chance."
        },
        {
          "icon": "shield",
          "title": "Antifraude que não barra cliente bom",
          "description": "A IA separa o golpista do comprador legítimo, para você não perder venda boa por excesso de cuidado."
        }
      ]
    },
    "steps": {
      "heading": [
        "Um cartão.",
        "Mais de uma chance."
      ],
      "items": [
        {
          "title": "O comprador paga",
          "description": "Digita o cartão uma vez só."
        },
        {
          "title": "Recusou? Outra rota",
          "description": "A Mundpay tenta em outra adquirente em milissegundos."
        },
        {
          "title": "Aprovado",
          "description": "O acesso é liberado e a venda aparece no painel."
        }
      ]
    }
  },
  {
    "slug": "carteiras-digitais",
    "referenceSlug": "carteiras-digitais",
    "name": "Carteiras digitais",
    "group": "receive",
    "icon": "wallet",
    "summary": "37 carteiras, de Apple Pay a Alipay.",
    "title": "Carteiras digitais no checkout: Apple Pay, Google Pay, Alipay e mais | Mundpay",
    "description": "Apple Pay e Google Pay no mundo inteiro e 35 carteiras locais, de MB WAY e Bizum a Alipay, Kakao Pay e GCash. Pagamento com um toque, sem digitar cartão.",
    "eyebrow": "Carteiras digitais",
    "heading": [
      "Sem digitar cartão.",
      "Um toque, 37 carteiras."
    ],
    "introduction": "Apple Pay e Google Pay em todos os países, e as carteiras que cada país usa no dia a dia: MB WAY em Portugal, Bizum na Espanha, Alipay e WeChat Pay na China, GCash nas Filipinas. O comprador confirma no celular e pronto.",
    "facts": [
      [
        "37",
        "carteiras"
      ],
      [
        "2",
        "globais"
      ],
      [
        "1 toque",
        "para pagar"
      ]
    ],
    "demos": [
      "wallets"
    ],
    "related": [
      "cobertura",
      "checkout",
      "smart-multitry"
    ],
    "faq": [
      [
        "Apple Pay aparece para todo mundo?",
        "Aparece para quem compra num aparelho e navegador compatíveis. O checkout esconde o que o comprador não consegue usar."
      ],
      [
        "Quais carteiras funcionam em cada país?",
        "A lista desta página vem da tabela de métodos da Mundpay. A disponibilidade pode variar por país, moeda e tipo de produto."
      ]
    ],
    "cta": "Ativar no meu checkout",
    "benefits": {
      "eyebrow": "Por que carteira",
      "heading": [
        "Menos campo.",
        "Menos abandono."
      ],
      "items": [
        {
          "icon": "lightning",
          "title": "Um toque no lugar de um formulário",
          "description": "Quem paga com carteira não digita número, validade nem código."
        },
        {
          "icon": "shield",
          "title": "A autenticação é do comprador",
          "description": "Biometria ou PIN no celular dele. O cartão fica guardado na carteira."
        },
        {
          "icon": "globe",
          "title": "A carteira que o país usa",
          "description": "Na Ásia e em boa parte da Europa, a carteira é o jeito normal de pagar."
        }
      ]
    },
    "steps": {
      "heading": [
        "Ative uma vez.",
        "Aparece onde faz sentido."
      ],
      "items": [
        {
          "title": "Ative as carteiras",
          "description": "No painel, nos métodos do checkout."
        },
        {
          "title": "O checkout escolhe",
          "description": "Mostra só as carteiras do país e do aparelho de quem compra."
        },
        {
          "title": "Aprovado em segundos",
          "description": "A confirmação chega e o acesso é liberado."
        }
      ]
    }
  },
  {
    "slug": "seguranca",
    "referenceSlug": "seguranca",
    "name": "Segurança e antifraude",
    "group": "receive",
    "icon": "shield",
    "summary": "IA que barra o golpe, não o cliente.",
    "title": "Antifraude com IA e segurança de pagamento | Mundpay",
    "description": "Antifraude com IA em cada transação, checkout no padrão PCI DSS e Smart Multitry para a recusa pontual. Proteção que barra o golpe sem barrar o cliente bom, em 190+ países.",
    "eyebrow": "Segurança",
    "heading": [
      "Barra o golpe.",
      "Deixa o cliente passar."
    ],
    "introduction": "Cada compra passa por uma análise de risco com IA antes de chegar ao banco. O golpista para ali. O comprador legítimo segue, e se o banco recusar por motivo pontual, o Smart Multitry tenta de novo.",
    "facts": [
      [
        "IA",
        "em cada transação"
      ],
      [
        "PCI DSS",
        "dados de cartão"
      ],
      [
        "97%",
        "de aprovação"
      ]
    ],
    "demos": [
      "risk",
      "multitry"
    ],
    "related": [
      "smart-multitry",
      "performance",
      "checkout"
    ],
    "faq": [
      [
        "O antifraude tem custo extra?",
        "Não. O antifraude com IA já vem incluído na taxa da venda."
      ],
      [
        "O que é PCI DSS?",
        "É o padrão de segurança da indústria de cartões para guardar e processar dados de cartão. O checkout da Mundpay opera nesse padrão."
      ],
      [
        "E se uma venda boa for recusada?",
        "A recusa pontual do banco ganha outra tentativa com o Smart Multitry, em outra adquirente, sem o comprador digitar o cartão de novo."
      ]
    ],
    "cta": "Vender com proteção",
    "benefits": {
      "eyebrow": "Por que importa",
      "heading": [
        "Fraude custa caro.",
        "Recusa errada também."
      ],
      "items": [
        {
          "icon": "shield",
          "title": "Golpe barrado antes do banco",
          "description": "A análise lê o contexto da compra: país, aparelho, ritmo de tentativas e histórico."
        },
        {
          "icon": "multitry",
          "title": "Cliente bom não paga o pato",
          "description": "Antifraude rígido demais recusa quem ia comprar. O equilíbrio é o que sustenta os 97%."
        },
        {
          "icon": "eye",
          "title": "Tudo visível no painel",
          "description": "Cada pagamento aparece com o status e o motivo, para você acompanhar a operação."
        }
      ]
    },
    "steps": {
      "heading": [
        "Analisa, decide,",
        "tenta de novo."
      ],
      "items": [
        {
          "title": "A compra chega",
          "description": "Com os dados do pedido, do aparelho e do pagamento."
        },
        {
          "title": "A IA dá o risco",
          "description": "Aprova, pede a confirmação do banco quando faz sentido ou barra."
        },
        {
          "title": "Recusa pontual não é o fim",
          "description": "O Smart Multitry leva a compra para outra adquirente."
        }
      ]
    }
  },
  {
    "slug": "assinaturas",
    "referenceSlug": "assinaturas",
    "name": "Assinaturas",
    "group": "deliver",
    "icon": "recurring",
    "summary": "Recorrência em qualquer moeda.",
    "title": "Assinaturas e cobrança recorrente em qualquer moeda | Mundpay",
    "description": "Planos mensais, trimestrais ou anuais em qualquer moeda, com renovação automática, nova tentativa quando o pagamento é recusado e receita recorrente no painel.",
    "eyebrow": "Assinaturas",
    "heading": [
      "Vendeu uma vez.",
      "Recebe todo ciclo."
    ],
    "introduction": "Planos mensais, trimestrais ou anuais em qualquer moeda, com renovação automática e nova tentativa quando o pagamento é recusado. A receita recorrente aparece no painel, mês a mês.",
    "facts": [
      [
        "3",
        "ciclos de cobrança"
      ],
      [
        "qualquer",
        "moeda"
      ],
      [
        "automática",
        "a nova tentativa"
      ]
    ],
    "demos": [
      "subscriptions"
    ],
    "related": [
      "area-de-membros",
      "direct-response",
      "relatorios"
    ],
    "faq": [
      [
        "Posso vender assinatura para fora do Brasil?",
        "Pode. O plano é cobrado na moeda do assinante, com os mesmos ciclos e regras."
      ],
      [
        "O que acontece quando a renovação é recusada?",
        "A Mundpay faz uma nova tentativa automática, no fluxo de tentativa desenhado para a sua operação. Se o pagamento for confirmado, o ciclo segue normalmente."
      ]
    ],
    "cta": "Criar meu plano",
    "benefits": {
      "eyebrow": "Por que recorrência",
      "heading": [
        "Recorrência",
        "sem planilha."
      ],
      "items": [
        {
          "icon": "clock",
          "title": "O ritmo que você escolher",
          "description": "Cobrança mensal, trimestral ou anual, com ou sem período de teste."
        },
        {
          "icon": "multitry",
          "title": "Recusa não vira cancelamento",
          "description": "Quando a renovação é recusada, a Mundpay tenta de novo por outra rota antes de cortar o acesso."
        },
        {
          "icon": "report",
          "title": "Receita recorrente no painel",
          "description": "Assinantes ativos, renovações e cancelamentos, mês a mês e por país."
        }
      ]
    },
    "steps": {
      "heading": [
        "Crie o plano.",
        "O resto se repete."
      ],
      "items": [
        {
          "title": "Crie o plano",
          "description": "Preço, moeda e frequência da cobrança."
        },
        {
          "title": "Escolha o que ele libera",
          "description": "Área de membros, comunidade ou acesso ao seu SaaS."
        },
        {
          "title": "Acompanhe cada ciclo",
          "description": "Renovações, novas tentativas e cancelamentos no painel."
        }
      ]
    }
  },
  {
    "slug": "afiliados-e-coproducao",
    "referenceSlug": "afiliados-e-coproducao",
    "name": "Afiliados e coprodução",
    "group": "grow",
    "icon": "affiliates",
    "summary": "Comissão dividida na hora.",
    "title": "Afiliados e coprodução com comissão dividida na hora | Mundpay",
    "description": "Produtor, coprodutor e afiliado com a comissão separada no momento da venda, de qualquer país. Cada um com o próprio link, o próprio painel e a própria parte.",
    "eyebrow": "Afiliados e coprodução",
    "heading": [
      "Uma venda.",
      "Cada um com a sua parte."
    ],
    "introduction": "Produtor, coprodutor e afiliado com a comissão separada no momento da venda, de qualquer país. Ninguém espera repasse e ninguém faz conta no fim do mês.",
    "facts": [
      [
        "na hora",
        "a divisão"
      ],
      [
        "qualquer",
        "país"
      ],
      [
        "3",
        "papéis por venda"
      ]
    ],
    "demos": [
      "affiliates"
    ],
    "related": [
      "marketplace-publico",
      "funil-de-vendas",
      "relatorios"
    ],
    "faq": [
      [
        "Quando o afiliado recebe?",
        "A comissão é separada na aprovação da venda e segue o prazo de saque da conta de quem recebe."
      ],
      [
        "O afiliado precisa estar no Brasil?",
        "Não. Afiliados e coprodutores podem ser de qualquer país."
      ]
    ],
    "cta": "Abrir meu programa",
    "benefits": {
      "eyebrow": "Por que parceria",
      "heading": [
        "Parceria boa",
        "começa com conta clara."
      ],
      "items": [
        {
          "icon": "lightning",
          "title": "Divisão automática",
          "description": "A parte de cada um é separada na aprovação da venda."
        },
        {
          "icon": "globe",
          "title": "Afiliado de fora do Brasil",
          "description": "Um afiliado no México vende para o público dele, na moeda dele, e a parte dele sai sozinha."
        },
        {
          "icon": "affiliates",
          "title": "Coprodução registrada",
          "description": "O percentual do coprodutor fica gravado no produto e aparece em cada venda."
        }
      ]
    },
    "steps": {
      "heading": [
        "Defina uma vez.",
        "Divide em toda venda."
      ],
      "items": [
        {
          "title": "Defina as comissões",
          "description": "Percentual do afiliado e do coprodutor em cada produto."
        },
        {
          "title": "Convide os parceiros",
          "description": "Cada um com o próprio link e o próprio painel."
        },
        {
          "title": "Acompanhe cada venda",
          "description": "Quem vendeu, de onde e quanto ficou para cada um."
        }
      ]
    }
  },
  {
    "slug": "area-de-membros",
    "referenceSlug": "area-de-membros",
    "name": "Área de membros",
    "group": "deliver",
    "icon": "members",
    "summary": "Acesso no segundo da aprovação.",
    "title": "Área de membros com acesso na hora e na língua do aluno | Mundpay",
    "description": "O acesso chega no segundo da aprovação, numa área de membros com a sua marca e na língua do aluno. Módulos e progresso, sem outra ferramenta.",
    "eyebrow": "Área de membros",
    "heading": [
      "Aprovou.",
      "O aluno já está dentro."
    ],
    "introduction": "O acesso chega no segundo da aprovação, numa área de membros com a sua marca e na língua do aluno. Módulos, aulas e progresso, sem contratar outra ferramenta.",
    "facts": [
      [
        "1 s",
        "da aprovação ao acesso"
      ],
      [
        "na língua",
        "do aluno"
      ],
      [
        "sua",
        "marca"
      ]
    ],
    "demos": [
      "members"
    ],
    "related": [
      "assinaturas",
      "afiliados-e-coproducao",
      "checkout"
    ],
    "faq": [
      [
        "Preciso de outra plataforma para hospedar o curso?",
        "Não. A área de membros faz parte da conta. Se você já usa outra, as integrações liberam o acesso lá também."
      ],
      [
        "O aluno de fora vê a área em outro idioma?",
        "Vê. Menus e botões seguem o idioma do aluno."
      ]
    ],
    "cta": "Criar minha área de membros",
    "benefits": {
      "eyebrow": "Por que entregar aqui",
      "heading": [
        "A entrega",
        "também vende."
      ],
      "items": [
        {
          "icon": "lightning",
          "title": "Acesso sem espera",
          "description": "Pagamento confirmado, e-mail de acesso enviado e aluno dentro, no mesmo instante."
        },
        {
          "icon": "builder",
          "title": "Com a sua marca",
          "description": "Capa, cores e logo do seu produto, do login à última aula."
        },
        {
          "icon": "language",
          "title": "Na língua do aluno",
          "description": "Menus e botões no idioma de quem comprou. O aluno de fora se sente em casa."
        }
      ]
    },
    "steps": {
      "heading": [
        "Suba as aulas.",
        "A venda libera o acesso."
      ],
      "items": [
        {
          "title": "Suba os módulos",
          "description": "Aulas, materiais e a ordem de cada uma."
        },
        {
          "title": "Ligue ao produto",
          "description": "Cada venda aprovada libera o acesso sozinha."
        },
        {
          "title": "Acompanhe o progresso",
          "description": "Quem começou, quem parou e quem terminou."
        }
      ]
    }
  },
  {
    "slug": "relatorios",
    "referenceSlug": "relatorios",
    "name": "Relatórios sob medida",
    "group": "grow",
    "icon": "report",
    "summary": "Escolha o dado, o painel se monta.",
    "title": "Relatórios de vendas por país, método e moeda | Mundpay",
    "description": "Vendas, aprovação, métodos e países em tempo real, e um relatório que se monta com o dado que você escolher. Toda segunda, no seu e-mail.",
    "eyebrow": "Relatórios",
    "heading": [
      "Seus números.",
      "Do jeito que você lê."
    ],
    "introduction": "Vendas, aprovação, métodos e países em tempo real, e um relatório que se monta sozinho com o dado que você escolher. Toda segunda, no seu e-mail.",
    "facts": [
      [
        "tempo real",
        "as vendas"
      ],
      [
        "por país",
        "e por método"
      ],
      [
        "toda segunda",
        "no e-mail"
      ]
    ],
    "demos": [
      "dashboard",
      "reports"
    ],
    "related": [
      "direct-response",
      "funil-de-vendas",
      "ia"
    ],
    "faq": [
      [
        "Consigo ver as vendas em dólar e em real?",
        "Consegue. O painel alterna a moeda de exibição e mantém o valor original de cada venda."
      ],
      [
        "Os dados atualizam em tempo real?",
        "Sim. Cada venda aprovada aparece no painel no momento em que acontece."
      ]
    ],
    "cta": "Ver meu painel",
    "benefits": {
      "eyebrow": "Por que medir",
      "heading": [
        "Dado espalhado",
        "não decide nada."
      ],
      "items": [
        {
          "icon": "globe",
          "title": "Internacional e Brasil lado a lado",
          "description": "Quanto da receita já vem de fora e em que ritmo cresce."
        },
        {
          "icon": "multitry",
          "title": "Aprovação por país e método",
          "description": "Onde o pagamento é recusado e onde vale ativar outro método."
        },
        {
          "icon": "report",
          "title": "O relatório que você escolhe",
          "description": "Escolha os dados e o painel se monta. Salve como modelo e receba por e-mail."
        }
      ]
    },
    "steps": {
      "heading": [
        "Escolha o dado.",
        "O painel se monta."
      ],
      "items": [
        {
          "title": "Escolha os dados",
          "description": "Vendas, aprovação, países, métodos, ticket e recorrência."
        },
        {
          "title": "Filtre período e moeda",
          "description": "7, 30 ou 90 dias, em real ou em dólar."
        },
        {
          "title": "Receba toda segunda",
          "description": "O modelo salvo chega no seu e-mail."
        }
      ]
    }
  },
  {
    "slug": "ia",
    "referenceSlug": "ia",
    "name": "IA no ChatGPT e no Claude",
    "group": "integrate",
    "icon": "ai",
    "summary": "Sua conta numa conversa.",
    "title": "Mundpay no ChatGPT e no Claude: sua conta numa conversa | Mundpay",
    "description": "Conecte a Mundpay ao ChatGPT ou ao Claude. A IA cria a oferta, abre o checkout em outras moedas e lê as vendas por país, e você define o que ela pode fazer.",
    "eyebrow": "Mundpay + IA",
    "heading": [
      "Sua conta Mundpay",
      "numa conversa."
    ],
    "introduction": "Conecte a conta ao ChatGPT ou ao Claude. A IA cria a oferta, abre o checkout em outras moedas e lê as vendas por país, do pedido ao resultado. Você decide o que ela pode fazer.",
    "facts": [
      [
        "ChatGPT",
        "e Claude"
      ],
      [
        "você define",
        "as permissões"
      ],
      [
        "saque",
        "sempre bloqueado"
      ]
    ],
    "demos": [
      "ai"
    ],
    "related": [
      "developers",
      "relatorios",
      "direct-response"
    ],
    "faq": [
      [
        "A IA pode sacar o meu dinheiro?",
        "Não. O acesso da IA não inclui saque nem alteração de dados bancários."
      ],
      [
        "Preciso saber programar para conectar?",
        "Não. A conexão é feita por autorização, direto no assistente."
      ]
    ],
    "cta": "Conectar minha conta",
    "benefits": {
      "eyebrow": "O que pedir",
      "heading": [
        "Menos painel.",
        "Mais pedido."
      ],
      "items": [
        {
          "icon": "globe",
          "title": "Lance uma oferta global",
          "description": "Produto, checkout e order bump criados a partir de uma frase."
        },
        {
          "icon": "chat",
          "title": "Pergunte às suas vendas",
          "description": "Quanto vendeu no México esta semana? Onde a aprovação caiu?"
        },
        {
          "icon": "payment-method",
          "title": "Ajuste o checkout na conversa",
          "description": "Peça para mostrar o método local antes do cartão e a IA muda o checkout do país."
        }
      ]
    },
    "steps": {
      "heading": [
        "Conecte, limite,",
        "converse."
      ],
      "items": [
        {
          "title": "Conecte a conta",
          "description": "Autorize a Mundpay no ChatGPT ou no Claude."
        },
        {
          "title": "Escolha o que a IA pode fazer",
          "description": "Ler vendas, criar produtos, ajustar checkouts. Saque fica de fora."
        },
        {
          "title": "Converse",
          "description": "Cada pedido vira uma ação registrada na sua conta."
        }
      ]
    }
  },
  {
    "slug": "performance",
    "referenceSlug": "performance",
    "name": "Performance",
    "group": "receive",
    "icon": "analytics",
    "summary": "Quanto sobra no fim do mês.",
    "title": "Taxa barata ou aprovação alta? Calcule quanto sobra | Mundpay",
    "description": "Coloque o seu faturamento, escolha de onde você vem e veja quanto sobra por mês com 97% de aprovação. Taxas públicas das plataformas consultadas em 16/09/2026.",
    "eyebrow": "Performance",
    "heading": [
      "Taxa barata",
      "não paga venda recusada."
    ],
    "introduction": "O que sobra no fim do mês depende de quantas vendas são aprovadas, não só da taxa. Escolha de onde você vem, coloque o seu faturamento e veja quanto fica com a Mundpay.",
    "facts": [
      [
        "97%",
        "de aprovação"
      ],
      [
        "7,99% + R$ 1,50",
        "no cartão"
      ],
      [
        "0",
        "mensalidade"
      ]
    ],
    "demos": [
      "performance"
    ],
    "related": [
      "smart-multitry",
      "taxas",
      "checkout"
    ],
    "faq": [
      [
        "De onde vêm as taxas das outras plataformas?",
        "Das páginas públicas de cada plataforma, consultadas em 16/09/2026. Se alguma mudar, a calculadora é atualizada."
      ],
      [
        "Por que a aprovação pesa tanto?",
        "Cada venda recusada é receita que não entra, e o custo para trazer aquele comprador já foi pago. Alguns pontos de aprovação a mais costumam valer mais que a diferença de taxa."
      ]
    ],
    "cta": "Calcular com meus números",
    "ctaHref": "#performance",
    "benefits": {
      "eyebrow": "De onde vem",
      "heading": [
        "Aprovação alta",
        "não é sorte."
      ],
      "items": [
        {
          "icon": "multitry",
          "title": "Smart Multitry",
          "description": "Recusou numa adquirente, tenta na outra em milissegundos.",
          "href": "/smart-multitry/"
        },
        {
          "icon": "checkout",
          "title": "Checkout local",
          "description": "Moeda, idioma e método do país tiram atrito e abandono.",
          "href": "/checkout/"
        },
        {
          "icon": "target",
          "title": "Fluxo sob medida",
          "description": "Um especialista desenha a rota de adquirente e de tentativa da sua operação.",
          "href": "/direct-response/"
        }
      ]
    },
    "steps": {
      "heading": [
        "Três números.",
        "Uma resposta."
      ],
      "items": [
        {
          "title": "Escolha de onde você vem",
          "description": "A taxa pública da plataforma entra sozinha."
        },
        {
          "title": "Coloque seu faturamento",
          "description": "Faturamento mensal, ticket médio e aprovação atual."
        },
        {
          "title": "Compare o que sobra",
          "description": "Por mês e por ano, com a diferença explicada."
        }
      ]
    }
  },
  {
    "slug": "taxas",
    "referenceSlug": "taxas",
    "name": "Taxas e saque",
    "group": "receive",
    "icon": "fee",
    "summary": "Só paga quando vende.",
    "title": "Taxas da Mundpay: Pix, cartão e venda internacional | Mundpay",
    "description": "Pix 5,99% + R$ 1,50 no mesmo dia, cartão 7,99% + R$ 1,50 em até 2 dias e venda internacional 9,90% + US$ 0,50 em até 3 dias. Sem mensalidade e sem adesão.",
    "eyebrow": "Taxas",
    "heading": [
      "Taxa clara.",
      "Sem mensalidade."
    ],
    "introduction": "No Brasil, 5,99% + R$ 1,50 no Pix e 7,99% + R$ 1,50 no cartão. Na venda internacional, 9,90% + US$ 0,50. Sem mensalidade, sem adesão, e o simulador mostra quanto chega de cada venda.",
    "facts": [
      [
        "0",
        "mensalidade"
      ],
      [
        "mesmo dia",
        "no Pix"
      ],
      [
        "D+3",
        "na venda global"
      ]
    ],
    "demos": [
      "pricing"
    ],
    "related": [
      "performance",
      "cobertura",
      "smart-multitry"
    ],
    "faq": [
      [
        "Quanto custa vender na Mundpay?",
        "No Brasil, 5,99% + R$ 1,50 no Pix, com recebimento no mesmo dia, e 7,99% + R$ 1,50 no cartão, em até 2 dias. Na venda internacional, 9,90% + US$ 0,50, em até 3 dias. Sem mensalidade e sem adesão."
      ],
      [
        "Operação grande tem condição diferente?",
        "Tem. Acima de US$ 100 mil por mês, a taxa é negociada sob medida com o time."
      ],
      [
        "A moeda da compra é a mesma do meu recebimento?",
        "Não necessariamente. O comprador paga na moeda dele e o recebimento segue a moeda e as condições da sua conta. Conversão, taxas e prazos ficam visíveis no painel antes do saque."
      ]
    ],
    "cta": "Criar conta grátis",
    "pricingTable": true,
    "steps": {
      "heading": [
        "Vendeu, descontou,",
        "caiu na conta."
      ],
      "items": [
        {
          "title": "A venda é aprovada",
          "description": "A taxa só existe quando a venda existe."
        },
        {
          "title": "O valor líquido aparece",
          "description": "Taxa, conversão e prazo visíveis no painel, venda a venda."
        },
        {
          "title": "Você saca",
          "description": "No mesmo dia no Pix, em até 2 dias no cartão e em até 3 na venda global."
        }
      ]
    }
  },
  {
    "slug": "cobertura",
    "referenceSlug": "cobertura",
    "name": "Países e métodos",
    "group": "global",
    "icon": "globe",
    "summary": "190+ países, 130 moedas.",
    "title": "Venda para 190+ países, em 130 moedas e 300+ métodos | Mundpay",
    "description": "Escolha um país e veja como o seu checkout aparece para quem compra de lá: idioma, moeda e métodos locais. Mais de 190 países, 130 moedas e 300+ métodos.",
    "eyebrow": "Venda global",
    "heading": [
      "Criado aqui.",
      "Comprado no mundo inteiro."
    ],
    "introduction": "Mais de 190 países, 130 moedas e 300+ métodos de pagamento. Gire o globo, escolha um país e veja como o seu checkout aparece para quem compra de lá.",
    "facts": [
      [
        "190+",
        "países"
      ],
      [
        "130",
        "moedas"
      ],
      [
        "300+",
        "métodos"
      ]
    ],
    "demos": [
      "coverage",
      "methods-explorer"
    ],
    "related": [
      "checkout",
      "taxas",
      "smart-multitry"
    ],
    "faq": [
      [
        "Para quantos países eu consigo vender?",
        "Mais de 190 países, em 130 moedas e com mais de 300 métodos de pagamento, incluindo cartões internacionais, carteiras digitais e meios locais. A disponibilidade de cada método varia por país."
      ],
      [
        "Todos os métodos aparecem em todos os países?",
        "Não. Os métodos variam por país e também podem depender do dispositivo, da moeda e da configuração do checkout. O checkout mostra ao comprador só o que faz sentido para ele."
      ],
      [
        "Preciso de empresa lá fora para vender?",
        "Não. O comprador paga no país dele, com o método dele, e você recebe pela sua conta Mundpay."
      ]
    ],
    "cta": "Começar a vender global",
    "ctaHref": "#criar",
    "benefits": {
      "eyebrow": "Por que local",
      "heading": [
        "O mundo não paga",
        "do mesmo jeito."
      ],
      "items": [
        {
          "icon": "payment-method",
          "title": "América Latina",
          "description": "No México, OXXO e SPEI. Na Colômbia, Nequi e PSE. Boa parte do público nem usa cartão."
        },
        {
          "icon": "currency",
          "title": "Europa",
          "description": "SEPA, iDEAL, BLIK, MB WAY e Multibanco. Cada país com o seu método de confiança."
        },
        {
          "icon": "globe",
          "title": "Ásia e além",
          "description": "UPI na Índia, Alipay e WeChat Pay na China, M-Pesa no Quênia."
        }
      ]
    },
    "steps": {
      "heading": [
        "Um preço.",
        "O mundo inteiro."
      ],
      "items": [
        {
          "title": "Defina o preço",
          "description": "O preço base vira a moeda de cada comprador."
        },
        {
          "title": "O checkout detecta o país",
          "description": "Idioma, moeda e métodos locais aparecem sozinhos."
        },
        {
          "title": "Você recebe",
          "description": "Em até 3 dias, na moeda e nas condições da sua conta."
        }
      ]
    }
  },
  {
    "slug": "developers",
    "referenceSlug": "developers",
    "name": "API para desenvolvedores",
    "group": "integrate",
    "icon": "api",
    "summary": "Integre seu SaaS e seu app.",
    "title": "API de pagamentos globais: REST, webhooks e SDKs | Mundpay",
    "description": "API REST, webhooks assinados, sandbox completo e SDKs em Node.js, Python e PHP para cobrar em 190+ países a partir do seu produto. E um servidor MCP para a sua IA.",
    "eyebrow": "Developers",
    "heading": [
      "Sua aplicação.",
      "Cobrando no mundo inteiro."
    ],
    "introduction": "API REST, webhooks assinados e sandbox completo. Crie cobranças, assinaturas e checkouts de dentro do seu produto e receba cada evento em tempo real, em qualquer moeda.",
    "facts": [
      [
        "REST",
        "+ JSON"
      ],
      [
        "HMAC",
        "em cada webhook"
      ],
      [
        "3",
        "SDKs"
      ]
    ],
    "demos": [
      "api"
    ],
    "related": [
      "ia",
      "assinaturas",
      "relatorios"
    ],
    "faq": [
      [
        "Existe ambiente de testes?",
        "Existe. O sandbox simula qualquer país, moeda e método sem dinheiro de verdade."
      ],
      [
        "A IA consegue operar a conta pela API?",
        "Consegue, pelo servidor MCP da Mundpay, com as permissões que você liberar."
      ]
    ],
    "cta": "Pedir acesso à documentação",
    "ctaHref": "#contato",
    "benefits": {
      "eyebrow": "Por que integrar",
      "heading": [
        "Você escreve o fluxo.",
        "A Mundpay cobra no mundo."
      ],
      "items": [
        {
          "icon": "api",
          "title": "REST + JSON",
          "description": "Cobranças, assinaturas, clientes, reembolsos e saques."
        },
        {
          "icon": "shield",
          "title": "Webhooks assinados",
          "description": "HMAC SHA-256 em cada evento, com nova tentativa automática."
        },
        {
          "icon": "globe",
          "title": "Sandbox completo",
          "description": "Teste qualquer país, moeda e método sem dinheiro de verdade."
        }
      ]
    },
    "steps": {
      "heading": [
        "Chave, chamada,",
        "evento."
      ],
      "items": [
        {
          "title": "Gere a chave",
          "description": "No painel, com as permissões que a integração precisa."
        },
        {
          "title": "Faça a primeira chamada",
          "description": "No sandbox, com o SDK de Node.js, Python ou PHP."
        },
        {
          "title": "Ouça os eventos",
          "description": "Cada pagamento chega no seu webhook, assinado."
        }
      ]
    }
  },
  {
    "slug": "sobre",
    "referenceSlug": "sobre",
    "name": "Sobre a Mundpay",
    "group": "company",
    "icon": "building",
    "summary": "Brasil, Estados Unidos e Estônia.",
    "title": "Sobre a Mundpay: estrutura própria em três países | Mundpay",
    "description": "A Mundpay nasceu no Rio de Janeiro para levar o produto digital ao mundo. Estrutura própria no Brasil, nos Estados Unidos e na Estônia, operando 24 horas.",
    "eyebrow": "Sobre",
    "heading": [
      "Nascemos no Rio.",
      "Para vender no mundo."
    ],
    "introduction": "A Mundpay é a plataforma de pagamento de quem vende produto digital e quer atravessar a fronteira. Estrutura própria no Brasil, nos Estados Unidos e na Estônia, e uma operação que funciona 24 horas.",
    "facts": [
      [
        "2024",
        "fundação"
      ],
      [
        "3",
        "países com estrutura"
      ],
      [
        "24 h",
        "de operação"
      ]
    ],
    "demos": [
      "companies",
      "proof",
      "sellers"
    ],
    "related": [
      "awards",
      "cobertura",
      "performance"
    ],
    "faq": [
      [
        "A Mundpay é uma empresa brasileira?",
        "É. A Mundpay nasceu no Rio de Janeiro (CNPJ 55.009.285/0001-13), com empresas próprias nos Estados Unidos e na Estônia."
      ],
      [
        "Como falo com o time?",
        "Pelo WhatsApp, pelo e-mail ou pela central de ajuda."
      ]
    ],
    "cta": "Criar conta grátis",
    "benefits": {
      "eyebrow": "No que acreditamos",
      "heading": [
        "O produto já está pronto.",
        "Falta atravessar."
      ],
      "items": [
        {
          "icon": "globe",
          "title": "Venda sem fronteira",
          "description": "Quem cria no Brasil vende para o mundo sem abrir empresa lá fora."
        },
        {
          "icon": "analytics",
          "title": "Performance antes de preço",
          "description": "Taxa barata não paga venda recusada. O que importa é quanto chega."
        },
        {
          "icon": "trophy",
          "title": "Cada marco celebrado",
          "description": "Do primeiro US$ 10 mil aos US$ 200 mil, a venda global tem troféu."
        }
      ]
    }
  },
  {
    "slug": "awards",
    "referenceSlug": "awards",
    "name": "Mundpay Awards",
    "group": "company",
    "icon": "trophy",
    "summary": "Placas de US$ 10K a 200K.",
    "title": "Mundpay Awards: placas de US$ 10K a US$ 200K | Mundpay",
    "description": "Quatro marcos em dólar, quatro prêmios. A placa chega em casa com dinheiro de verdade emoldurado. Conheça quem já vende pelo mapa inteiro.",
    "eyebrow": "Mundpay Awards",
    "heading": [
      "Mundpay Awards.",
      "A venda global tem troféu."
    ],
    "introduction": "Quatro marcos em dólar, quatro prêmios. A placa chega em casa com dinheiro de verdade emoldurado, de US$ 10 mil a US$ 200 mil em vendas.",
    "facts": [
      [
        "US$ 10K",
        "a primeira"
      ],
      [
        "4",
        "marcos"
      ],
      [
        "US$ 200K",
        "a dourada"
      ]
    ],
    "demos": [
      "awards",
      "sellers"
    ],
    "related": [
      "cobertura",
      "performance",
      "checkout"
    ],
    "faq": [],
    "cta": "Começar a primeira placa",
    "steps": {
      "heading": [
        "Venda.",
        "A placa vem."
      ],
      "items": [
        {
          "title": "Venda pela Mundpay",
          "description": "Cada venda aprovada conta para o próximo marco."
        },
        {
          "title": "Cruze o marco",
          "description": "US$ 10K, 20K, 100K e 200K."
        },
        {
          "title": "Receba a placa",
          "description": "Com dinheiro de verdade emoldurado, na sua casa."
        }
      ]
    }
  },
  {
    "slug": "metodos-de-pagamento",
    "referenceSlug": "metodos-de-pagamento",
    "name": "Métodos de pagamento",
    "group": "global",
    "icon": "globe",
    "title": "Métodos de pagamento: 108 jeitos de pagar em 53 mercados | Mundpay",
    "summary": "Veja os métodos locais por tipo e por país.",
    "description": "Pix, OXXO, SPEI, MB WAY, iDEAL, BLIK, UPI, Alipay, M-Pesa e cartões: todos os métodos de pagamento do checkout da Mundpay, por tipo e por país.",
    "eyebrow": "Métodos de pagamento",
    "heading": [
      "Todos os jeitos de pagar.",
      "Um checkout só."
    ],
    "introduction": "Cartão em qualquer lugar e, em cada mercado, o método que o comprador já usa no dia a dia. São 108 métodos em 53 mercados, e o checkout mostra o certo para cada país.",
    "facts": [
      [
        "108",
        "métodos"
      ],
      [
        "53",
        "mercados"
      ],
      [
        "8",
        "tipos de pagamento"
      ]
    ],
    "demos": [
      "method-index"
    ],
    "related": [
      "cobertura",
      "checkout",
      "taxas"
    ],
    "cta": "Criar conta grátis",
    "faq": [
      [
        "Todos os métodos aparecem em todos os países?",
        "Não. Os métodos variam por país e também podem depender do dispositivo, da moeda e da configuração do checkout. O checkout mostra ao comprador só o que faz sentido para ele."
      ],
      [
        "Preciso integrar cada método?",
        "Não. Os métodos locais fazem parte do checkout da Mundpay e aparecem para o comprador do país certo."
      ]
    ]
  }
];

export const catalogBySlug = new Map(catalogEntries.map((entry) => [entry.slug, entry]));
