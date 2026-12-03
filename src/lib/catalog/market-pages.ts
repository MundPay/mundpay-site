import type { CatalogEntry } from "./types";
import { localizedMarketPrice, marketCheckoutCopy } from "./market-checkout";
import { globalPaymentMethods, marketLocation, marketsBySlug, paymentMethodsByName, regions } from "./markets";
import { marketPath, marketPrefix } from "./paths";

const currencyNames = new Intl.DisplayNames("pt-BR", { type: "currency" });
const listFormat = new Intl.ListFormat("pt-BR", { type: "conjunction" });

export function getMarketPage(path: string) {
  const market = marketsBySlug.get(path.slice(marketPrefix.length));
  if (!market || path !== marketPath(market.slug)) return undefined;

  const currencyName = currencyNames.of(market.currency) ?? market.currency;
  const currencyLabel = currencyName.toLowerCase() + " (" + market.currency + ")";
  const displayName = [market.article, market.name].filter(Boolean).join(" ");
  const location = marketLocation(market);
  const destination = "para " + displayName;
  const copy = marketCheckoutCopy(market.language);
  const language = copy.lang.toLowerCase();
  const methodList = listFormat.format(market.methods);
  const localMethods = market.methods.map((name) => paymentMethodsByName.get(name)!);
  const methods = [...localMethods, ...globalPaymentMethods];
  const isBrazil = market.codes[0] === "BR";

  const faq: CatalogEntry["faq"] = [
    ["Quais métodos de pagamento a Mundpay aceita " + location + "?",
      methodList + ", além de cartões internacionais (Visa, Mastercard e American Express), Apple Pay e Google Pay. O checkout identifica o país do comprador e mostra esses métodos sozinho."],
    ["Em que moeda o comprador " + location + " paga?",
      "Em " + currencyLabel + ". O preço aparece na moeda dele, e o seu recebimento segue a moeda e as condições da sua conta, com conversão e prazo visíveis no painel."],
    ["Preciso de empresa " + location + " para vender?",
      "Não. O comprador paga no país dele, com o método dele, e você recebe pela sua conta Mundpay."],
  ];

  const steps: NonNullable<CatalogEntry["steps"]> = {
    heading: ["Um preço.", "Pronto para " + displayName + "."],
    items: [
      { title: "Defina o preço", description: "O preço base vira " + currencyName.toLowerCase() + " para quem compra " + location + "." },
      { title: "O checkout reconhece " + displayName, description: "Idioma " + language + ", preço em " + market.currency + " e " + methodList + ", sem configurar nada." },
      { title: "Você recebe", description: isBrazil ? "No mesmo dia no Pix e em até 2 dias no cartão." : "Em até 3 dias, pela sua conta Mundpay." },
    ],
  };

  return {
    market,
    title: "Vender " + destination + ": " + methodList + " e cartão | Mundpay",
    description: "Venda " + destination + " com " + methodList + ", cartão, Apple Pay e Google Pay. O comprador paga em " + currencyLabel +
      ", com checkout em " + language + ". Você recebe pela Mundpay.",
    hero: {
      group: "global" as const,
      name: market.name,
      flag: market.flag,
      breadcrumbs: [["Global", "/cobertura"], ["Países", "/cobertura#paises"]] as const,
      eyebrow: "Venda global · " + regions[market.region],
      heading: ["Venda para", displayName + "."] as [string, string],
      introduction: market.description + " O comprador paga em " + currencyLabel + ", com o método que já usa, e você recebe pela sua conta Mundpay.",
      cta: "Vender " + destination,
      facts: [
        [market.currency, currencyName],
        [String(localMethods.length), localMethods.length === 1 ? "método local" : "métodos locais"],
        [copy.lang, "no checkout"],
      ] as [string, string][],
    },
    location,
    methods,
    price: localizedMarketPrice(market),
    isBrazil,
    steps,
    faq,
  };
}

export type MarketPageContent = NonNullable<ReturnType<typeof getMarketPage>>;
