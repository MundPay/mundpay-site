/* eslint-disable @next/next/no-img-element -- The illustrated lists use fixed-size SVG marks. */
"use client";

import Link from "next/link";
import { useDeferredValue, useState, type CSSProperties } from "react";
import { markets, paymentMethodsByName, regions } from "@/lib/catalog/markets";
import { marketPath, paymentMethodPath } from "@/lib/catalog/paths";
import { worldCountries, worldCurrencies } from "@/lib/catalog/world-currencies";
import { SplitHeading } from "../SplitHeading";

const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const currenciesByCode = new Map<string, (typeof worldCurrencies)[number]>(worldCurrencies.map((currency) => [currency.code, currency]));

const rows = 4;
const rowSize = Math.ceil(worldCountries.length / rows);
const marketRegions = [["all", "Todos"], ...Object.entries(regions)];

function FlagsWall() {
  return (
    <div className="flagwall rv" aria-label="Bandeiras do mundo">
      {Array.from({ length: rows }, (_, index) => {
        const row = worldCountries.slice(index * rowSize, (index + 1) * rowSize);
        return (
          <div className={"fw__row" + (index % 2 ? " fw__row--rev" : "")} key={index}>
            <div className="fw__track" style={{ "--dur": 110 + index * 18 + "s" } as CSSProperties}>
              {[...row, ...row].map(([code, name, currency], position) => (
                <span className="fw__f" key={position} title={name + (currency ? " · " + currency : "")}>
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
  const method = paymentMethodsByName.get(name === "Cartão" ? "Visa" : name);
  return (
    <Link prefetch={false} href={method ? paymentMethodPath(method.slug) : "/metodos-de-pagamento"}>
      <i>{method?.logo ? <img src={"/assets/catalog/brands/" + method.logo + ".svg"} alt="" /> : name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase()}</i>
      {name}
    </Link>
  );
}

export function WorldPaymentsDemo() {
  const [region, setRegion] = useState("all");
  const [search, setSearch] = useState("");
  const [currencySearch, setCurrencySearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const query = normalize(useDeferredValue(search).trim());
  const currencyQuery = normalize(useDeferredValue(currencySearch).trim());
  const displayedMarkets = markets.filter((market) => (region === "all" || market.region === region) &&
    normalize([market.name, market.currency, currenciesByCode.get(market.currency)?.name, ...market.methods].join(" ")).includes(query));
  const displayedCurrencies = worldCurrencies.filter((currency) => normalize(currency.code + " " + currency.name).includes(currencyQuery));
  return (
    <section className="wld" id="metodos" aria-labelledby="wlT">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">— Métodos e moedas —</p>
          <SplitHeading id="wlT" lines={["O mundo inteiro,", "do jeito que ele paga."]} />
          <p className="lede rv">Cartão em qualquer lugar. E, em cada mercado, o método que o comprador já usa no dia a dia: Pix, OXXO, PSE, MB WAY, iDEAL, BLIK, UPI, Alipay, M-Pesa.</p>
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
              <input type="search" id="mxQ" placeholder="Buscar país, moeda ou método" aria-label="Buscar país, moeda ou método" autoComplete="off" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
                        <div className="mx__tabs" role="tablist" aria-label="Mercados por região">
              {marketRegions.map(([key, name]) => <button key={key} type="button" role="tab" aria-selected={region === key} onClick={() => setRegion(key)}>{name}</button>)}
            </div>
            <span className="mx__count" id="mxCount">{displayedMarkets.length} {displayedMarkets.length === 1 ? "mercado" : "mercados"} · {displayedMarkets.reduce((total, market) => total + market.methods.length, 0)} métodos locais</span>
          </div>
                    <div className="mx__grid" id="mxGrid">
            {displayedMarkets.map((market, index) => {
              const currency = currenciesByCode.get(market.currency);
              return (
                <article className="mc" key={market.slug} style={{ animationDelay: Math.min(index, 20) * 18 + "ms" }}>
                  <Link prefetch={false} className="mc__h" href={marketPath(market.slug)}>
                    <span className="mc__flags">
                      {market.codes.map((code) => <img key={code} src={"/assets/catalog/flags/" + code.toLowerCase() + ".svg"} alt="" loading="lazy" />)}
                    </span>
                    <div><b>{market.name}</b><small>{currency?.name} · {market.currency}{currency?.symbol !== market.currency && " · " + (currency?.symbol ?? "")}</small></div>
                    <svg className="mc__go" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h12M9 1l4 4-4 4" /></svg>
                  </Link>
                  <div className="mc__chips">{[...market.methods, "Cartão"].map((name) => <MethodChip key={name} name={name} />)}</div>
                </article>
              );
            })}
          </div>
          <p className="mx__empty" id="mxEmpty" hidden={displayedMarkets.length > 0}>Nenhum mercado com esse nome na lista de destaque. Fale com o time para ver a disponibilidade.</p>
        </div>
        <div className="curs rv">
          <div className="curs__h">
            <div>
              <p className="serif eyebrow">— Moedas —</p>
              <h3 className="h3">Cobrado na moeda de quem compra.</h3>
            </div>
            <label className="mx__search mx__search--sm">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" />
                <path d="M11 11l3.5 3.5" />
              </svg>
              <input type="search" id="curQ" placeholder="Buscar moeda" aria-label="Buscar moeda" autoComplete="off" value={currencySearch} onChange={(event) => { setCurrencySearch(event.target.value); setExpanded(Boolean(event.target.value.trim())); }} />
            </label>
          </div>
                    <div className={expanded ? "curs__grid open" : "curs__grid"} id="curGrid">
            {displayedCurrencies.map(({ code, symbol, name }) => <div className="cu" key={code}><span className="cu__sym">{symbol}</span><b>{code}</b><small>{name}</small></div>)}
          </div>
          <button className="curs__more" type="button" id="curMore" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Mostrar menos" : "Ver as " + worldCurrencies.length + " moedas"}</button>
        </div>
        <p className="fine rv">Métodos da lista de mercados da Mundpay. A disponibilidade de cada método e moeda depende do país, do tipo de produto e da configuração do checkout.</p>
      </div>
    </section>
  );
}
