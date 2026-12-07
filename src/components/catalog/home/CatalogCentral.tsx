import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import type { SiteLocale } from "@/lib/site/locales";
import { localizedPaymentMethodName } from "@/lib/catalog/page-ui";
import { localizeHref } from "@/lib/site/routes";
import Image from "next/image";
import Link from "next/link";
import { featureGroups } from "@/lib/catalog/central-groups";
import { centralSuggestions, localizeCentralIndex } from "@/lib/catalog/central-search";
import { marketDisplayName, type CatalogHomeDetails } from "@/lib/catalog/home-details";
import { markets, paymentMethods } from "@/lib/catalog/markets";
import { catalogEntries } from "@/lib/catalog/pages";
import { marketPath, paymentMethodPath } from "@/lib/catalog/paths";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import type { PaymentType } from "@/lib/catalog/types";
import { BrandMark } from "../BrandMark";
import { SplitHeading } from "../SplitHeading";
import { CentralSearch } from "./CentralSearch";
import { FeatureCards } from "./FeatureCards";

const entries = featureGroups.flatMap(([group]) => catalogEntries.filter((entry) => entry.group === group && entry.slug !== "performance"))
  .map(({ slug, name, summary, group, icon }) => ({ slug, name, summary, group, icon }));
const midpoint = Math.ceil(markets.length / 2);
const countryRows = [markets.slice(0, midpoint), markets.slice(midpoint)];
const methodRow = [...paymentMethods.filter((method) => method.logo), ...paymentMethods.filter((method) => !method.logo).slice(0, 18)];

function MarketStrips({ localized, details, locale }: {
  localized: CatalogHomeSections["central"];
  locale: SiteLocale;
  details?: CatalogHomeDetails;
}) {
  return (
    <div className="cxw rv">
      <div className="cxw__head">
        <p><b>{localized.chooseCountry}</b><span>{localized.seeLocalCheckout}</span></p>
        <Link href={localizeHref("/cobertura#paises", locale)} prefetch={false}>{localized.seeAllPrefix} {markets.length} {localized.countries} <span aria-hidden="true">→</span></Link>
      </div>
      {countryRows.map((row, number) => (
        <div className={"cxw__row" + (number ? " rev" : "")} key={row[0].slug}>
          <div className="cxw__track">
            {[...row, ...row].map((country, index) => (
              <Link prefetch={false} href={localizeHref(marketPath(country.slug), locale)} key={country.slug + "-" + index}
                tabIndex={index >= row.length ? -1 : undefined} aria-hidden={index >= row.length || undefined}>
                <Image src={"/assets/catalog/flags/" + country.flag + ".svg"} alt="" width={22} height={16} />
                <b>{marketDisplayName(country, details)}</b><small>{country.currency}</small>
              </Link>
            ))}
          </div>
        </div>
      ))}
      <div className="cxw__head cxw__head--m">
        <p><b>{localized.byMethod}</b><span>{localized.methodsRange}</span></p>
        <Link href={localizeHref("/metodos-de-pagamento", locale)} prefetch={false}>{localized.seeAllPrefix} {paymentMethods.length} {localized.methods} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="cxw__row">
        <div className="cxw__track cxw__track--m">
          {[...methodRow, ...methodRow].map((method, index) => (
            <Link prefetch={false} href={localizeHref(paymentMethodPath(method.slug), locale)} key={method.slug + "-" + index}
              tabIndex={index >= methodRow.length ? -1 : undefined} aria-hidden={index >= methodRow.length || undefined}>
              <BrandMark method={method} /><b>{localizedPaymentMethodName(method, locale)}</b>
            </Link>
          ))}
        </div>
      </div>
      <div className="cxw__tipos">
        {Object.entries(paymentTypeCopy).map(([type, { plural }]) => (
          <Link href={localizeHref("/metodos-de-pagamento#" + type, locale)} prefetch={false} key={type}>
            {details?.paymentTypes[type as PaymentType] ?? plural} <small>{paymentMethods.filter((method) => method.type === type).length}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CatalogCentral({ localized = catalogHomeSections.central, details, locale }: {
  localized?: CatalogHomeSections["central"];
  locale: SiteLocale;
  details?: CatalogHomeDetails;
}) {
  const localizedEntries = details ? entries.map((entry) => {
    const [name, summary] = details.entries[entry.slug] ?? [entry.name, entry.summary];
    return { ...entry, name, summary };
  }) : entries;
  const suggestions = centralSuggestions.map(([title, href], index) => [details?.suggestions[index] ?? title, href] as const);
  return (
    <section className="cx" id="central" aria-labelledby="central-title">
      <div className="wrap">
        <div className="cx__head">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="central-title" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <CentralSearch index={localizeCentralIndex(details, locale)} suggestions={suggestions} />
        <dl className="cx__count rv">
          <div><dt>{localized.features}</dt><dd>{entries.length}</dd></div>
          <div><dt>{localized.marketsWithPages}</dt><dd>{markets.length}</dd></div>
          <div><dt>{localized.paymentMethods}</dt><dd>{paymentMethods.length}</dd></div>
          <div><dt>{localized.account}</dt><dd>1</dd></div>
        </dl>
        <FeatureCards entries={localizedEntries} />
        <MarketStrips locale={locale} localized={localized} details={details} />
      </div>
    </section>
  );
}
