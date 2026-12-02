/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useMemo, useState } from "react";
import { DashboardChart } from "./DashboardChart";
import { dashboardSnapshot, type DashboardCountryCode } from "./dashboardModel";
import { formatMoney } from "./fees";
import { useDemoAutoplay } from "./useDemoAutoplay";

const columns = [["name", "País"], ["revenue", "Faturamento"], ["sales", "Vendas"], ["approval", "Aprovação"], ["method", "Método principal"]] as const;
type SortKey = (typeof columns)[number][0];
const number = (value: number) => Math.round(value).toLocaleString("pt-BR");
const percent = (value: number) => value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + "%";
const flag = (code: string) => "/assets/catalog/flags/" + code.toLowerCase() + ".svg";

import { SplitHeading } from "../SplitHeading";

export function DashboardDemo() {
  const [period, setPeriod] = useState(30);
  const [currency, setCurrency] = useState<"BRL" | "USD">("BRL");
  const [scope, setScope] = useState<DashboardCountryCode | null>(null);
  const [sort, setSort] = useState<{ key: SortKey; ascending: boolean }>({ key: "revenue", ascending: false });
  const [tick, setTick] = useState(0);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLDivElement>(true, 2400, advance);
  const data = useMemo(() => dashboardSnapshot(period, scope), [period, scope]);
  const money = (value: number) => formatMoney(currency === "BRL" ? value : value / 5.35, currency, 0);
  const rows = [...data.rows].sort((a, b) => {
    const left = a[sort.key];
    const right = b[sort.key];
    const order = typeof left === "string" ? left.localeCompare(String(right), "pt-BR") : left - Number(right);
    return sort.ascending ? order : -order;
  });
  const maxRevenue = Math.max(...rows.map((row) => row.revenue));
  const allMethods = data.topMethods.reduce((sum, [, amount]) => sum + amount, 0);
  const recent = Array.from({ length: Math.min(tick + 1, 3) }, (_, offset) => data.rows[(tick + 1 - offset) % data.rows.length]);
  const delta = (value: number) => (value >= 0 ? "+" : "−") + percent(Math.abs(value)) + " vs período anterior";

  function select(code: DashboardCountryCode) {
    setScope(scope === code ? null : code);
    setTick(0);
  }
  return (
    <section className="dsec" id="produto" aria-labelledby="dsT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Painel global —</p>
            <SplitHeading id="dsT" lines={["Cada venda, de cada país.", "Em tempo real."]} />
          </div>
          <p className="lede rv">O painel da Mundpay mostra faturamento, aprovação e método de pagamento por país, na moeda que você escolher. Você vê onde a operação cresce antes de colocar mais dinheiro em anúncio.</p>
        </div>
        <div className="dash rv" id="dash" ref={demo}>
          <div className="dash__top">
            <div className="dash__title">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
              <div>
                <b>Visão global</b>
                <small id="dsRange">últimos {period} dias{data.country && " · " + data.country[1]}</small>
              </div>
            </div>
            <div className="dash__filters">
              <div className="dseg" role="tablist" aria-label="Período" id="dsPeriod">
                <button role="tab" aria-selected={period === 7} onClick={() => { setPeriod(7); setTick(0); }}>7 dias</button>
                <button role="tab" aria-selected={period === 30} onClick={() => { setPeriod(30); setTick(0); }}>30 dias</button>
                <button role="tab" aria-selected={period === 90} onClick={() => { setPeriod(90); setTick(0); }}>90 dias</button>
              </div>
              <div className="dseg" role="tablist" aria-label="Moeda" id="dsCur">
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
                ao vivo
              </span>
            </div>
          </div>
          <dl className="kpis" id="dsKpis">
            <div>
              <dt>Faturamento</dt>
              <dd id="kRev">{money(data.revenue + tick * 133.75)}</dd>
              <em id="kRevD">{delta(data.revenueDelta)}</em>
            </div>
            <div>
              <dt>Vendas aprovadas</dt>
              <dd id="kSales">{number(data.sales + tick)}</dd>
              <em id="kSalesD">{delta(data.salesDelta)}</em>
            </div>
            <div>
              <dt>Aprovação no cartão</dt>
              <dd id="kAppr">{percent(data.approvals)}</dd>
              <em id="kApprD">+0,4 p.p. vs período anterior</em>
            </div>
            <div>
              <dt>Receita internacional</dt>
              <dd id="kIntl">{Math.round(data.international)}%</dd>
              <em id="kIntlD">{scope ? "Mercado selecionado" : "+2,1 p.p. vs período anterior"}</em>
            </div>
            <div>
              <dt>Países com venda</dt>
              <dd id="kCountries">{scope ? 1 : period === 7 ? 11 : rows.length}</dd>
              <em id="kCountriesD">{scope ? data.country?.[1] : period === 90 ? "+3 novos no período" : "+2 novos no período"}</em>
            </div>
          </dl>
          <div className="dash__row">
            <div className="dpanel dpanel--chart">
              <div className="dpanel__h">
                <b id="dsChartT">Faturamento por dia{data.country && " · " + data.country[1]}</b>
                <div className="dlegend" id="dsLegend">
                  {data.series.map(({ name }, index) => <span className={scope ? "s3" : "s" + (index + 1)} key={name}><i />{name}</span>)}
                </div>
              </div>
              <DashboardChart key={period + "-" + (scope ?? "global")} series={data.series} active={data.active} money={money} />
            </div>
            <div className="dpanel dpanel--map">
              <div className="dpanel__h">
                <b>Vendas pelo mundo</b>
                <small>clique num país</small>
              </div>
              <div className="dmap" id="dsMap">
                <svg viewBox="0 0 360 138" id="dsBubbles" aria-label="Mapa de vendas por país">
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
                  <li key={tick - index}><img src={flag(row.code)} alt="" /><span>{row.code}</span><b>{money((index + 1) * 133.75)}</b><span>aprovada</span></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="dash__row">
            <div className="dpanel dpanel--table">
              <div className="dpanel__h">
                <b>Por país</b>
                <small>ordene pelas colunas</small>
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
                <b>Métodos de pagamento</b>
                <small id="dsMethodsS">{data.country?.[1] ?? "todos os países"}</small>
              </div>
                            <ol className="dbars" id="dsMethods">
                {data.topMethods.map(([label, amount]) => (
                  <li key={label}><span>{label}</span><i style={{ width: amount / data.topMethods[0][1] * 100 + "%" }} /><em>{Math.round(amount / allMethods * 100)}%</em></li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="fine rv">Demonstração do painel com dados ilustrativos. Câmbio de referência R$ 5,35 por dólar.</p>
      </div>
    </section>
  );
}
