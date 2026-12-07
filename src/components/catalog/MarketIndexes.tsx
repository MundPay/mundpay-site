import Link from "next/link";
import Image from "next/image";
import { markets, paymentMethods, regions } from "@/lib/catalog/markets";
import { marketPath } from "@/lib/catalog/paths";
import type { Market, PaymentType } from "@/lib/catalog/types";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import { marketDisplayName, type CatalogHomeDetails } from "@/lib/catalog/home-details";
import { MethodCards } from "./MethodCards";
import { Arrow } from "./CatalogHero";
import { SplitHeading } from "./SplitHeading";

export function MarketIndex({ fromMethods = false, market, locale, details }: {
  fromMethods?: boolean; market?: Market; locale?: SiteLocale; details?: CatalogHomeDetails;
}) {
  const { countryIndex: copy } = getCatalogPageUi(locale ?? "pt-BR");
  const marketRegions = Object.entries(regions).filter(([region]) => !market || market.region === region);
  const headings: [string, string] = market
    ? [(details?.regions[market.region] ?? regions[market.region]) + ".", copy.regionalHeading]
    : fromMethods
      ? copy.fromMethods
      : copy.headings;

  return (
    <section className="ipx" id="paises" aria-labelledby="catalog-markets-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {market ? copy.alsoIn : copy.eyebrow} —</p>
            <SplitHeading id="catalog-markets-title" lines={headings} />
          </div>
          {!market && (
            <p className="lede rv">{markets.length} {copy.intro} <Link prefetch={false} href={locale ? localizeHref("/metodos-de-pagamento", locale) : "/metodos-de-pagamento"}>{copy.allMethods}</Link></p>
          )}
        </div>
        {marketRegions.map(([region, label]) => (
          <div key={region} className="ipx__reg rv">
            <p className="ipx__h">{details?.regions[region] ?? label}</p>
            <div className="ipx__g">
              {markets.filter((item) => item.region === region && item.slug !== market?.slug).map((item) => (
                <Link prefetch={false} href={locale ? localizeHref(marketPath(item.slug), locale) : marketPath(item.slug)} className="catalog-index-card" id={"market-" + item.slug} key={item.slug}>
                  <Image src={"/assets/catalog/flags/" + item.flag + ".svg"} alt="" width={30} height={21} />
                  <span><b>{marketDisplayName(item, details)}</b><small>{item.currency} · {item.methods.length} {item.methods.length === 1 ? copy.method : copy.methods}</small></span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const methodOrder: PaymentType[] = ["cartao", "carteira", "instantaneo", "banco", "dinheiro", "parcelado", "debito", "movel"];

export function PaymentMethodIndex({ locale, details }: { locale: SiteLocale; details?: CatalogHomeDetails }) {
  const { methodIndex: copy } = getCatalogPageUi(locale);
  return (
    <section className="mgx" id="demo" aria-labelledby="catalog-methods-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div><p className="serif eyebrow rv">— {copy.eyebrow} —</p><SplitHeading id="catalog-methods-title" lines={copy.headings} /></div>
        </div>
        {methodOrder.map((type) => {
          const methods = paymentMethods.filter((method) => method.type === type);
          return (
            <div className="mgx__blk rv" id={type} key={type}>
              <p className="mgx__h">{copy.types[type]}<small>{methods.length}</small></p>
              <MethodCards methods={methods} locale={locale} details={details} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
