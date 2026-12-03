import { paymentMethodPageCopy as copy } from "@/lib/site/locales/pt-BR/paymentMethodPage";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import { marketLocation, marketsByCode, marketsBySlug, paymentMethods, paymentMethodsBySlug } from "./markets";
import { paymentMethodPath, paymentMethodPrefix } from "./paths";
import type { CatalogEntry, PaymentMethod } from "./types";

const listFormat = new Intl.ListFormat("pt-BR", { type: "conjunction" });
const benefitIcons = ["lightning", "shield", "globe"];

function getPaymentMethodCountries(method: PaymentMethod) {
  return method.countries.map((slug) => marketsBySlug.get(slug)!);
}

export function getPaymentMethodPage(path: string) {
  const method = paymentMethodsBySlug.get(path.slice(paymentMethodPrefix.length));
  if (!method || path !== paymentMethodPath(method.slug)) return undefined;

  const { name, type, description, global } = method;
  const definition = paymentTypeCopy[type];
  const countries = getPaymentMethodCountries(method);
  const exampleMarket = global ? marketsByCode.get(name === "Google Pay" ? "GB" : "US") : countries[0];
  if (!exampleMarket) return undefined;

  const coverage = global ? copy.globalCoverage : listFormat.format(countries.map(marketLocation));
  const currencies = [...new Set(countries.map((country) => country.currency))];
  const countryLabel = countries.length === 1 ? "país" : "países";
  const benefits: NonNullable<CatalogEntry["benefits"]> = {
    eyebrow: copy.eyebrowBenefits(name),
    heading: [definition.name + ".", "Mais gente consegue pagar."],
    items: definition.benefits.map(([title, detail], index) => ({
      icon: benefitIcons[index],
      title,
      description: detail,
    })),
  };
  const hero = {
    group: "global" as const,
    name,
    brand: method,
    breadcrumbs: [["Global", "/cobertura"], ["Métodos", "/metodos-de-pagamento"]] as const,
    eyebrow: definition.name,
    heading: copy.heading(name),
    introduction: copy.introduction(description, name, coverage),
    cta: copy.cta(name),
    facts: [
      [type === "parcelado" ? "BNPL" : definition.name.split(" e ")[0], "tipo"],
      [global ? "190+" : String(countries.length), countryLabel],
      [global ? "130" : currencies.join(" · "), global || currencies.length > 1 ? "moedas" : "moeda"],
    ] as [string, string][],
  };

  return {
    method,
    hero,
    title: copy.title(name, global ? "no mundo inteiro" : coverage),
    description: copy.description(description, name, global ? "para mais de 190 países" : "para quem compra " + coverage),
    faq: copy.faq(name, listFormat.format(countries.map((country) => country.name)), global),
    steps: definition.steps(name),
    benefits,
    countries,
    exampleMarket,
    sameType: paymentMethods.filter((other) => other.type === type && other.slug !== method.slug).slice(0, 12),
  };
}

export type PaymentMethodPageContent = NonNullable<ReturnType<typeof getPaymentMethodPage>>;
