import Link from "next/link";
import { marketsBySlug } from "@/lib/catalog/markets";
import { localizeHref } from "@/lib/site/routes";
import { paymentMethodPath } from "@/lib/catalog/paths";
import type { SiteLocale } from "@/lib/site/locales";
import { getCatalogPageUi, localizedPaymentMethodName } from "@/lib/catalog/page-ui";
import { marketDisplayName, type CatalogHomeDetails } from "@/lib/catalog/home-details";
import type { PaymentMethod } from "@/lib/catalog/types";
import { BrandMark } from "./BrandMark";
import { Arrow } from "./CatalogHero";

function coverageLabel(method: PaymentMethod, locale: SiteLocale, details?: CatalogHomeDetails) {
  const { methodIndex: copy } = getCatalogPageUi(locale);
  if (method.global) return copy.worldwide;
  if (method.countries.length === 1) {
    const market = marketsBySlug.get(method.countries[0]);
    if (market) return marketDisplayName(market, details);
  }
  return method.countries.length + " " + copy.countries;
}

export function MethodCards({ methods, locale = "pt-BR", details }: {
  methods: PaymentMethod[]; locale?: SiteLocale; details?: CatalogHomeDetails;
}) {
  return (
    <div className="mgx__g">
      {methods.map((method) => (
        <Link prefetch={false} className="catalog-index-card" href={localizeHref(paymentMethodPath(method.slug), locale)} id={"method-" + method.slug} key={method.slug}>
          <BrandMark method={method} />
          <span><b>{localizedPaymentMethodName(method, locale)}</b><small>{coverageLabel(method, locale, details)}</small></span>
          <Arrow />
        </Link>
      ))}
    </div>
  );
}
