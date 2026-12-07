import type { CatalogPageTranslations } from "@/lib/catalog/types";

export const catalogPages = {
  checkout: {
    name: "Global checkout",
    summary: "In the buyer’s language, currency and preferred payment method.",
    title: "Global checkout in 10+ languages and 130 currencies | Mundpay",
    description: "Mundpay Checkout shows buyers the price in their currency, the purchase button in their language and the methods they already use, in more than 190 countries. It loads in under one second.",
    eyebrow: "Global checkout",
    heading: [
      "Your checkout",
      "takes payments in"
    ],
    introduction: "Buyers see prices in their currency, the purchase button in their language and familiar payment methods. Set it up once and your checkout adapts to each country.",
    facts: [
      ["10+", "languages"],
      ["130", "currencies"],
      ["< 1 s", "to load"]
    ],
    cta: "Create my checkout",
    faq: [
      ["Does checkout translate automatically?", "Yes. Checkout adapts to the buyer’s language and currency. It supports more than 10 languages, including English, Spanish, French, German, Italian, Japanese, Mandarin, Hindi and Arabic."],
      ["Is every payment method available in every country?", "No. Methods vary by country and may also depend on the device, currency and checkout settings. Buyers see the payment methods available to them."],
      ["Can I keep selling in Brazil as well?", "Yes. Use the same account for Pix and card payments in Brazil and for cards, wallets and local methods abroad."]
    ],
    benefits: {
      eyebrow: "Why local checkout matters",
      heading: [
        "An unfamiliar checkout makes buyers hesitate.",
        "A local checkout helps them buy."
      ],
      items: [
        {
          title: "Speak the buyer’s language",
          description: "Buttons, fields and notices appear in the buyer’s language so they can complete the purchase with confidence."
        },
        {
          title: "Prices buyers understand at a glance",
          description: "The price appears with the country’s currency symbol and number format, so buyers know exactly what they’ll pay."
        },
        {
          title: "Familiar ways to pay",
          description: "Pix in Brazil, OXXO in Mexico, MB WAY in Portugal and iDEAL in the Netherlands. Checkout shows the methods relevant to each country."
        }
      ]
    },
    steps: {
      heading: [
        "One product.",
        "A checkout for every country."
      ],
      items: [
        {
          title: "Add your product",
          description: "Set its name, price and delivery. The base price is converted automatically to each buyer’s currency."
        },
        {
          title: "Fine-tune with a specialist",
          description: "A specialist designs your acquiring and retry flow around your operation."
        },
        {
          title: "Share one link",
          description: "The same link detects each buyer’s country and displays the appropriate language, currency and payment methods."
        }
      ]
    }
  },
  "link-de-pagamento": {
    name: "Payment link",
    summary: "Sell in the conversation, to any country.",
    title: "International payment links for selling through chat | Mundpay",
    description: "Create a payment link in your dashboard, send it in a message and get paid by buyers in any country, in their language and currency using their preferred method. No website or code required.",
    eyebrow: "Payment link",
    heading: [
      "Send the link.",
      "Get paid worldwide."
    ],
    introduction: "Create a link in your dashboard and share it via WhatsApp, Instagram DM or email. Buyers in Mexico see pesos and OXXO. Buyers in Portugal see euros and MB WAY. No website or code required.",
    facts: [
      ["1", "link for all countries"],
      ["190+", "countries"],
      ["0", "lines of code"]
    ],
    cta: "Create my first link",
    faq: [
      ["How is a payment link different from checkout?", "It opens the same checkout without a sales page in front. Use a payment link to sell in a conversation, and the checkout on your site or in an ad."],
      ["Does the link show the buyer’s currency?", "Yes. The base price is converted to the buyer’s currency and the checkout shows the payment methods for their country."],
      ["Can I send one link to several customers?", "Yes. Each payment appears separately in your dashboard, with its country, method and status."]
    ],
    benefits: {
      eyebrow: "Why use a payment link",
      heading: [
        "Close the sale",
        "right in the conversation."
      ],
      items: [
        {
          title: "Close the sale in DMs",
          description: "Coaching, consulting and other high-ticket sales close in conversation. Send the buyer a link right there."
        },
        {
          title: "One link, tailored to each country",
          description: "The same link opens in the buyer’s language and currency, with local payment methods."
        },
        {
          title: "Declined? Try another route",
          description: "The link uses the same acquiring and retry flow as your checkout."
        }
      ]
    },
    steps: {
      heading: [
        "Create it, send it,",
        "get paid."
      ],
      items: [
        {
          title: "Create the link",
          description: "Choose the product, base price and methods in your dashboard."
        },
        {
          title: "Send it where you’re talking",
          description: "Use WhatsApp, Instagram, email or whichever channel your customer prefers."
        },
        {
          title: "Get paid",
          description: "Once the payment is approved, access is unlocked and the sale is credited to your account."
        }
      ]
    }
  },
  "order-bump-e-upsell": {
    name: "Order bumps and upsells",
    summary: "Increase order value in one click.",
    title: "One-click order bumps, upsells and downsells | Mundpay",
    description: "Offer an add-on at checkout, a one-click upsell on the thank-you page and a downsell if the buyer declines. No need to re-enter card details, in any currency.",
    eyebrow: "Order bumps and upsells",
    heading: [
      "Your customer already said yes.",
      "Offer the next step."
    ],
    introduction: "Add a one-click offer at checkout and an upsell on the thank-you page without asking buyers to enter card details again. If they decline, show a downsell instead.",
    facts: [
      ["1 click", "for the upsell"],
      ["0", "need to re-enter card details"],
      ["3", "offers per purchase"]
    ],
    cta: "Create my offer",
    faq: [
      ["Do buyers need to re-enter their card for an upsell?", "No. The upsell uses the payment that was just approved and goes through in one click."],
      ["Do buyers in other countries see the order bump?", "Yes. It follows the checkout settings, with translated copy and the price in the buyer’s currency."]
    ],
    benefits: {
      eyebrow: "Why make another offer?",
      heading: [
        "More value",
        "in the same purchase."
      ],
      items: [
        {
          title: "Order bump at checkout",
          description: "Let buyers add a complement to the main product in one click before paying."
        },
        {
          title: "One-click upsell",
          description: "Once the payment is approved, the next offer appears and can be accepted without filling out another form."
        },
        {
          title: "Downsell when buyers decline",
          description: "Offer a smaller alternative to buyers who turn down the upsell."
        }
      ]
    },
    steps: {
      heading: [
        "Three offers.",
        "One flow."
      ],
      items: [
        {
          title: "Choose the products",
          description: "Select the main product, its add-on and the offers shown after the purchase."
        },
        {
          title: "Write the offer",
          description: "Set the title, price and button, localized for each buyer."
        },
        {
          title: "Connect it to your funnel",
          description: "Put the bump at checkout and the upsell and downsell on the thank-you page."
        }
      ]
    }
  },
  "funil-de-vendas": {
    name: "Sales funnel",
    summary: "From click to upsell in one dashboard.",
    title: "Sales funnels with checkout, upsells and downsells | Mundpay",
    description: "Connect your page, checkout, upsell and downsell in one dashboard and track conversion at each step. Use evergreen, launch, high-ticket or global funnel templates.",
    eyebrow: "Sales funnel",
    heading: [
      "See where buyers drop off.",
      "Fix the exact step."
    ],
    introduction: "Connect your page, checkout, upsell and downsell in one place. See each step’s conversion and address the places where buyers drop off.",
    facts: [
      ["4", "ready-to-use templates"],
      ["every step", "tracked"],
      ["1", "dashboard"]
    ],
    cta: "Build my funnel",
    faq: [
      ["Do I need another tool to build my funnel?", "No. Checkout, upsells, downsells and step-by-step reporting are all in Mundpay."],
      ["Can I use the same funnel in several languages?", "Yes. The global template replicates the funnel in three languages, each with its own checkout."]
    ],
    benefits: {
      eyebrow: "Why keep it in one place?",
      heading: [
        "Every step connected.",
        "Every drop-off visible."
      ],
      items: [
        {
          title: "A template for every operation",
          description: "Evergreen, launch, high-ticket with an application form and a global funnel in three languages."
        },
        {
          title: "Find the exact drop-off point",
          description: "See how many buyers leave between the page and checkout, and between checkout and upsell, using actual conversion figures."
        },
        {
          title: "Upsell without re-entering the card",
          description: "Buyers can accept the next offer in one click after their purchase."
        }
      ]
    },
    steps: {
      heading: [
        "Choose a template, connect the steps",
        "and track results."
      ],
      items: [
        {
          title: "Choose a template",
          description: "Evergreen, launch, high-ticket or global."
        },
        {
          title: "Connect the steps",
          description: "Page, checkout, upsell, downsell and thank-you page."
        },
        {
          title: "Track conversion",
          description: "See visits, sales and conversion at each step in real time."
        }
      ]
    }
  },
  "marketplace-publico": {
    name: "Marketplace with AEO/GEO",
    summary: "Get found on Google and in AI answers.",
    title: "AEO/GEO Marketplace for Google and AI discovery | Mundpay",
    description: "Each product gets its own public, indexed page in the searcher’s language, designed to appear on Google and be cited by ChatGPT, Gemini and Perplexity.",
    eyebrow: "Mundpay Marketplace",
    heading: [
      "Your product on Google.",
      "And in AI answers."
    ],
    introduction: "Each product gets a public, indexed page in the searcher’s language, designed to appear on Google and be cited by ChatGPT, Gemini and Perplexity. Make sales without paying for the click.",
    facts: [
      ["AEO/GEO", "built in"],
      ["1 page", "per language"],
      ["0", "cost per click"]
    ],
    cta: "Publish my product",
    faq: [
      ["What are AEO and GEO?", "Answer Engine Optimization and Generative Engine Optimization help content appear in AI assistants’ answers as well as in Google’s search results."],
      ["Do Marketplace sales go through my checkout?", "Yes. The Marketplace page sends buyers to your checkout, with your offers and payout settings."]
    ],
    benefits: {
      eyebrow: "Why now?",
      heading: [
        "Search is changing.",
        "So is your storefront."
      ],
      items: [
        {
          title: "Your own indexed page",
          description: "A public URL on Mundpay’s domain that Google already knows and crawls daily."
        },
        {
          title: "In the searcher’s language",
          description: "Someone searching in Spanish lands on the Spanish version, with prices in pesos."
        },
        {
          title: "Built to be cited by AI",
          description: "Prices, reviews and questions are exposed as structured data, a format assistants use for recommendations."
        }
      ]
    },
    steps: {
      heading: [
        "Publish once.",
        "Get found worldwide."
      ],
      items: [
        {
          title: "Activate your storefront",
          description: "Choose which products to list on the Marketplace."
        },
        {
          title: "Complete the page",
          description: "Add descriptions, reviews and questions in each language."
        },
        {
          title: "Sell without ads",
          description: "Buyers find your product on Google or through AI and buy through your checkout."
        }
      ]
    }
  },
  "direct-response": {
    name: "Direct response",
    summary: "Payment routing tailored to your operation by a specialist.",
    title: "The direct-response gateway with tailored acquirer routing | Mundpay",
    description: "A Mundpay specialist studies your operation and sets the acquirer order and retry rules. Launches, evergreen sales, high-ticket offers, subscriptions and international sales each get a tailored flow.",
    eyebrow: "Direct response",
    heading: [
      "We’re the direct-response gateway.",
      "Every operation gets its own flow."
    ],
    introduction: "A specialist reviews your product, order value, countries and traffic sources, then sets your acquirer order and retry rules. They monitor approvals and adjust routing when the data calls for it.",
    facts: [
      ["1", "specialist for your operation"],
      ["5", "types of operation"],
      ["97%", "approval rate"]
    ],
    cta: "Talk to a specialist",
    faq: [
      ["What is an acquiring and retry flow?", "It defines the order in which acquirers process a sale and what happens after a decline: retry through another route, request bank confirmation or offer a different payment method. Mundpay tailors the flow to your operation."],
      ["Why do launches and evergreen sales need different flows?", "The reasons for declines differ. Launches face volume spikes, evergreen sales face generic day-to-day declines, high-ticket purchases can hit card limits and subscriptions renew without the buyer on screen."],
      ["Who designs the flow?", "A Mundpay specialist reviews your operation, tracks approvals with you and adjusts the routing when the data calls for it."],
      ["Does this cost extra?", "The service is included with your account. You pay a fee per approved sale, with no monthly charge."]
    ],
    benefits: {
      eyebrow: "Why it works",
      heading: [
        "Paid traffic deserves",
        "a payment flow that converts."
      ],
      items: [
        {
          title: "Built for teams that buy traffic",
          description: "A declined purchase is a click you already paid for. The flow helps you recover that sale."
        },
        {
          title: "The right route for each operation",
          description: "Launch spikes, high-ticket purchases and renewals face different declines, so each gets its own rules."
        },
        {
          title: "A specialist who knows your operation",
          description: "A specialist tracks approvals with you and changes the route based on the data."
        }
      ]
    },
    steps: {
      heading: [
        "Tell us how you sell.",
        "Get a tailored flow."
      ],
      items: [
        {
          title: "Review your operation",
          description: "Discuss products, order values, countries and traffic with a specialist."
        },
        {
          title: "Design the flow",
          description: "Set the acquirer order and retry rules tailored to your operation."
        },
        {
          title: "Keep improving it",
          description: "The specialist monitors approvals and fine-tunes the routing."
        }
      ]
    }
  },
  "smart-multitry": {
    name: "Smart Multitry",
    summary: "If a payment is declined, try another acquirer.",
    title: "Smart Multitry: 97% card approval rate | Mundpay",
    description: "If one acquirer declines a card, Mundpay retries through another in milliseconds, before the buyer gives up. AI fraud protection is included.",
    eyebrow: "Smart Multitry",
    heading: [
      "Declined on one route.",
      "Approved on another."
    ],
    introduction: "If one acquirer declines a card, Mundpay retries the transaction through another in milliseconds, before the buyer gives up. That’s how approvals reach 97%.",
    facts: [
      ["97%", "approval rate"],
      ["ms", "to retry"],
      ["AI", "fraud protection"]
    ],
    cta: "Approve more sales",
    faq: [
      ["What is Smart Multitry?", "When a bank declines a payment, Mundpay automatically reprocesses it through another acquirer, giving sales hit by a one-off decline another chance."],
      ["Do buyers see the retries?", "No. Buyers see a single purchase. The retry happens in the background in milliseconds."],
      ["Can this result in a duplicate charge?", "No. Only the approved attempt becomes a charge. Declined attempts are never charged."]
    ],
    benefits: {
      eyebrow: "Why more payments get approved",
      heading: [
        "A one-off decline",
        "can still become a sale."
      ],
      items: [
        {
          title: "More than one acquirer",
          description: "If one declines, the transaction moves to the next without interrupting the buyer."
        },
        {
          title: "Built for international cards",
          description: "Common cross-border declines, such as authentication issues or an unavailable issuer, get a second chance."
        },
        {
          title: "Fraud protection that lets real buyers through",
          description: "AI distinguishes fraudulent activity from legitimate purchases to avoid losing good sales."
        }
      ]
    },
    steps: {
      heading: [
        "One card.",
        "More than one chance."
      ],
      items: [
        {
          title: "The buyer pays",
          description: "They enter their card once."
        },
        {
          title: "Declined? Try another route",
          description: "Mundpay retries through another acquirer in milliseconds."
        },
        {
          title: "Approved",
          description: "Access is unlocked and the sale appears in the dashboard."
        }
      ]
    }
  },
  "carteiras-digitais": {
    name: "Digital wallets",
    summary: "37 wallets, from Apple Pay to Alipay.",
    title: "Digital wallets at checkout: Apple Pay, Google Pay, Alipay and more | Mundpay",
    description: "Apple Pay and Google Pay worldwide, plus 35 local wallets from MB WAY and Bizum to Alipay, Kakao Pay and GCash. Pay with a tap, without typing card details.",
    eyebrow: "Digital wallets",
    heading: [
      "Skip the card details.",
      "One tap, 37 wallets."
    ],
    introduction: "Offer Apple Pay and Google Pay worldwide, along with familiar local wallets like MB WAY in Portugal, Bizum in Spain, Alipay and WeChat Pay in China, and GCash in the Philippines. Buyers confirm on their phone.",
    facts: [
      ["37", "wallets"],
      ["2", "global wallets"],
      ["1 tap", "to pay"]
    ],
    cta: "Enable in my checkout",
    faq: [
      ["Is Apple Pay shown to everyone?", "It appears on compatible devices and browsers. Checkout hides methods the buyer can’t use."],
      ["Which wallets work in each country?", "This page uses Mundpay’s list of payment methods. Availability can vary by country, currency and product type."]
    ],
    benefits: {
      eyebrow: "Why wallets work",
      heading: [
        "Fewer fields.",
        "Less abandonment."
      ],
      items: [
        {
          title: "A tap instead of a form",
          description: "Buyers using a wallet can skip the card number, expiry date and security code."
        },
        {
          title: "Buyers authenticate on their device",
          description: "They confirm with biometrics or a PIN, while the card stays in their wallet."
        },
        {
          title: "The wallet people already use",
          description: "Wallets are a familiar everyday payment method in Asia and much of Europe."
        }
      ]
    },
    steps: {
      heading: [
        "Enable once.",
        "Show wallets where they’re useful."
      ],
      items: [
        {
          title: "Enable wallets",
          description: "Open your checkout payment methods in the dashboard."
        },
        {
          title: "Checkout picks the options",
          description: "It shows wallets that work in the buyer’s country and on their device."
        },
        {
          title: "Approval in seconds",
          description: "Confirmation arrives and access is unlocked."
        }
      ]
    }
  },
  seguranca: {
    name: "Payment security and fraud protection",
    summary: "AI blocks fraud and lets legitimate buyers through.",
    title: "AI fraud protection and payment security | Mundpay",
    description: "AI fraud checks on every transaction, PCI DSS checkout and Smart Multitry for one-off declines. Stop fraud and keep legitimate sales moving in 190+ countries.",
    eyebrow: "Security",
    heading: [
      "Stop the fraud.",
      "Let the customer through."
    ],
    introduction: "AI assesses the risk of each purchase before it reaches the bank. Fraud is blocked, legitimate buyers proceed and Smart Multitry retries if the bank issues a one-off decline.",
    facts: [
      ["AI", "on every transaction"],
      ["PCI DSS", "card data"],
      ["97%", "approval rate"]
    ],
    cta: "Sell with protection",
    faq: [
      ["Does fraud protection cost extra?", "No. AI fraud protection is included in your per-sale fee."],
      ["What is PCI DSS?", "It is the card industry’s security standard for storing and processing card data. Mundpay Checkout operates under this standard."],
      ["What if a legitimate purchase is declined?", "Smart Multitry retries one-off bank declines through another acquirer without asking the buyer to re-enter their card."]
    ],
    benefits: {
      eyebrow: "Why it matters",
      heading: [
        "Fraud is expensive.",
        "So are false declines."
      ],
      items: [
        {
          title: "Block fraud before it reaches the bank",
          description: "Risk checks use purchase context: country, device, frequency of attempts and history."
        },
        {
          title: "Let legitimate buyers pay",
          description: "Overly strict checks reject customers who were ready to buy. The right balance supports the 97% approval rate."
        },
        {
          title: "See everything in your dashboard",
          description: "Each payment shows its status and the reason behind it."
        }
      ]
    },
    steps: {
      heading: [
        "Assess, decide,",
        "and retry when needed."
      ],
      items: [
        {
          title: "The purchase comes in",
          description: "Along with order, device and payment details."
        },
        {
          title: "AI assesses the risk",
          description: "Approve, request bank confirmation where appropriate or block."
        },
        {
          title: "One decline doesn’t end the sale",
          description: "Smart Multitry sends the purchase to another acquirer."
        }
      ]
    }
  },
  assinaturas: {
    name: "Subscriptions",
    summary: "Recurring billing in any currency.",
    title: "Subscriptions and recurring billing in any currency | Mundpay",
    description: "Monthly, quarterly or annual plans in any currency, with automatic renewal, retries after declines and recurring revenue in your dashboard.",
    eyebrow: "Subscriptions",
    heading: [
      "Sell once.",
      "Get paid every cycle."
    ],
    introduction: "Create a monthly, quarterly or annual plan in any currency, with automatic renewal and retries if a payment is declined. Track recurring revenue month by month in your dashboard.",
    facts: [
      ["3", "billing cycles"],
      ["any", "currency"],
      ["automatic", "retries"]
    ],
    cta: "Create my plan",
    faq: [
      ["Can I sell subscriptions outside Brazil?", "Yes. Plans are charged in the subscriber’s currency, with the same cycles and rules."],
      ["What happens when a renewal is declined?", "Mundpay retries automatically using the flow designed for your operation. Once the payment is confirmed, the cycle continues normally."]
    ],
    benefits: {
      eyebrow: "Why recurring billing?",
      heading: [
        "Recurring revenue",
        "without spreadsheets."
      ],
      items: [
        {
          title: "Choose your billing schedule",
          description: "Bill monthly, quarterly or annually, with or without a trial."
        },
        {
          title: "A decline doesn’t have to mean cancellation",
          description: "If a renewal is declined, Mundpay retries the payment automatically."
        },
        {
          title: "Track each plan",
          description: "See your recurring revenue in the dashboard."
        }
      ]
    },
    steps: {
      heading: [
        "Set up the plan.",
        "Billing takes care of itself."
      ],
      items: [
        {
          title: "Create the plan",
          description: "Choose a price, currency and billing frequency."
        },
        {
          title: "Choose what it unlocks",
          description: "A members area, community or access to your SaaS."
        },
        {
          title: "Track each cycle",
          description: "See renewals, retries and cancellations in the dashboard."
        }
      ]
    }
  },
  "afiliados-e-coproducao": {
    name: "Affiliates and co-producers",
    summary: "Split commissions as each sale is approved.",
    title: "Affiliates and co-producers with instant commission splits | Mundpay",
    description: "Producers, co-producers and affiliates split commissions at the time of sale, from any country. Each gets their own link, dashboard and share.",
    eyebrow: "Affiliates and co-producers",
    heading: [
      "One sale.",
      "A share for everyone."
    ],
    introduction: "Producer, co-producer and affiliate commissions are split at the time of sale, from any country. There’s no manual transfer to wait for or end-of-month calculation to do.",
    facts: [
      ["instantly", "commissions split"],
      ["any", "country"],
      ["3", "roles per sale"]
    ],
    cta: "Start my program",
    faq: [
      ["When does the affiliate get paid?", "The commission is set aside as soon as the sale is approved and follows the recipient account’s payout schedule."],
      ["Does the affiliate have to be in Brazil?", "No. Affiliates and co-producers can be based in any country."]
    ],
    benefits: {
      eyebrow: "Why partner up?",
      heading: [
        "Good partnerships",
        "start with clear numbers."
      ],
      items: [
        {
          title: "Automatic splits",
          description: "Each person’s share is set aside when the sale is approved."
        },
        {
          title: "Affiliates outside Brazil",
          description: "An affiliate in Mexico sells to their audience in pesos and receives their share automatically."
        },
        {
          title: "Co-production on record",
          description: "The co-producer’s percentage is saved with the product and shown on every sale."
        }
      ]
    },
    steps: {
      heading: [
        "Set the rules once.",
        "Split every sale."
      ],
      items: [
        {
          title: "Set commissions",
          description: "Define the affiliate and co-producer percentages for each product."
        },
        {
          title: "Invite your partners",
          description: "Each partner gets their own link and dashboard."
        },
        {
          title: "Track each sale",
          description: "See who sold, where the sale came from and what each person earned."
        }
      ]
    }
  },
  "area-de-membros": {
    name: "Members area",
    summary: "Access the moment payment is approved.",
    title: "Members area with instant access in the learner’s language | Mundpay",
    description: "Give learners instant access after approval, in a branded members area in their language. Manage modules and progress in one tool.",
    eyebrow: "Members area",
    heading: [
      "Payment approved.",
      "Your learner is already in."
    ],
    introduction: "Give learners access as soon as payment is approved, in a members area with your brand and in their language. Modules, lessons and progress are included, without another tool.",
    facts: [
      ["1 s", "from approval to access"],
      ["in the", "learner’s language"],
      ["your", "own brand"]
    ],
    cta: "Create my members area",
    faq: [
      ["Do I need another platform to host the course?", "No. The members area is included. If you already use another platform, integrations can unlock access there too."],
      ["Will an international learner see it in their language?", "Yes. Menus and buttons follow the learner’s language."]
    ],
    benefits: {
      eyebrow: "Why deliver here?",
      heading: [
        "The delivery experience",
        "helps sell your product too."
      ],
      items: [
        {
          title: "Instant access",
          description: "Payment is confirmed, the access email is sent and learners can get started right away."
        },
        {
          title: "With your branding",
          description: "Use your product’s cover, colors and logo from login to the last lesson."
        },
        {
          title: "In the learner’s language",
          description: "Menus and buttons appear in the buyer’s language, so international learners feel at home."
        }
      ]
    },
    steps: {
      heading: [
        "Upload your lessons.",
        "Each sale unlocks access."
      ],
      items: [
        {
          title: "Upload the modules",
          description: "Add lessons and materials and put them in order."
        },
        {
          title: "Connect them to your product",
          description: "Each approved sale unlocks access automatically."
        },
        {
          title: "Track progress",
          description: "See who started, who stopped and who finished."
        }
      ]
    }
  },
  relatorios: {
    name: "Custom reports",
    summary: "Pick the data and build a dashboard around it.",
    title: "Sales reports by country, method and currency | Mundpay",
    description: "Track sales, approvals, methods and countries in real time. Build a report from the data you choose and get it by email every Monday.",
    eyebrow: "Reports",
    heading: [
      "Your numbers.",
      "The way you read them."
    ],
    introduction: "See sales, approvals, methods and countries in real time. A report builds itself around the data you choose and arrives by email every Monday.",
    facts: [
      ["real-time", "sales"],
      ["by country", "and method"],
      ["every Monday", "in your inbox"]
    ],
    cta: "Open my dashboard",
    faq: [
      ["Can I view sales in US dollars and Brazilian reais?", "Yes. Switch the dashboard display currency while keeping the original amount of each sale."],
      ["Does the data update in real time?", "Yes. Each approved sale appears in the dashboard as it happens."]
    ],
    benefits: {
      eyebrow: "Why measure?",
      heading: [
        "Bring your data together",
        "to make better decisions."
      ],
      items: [
        {
          title: "International and Brazilian sales side by side",
          description: "See how much revenue already comes from abroad and how quickly it’s growing."
        },
        {
          title: "Approvals by country and method",
          description: "Find out where payments are declined and where another method could help."
        },
        {
          title: "The report you want to read",
          description: "Choose the data and your dashboard builds the report. Save it as a template and get it by email."
        }
      ]
    },
    steps: {
      heading: [
        "Choose your data.",
        "The dashboard builds itself."
      ],
      items: [
        {
          title: "Select your metrics",
          description: "Sales, approvals, countries, methods, average order value and recurring revenue."
        },
        {
          title: "Filter by period and currency",
          description: "View 7, 30 or 90 days in Brazilian reais or US dollars."
        },
        {
          title: "Get it every Monday",
          description: "Your saved report template is delivered by email."
        }
      ]
    }
  },
  ia: {
    name: "AI in ChatGPT and Claude",
    summary: "Your account in a conversation.",
    title: "Mundpay in ChatGPT and Claude: your account in a conversation | Mundpay",
    description: "Connect Mundpay to ChatGPT or Claude. AI can create an offer, open checkout in other currencies and read sales by country, within the permissions you set.",
    eyebrow: "Mundpay + AI",
    heading: [
      "Your Mundpay account",
      "in a conversation."
    ],
    introduction: "Connect your account to ChatGPT or Claude. AI can create offers, open checkout in other currencies and read sales by country, from request to result. You decide what it can do.",
    facts: [
      ["ChatGPT", "and Claude"],
      ["you set", "the permissions"],
      ["payouts", "always blocked"]
    ],
    cta: "Connect my account",
    faq: [
      ["Can AI withdraw my money?", "No. AI access does not include withdrawals or changes to bank details."],
      ["Do I need to know how to code to connect it?", "No. You authorize the connection right in the assistant."]
    ],
    benefits: {
      eyebrow: "What you can ask",
      heading: [
        "Less time in the dashboard.",
        "More done by asking."
      ],
      items: [
        {
          title: "Launch a global offer",
          description: "Create a product, checkout and order bump from a single request."
        },
        {
          title: "Ask about your sales",
          description: "How much did you sell in Mexico this week? Where did approvals fall?"
        },
        {
          title: "Adjust checkout in a conversation",
          description: "Ask to show a local method before cards and AI adjusts checkout for that country."
        }
      ]
    },
    steps: {
      heading: [
        "Connect, set permissions,",
        "and start chatting."
      ],
      items: [
        {
          title: "Connect your account",
          description: "Authorize Mundpay in ChatGPT or Claude."
        },
        {
          title: "Choose what AI can do",
          description: "Read sales, create products and adjust checkouts. Withdrawals are excluded."
        },
        {
          title: "Start chatting",
          description: "Each request becomes an action recorded in your account."
        }
      ]
    }
  },
  performance: {
    name: "Performance",
    summary: "See what you keep at the end of the month.",
    title: "Low fees or higher approvals? Compare your take-home revenue | Mundpay",
    description: "Enter your revenue, choose your current platform and see what you could keep each month with 97% approval. Public platform fees checked on September 16, 2026.",
    eyebrow: "Performance",
    heading: [
      "Low fees don’t recover",
      "a declined sale."
    ],
    introduction: "How much you keep each month depends on how many sales are approved as well as on fees. Choose your current platform, enter your revenue and see what you would keep with Mundpay.",
    facts: [
      ["97%", "approval rate"],
      ["7.99% + R$1.50", "for card payments"],
      ["0", "monthly fee"]
    ],
    cta: "Run my numbers",
    faq: [
      ["Where do the other platforms’ fees come from?", "From each platform’s public pages, checked on September 16, 2026. The calculator is updated when fees change."],
      ["Why does approval matter so much?", "A declined sale is revenue you don’t receive, and you’ve already paid to acquire that buyer. A few extra points of approval can be worth more than the difference in fees."]
    ],
    benefits: {
      eyebrow: "Where it comes from",
      heading: [
        "High approvals",
        "come from better payment flows."
      ],
      items: [
        {
          title: "Smart Multitry",
          description: "If one acquirer declines, retry through another in milliseconds."
        },
        {
          title: "Local checkout",
          description: "The country’s currency, language and payment methods reduce friction and abandonment."
        },
        {
          title: "Tailored payment flow",
          description: "A specialist designs your acquiring and retry routes around your operation."
        }
      ]
    },
    steps: {
      heading: [
        "Three figures.",
        "One answer."
      ],
      items: [
        {
          title: "Choose your current platform",
          description: "Its public fee is filled in automatically."
        },
        {
          title: "Enter your revenue",
          description: "Monthly revenue, average order value and current approval rate."
        },
        {
          title: "Compare what you keep",
          description: "See monthly and annual results, with a breakdown of the difference."
        }
      ]
    }
  },
  taxas: {
    name: "Fees and payouts",
    summary: "Pay only when you sell.",
    title: "Mundpay fees for Pix, cards and international sales | Mundpay",
    description: "Pix is 5.99% + R$1.50 with same-day payout. Cards are 7.99% + R$1.50 with payout within 2 days. International sales are 9.90% + US$0.50 with payout within 3 days. No monthly or signup fee.",
    eyebrow: "Fees",
    heading: [
      "Clear fees.",
      "No monthly fee."
    ],
    introduction: "In Brazil, pay 5.99% + R$1.50 for Pix or 7.99% + R$1.50 for cards. International sales are 9.90% + US$0.50. No monthly or signup fee. Use the calculator to see what you receive from each sale.",
    facts: [
      ["0", "monthly fee"],
      ["same day", "for Pix"],
      ["D+3", "for international sales"]
    ],
    cta: "Create a free account",
    faq: [
      ["How much does it cost to sell with Mundpay?", "In Brazil, Pix costs 5.99% + R$1.50 with same-day payout and cards cost 7.99% + R$1.50 with payout within 2 days. International sales cost 9.90% + US$0.50 with payout within 3 days. There’s no monthly or signup fee."],
      ["Is custom pricing available for high-volume sellers?", "Yes. If you process over US$100,000 a month, you can negotiate a custom rate with the team."],
      ["Do I receive funds in the buyer’s currency?", "Not necessarily. Buyers pay in their own currency, and payouts follow your account currency and terms. You can see conversions, fees and timing before withdrawing."]
    ],
    steps: {
      heading: [
        "Make the sale, see the fee,",
        "get paid."
      ],
      items: [
        {
          title: "The sale is approved",
          description: "You pay a fee only when you make a sale."
        },
        {
          title: "See what you’ll receive",
          description: "The dashboard shows fees, currency conversion and timing for each sale."
        },
        {
          title: "Withdraw the funds",
          description: "Same day for Pix, within 2 days for cards and within 3 days for international sales."
        }
      ]
    }
  },
  cobertura: {
    name: "Countries and methods",
    summary: "190+ countries, 130 currencies.",
    title: "Sell in 190+ countries with 130 currencies and 300+ payment methods | Mundpay",
    description: "Choose a country and see how checkout looks to buyers there: language, currency and local methods. More than 190 countries, 130 currencies and 300+ methods.",
    eyebrow: "Global sales",
    heading: [
      "Created here.",
      "Bought around the world."
    ],
    introduction: "More than 190 countries, 130 currencies and 300+ payment methods. Spin the globe, choose a country and see how your checkout looks to buyers there.",
    facts: [
      ["190+", "countries"],
      ["130", "currencies"],
      ["300+", "methods"]
    ],
    cta: "Start selling globally",
    faq: [
      ["How many countries can I sell to?", "More than 190, in 130 currencies and with more than 300 payment methods, including international cards, digital wallets and local methods. Availability varies by country."],
      ["Is every payment method available in every country?", "No. Methods vary by country and may also depend on the device, currency and checkout settings. Buyers see the methods available to them."],
      ["Do I need a company abroad to sell internationally?", "No. Buyers use their local payment methods and you receive funds through your Mundpay account."]
    ],
    benefits: {
      eyebrow: "Why local methods matter",
      heading: [
        "Every market",
        "pays differently."
      ],
      items: [
        {
          title: "Latin America",
          description: "OXXO and SPEI in Mexico, and Nequi and PSE in Colombia. Many buyers don’t use cards at all."
        },
        {
          title: "Europe",
          description: "SEPA, iDEAL, BLIK, MB WAY and Multibanco. Each country has a method its buyers trust."
        },
        {
          title: "Asia and beyond",
          description: "UPI in India, Alipay and WeChat Pay in China, and M-Pesa in Kenya."
        }
      ]
    },
    steps: {
      heading: [
        "One price.",
        "The whole world."
      ],
      items: [
        {
          title: "Set the price",
          description: "The base price converts to each buyer’s currency."
        },
        {
          title: "Checkout detects the country",
          description: "The language, currency and local methods appear automatically."
        },
        {
          title: "Get paid",
          description: "Within 3 days, in your account currency and according to its terms."
        }
      ]
    }
  },
  developers: {
    name: "Developer API",
    summary: "Integrate your SaaS or app.",
    title: "Global payments API with REST, webhooks and SDKs | Mundpay",
    description: "A REST API, signed webhooks, a full sandbox and Node.js, Python and PHP SDKs let you charge customers in 190+ countries from your own product. An MCP server connects your AI.",
    eyebrow: "Developers",
    heading: [
      "Your application.",
      "Taking payments worldwide."
    ],
    introduction: "Use the REST API, signed webhooks and a full sandbox. Create charges, subscriptions and checkouts from your product and receive each event in real time, in any currency.",
    facts: [
      ["REST", "+ JSON"],
      ["HMAC", "on every webhook"],
      ["3", "SDKs"]
    ],
    cta: "Request access to the docs",
    faq: [
      ["Is there a test environment?", "Yes. The sandbox simulates any country, currency and payment method without using real money."],
      ["Can AI operate the account through the API?", "Yes, through Mundpay’s MCP server and within the permissions you grant."]
    ],
    benefits: {
      eyebrow: "Why integrate?",
      heading: [
        "You build the flow.",
        "Mundpay takes payments worldwide."
      ],
      items: [
        {
          title: "REST + JSON",
          description: "Charges, subscriptions, customers, refunds and withdrawals."
        },
        {
          title: "Signed webhooks",
          description: "HMAC SHA-256 on every event, with automatic retries."
        },
        {
          title: "Full sandbox",
          description: "Test any country, currency and method without using real money."
        }
      ]
    },
    steps: {
      heading: [
        "Create a key, make a request,",
        "listen for events."
      ],
      items: [
        {
          title: "Create a key",
          description: "Use the dashboard to grant the permissions your integration needs."
        },
        {
          title: "Make your first request",
          description: "Use the Node.js, Python or PHP SDK in the sandbox."
        },
        {
          title: "Listen for events",
          description: "Each payment reaches your webhook as a signed event."
        }
      ]
    }
  },
  sobre: {
    name: "About Mundpay",
    summary: "Brazil, the United States and Estonia.",
    title: "About Mundpay: our own operations in three countries | Mundpay",
    description: "Mundpay started in Rio de Janeiro to bring digital products to the world. We operate around the clock with our own companies in Brazil, the United States and Estonia.",
    eyebrow: "About",
    heading: [
      "Born in Rio.",
      "Built for global sales."
    ],
    introduction: "Mundpay is a payment platform for digital product sellers looking to cross borders. We have our own operations in Brazil, the United States and Estonia, and operate around the clock.",
    facts: [
      ["2024", "founded"],
      ["3", "countries where we operate"],
      ["24 h", "a day"]
    ],
    cta: "Create a free account",
    faq: [
      ["Is Mundpay a Brazilian company?", "Yes. Mundpay started in Rio de Janeiro (CNPJ 55.009.285/0001-13) and has its own companies in the United States and Estonia."],
      ["How can I contact the team?", "Via WhatsApp, email or the Help Center."]
    ],
    benefits: {
      eyebrow: "What we believe",
      heading: [
        "Your product is ready.",
        "Take it across borders."
      ],
      items: [
        {
          title: "Sell across borders",
          description: "Creators in Brazil can sell worldwide without opening a company abroad."
        },
        {
          title: "Put performance ahead of price",
          description: "A low fee can’t recover a declined sale. What matters is how much you actually receive."
        },
        {
          title: "Celebrate every milestone",
          description: "From the first US$10,000 to US$200,000, global sales have a trophy."
        }
      ]
    }
  },
  awards: {
    name: "Mundpay Awards",
    summary: "Plaques for sales milestones from US$10K to US$200K.",
    title: "Mundpay Awards: plaques for US$10K to US$200K in sales | Mundpay",
    description: "Four milestones in US dollars, four awards. The plaque is delivered to your home with real money framed inside. Meet sellers already reaching buyers around the world.",
    eyebrow: "Mundpay Awards",
    heading: [
      "Mundpay Awards.",
      "Global sales deserve a trophy."
    ],
    introduction: "Four milestones in US dollars, four awards. The plaque is delivered to your home with real money framed inside, for sales milestones from US$10,000 to US$200,000.",
    facts: [
      ["US$10K", "the first plaque"],
      ["4", "milestones"],
      ["US$200K", "the gold plaque"]
    ],
    cta: "Work toward my first plaque",
    faq: [],
    steps: {
      heading: [
        "Make sales.",
        "Earn your plaque."
      ],
      items: [
        {
          title: "Sell with Mundpay",
          description: "Every approved sale counts toward the next milestone."
        },
        {
          title: "Reach a milestone",
          description: "US$10K, US$20K, US$100K and US$200K."
        },
        {
          title: "Get your plaque",
          description: "Delivered to your home with real money framed inside."
        }
      ]
    }
  },
  "metodos-de-pagamento": {
    name: "Payment methods",
    summary: "Explore local methods by type and country.",
    title: "Payment methods: 108 ways to pay in 53 markets | Mundpay",
    description: "Pix, OXXO, SPEI, MB WAY, iDEAL, BLIK, UPI, Alipay, M-Pesa and cards: browse all Mundpay Checkout payment methods by type and country.",
    eyebrow: "Payment methods",
    heading: [
      "Every way to pay.",
      "One checkout."
    ],
    introduction: "Cards worldwide, plus the familiar payment methods buyers use in each market. Choose from 108 methods across 53 markets and let checkout show the right options for each country.",
    facts: [
      ["108", "methods"],
      ["53", "markets"],
      ["8", "payment types"]
    ],
    cta: "Create a free account",
    faq: [
      ["Is every payment method available in every country?", "No. Methods vary by country and may also depend on the device, currency and checkout settings. Buyers see the methods available to them."],
      ["Do I need to integrate each method?", "No. The local methods are part of Mundpay Checkout and are shown to buyers in the relevant country."]
    ]
  }
} satisfies CatalogPageTranslations;
