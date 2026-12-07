/* eslint-disable @next/next/no-img-element -- The illustrated lists use fixed-size SVG marks. */
"use client";

import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import Link from "next/link";
import { localizeHref } from "@/lib/site/routes";
import { localizedPaymentMethodName } from "@/lib/catalog/page-ui";
import { marketDisplayName } from "@/lib/catalog/home-details";
import { useDeferredValue, useState, type CSSProperties } from "react";
import { markets, paymentMethodsByName, regions } from "@/lib/catalog/markets";
import { marketPath, paymentMethodPath } from "@/lib/catalog/paths";
import { worldCountries, worldCurrencies } from "@/lib/catalog/world-currencies";
import { SplitHeading } from "../SplitHeading";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const currenciesByCode = new Map<string, (typeof worldCurrencies)[number]>(worldCurrencies.map((currency) => [currency.code, currency]));

const rows = 4;
const rowSize = Math.ceil(worldCountries.length / rows);
const marketRegions = Object.entries(regions);

function FlagsWall() {
  const copy = useCatalogDemoCopy("worldPaymentsDemo");
  const { worldPaymentNames } = useCatalogHomeCopy();
  return (
    <div className="flagwall rv" aria-label={copy.flagLabel}>
      {Array.from({ length: rows }, (_, index) => {
        const row = worldCountries.slice(index * rowSize, (index + 1) * rowSize);
        return (
          <div className={"fw__row" + (index % 2 ? " fw__row--rev" : "")} key={index}>
            <div className="fw__track" style={{ "--dur": 110 + index * 18 + "s" } as CSSProperties}>
              {[...row, ...row].map(([code, name, currency], position) => (
                <span className="fw__f" key={position} title={(worldPaymentNames?.countries[code] ?? name) + (currency ? " · " + currency : "")}>
                  <img src={"/assets/catalog/flags/" + code.toLowerCase() + ".svg"} alt="" loading="lazy" decoding="async" />
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MethodChip({ name }: { name: string }) {
  const copy = useCatalogDemoCopy("worldPaymentsDemo");
  const { locale } = useCatalogHomeCopy();
  const method = paymentMethodsByName.get(name === "Cartão" ? "Visa" : name);
  const label = name === "Cartão" ? copy.card : method ? localizedPaymentMethodName(method, locale) : name;
  return (
    <Link prefetch={false} href={localizeHref(method ? paymentMethodPath(method.slug) : "/metodos-de-pagamento", locale)}>
      <i>{method?.logo ? <img src={"/assets/catalog/brands/" + method.logo + ".svg"} alt="" /> : label.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase()}</i>
      {label}
    </Link>
  );
}

export function WorldPaymentsDemo() {
  const copy = useCatalogDemoCopy("worldPaymentsDemo");
  const { details, locale, worldPaymentNames } = useCatalogHomeCopy();
  const currencyName = (code: string) => worldPaymentNames?.currencies[code] ?? currenciesByCode.get(code)?.name ?? code;
  const [region, setRegion] = useState("all");
  const [search, setSearch] = useState("");
  const [currencySearch, setCurrencySearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const query = normalize(useDeferredValue(search).trim());
  const currencyQuery = normalize(useDeferredValue(currencySearch).trim());
  const displayedMarkets = markets.filter((market) => (region === "all" || market.region === region) &&
    normalize([marketDisplayName(market, details), market.name, market.currency, currencyName(market.currency), ...market.methods].join(" ")).includes(query));
  const displayedCurrencies = worldCurrencies.filter((currency) => normalize(currency.code + " " + currencyName(currency.code) + " " + currency.name).includes(currencyQuery));
  return (
    <section className="wld" id="metodos" aria-labelledby="wlT">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">{copy.eyebrow}</p>
          <SplitHeading id="wlT" lines={[copy.heading, copy.headingAccent]} />
          <p className="lede rv">{copy.description}</p>
        </div>
      </div>
      <FlagsWall />
      <div className="wrap">
        <div className="mx rv" id="mx">
          <div className="mx__bar">
            <label className="mx__search">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input type="search" id="mxQ" placeholder={copy.findMarket} aria-label={copy.findMarket} autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
                        <div className="mx__tabs" role="tablist" aria-label={copy.regions}>
              {[["all", copy.all], ...marketRegions].map(([key, name]) => <button key={key} type="button" role="tab" aria-selected={region === key} onClick={() => setRegion(key)}>{details?.regions[key] ?? name}</button>)}
            </div>
            <span className="mx__count" id="mxCount">{displayedMarkets.length} {displayedMarkets.length === 1 ? copy.market : copy.markets} · {displayedMarkets.reduce((total, market) => total + market.methods.length, 0)}{" " + copy.localMethods}</span>
          </div>
                    <div className="mx__grid" id="mxGrid">
            {displayedMarkets.map((market, index) => {
              const currency = currenciesByCode.get(market.currency);
              return (
                <article className="mc" key={market.slug} style={{ animationDelay: Math.min(index, 20) * 18 + "ms" }}>
                  <Link prefetch={false} className="mc__h" href={localizeHref(marketPath(market.slug), locale)}>
                    <span className="mc__flags">
                      {market.codes.map((code) => <img key={code} src={"/assets/catalog/flags/" + code.toLowerCase() + ".svg"} alt="" loading="lazy" />)}
                    </span>
                    <div><b>{marketDisplayName(market, details)}</b><small>{currencyName(market.currency)} · {market.currency}{currency?.symbol !== market.currency && " · " + (currency?.symbol ?? "")}</small></div>
                    <svg className="mc__go" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h12M9 1l4 4-4 4" /></svg>
                  </Link>
                  <div className="mc__chips">{[...market.methods, "Cartão"].map((name) => <MethodChip key={name} name={name} />)}</div>
                </article>
              );
            })}
          </div>
          <p className="mx__empty" id="mxEmpty" hidden={displayedMarkets.length > 0}>{copy.noMarkets}</p>
        </div>
        <div className="curs rv">
          <div className="curs__h">
            <div>
              <p className="serif eyebrow">{copy.currencyEyebrow}</p>
              <h3 className="h3">{copy.currencyHeadline}</h3>
            </div>
            <label className="mx__search mx__search--sm">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input type="search" id="curQ" placeholder={copy.currencySearch} aria-label={copy.currencySearch} autoComplete="off" value={currencySearch} onChange={(event) => { setCurrencySearch(event.target.value); setExpanded(Boolean(event.target.value.trim())); }} />
            </label>
          </div>
                    <div className={expanded ? "curs__grid open" : "curs__grid"} id="curGrid">
            {displayedCurrencies.map(({ code, symbol }) => <div className="cu" key={code}><span className="cu__sym">{symbol}</span><b>{code}</b><small>{currencyName(code)}</small></div>)}
          </div>
          <button className="curs__more" type="button" id="curMore" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? copy.showLess : copy.showAll + worldCurrencies.length + copy.currencyCount}</button>
        </div>
        <p className="fine rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
