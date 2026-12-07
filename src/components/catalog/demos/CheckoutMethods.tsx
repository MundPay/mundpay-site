/* eslint-disable @next/next/no-img-element -- Logos keep their intrinsic checkout sizing. */
import Link from "next/link";
import { useCatalogHomeCopy } from "../CatalogHomeTranslations";
import { localizeHref } from "@/lib/site/routes";
import { checkoutLabels, checkoutLogos, checkoutMarkets } from "@/lib/catalog/checkout-examples";
import { exampleExchangeRates, paymentMethods } from "@/lib/catalog/markets";
import { paymentMethodPath } from "@/lib/catalog/paths";

export type CheckoutCountryCode = keyof typeof checkoutMarkets;

export const checkoutCountryCodes = Object.keys(checkoutMarkets) as CheckoutCountryCode[];
const methodsByName = new Map(paymentMethods.map((method) => [method.name, method]));

export function checkoutAmount(usd: number, code: CheckoutCountryCode) {
  const market = checkoutMarkets[code];
  const digits = ["JPY", "CLP", "COP"].includes(market.cur) ? 0 : 2;
  const formatted = new Intl.NumberFormat(market.loc, {
    style: "currency", currency: market.cur, currencyDisplay: "narrowSymbol",
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(usd * (exampleExchangeRates[market.cur] ?? 1));
  return formatted.includes("$") && !["USD", "BRL"].includes(market.cur) ? formatted + " " + market.cur : formatted;
}

export function CheckoutMethods({ code, links = false, active, onChoose }: {
  code: CheckoutCountryCode;
  links?: boolean;
  active?: number;
  onChoose?: (index: number) => void;
}) {
  const { locale } = useCatalogHomeCopy();
  const market = checkoutMarkets[code];
  const methods = [...market.local, "card", "Apple Pay", "Google Pay"].slice(0, 6);
  return methods.map((name, index) => {
    const logo = checkoutLogos[name as keyof typeof checkoutLogos];
    const label = name === "card" ? checkoutLabels[market.lang].card : name;
    const style = { animationDelay: index * 45 + "ms" };
    const asset = logo && "img" in logo ? logo.img : undefined;
    const initials = logo && "txt" in logo ? logo.txt : label.split(" ").map((word) => word[0]).join("").slice(0, 3).toUpperCase();
    const icon = asset ? <img src={"/assets/catalog/brands/" + asset + ".svg"} alt="" /> : (
      <b style={{ background: logo && "bg" in logo ? logo.bg : "#2b3321" }}>{initials}</b>
    );
    const method = methodsByName.get(name === "card" ? "Visa" : name);
    if (links) return (
      <Link prefetch={false} key={name} className={"gm" + (index < market.local.length ? " local" : "")} style={style}
        href={localizeHref(method ? paymentMethodPath(method.slug) : "/metodos-de-pagamento", locale)}><i aria-hidden="true">{icon}</i>{label}</Link>
    );
    return (
      <button type="button" key={name} className={active === index ? "meth on" : "meth"} style={style}
        aria-pressed={active === index} onClick={() => onChoose?.(index)}>
        {asset ? icon : <span className="mtxt" aria-hidden="true" style={{ background: logo && "bg" in logo ? logo.bg : "#2b3321" }}>{initials}</span>}{label}
      </button>
    );
  });
}
