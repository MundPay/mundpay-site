/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useMemo, useState } from "react";
import { marketDisplayName } from "@/lib/catalog/home-details";
import { DashboardChart } from "./DashboardChart";
import { dashboardSnapshot, type DashboardCountryCode } from "./dashboardModel";
import { formatMoney } from "./fees";
import { useDemoAutoplay } from "./useDemoAutoplay";


const flag = (code: string) => "/assets/catalog/flags/" + code.toLowerCase() + ".svg";

import { SplitHeading } from "../SplitHeading";

export function DashboardDemo() {
  const copy = useCatalogDemoCopy("dashboardDemo");
  const { locale, details } = useCatalogHomeCopy();
  const number = (value: number) => Math.round(value).toLocaleString(locale);
  const percent = (value: number) => value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
  const columns = [["name", copy.country], ["revenue", copy.revenue], ["sales", copy.sales], ["approval", copy.approval], ["method", copy.primaryMethod]] as const;
  type SortKey = (typeof columns)[number][0];
  const [period, setPeriod] = useState(30);
  const [currency, setCurrency] = useState<"BRL" | "USD">("BRL");
  const [scope, setScope] = useState<DashboardCountryCode | null>(null);
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({ key: "revenue", ascending: false });
  const [tick, setTick] = useState(0);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLDivElement>(true, 2400, advance);
  const data = useMemo(() => dashboardSnapshot(period, scope), [period, scope]);
  const money = (value: number) => formatMoney(currency === "BRL" ? value : value / 5.35, currency, 0, locale);
  const countryName = (code: string, name: string) => marketDisplayName({ flag: code, name }, details);
  const rows = data.rows.map((row) => ({ ...row, name: countryName(row.code, row.name), method: row.method === "Cartão" ? copy.card : row.method })).sort((a, b) => {
    const left = a[sort.key];
    const right = b[sort.key];
    const order = typeof left === "string" ? left.localeCompare(String(right), locale) : left - Number(right);
    return sort.ascending ? order : -order;
  });
  const maxRevenue = Math.max(...rows.map((row) => row.revenue));
  const allMethods = data.topMethods.reduce((sum, [, amount]) => sum + amount, 0);
  const recent = Array.from({ length: Math.min(tick + 1, 3) }, (_, offset) => data.rows[(tick + 1 - offset) % data.rows.length]);
  const delta = (value: number) => (value >= 0 ? "+" : "−") + percent(Math.abs(value)) + copy.versusPrevious;

  function select(code: DashboardCountryCode) {
    setScope(scope === code ? null : code);
    setTick(0);
  }
  return (
    <section className="dsec" id="produto" aria-labelledby="dsT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="dsT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="dash rv" id="dash" ref={demo}>
          <div className="dash__top">
            <div className="dash__title">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              <div>
                <b>{copy.overview}</b>
                <small id="dsRange">{copy.last + " "}{period} dias{data.country && " · " + data.country[1]}</small>
              </div>
            </div>
            <div className="dash__filters">
              <div className="dseg" role="tablist" aria-label={copy.period} id="dsPeriod">
                <button role="tab" aria-selected={period === 7} onClick={() => { setPeriod(7); setTick(0); }}>{copy.sevenDays}</button>
                <button role="tab" aria-selected={period === 30} onClick={() => { setPeriod(30); setTick(0); }}>{copy.thirtyDays}</button>
                <button role="tab" aria-selected={period === 90} onClick={() => { setPeriod(90); setTick(0); }}>{copy.ninetyDays}</button>
              </div>
              <div className="dseg" role="tablist" aria-label={copy.currency} id="dsCur">
                <button role="tab" aria-selected={currency === "BRL"} onClick={() => setCurrency("BRL")}>R$</button>
                <button role="tab" aria-selected={currency === "USD"} onClick={() => setCurrency("USD")}>US$</button>
              </div>
              <button className="dscope" id="dsScope" type="button" hidden={!scope} onClick={() => setScope(null)}>
                <img src={flag(scope ?? "PT")} alt="" />
                <span>{data.country?.[1]}</span>
                <i aria-hidden="true">×</i>
              </button>
              <span className="dlive">
                <i />
                {copy.live}
              </span>
            </div>
          </div>
          <dl className="kpis" id="dsKpis">
            <div>
              <dt>{copy.revenue}</dt>
              <dd id="kRev">{money(data.revenue + tick * 133.75)}</dd>
              <em id="kRevD">{delta(data.revenueDelta)}</em>
            </div>
            <div>
              <dt>{copy.approvedSales}</dt>
              <dd id="kSales">{number(data.sales + tick)}</dd>
              <em id="kSalesD">{delta(data.salesDelta)}</em>
            </div>
            <div>
              <dt>{copy.cardApproval}</dt>
              <dd id="kAppr">{percent(data.approvals)}</dd>
              <em id="kApprD">{copy.cardDelta}</em>
            </div>
            <div>
              <dt>{copy.international}</dt>
              <dd id="kIntl">{Math.round(data.international)}%</dd>
              <em id="kIntlD">{scope ? copy.selectedMarket : copy.internationalDelta}</em>
            </div>
            <div>
              <dt>{copy.countriesWithSales}</dt>
              <dd id="kCountries">{scope ? 1 : period === 7 ? 11 : rows.length}</dd>
              <em id="kCountriesD">{scope ? data.country?.[1] : period === 90 ? copy.newLongPeriod : copy.newShortPeriod}</em>
            </div>
          </dl>
          <div className="dash__row">
            <div className="dpanel dpanel--chart">
              <div className="dpanel__h">
                <b id="dsChartT">{copy.dailyRevenue}{data.country && " · " + data.country[1]}</b>
                <div className="dlegend" id="dsLegend">
                  {data.series.map(({ name }, index) => <span className={scope ? "s3" : "s" + (index + 1)} key={name}><i />{name}</span>)}
                </div>
              </div>
              <DashboardChart key={period + "-" + (scope ?? "global")} series={data.series} active={data.active} money={money} />
            </div>
            <div className="dpanel dpanel--map">
              <div className="dpanel__h">
                <b>{copy.worldSales}</b>
                <small>{copy.selectCountry}</small>
              </div>
              <div className="dmap" id="dsMap">
                <svg viewBox="0 0 360 138" id="dsBubbles" aria-label={copy.mapLabel}>
                  <image href="/assets/catalog/backgrounds/world-map.svg" width="360" height="138" />
                  {data.rows.map((row) => (
                    <circle className={scope === row.code ? "bub sel" : "bub"} key={row.code} cx={row.longitude + 180} cy={81 - row.latitude}
                      r={Math.max(3.5, Math.sqrt(row.revenue / maxRevenue) * 14)} role="button" tabIndex={0}
                      aria-label={row.name + " · " + money(row.revenue)} aria-pressed={scope === row.code}
                      onClick={() => select(row.code)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(row.code); } }}>
                      <title>{[row.name, money(row.revenue), row.method].join(" · ")}</title>
                    </circle>
                  ))}
                </svg>
              </div>
              <ol className="dfeed" id="dsFeed" aria-live="polite">
                {recent.map((row, index) => (
                  <li key={tick - index}><img src={flag(row.code)} alt="" /><span>{row.code}</span><b>{money((index + 1) * 133.75)}</b><span>{copy.approved}</span></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="dash__row">
            <div className="dpanel dpanel--table">
              <div className="dpanel__h">
                <b>{copy.byCountry}</b>
                <small>{copy.sortColumns}</small>
              </div>
              <div className="dtable-wrap">
                <table className="dtable" id="dsTable">
                  <thead>
                    <tr>
                      {columns.map(([key, label]) => (
                        <th key={key} scope="col" className={(key === "name" || key === "method" ? "" : "num ") + (sort.key === key ? "sorted" + (sort.ascending ? " asc" : "") : "")}
                          aria-sort={sort.key === key ? (sort.ascending ? "ascending" : "descending") : undefined}>
                          <button type="button" onClick={() => setSort({ key, ascending: sort.key === key ? !sort.ascending : key === "name" || key === "method" })}>{label}</button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                                    <tbody>
                    {rows.map((row) => (
                      <tr key={row.code} className={scope === row.code ? "sel" : undefined} onClick={() => select(row.code)}>
                        <td><button type="button" className="ctry" aria-pressed={scope === row.code} onClick={(event) => { event.stopPropagation(); select(row.code); }}><img src={flag(row.code)} alt="" />{row.name}</button></td>
                        <td className="num"><span className="revcell"><i style={{ width: row.revenue / maxRevenue * 60 }} />{money(row.revenue)}</span></td>
                        <td className="num">{number(row.sales)}</td><td className="num">{percent(row.approval)}</td><td>{row.method}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="dpanel dpanel--methods">
              <div className="dpanel__h">
                <b>{copy.paymentMethods}</b>
                <small id="dsMethodsS">{data.country?.[1] ?? copy.allCountries}</small>
              </div>
                            <ol className="dbars" id="dsMethods">
                {data.topMethods.map(([label, amount]) => (
                  <li key={label}><span>{label}</span><i style={{ width: amount / data.topMethods[0][1] * 100 + "%" }} /><em>{Math.round(amount / allMethods * 100)}%</em></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="fine rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
