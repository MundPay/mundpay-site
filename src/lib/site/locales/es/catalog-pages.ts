import type { CatalogPageTranslations } from "@/lib/catalog/types";

export const catalogPages = {
  checkout: {
    name: "Checkout global",
    summary: "En el idioma, la moneda y el método de pago de cada comprador.",
    title: "Checkout global en más de 10 idiomas y 130 monedas | Mundpay",
    description: "El checkout de Mundpay muestra el precio en la moneda del comprador, el botón en su idioma y los métodos que ya usa en más de 190 países. Carga en menos de un segundo.",
    eyebrow: "Checkout global",
    heading: [
      "Tu checkout",
      "cobra en"
    ],
    introduction: "Los compradores ven el precio en su moneda, el botón en su idioma y los métodos que ya usan. Configúralo una vez y el checkout se adapta a cada país.",
    facts: [
      ["10+", "idiomas"],
      ["130", "monedas"],
      ["< 1 s", "de carga"]
    ],
    cta: "Crear mi checkout",
    faq: [
      ["¿El checkout se traduce automáticamente?", "Sí. El checkout se adapta al idioma y a la moneda del comprador. Admite más de 10 idiomas, entre ellos inglés, español, francés, alemán, italiano, japonés, mandarín, hindi y árabe."],
      ["¿Todos los métodos están disponibles en todos los países?", "No. Los métodos varían según el país y también pueden depender del dispositivo, la moneda y la configuración del checkout. El comprador ve los métodos disponibles para él."],
      ["¿Puedo seguir vendiendo en Brasil?", "Sí. Usa la misma cuenta para cobrar con Pix y tarjeta en Brasil, y con tarjetas, billeteras y métodos locales en el exterior."]
    ],
    benefits: {
      eyebrow: "Por qué adaptar el checkout",
      heading: [
        "Un checkout desconocido genera dudas.",
        "Uno adaptado al país facilita la compra."
      ],
      items: [
        {
          title: "En el idioma de quien paga",
          description: "El botón, los campos y los avisos aparecen en el idioma del comprador para que pueda completar la compra con confianza."
        },
        {
          title: "Precios que se entienden al instante",
          description: "El importe aparece en moneda local, con el símbolo y el formato del país. Así el comprador sabe exactamente cuánto pagará."
        },
        {
          title: "Métodos que el comprador ya usa",
          description: "Pix en Brasil, OXXO en México, MB WAY en Portugal e iDEAL en Países Bajos. El checkout muestra los métodos relevantes para cada país."
        }
      ]
    },
    steps: {
      heading: [
        "Un producto.",
        "Un checkout para cada país."
      ],
      items: [
        {
          title: "Registra el producto",
          description: "Define el nombre, el precio y la entrega. El precio base se convierte automáticamente a la moneda de cada comprador."
        },
        {
          title: "Ajusta el flujo con un especialista",
          description: "Un especialista diseña el flujo de adquirentes y reintentos para tu operación."
        },
        {
          title: "Comparte un solo enlace",
          description: "El mismo enlace detecta el país del comprador y muestra el idioma, la moneda y los métodos de pago adecuados."
        }
      ]
    }
  },
  "link-de-pagamento": {
    name: "Enlace de pago",
    summary: "Vende desde la conversación, a cualquier país.",
    title: "Enlace de pago internacional para vender por chat | Mundpay",
    description: "Crea un enlace de pago en el panel, envíalo por mensaje y cobra a compradores de cualquier país, en su idioma, en su moneda y con el método que ya usan. Sin sitio web ni código.",
    eyebrow: "Enlace de pago",
    heading: [
      "Envía el enlace.",
      "Cobra en todo el mundo."
    ],
    introduction: "Crea un enlace en el panel y compártelo por WhatsApp, mensaje directo de Instagram o correo. En México verán pesos y OXXO. En Portugal, euros y MB WAY. Sin sitio web ni código.",
    facts: [
      ["1", "enlace para todos los países"],
      ["190+", "países"],
      ["0", "líneas de código"]
    ],
    cta: "Crear mi primer enlace",
    faq: [
      ["¿En qué se diferencia un enlace de pago del checkout?", "Abre el mismo checkout sin pasar primero por una página de ventas. Usa el enlace para vender en una conversación y el checkout para tu sitio o anuncio."],
      ["¿El enlace muestra la moneda del comprador?", "Sí. El precio base se convierte a su moneda y el checkout muestra los métodos de pago de su país."],
      ["¿Puedo enviar el mismo enlace a varios clientes?", "Sí. Cada pago aparece por separado en el panel, con su país, método y estado."]
    ],
    benefits: {
      eyebrow: "Por qué usar un enlace de pago",
      heading: [
        "Cierra la venta",
        "en la propia conversación."
      ],
      items: [
        {
          title: "Cierra la venta por mensaje directo",
          description: "Las mentorías, las consultorías y las ofertas de alto valor se cierran conversando. Envía el enlace en ese mismo canal."
        },
        {
          title: "Un enlace que se adapta a cada país",
          description: "El mismo enlace abre en el idioma y la moneda de quien hace clic, con los métodos de pago de su país."
        },
        {
          title: "¿Pago rechazado? Prueba otra ruta",
          description: "El enlace sigue el mismo flujo de adquirentes y reintentos de tu checkout."
        }
      ]
    },
    steps: {
      heading: [
        "Crea el enlace, envíalo",
        "y cobra."
      ],
      items: [
        {
          title: "Crea el enlace",
          description: "Define el producto, el precio base y los métodos desde el panel."
        },
        {
          title: "Envíalo por tu canal de venta",
          description: "Usa WhatsApp, Instagram, correo o el canal que prefiera tu cliente."
        },
        {
          title: "Recibe el pago",
          description: "Una vez aprobado el pago, se libera el acceso y la venta se acredita en tu cuenta."
        }
      ]
    }
  },
  "order-bump-e-upsell": {
    name: "Order bumps y upsells",
    summary: "Aumenta el valor del pedido con un clic.",
    title: "Order bumps, upsells y downsells con un clic | Mundpay",
    description: "Ofrece un complemento en el checkout, un upsell con un clic en la página de agradecimiento y un downsell si el comprador lo rechaza. No hace falta volver a introducir los datos de la tarjeta, en cualquier moneda.",
    eyebrow: "Order bumps y upsells",
    heading: [
      "Tu cliente ya dijo que sí.",
      "Ofrécele el siguiente paso."
    ],
    introduction: "Añade una oferta con un clic en el checkout y un upsell en la página de agradecimiento sin pedir de nuevo los datos de la tarjeta. Si el comprador lo rechaza, muéstrale un downsell.",
    facts: [
      ["1 clic", "para el upsell"],
      ["0", "veces que se vuelve a ingresar la tarjeta"],
      ["3", "ofertas por compra"]
    ],
    cta: "Crear mi oferta",
    faq: [
      ["¿El comprador tiene que volver a ingresar la tarjeta para el upsell?", "No. El upsell usa el pago que acaba de aprobarse y se acepta con un clic."],
      ["¿El order bump aparece para compradores de otros países?", "Sí. Sigue la configuración del checkout, con texto traducido y el precio en la moneda del comprador."]
    ],
    benefits: {
      eyebrow: "Por qué añadir ofertas",
      heading: [
        "Más valor",
        "en la misma compra."
      ],
      items: [
        {
          title: "Order bump en el checkout",
          description: "Permite añadir con un clic un complemento al producto principal antes de pagar."
        },
        {
          title: "Upsell con un clic",
          description: "Tras aprobarse el pago, aparece la siguiente oferta y se puede aceptar sin llenar otro formulario."
        },
        {
          title: "Downsell si el comprador dice que no",
          description: "Ofrece una alternativa más económica a quien rechace el upsell."
        }
      ]
    },
    steps: {
      heading: [
        "Tres ofertas.",
        "Un solo flujo."
      ],
      items: [
        {
          title: "Elige los productos",
          description: "Selecciona el producto principal, el complemento y las ofertas posteriores a la compra."
        },
        {
          title: "Redacta la oferta",
          description: "Define el título, el precio y el botón, adaptados a cada comprador."
        },
        {
          title: "Conecta las ofertas al embudo",
          description: "El bump va en el checkout, y el upsell y el downsell en la página de agradecimiento."
        }
      ]
    }
  },
  "funil-de-vendas": {
    name: "Embudo de ventas",
    summary: "Del clic al upsell, en un solo panel.",
    title: "Embudos de ventas con checkout, upsells y downsells | Mundpay",
    description: "Conecta tu página, checkout, upsell y downsell en un solo panel y consulta la conversión de cada etapa. Usa plantillas de venta continua, lanzamiento, alto valor y venta global.",
    eyebrow: "Embudo de ventas",
    heading: [
      "Detecta dónde abandonan la compra.",
      "Mejora justo esa etapa."
    ],
    introduction: "Conecta la página, el checkout, el upsell y el downsell en un mismo lugar. Consulta la conversión de cada etapa y corrige donde se pierden las ventas.",
    facts: [
      ["4", "plantillas listas para usar"],
      ["cada etapa", "medida"],
      ["1", "panel"]
    ],
    cta: "Crear mi embudo",
    faq: [
      ["¿Necesito otra herramienta para crear el embudo?", "No. El checkout, el upsell, el downsell y las métricas de cada etapa están en Mundpay."],
      ["¿Puedo usar el mismo embudo en varios idiomas?", "Sí. El modelo global replica el embudo en tres idiomas, cada uno con su propio checkout."]
    ],
    benefits: {
      eyebrow: "Por qué tenerlo todo en un lugar",
      heading: [
        "Todas las etapas conectadas.",
        "Cada abandono a la vista."
      ],
      items: [
        {
          title: "Una plantilla para cada operación",
          description: "Venta continua, lanzamiento, ofertas de alto valor con formulario y embudo global en tres idiomas."
        },
        {
          title: "Identifica el punto de abandono",
          description: "Mide cuántas personas se van entre la página y el checkout, y entre el checkout y el upsell."
        },
        {
          title: "Upsell sin volver a ingresar la tarjeta",
          description: "Tras la compra, el comprador puede aceptar la siguiente oferta con un clic."
        }
      ]
    },
    steps: {
      heading: [
        "Elige una plantilla, conecta las etapas",
        "y mide los resultados."
      ],
      items: [
        {
          title: "Elige una plantilla",
          description: "Venta continua, lanzamiento, alto valor o global."
        },
        {
          title: "Conecta las etapas",
          description: "Página, checkout, upsell, downsell y página de agradecimiento."
        },
        {
          title: "Mide la conversión",
          description: "Consulta las visitas, ventas y la tasa de cada etapa en tiempo real."
        }
      ]
    }
  },
  "marketplace-publico": {
    name: "Marketplace con AEO/GEO",
    summary: "Aparece en Google y en las respuestas de la IA.",
    title: "Marketplace con AEO/GEO para aparecer en Google y en la IA | Mundpay",
    description: "Cada producto tiene una página pública e indexada en el idioma de quien busca, pensada para aparecer en Google y recibir citas de ChatGPT, Gemini y Perplexity.",
    eyebrow: "Marketplace de Mundpay",
    heading: [
      "Tu producto en Google.",
      "Y en las respuestas de la IA."
    ],
    introduction: "Cada producto tiene una página pública e indexada en el idioma de quien busca, pensada para aparecer en Google y recibir citas de ChatGPT, Gemini y Perplexity. Consigue ventas sin pagar por el clic.",
    facts: [
      ["AEO/GEO", "integrado"],
      ["1 página", "por idioma"],
      ["0", "costo por clic"]
    ],
    cta: "Publicar mi producto",
    faq: [
      ["¿Qué son AEO y GEO?", "Son prácticas de optimización para que el contenido aparezca en respuestas de asistentes (AEO, Answer Engine Optimization) y motores generativos (GEO, Generative Engine Optimization), además de los resultados de Google."],
      ["¿Las ventas del marketplace pasan por mi checkout?", "Sí. La página del marketplace lleva al comprador a tu checkout, con tus ofertas y condiciones de cobro."]
    ],
    benefits: {
      eyebrow: "Por qué ahora",
      heading: [
        "La búsqueda cambió.",
        "Tu escaparate también."
      ],
      items: [
        {
          title: "Tu propia página indexada",
          description: "Una URL pública en el dominio de Mundpay, que Google ya conoce y rastrea a diario."
        },
        {
          title: "En el idioma de quien busca",
          description: "Quien busca en español llega a la versión en español, con precios en pesos."
        },
        {
          title: "Pensada para que la IA la cite",
          description: "El precio, las reseñas y las preguntas se ofrecen como datos estructurados, un formato que los asistentes usan para recomendar."
        }
      ]
    },
    steps: {
      heading: [
        "Publica una vez.",
        "Haz que te encuentren en todo el mundo."
      ],
      items: [
        {
          title: "Activa tu escaparate",
          description: "Elige qué productos van a aparecer en el marketplace."
        },
        {
          title: "Completa la página",
          description: "Añade descripción, reseñas y preguntas en cada idioma."
        },
        {
          title: "Vende sin anuncios",
          description: "El comprador encuentra tu producto en Google o en la IA y compra en tu checkout."
        }
      ]
    }
  },
  "direct-response": {
    name: "Respuesta directa",
    summary: "Un flujo de pagos diseñado por un especialista para tu operación.",
    title: "El gateway de respuesta directa con rutas de adquirentes a medida | Mundpay",
    description: "Un especialista de Mundpay estudia tu operación y define el orden de los adquirentes y las reglas de reintento. Los lanzamientos, la venta continua, las ofertas de alto valor, las suscripciones y las ventas internacionales tienen su propio flujo.",
    eyebrow: "Respuesta directa",
    heading: [
      "Somos el gateway de respuesta directa.",
      "Cada operación tiene su propio flujo."
    ],
    introduction: "Un especialista estudia tu producto, el valor de los pedidos, los países y el tipo de tráfico. Luego define el orden de los adquirentes y las reglas de reintento, supervisa la aprobación y ajusta las rutas cuando los datos lo indican.",
    facts: [
      ["1", "especialista para tu operación"],
      ["5", "tipos de operación"],
      ["97%", "de aprobación"]
    ],
    cta: "Hablar con un especialista",
    faq: [
      ["¿Qué es un flujo de adquirentes y reintentos?", "Define el orden en que la venta pasa por los adquirentes y qué hacer ante cada rechazo: reintentar por otra ruta, pedir confirmación al banco u ofrecer otro medio de pago. Mundpay lo diseña para tu operación."],
      ["¿Por qué los lanzamientos y la venta continua necesitan flujos diferentes?", "Porque los rechazos tienen distintas causas. En un lanzamiento el riesgo es el pico de volumen, en la venta continua son los rechazos genéricos, en las ofertas de alto valor influye el límite de la tarjeta y las suscripciones se renuevan sin el comprador presente."],
      ["¿Quién diseña el flujo?", "Un especialista de Mundpay analiza tu operación, supervisa contigo las aprobaciones y ajusta las rutas cuando los datos lo indican."],
      ["¿Esto tiene un costo adicional?", "El servicio está incluido en tu cuenta. Pagas una tarifa por venta aprobada, sin mensualidad."]
    ],
    benefits: {
      eyebrow: "Por qué funciona",
      heading: [
        "El tráfico de pago merece",
        "un flujo que convierta."
      ],
      items: [
        {
          title: "Para quienes compran tráfico",
          description: "Un pago rechazado es un clic que ya pagaste. El flujo ayuda a recuperar esa venta."
        },
        {
          title: "La ruta adecuada para cada operación",
          description: "Los picos de lanzamiento, las compras de alto valor y las renovaciones se rechazan por motivos diferentes. Cada caso tiene sus reglas."
        },
        {
          title: "Un especialista que conoce tu operación",
          description: "Supervisa contigo las aprobaciones y cambia la ruta según los datos."
        }
      ]
    },
    steps: {
      heading: [
        "Cuéntanos cómo vendes.",
        "Recibe un flujo a medida."
      ],
      items: [
        {
          title: "Analiza la operación",
          description: "Conversa con el especialista sobre el producto, el valor de los pedidos, los países y el tráfico."
        },
        {
          title: "Diseña el flujo",
          description: "Define el orden de los adquirentes y las reglas de reintento para tu operación."
        },
        {
          title: "Ajusta el flujo continuamente",
          description: "El especialista sigue las aprobaciones y ajusta las rutas."
        }
      ]
    }
  },
  "smart-multitry": {
    name: "Smart Multitry",
    summary: "Si un pago se rechaza, se intenta con otro adquirente.",
    title: "Smart Multitry: 97 % de aprobación con tarjeta | Mundpay",
    description: "Si un adquirente rechaza la tarjeta, Mundpay vuelve a procesar la transacción con otro en milisegundos, antes de que el comprador abandone. Incluye protección antifraude con IA.",
    eyebrow: "Smart Multitry",
    heading: [
      "Rechazado en una ruta.",
      "Aprobado en otra."
    ],
    introduction: "Si un adquirente rechaza la tarjeta, Mundpay reintenta la transacción con otro en milisegundos, antes de que el comprador abandone. Así la aprobación llega al 97 %.",
    facts: [
      ["97%", "de aprobación"],
      ["ms", "para reintentar"],
      ["IA", "en el antifraude"]
    ],
    cta: "Aprobar más ventas",
    faq: [
      ["¿Qué es Smart Multitry?", "Cuando un banco rechaza un pago, Mundpay vuelve a procesarlo automáticamente con otro adquirente. Así, un rechazo puntual puede tener una segunda oportunidad."],
      ["¿El comprador ve los reintentos?", "No. Solo ve una compra. El reintento ocurre en segundo plano en milisegundos."],
      ["¿Puede generar un cobro duplicado?", "No. Solo se cobra el intento aprobado. Los intentos rechazados no generan cargos."]
    ],
    benefits: {
      eyebrow: "Por qué aumentan las aprobaciones",
      heading: [
        "Un rechazo puntual",
        "todavía puede convertirse en venta."
      ],
      items: [
        {
          title: "Más de un adquirente",
          description: "Si uno rechaza el pago, la transacción pasa al siguiente sin interrumpir al comprador."
        },
        {
          title: "Para tarjetas internacionales",
          description: "Los rechazos habituales en ventas internacionales, como problemas de autenticación o un emisor no disponible, tienen una segunda oportunidad."
        },
        {
          title: "Protección que deja pasar al comprador legítimo",
          description: "La IA distingue el fraude de las compras legítimas para evitar perder buenas ventas."
        }
      ]
    },
    steps: {
      heading: [
        "Una tarjeta.",
        "Más de una oportunidad."
      ],
      items: [
        {
          title: "El comprador paga",
          description: "Ingresa la tarjeta una sola vez."
        },
        {
          title: "¿Rechazo? Se intenta otra ruta",
          description: "Mundpay reintenta con otro adquirente en milisegundos."
        },
        {
          title: "Aprobado",
          description: "Se libera el acceso y la venta aparece en el panel."
        }
      ]
    }
  },
  "carteiras-digitais": {
    name: "Billeteras digitales",
    summary: "37 billeteras, de Apple Pay a Alipay.",
    title: "Billeteras digitales en el checkout: Apple Pay, Google Pay, Alipay y más | Mundpay",
    description: "Apple Pay y Google Pay en todo el mundo, además de 35 billeteras locales, de MB WAY y Bizum a Alipay, Kakao Pay y GCash. Paga con un toque sin ingresar los datos de la tarjeta.",
    eyebrow: "Billeteras digitales",
    heading: [
      "Sin ingresar la tarjeta.",
      "Un toque, 37 billeteras."
    ],
    introduction: "Ofrece Apple Pay y Google Pay en todo el mundo, junto con billeteras locales como MB WAY en Portugal, Bizum en España, Alipay y WeChat Pay en China y GCash en Filipinas. El comprador confirma desde el celular.",
    facts: [
      ["37", "billeteras"],
      ["2", "globales"],
      ["1 toque", "para pagar"]
    ],
    cta: "Activar en mi checkout",
    faq: [
      ["¿Apple Pay aparece para todo el mundo?", "Aparece en dispositivos y navegadores compatibles. El checkout oculta los métodos que el comprador no puede usar."],
      ["¿Qué billeteras funcionan en cada país?", "Esta página usa el listado de métodos de Mundpay. La disponibilidad puede variar según el país, la moneda y el tipo de producto."]
    ],
    benefits: {
      eyebrow: "Por qué usar billeteras",
      heading: [
        "Menos campos.",
        "Menos abandonos."
      ],
      items: [
        {
          title: "Un toque en vez de un formulario",
          description: "Quien paga con una billetera no tiene que ingresar el número, la fecha de vencimiento ni el código de seguridad."
        },
        {
          title: "El comprador se autentica en su dispositivo",
          description: "Confirma con biometría o PIN. La tarjeta queda guardada en la billetera."
        },
        {
          title: "La billetera que cada país ya usa",
          description: "En Asia y gran parte de Europa, las billeteras son una forma habitual de pago."
        }
      ]
    },
    steps: {
      heading: [
        "Actívalas una vez.",
        "Muéstralas donde aportan valor."
      ],
      items: [
        {
          title: "Activa las billeteras",
          description: "Entra a los métodos de pago del checkout en el panel."
        },
        {
          title: "El checkout elige las opciones",
          description: "Muestra las billeteras disponibles para el país y el dispositivo del comprador."
        },
        {
          title: "Aprobación en segundos",
          description: "Llega la confirmación y se libera el acceso."
        }
      ]
    }
  },
  seguranca: {
    name: "Seguridad y prevención de fraude",
    summary: "La IA frena el fraude y deja pasar al comprador legítimo.",
    title: "Prevención de fraude con IA y seguridad de pagos | Mundpay",
    description: "Análisis antifraude con IA en cada transacción, checkout bajo PCI DSS y Smart Multitry para rechazos puntuales. Protege las ventas legítimas y frena el fraude en más de 190 países.",
    eyebrow: "Seguridad",
    heading: [
      "Frena el fraude.",
      "Deja pasar al cliente."
    ],
    introduction: "La IA analiza el riesgo de cada compra antes de que llegue al banco. El fraude se bloquea, el comprador legítimo sigue y Smart Multitry reintenta si el banco emite un rechazo puntual.",
    facts: [
      ["IA", "en cada transacción"],
      ["PCI DSS", "datos de tarjetas"],
      ["97%", "de aprobación"]
    ],
    cta: "Vender con protección",
    faq: [
      ["¿La protección antifraude tiene un costo adicional?", "No. La protección antifraude con IA está incluida en la tarifa de la venta."],
      ["¿Qué es PCI DSS?", "Es el estándar de seguridad de la industria de tarjetas para almacenar y procesar sus datos. El checkout de Mundpay funciona bajo ese estándar."],
      ["¿Qué pasa si se rechaza una compra legítima?", "Smart Multitry reintenta los rechazos puntuales con otro adquirente, sin pedir al comprador los datos de la tarjeta otra vez."]
    ],
    benefits: {
      eyebrow: "Por qué importa",
      heading: [
        "El fraude cuesta caro.",
        "Los rechazos erróneos también."
      ],
      items: [
        {
          title: "Frena el fraude antes del banco",
          description: "El análisis usa el contexto de la compra: país, dispositivo, frecuencia de intentos e historial."
        },
        {
          title: "Deja pagar al comprador legítimo",
          description: "Un control demasiado estricto rechaza a quien sí iba a comprar. El equilibrio ayuda a sostener el 97 % de aprobación."
        },
        {
          title: "Consulta todo en tu panel",
          description: "Cada pago muestra su estado y el motivo correspondiente."
        }
      ]
    },
    steps: {
      heading: [
        "Analiza, decide",
        "y reintenta cuando haga falta."
      ],
      items: [
        {
          title: "Llega la compra",
          description: "Con los datos del pedido, del dispositivo y del pago."
        },
        {
          title: "La IA evalúa el riesgo",
          description: "Aprueba, pide confirmación al banco cuando corresponde o bloquea."
        },
        {
          title: "Un rechazo puntual no termina la venta",
          description: "Smart Multitry envía la compra a otro adquirente."
        }
      ]
    }
  },
  assinaturas: {
    name: "Suscripciones",
    summary: "Cobros recurrentes en cualquier moneda.",
    title: "Suscripciones y cobros recurrentes en cualquier moneda | Mundpay",
    description: "Planes mensuales, trimestrales o anuales en cualquier moneda, con renovación automática, reintentos ante rechazos e ingresos recurrentes en el panel.",
    eyebrow: "Suscripciones",
    heading: [
      "Vende una vez.",
      "Cobra en cada ciclo."
    ],
    introduction: "Crea un plan mensual, trimestral o anual en cualquier moneda, con renovación automática y reintentos si se rechaza el pago. Consulta mes a mes tus ingresos recurrentes en el panel.",
    facts: [
      ["3", "ciclos de cobro"],
      ["cualquier", "moneda"],
      ["automático", "el reintento"]
    ],
    cta: "Crear mi plan",
    faq: [
      ["¿Puedo vender suscripciones fuera de Brasil?", "Sí. El plan se cobra en la moneda del suscriptor, con los mismos ciclos y reglas."],
      ["¿Qué pasa si se rechaza una renovación?", "Mundpay reintenta el pago automáticamente con el flujo diseñado para tu operación. Si se confirma, el ciclo sigue con normalidad."]
    ],
    benefits: {
      eyebrow: "Por qué usar cobros recurrentes",
      heading: [
        "Ingresos recurrentes",
        "sin hojas de cálculo."
      ],
      items: [
        {
          title: "Elige la frecuencia",
          description: "Cobra cada mes, trimestre o año, con o sin período de prueba."
        },
        {
          title: "Un rechazo no tiene que ser una cancelación",
          description: "Si se rechaza la renovación, Mundpay reintenta el pago automáticamente."
        },
        {
          title: "Da seguimiento a cada plan",
          description: "Consulta tus ingresos recurrentes en el panel."
        }
      ]
    },
    steps: {
      heading: [
        "Configura el plan.",
        "El cobro se repite automáticamente."
      ],
      items: [
        {
          title: "Crea el plan",
          description: "Define el precio, la moneda y la frecuencia de cobro."
        },
        {
          title: "Elige qué acceso libera",
          description: "Un área de miembros, una comunidad o el acceso a tu SaaS."
        },
        {
          title: "Sigue cada ciclo",
          description: "Consulta renovaciones, reintentos y cancelaciones en el panel."
        }
      ]
    }
  },
  "afiliados-e-coproducao": {
    name: "Afiliados y coproductores",
    summary: "Divide las comisiones al aprobarse cada venta.",
    title: "Afiliados y coproductores con reparto instantáneo de comisiones | Mundpay",
    description: "El productor, el coproductor y el afiliado reciben su parte de la comisión al momento de la venta, desde cualquier país. Cada uno tiene su enlace, su panel y su parte.",
    eyebrow: "Afiliados y coproductores",
    heading: [
      "Una venta.",
      "Cada parte recibe lo suyo."
    ],
    introduction: "Las comisiones del productor, el coproductor y el afiliado se dividen al momento de la venta, desde cualquier país. Nadie espera una transferencia manual ni hace cuentas a fin de mes.",
    facts: [
      ["al instante", "el reparto"],
      ["cualquier", "país"],
      ["3", "roles por venta"]
    ],
    cta: "Iniciar mi programa",
    faq: [
      ["¿Cuándo cobra el afiliado?", "La comisión se aparta al aprobarse la venta y sigue el plazo de retiro de la cuenta que la recibe."],
      ["¿El afiliado tiene que estar en Brasil?", "No. Los afiliados y coproductores pueden estar en cualquier país."]
    ],
    benefits: {
      eyebrow: "Por qué sumar socios",
      heading: [
        "Las buenas alianzas",
        "empiezan con cuentas claras."
      ],
      items: [
        {
          title: "Reparto automático",
          description: "La parte de cada persona se separa al aprobarse la venta."
        },
        {
          title: "Afiliados fuera de Brasil",
          description: "Un afiliado en México vende a su público en su moneda y recibe su parte automáticamente."
        },
        {
          title: "Coproducción registrada",
          description: "El porcentaje del coproductor queda registrado en el producto y aparece en cada venta."
        }
      ]
    },
    steps: {
      heading: [
        "Define las reglas una vez.",
        "Reparte cada venta."
      ],
      items: [
        {
          title: "Define las comisiones",
          description: "Fija el porcentaje del afiliado y del coproductor para cada producto."
        },
        {
          title: "Invita a tus socios",
          description: "Cada socio tiene su propio enlace y su propio panel."
        },
        {
          title: "Sigue cada venta",
          description: "Consulta quién vendió, desde dónde y cuánto le quedó a cada persona."
        }
      ]
    }
  },
  "area-de-membros": {
    name: "Área de miembros",
    summary: "Acceso en cuanto se aprueba el pago.",
    title: "Área de miembros con acceso inmediato en el idioma del alumno | Mundpay",
    description: "Da acceso instantáneo tras la aprobación, en un área de miembros con tu marca y en el idioma del alumno. Gestiona módulos y progreso sin otra herramienta.",
    eyebrow: "Área de miembros",
    heading: [
      "Pago aprobado.",
      "El alumno ya tiene acceso."
    ],
    introduction: "El acceso se habilita al aprobarse el pago, en un área de miembros con tu marca y en el idioma del alumno. Incluye módulos, clases y progreso, sin contratar otra herramienta.",
    facts: [
      ["1 s", "entre aprobación y acceso"],
      ["en el idioma", "del alumno"],
      ["tu", "marca"]
    ],
    cta: "Crear mi área de miembros",
    faq: [
      ["¿Necesito otra plataforma para alojar el curso?", "No. El área de miembros viene incluida. Si ya usas otra plataforma, las integraciones también pueden habilitar el acceso allí."],
      ["¿Un alumno de otro país ve el área en su idioma?", "Sí. Los menús y botones se muestran en el idioma del alumno."]
    ],
    benefits: {
      eyebrow: "Por qué entregar el contenido aquí",
      heading: [
        "La experiencia de entrega",
        "también ayuda a vender."
      ],
      items: [
        {
          title: "Acceso inmediato",
          description: "Se confirma el pago, se envía el correo de acceso y el alumno puede entrar en ese momento."
        },
        {
          title: "Con tu marca",
          description: "Usa la portada, los colores y el logo de tu producto desde el inicio de sesión hasta la última clase."
        },
        {
          title: "En el idioma del alumno",
          description: "Los menús y botones aparecen en el idioma de quien compró, para que el alumno de otro país se sienta cómodo."
        }
      ]
    },
    steps: {
      heading: [
        "Sube tus clases.",
        "Cada venta libera el acceso."
      ],
      items: [
        {
          title: "Sube los módulos",
          description: "Añade las clases y los materiales y ordénalos."
        },
        {
          title: "Vincúlalos con el producto",
          description: "Cada venta aprobada habilita el acceso automáticamente."
        },
        {
          title: "Sigue el progreso",
          description: "Consulta quién empezó, quién se detuvo y quién terminó."
        }
      ]
    }
  },
  relatorios: {
    name: "Informes a medida",
    summary: "Elige los datos y arma un panel a tu medida.",
    title: "Informes de ventas por país, método y moneda | Mundpay",
    description: "Consulta ventas, aprobaciones, métodos y países en tiempo real. Crea un informe con los datos que elijas y recíbelo por correo cada lunes.",
    eyebrow: "Informes",
    heading: [
      "Tus números.",
      "Como prefieres leerlos."
    ],
    introduction: "Consulta ventas, aprobaciones, métodos y países en tiempo real. Se genera un informe con los datos que elijas y lo recibes por correo cada lunes.",
    facts: [
      ["en tiempo real", "las ventas"],
      ["por país", "y por método"],
      ["cada lunes", "por correo"]
    ],
    cta: "Ver mi panel",
    faq: [
      ["¿Puedo ver las ventas en dólares y en reales?", "Sí. El panel cambia la moneda de visualización y conserva el importe original de cada venta."],
      ["¿Los datos se actualizan en tiempo real?", "Sí. Cada venta aprobada aparece en el panel en el momento en que ocurre."]
    ],
    benefits: {
      eyebrow: "Por qué medir",
      heading: [
        "Reúne tus datos",
        "para tomar mejores decisiones."
      ],
      items: [
        {
          title: "Ventas de Brasil y del exterior, lado a lado",
          description: "Consulta qué parte de tus ingresos viene del exterior y a qué ritmo está creciendo."
        },
        {
          title: "Aprobación por país y método",
          description: "Detecta dónde se rechazan los pagos y dónde conviene activar otro método."
        },
        {
          title: "El informe que quieres consultar",
          description: "Elige los datos y el panel genera el informe. Guárdalo como plantilla y recíbelo por correo."
        }
      ]
    },
    steps: {
      heading: [
        "Elige tus datos.",
        "El panel se arma automáticamente."
      ],
      items: [
        {
          title: "Selecciona las métricas",
          description: "Ventas, aprobaciones, países, métodos, valor medio del pedido e ingresos recurrentes."
        },
        {
          title: "Filtra por período y moneda",
          description: "Consulta 7, 30 o 90 días, en reales o en dólares."
        },
        {
          title: "Recíbelo cada lunes",
          description: "El informe guardado llega a tu correo."
        }
      ]
    }
  },
  ia: {
    name: "IA en ChatGPT y Claude",
    summary: "Tu cuenta en una conversación.",
    title: "Mundpay en ChatGPT y Claude: tu cuenta en una conversación | Mundpay",
    description: "Conecta Mundpay con ChatGPT o Claude. La IA puede crear ofertas, abrir el checkout en otras monedas y consultar ventas por país con los permisos que tú defines.",
    eyebrow: "Mundpay + IA",
    heading: [
      "Tu cuenta de Mundpay",
      "en una conversación."
    ],
    introduction: "Conecta tu cuenta con ChatGPT o Claude. La IA puede crear ofertas, abrir el checkout en otras monedas y consultar ventas por país, desde la solicitud hasta el resultado. Tú decides qué puede hacer.",
    facts: [
      ["ChatGPT", "y Claude"],
      ["tú defines", "los permisos"],
      ["retiros", "siempre bloqueados"]
    ],
    cta: "Conectar mi cuenta",
    faq: [
      ["¿La IA puede retirar mi dinero?", "No. El acceso de la IA no incluye retiros ni cambios en los datos bancarios."],
      ["¿Necesito saber programar para conectarla?", "No. Autorizas la conexión directamente en el asistente."]
    ],
    benefits: {
      eyebrow: "Qué puedes pedir",
      heading: [
        "Menos tiempo en el panel.",
        "Más tareas desde la conversación."
      ],
      items: [
        {
          title: "Lanza una oferta global",
          description: "Crea un producto, un checkout y un order bump a partir de una sola solicitud."
        },
        {
          title: "Haz preguntas sobre tus ventas",
          description: "¿Cuánto vendiste en México esta semana? ¿Dónde bajó la aprobación?"
        },
        {
          title: "Ajusta el checkout en una conversación",
          description: "Pide que se muestre un método local antes de la tarjeta y la IA cambia el checkout de ese país."
        }
      ]
    },
    steps: {
      heading: [
        "Conecta, limita los permisos",
        "y empieza a conversar."
      ],
      items: [
        {
          title: "Conecta la cuenta",
          description: "Autoriza Mundpay en ChatGPT o Claude."
        },
        {
          title: "Elige qué puede hacer la IA",
          description: "Consultar ventas, crear productos y ajustar el checkout. Los retiros quedan fuera."
        },
        {
          title: "Conversa",
          description: "Cada solicitud se convierte en una acción registrada en tu cuenta."
        }
      ]
    }
  },
  performance: {
    name: "Rendimiento",
    summary: "Calcula cuánto te queda a fin de mes.",
    title: "¿Tarifas bajas o más aprobaciones? Calcula tus ingresos netos | Mundpay",
    description: "Ingresa tu facturación, elige tu plataforma actual y calcula cuánto te queda al mes con un 97 % de aprobación. Tarifas públicas consultadas el 16 de septiembre de 2026.",
    eyebrow: "Rendimiento",
    heading: [
      "Una tarifa baja no recupera",
      "una venta rechazada."
    ],
    introduction: "Lo que te queda a fin de mes depende de las ventas aprobadas y de las tarifas. Elige tu plataforma actual, ingresa tu facturación y calcula cuánto conservarías con Mundpay.",
    facts: [
      ["97%", "de aprobación"],
      ["7,99 % + R$ 1,50", "con tarjeta"],
      ["0", "mensualidad"]
    ],
    cta: "Calcular con mis cifras",
    faq: [
      ["¿De dónde salen las tarifas de las otras plataformas?", "De las páginas públicas de cada plataforma, consultadas el 16 de septiembre de 2026. La calculadora se actualiza si cambian."],
      ["¿Por qué pesa tanto la aprobación?", "Una venta rechazada es un ingreso que no recibes, y ya pagaste por atraer a ese comprador. Unos puntos más de aprobación suelen valer más que la diferencia de tarifas."]
    ],
    benefits: {
      eyebrow: "De dónde viene",
      heading: [
        "Una aprobación alta",
        "se consigue con mejores flujos de pago."
      ],
      items: [
        {
          title: "Smart Multitry",
          description: "Si un adquirente rechaza el pago, se reintenta con otro en milisegundos."
        },
        {
          title: "Checkout local",
          description: "La moneda, el idioma y los métodos del país reducen la fricción y el abandono."
        },
        {
          title: "Flujo a medida",
          description: "Un especialista diseña las rutas de adquirentes y reintentos para tu operación."
        }
      ]
    },
    steps: {
      heading: [
        "Tres cifras.",
        "Una respuesta."
      ],
      items: [
        {
          title: "Indica tu plataforma actual",
          description: "La tarifa pública se completa automáticamente."
        },
        {
          title: "Ingresa tu facturación",
          description: "Facturación mensual, valor medio del pedido y aprobación actual."
        },
        {
          title: "Compara cuánto te queda",
          description: "Consulta el resultado mensual y anual, con el detalle de la diferencia."
        }
      ]
    }
  },
  taxas: {
    name: "Tarifas y retiros",
    summary: "Paga solo cuando vendes.",
    title: "Tarifas de Mundpay para Pix, tarjeta y ventas internacionales | Mundpay",
    description: "Pix cuesta 5,99 % + R$ 1,50 con cobro el mismo día. Tarjeta, 7,99 % + R$ 1,50 en hasta 2 días. Ventas internacionales, 9,90 % + US$ 0,50 en hasta 3 días. Sin mensualidad ni tarifa de alta.",
    eyebrow: "Tarifas",
    heading: [
      "Tarifas claras.",
      "Sin mensualidad."
    ],
    introduction: "En Brasil, la tarifa es de 5,99 % + R$ 1,50 para Pix y de 7,99 % + R$ 1,50 para tarjeta. En ventas internacionales, 9,90 % + US$ 0,50. Sin mensualidad ni tarifa de alta. El simulador muestra cuánto recibes por venta.",
    facts: [
      ["0", "mensualidad"],
      ["mismo día", "con Pix"],
      ["D+3", "para ventas internacionales"]
    ],
    cta: "Crear cuenta gratis",
    faq: [
      ["¿Cuánto cuesta vender con Mundpay?", "En Brasil, Pix cuesta 5,99 % + R$ 1,50 y se cobra el mismo día. Tarjeta cuesta 7,99 % + R$ 1,50 y se cobra en hasta 2 días. Las ventas internacionales cuestan 9,90 % + US$ 0,50 y se cobran en hasta 3 días. Sin mensualidad ni tarifa de alta."],
      ["¿Hay tarifas especiales para operaciones de alto volumen?", "Sí. Si procesas más de US$ 100.000 al mes, puedes negociar una tarifa a medida con el equipo."],
      ["¿Recibo en la moneda en la que paga el comprador?", "No necesariamente. El comprador paga en su moneda y tú cobras según la moneda y las condiciones de tu cuenta. Antes de retirar, puedes ver la conversión, las tarifas y los plazos."]
    ],
    steps: {
      heading: [
        "Vende, consulta la tarifa",
        "y recibe el dinero."
      ],
      items: [
        {
          title: "Se aprueba la venta",
          description: "Solo se aplica la tarifa cuando hay una venta."
        },
        {
          title: "Consulta el importe neto",
          description: "El panel muestra la tarifa, la conversión y el plazo de cada venta."
        },
        {
          title: "Retira el dinero",
          description: "El mismo día para Pix, en hasta 2 días para tarjeta y en hasta 3 días para ventas internacionales."
        }
      ]
    }
  },
  cobertura: {
    name: "Países y métodos",
    summary: "Más de 190 países y 130 monedas.",
    title: "Vende en más de 190 países con 130 monedas y más de 300 métodos | Mundpay",
    description: "Elige un país y mira cómo se muestra el checkout a sus compradores: idioma, moneda y métodos locales. Más de 190 países, 130 monedas y más de 300 métodos.",
    eyebrow: "Ventas globales",
    heading: [
      "Creado aquí.",
      "Comprado en todo el mundo."
    ],
    introduction: "Más de 190 países, 130 monedas y más de 300 métodos de pago. Gira el globo, elige un país y mira cómo ven tu checkout los compradores de allí.",
    facts: [
      ["190+", "países"],
      ["130", "monedas"],
      ["300+", "métodos"]
    ],
    cta: "Empezar a vender en todo el mundo",
    faq: [
      ["¿En cuántos países puedo vender?", "En más de 190, con 130 monedas y más de 300 métodos de pago, incluidas tarjetas internacionales, billeteras digitales y métodos locales. La disponibilidad varía según el país."],
      ["¿Todos los métodos están disponibles en todos los países?", "No. Los métodos varían según el país y también pueden depender del dispositivo, la moneda y la configuración del checkout. El comprador ve los métodos disponibles para él."],
      ["¿Necesito una empresa en el exterior para vender?", "No. El comprador paga con un método de su país y tú recibes el dinero en tu cuenta de Mundpay."]
    ],
    benefits: {
      eyebrow: "Por qué importan los métodos locales",
      heading: [
        "Cada mercado",
        "paga de forma distinta."
      ],
      items: [
        {
          title: "América Latina",
          description: "OXXO y SPEI en México, y Nequi y PSE en Colombia. Muchos compradores ni siquiera usan tarjeta."
        },
        {
          title: "Europa",
          description: "SEPA, iDEAL, BLIK, MB WAY y Multibanco. Cada país tiene su método de confianza."
        },
        {
          title: "Asia y otros mercados",
          description: "UPI en India, Alipay y WeChat Pay en China, y M-Pesa en Kenia."
        }
      ]
    },
    steps: {
      heading: [
        "Un precio.",
        "El mundo entero."
      ],
      items: [
        {
          title: "Define el precio",
          description: "El precio base se convierte a la moneda de cada comprador."
        },
        {
          title: "El checkout detecta el país",
          description: "El idioma, la moneda y los métodos locales aparecen automáticamente."
        },
        {
          title: "Recibe el pago",
          description: "En hasta 3 días, según la moneda y las condiciones de tu cuenta."
        }
      ]
    }
  },
  developers: {
    name: "API para desarrolladores",
    summary: "Integra tu SaaS o tu aplicación.",
    title: "API global de pagos con REST, webhooks y SDK | Mundpay",
    description: "Una API REST, webhooks firmados, un sandbox completo y SDK para Node.js, Python y PHP te permiten cobrar desde tu producto en más de 190 países. Un servidor MCP conecta tu IA.",
    eyebrow: "Desarrolladores",
    heading: [
      "Tu aplicación.",
      "Cobrando en todo el mundo."
    ],
    introduction: "Usa la API REST, webhooks firmados y un sandbox completo. Crea cobros, suscripciones y checkouts desde tu producto y recibe cada evento en tiempo real, en cualquier moneda.",
    facts: [
      ["REST", "+ JSON"],
      ["HMAC", "en cada webhook"],
      ["3", "SDK"]
    ],
    cta: "Solicitar acceso a la documentación",
    faq: [
      ["¿Hay un entorno de pruebas?", "Sí. El sandbox simula cualquier país, moneda y método de pago sin usar dinero real."],
      ["¿La IA puede operar la cuenta por API?", "Sí, a través del servidor MCP de Mundpay y dentro de los permisos que concedas."]
    ],
    benefits: {
      eyebrow: "Por qué integrar",
      heading: [
        "Tú creas el flujo.",
        "Mundpay cobra en todo el mundo."
      ],
      items: [
        {
          title: "REST + JSON",
          description: "Cobros, suscripciones, clientes, reembolsos y retiros."
        },
        {
          title: "Webhooks firmados",
          description: "HMAC SHA-256 en cada evento, con reintentos automáticos."
        },
        {
          title: "Sandbox completo",
          description: "Prueba cualquier país, moneda y método sin usar dinero real."
        }
      ]
    },
    steps: {
      heading: [
        "Genera una clave, haz una llamada",
        "y recibe eventos."
      ],
      items: [
        {
          title: "Genera la clave",
          description: "Concédele en el panel los permisos que necesita la integración."
        },
        {
          title: "Haz la primera llamada",
          description: "Usa el SDK de Node.js, Python o PHP en el sandbox."
        },
        {
          title: "Escucha los eventos",
          description: "Cada pago llega a tu webhook como evento firmado."
        }
      ]
    }
  },
  sobre: {
    name: "Acerca de Mundpay",
    summary: "Brasil, Estados Unidos y Estonia.",
    title: "Acerca de Mundpay: estructura propia en tres países | Mundpay",
    description: "Mundpay nació en Río de Janeiro para llevar los productos digitales al mundo. Operamos las 24 horas con estructura propia en Brasil, Estados Unidos y Estonia.",
    eyebrow: "Nosotros",
    heading: [
      "Nacimos en Río.",
      "Para vender en todo el mundo."
    ],
    introduction: "Mundpay es la plataforma de pagos para quienes venden productos digitales y quieren cruzar fronteras. Tenemos estructura propia en Brasil, Estados Unidos y Estonia y operamos las 24 horas.",
    facts: [
      ["2024", "fundación"],
      ["3", "países con estructura propia"],
      ["24 h", "de operación"]
    ],
    cta: "Crear cuenta gratis",
    faq: [
      ["¿Mundpay es una empresa brasileña?", "Sí. Mundpay nació en Río de Janeiro (CNPJ 55.009.285/0001-13) y tiene empresas propias en Estados Unidos y Estonia."],
      ["¿Cómo contacto al equipo?", "Por WhatsApp, correo electrónico o el Centro de ayuda."]
    ],
    benefits: {
      eyebrow: "En qué creemos",
      heading: [
        "Tu producto ya está listo.",
        "Llévalo al mundo."
      ],
      items: [
        {
          title: "Vende sin fronteras",
          description: "Los creadores en Brasil pueden vender al mundo sin abrir una empresa en el exterior."
        },
        {
          title: "Rendimiento antes que precio",
          description: "Una tarifa baja no recupera una venta rechazada. Lo que importa es cuánto recibes."
        },
        {
          title: "Celebra cada meta",
          description: "Desde los primeros US$ 10.000 hasta los US$ 200.000, las ventas globales tienen su premio."
        }
      ]
    }
  },
  awards: {
    name: "Mundpay Awards",
    summary: "Placas por metas de ventas de US$ 10.000 a US$ 200.000.",
    title: "Mundpay Awards: placas de US$ 10.000 a US$ 200.000 en ventas | Mundpay",
    description: "Cuatro metas en dólares, cuatro premios. La placa llega a tu casa con dinero real enmarcado. Conoce a quienes ya venden en todo el mundo.",
    eyebrow: "Mundpay Awards",
    heading: [
      "Mundpay Awards.",
      "Las ventas globales tienen su trofeo."
    ],
    introduction: "Cuatro metas en dólares, cuatro premios. La placa llega a tu casa con dinero real enmarcado, por metas de ventas de US$ 10.000 a US$ 200.000.",
    facts: [
      ["US$ 10.000", "la primera placa"],
      ["4", "metas"],
      ["US$ 200.000", "la placa dorada"]
    ],
    cta: "Empezar a ganar mi primera placa",
    faq: [],
    steps: {
      heading: [
        "Vende.",
        "Gana tu placa."
      ],
      items: [
        {
          title: "Vende con Mundpay",
          description: "Cada venta aprobada cuenta para la siguiente meta."
        },
        {
          title: "Alcanza una meta",
          description: "US$ 10.000, US$ 20.000, US$ 100.000 y US$ 200.000."
        },
        {
          title: "Recibe tu placa",
          description: "Llega a tu casa con dinero real enmarcado."
        }
      ]
    }
  },
  "metodos-de-pagamento": {
    name: "Métodos de pago",
    summary: "Explora los métodos locales por tipo y país.",
    title: "Métodos de pago: 108 formas de pagar en 53 mercados | Mundpay",
    description: "Pix, OXXO, SPEI, MB WAY, iDEAL, BLIK, UPI, Alipay, M-Pesa y tarjetas: explora todos los métodos de pago del checkout de Mundpay por tipo y país.",
    eyebrow: "Métodos de pago",
    heading: [
      "Todas las formas de pagar.",
      "Un solo checkout."
    ],
    introduction: "Tarjetas en todo el mundo, además de los métodos que el comprador ya usa en cada mercado. Hay 108 métodos en 53 mercados y el checkout muestra los adecuados para cada país.",
    facts: [
      ["108", "métodos"],
      ["53", "mercados"],
      ["8", "tipos de pago"]
    ],
    cta: "Crear cuenta gratis",
    faq: [
      ["¿Todos los métodos están disponibles en todos los países?", "No. Los métodos varían según el país y también pueden depender del dispositivo, la moneda y la configuración del checkout. El comprador ve los métodos disponibles para él."],
      ["¿Tengo que integrar cada método?", "No. Los métodos locales forman parte del checkout de Mundpay y aparecen para los compradores del país correspondiente."]
    ]
  }
} satisfies CatalogPageTranslations;
