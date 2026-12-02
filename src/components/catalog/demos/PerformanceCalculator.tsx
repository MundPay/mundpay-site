/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { formatCardFee, mundpayCardFee, type ComparisonSlug } from "@/lib/catalog/comparisons";
import { SplitHeading } from "../SplitHeading";
import { comparePerformance, platforms } from "./performance";
import { usePerformanceAmounts } from "./usePerformanceAmounts";
import { usePerformanceDemo } from "./usePerformanceDemo";

const integer = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const brl = (value: number) => "R$ " + integer.format(value);
const parseAmount = (value: string) => Number(value.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "")) || 0;
const sliderFill = (value: number, min: number, max: number) => ({ "--p": Math.min(100, Math.max(0, (value - min) / (max - min) * 100)) + "%" }) as CSSProperties;
const minRevenue = 5000;
const maxRevenue = 5000000;
const revenueSlider = (value: number) => Math.round(Math.log(Math.max(minRevenue, Math.min(maxRevenue, value)) / minRevenue) / Math.log(maxRevenue / minRevenue) * 1000);

function PerformanceExplanation({ platform, revenue, approval, result }: {
  platform: string;
  revenue: number;
  approval: number;
  result: ReturnType<typeof comparePerformance>;
}) {
  if (result.delta < 0) {
    return <>Com {approval}% de aprovação na {platform}, a diferença de taxa pesa mais. Quanto menor a sua aprovação hoje, maior o ganho com a Mundpay.</>;
  }
  const additionalRevenue = brl(result.mundpayGross - revenue);
  if (result.mundpayFee > result.currentFee) {
    return <>Você paga <b>{brl(result.mundpayFee - result.currentFee)}</b> a mais em taxa e fatura <b>{additionalRevenue}</b> a mais com os cartões que hoje são recusados.</>;
  }
  return <>Com a {platform}, você já paga mais taxa <b>e</b> perde venda no cartão: são <b>{additionalRevenue}</b> a mais de faturamento com a Mundpay.</>;
}

export function PerformanceCalculator({ initialPlatform }: { initialPlatform?: ComparisonSlug }) {
  const [platform, setPlatform] = useState<string>(initialPlatform ?? "cakto");
  const [revenue, setRevenue] = useState(100000);
  const [ticket, setTicket] = useState(497);
  const [approval, setApproval] = useState(() => platforms[initialPlatform ?? "cakto"].approval);
  const [manualRate, setManualRate] = useState<string | null>(null);
  const [manualFixed, setManualFixed] = useState<string | null>(null);
  const current = platforms[platform];
  const rate = manualRate === null ? (platform === "hubla" && revenue > 20000 ? 7.9 : current.rate) : parseAmount(manualRate);
  const fixed = manualFixed === null ? current.fixed : parseAmount(manualFixed);
  const result = useMemo(() => ({
    ...comparePerformance(revenue, Math.max(1, ticket), approval, rate, fixed),
    revenue,
  }), [approval, fixed, rate, revenue, ticket]);
  const displayed = usePerformanceAmounts(result, Boolean(initialPlatform));
  const gain = result.delta >= 0;
  const maxNet = Math.max(result.currentNet, result.mundpayNet, 1);
  const sign = gain ? "+ " : "− ";

  const choose = useCallback((next: string) => {
    setPlatform(next);
    setApproval(platforms[next].approval);
    setManualRate(null);
    setManualFixed(null);
  }, []);

  const { calculator, cursor, typedRevenue, interrupt } = usePerformanceDemo({ choose, setRevenue, setApproval, initialPlatform });
  const displayedRevenue = typedRevenue ?? revenue;

  function updateRevenue(position: number) {
    const value = minRevenue * Math.pow(maxRevenue / minRevenue, position / 1000);
    const precision = value >= 100000 ? 5000 : 1000;
    setRevenue(Math.round(value / precision) * precision);
  }
  return (
    <section className="perf" id="performance" aria-labelledby="pfT">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">— Performance —</p>
          <SplitHeading id="pfT" lines={["Nosso foco não é taxa barata.", "É performance."]} />
          <p className="lede rv">Taxa baixa com aprovação baixa sai caro: cada cartão recusado é uma venda que não volta. Escolha a sua plataforma, coloque o seu faturamento e veja quanto sobra no fim do mês.</p>
        </div>
        <div className="pf2 rv" id="pf" ref={calculator} onPointerDownCapture={interrupt} onKeyDownCapture={interrupt}>
          <div className="pf2__step">
            <p className="pf2__k">
              <b>1</b>
              Em qual plataforma você vende hoje?
            </p>
            <div className="plats" role="radiogroup" aria-label="Plataforma atual" id="plats">
              <button type="button" role="radio" data-platform="hotmart" aria-checked={platform === "hotmart"} onClick={() => choose("hotmart")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/hotmart.svg" alt="Hotmart" />
                </span>
                <small>9,9% + R$ 2,49</small>
              </button>
              <button type="button" role="radio" data-platform="kiwify" aria-checked={platform === "kiwify"} onClick={() => choose("kiwify")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/kiwify.svg" alt="" />
                  <b>Kiwify</b>
                </span>
                <small>8,99% + R$ 2,49</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "hubla"} onClick={() => choose("hubla")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/hubla.svg" alt="" />
                  <b>Hubla</b>
                </span>
                <small>8,9% + R$ 2,49</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "cakto"} onClick={() => choose("cakto")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/cakto-icon.svg" alt="" />
                  <b>cakto</b>
                </span>
                <small>4,99% + R$ 2,49</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "perfectpay"} onClick={() => choose("perfectpay")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/perfectpay.png" alt="PerfectPay" />
                </span>
                <small>7,9% + R$ 1,00</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "cartpanda"} onClick={() => choose("cartpanda")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/cartpanda.svg" alt="CartPanda" />
                </span>
                <small>4,99% + 2,5%</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "other"} onClick={() => choose("other")} className="plat--other">
                <span className="plat__logo">
                  <b>Outra</b>
                </span>
                <small>digitar a taxa</small>
              </button>
            </div>
          </div>
          <div className="pf2__grid">
            <div className="pf2__in">
              <p className="pf2__k">
                <b>2</b>
                Seus números
              </p>
              <div className="pf__f">
                <label htmlFor="pfRev">
                  {"Faturamento mensal "}
                  <span className="pf__hint">no cartão</span>
                </label>
                <div className={typedRevenue === null ? "pf__inp" : "pf__inp focus"}>
                  <span>R$</span>
                  <input id="pfRev" inputMode="numeric" value={displayedRevenue ? integer.format(displayedRevenue) : ""} onChange={(event) => setRevenue(parseAmount(event.target.value))} autoComplete="off" />
                </div>
                <input type="range" id="pfRevR" min={0} max={1000} step={1} value={revenueSlider(revenue)} style={sliderFill(revenueSlider(revenue), 0, 1000)} onChange={(event) => updateRevenue(event.target.valueAsNumber)} aria-label="Faturamento mensal" />
                <div className="pf__ticks" id="pfRevTicks">
                  <button type="button" className={revenue === 30000 ? "on" : undefined} onClick={() => setRevenue(30000)}>30 mil</button>
                  <button type="button" className={revenue === 100000 ? "on" : undefined} onClick={() => setRevenue(100000)}>100 mil</button>
                  <button type="button" className={revenue === 300000 ? "on" : undefined} onClick={() => setRevenue(300000)}>300 mil</button>
                  <button type="button" className={revenue === 1000000 ? "on" : undefined} onClick={() => setRevenue(1000000)}>1 mi</button>
                </div>
              </div>
              <div className="pf__f">
                <label htmlFor="pfTicket">Ticket médio</label>
                <div className="pf__inp">
                  <span>R$</span>
                  <input id="pfTicket" inputMode="numeric" value={ticket ? integer.format(ticket) : ""} onChange={(event) => setTicket(parseAmount(event.target.value))} autoComplete="off" />
                </div>
                <input type="range" id="pfTicketR" min={27} max={5000} step={1} value={ticket} style={sliderFill(ticket, 27, 5000)} onChange={(event) => setTicket(event.target.valueAsNumber)} aria-label="Ticket médio" />
              </div>
              <div className="pf__f">
                <label htmlFor="pfAppr">
                  {"Aprovação de cartão na sua plataforma "}
                  <b id="pfApprL">{approval}%</b>
                </label>
                <input type="range" id="pfAppr" min={50} max={96} step={1} value={approval} style={sliderFill(approval, 50, 96)} onChange={(event) => setApproval(event.target.valueAsNumber)} />
                <small id="pfApprSrc">{current.approvalSource}</small>
              </div>
              <div className={initialPlatform && platform !== "other" ? "pf__f pf__fee locked" : "pf__f pf__fee"}>
                <label>Taxa no cartão da plataforma atual</label>
                <div className="pf__feein">
                  <div className="pf__inp pf__inp--sm">
                    <input id="pfFeeP" inputMode="decimal" aria-label="Taxa percentual" value={manualRate ?? decimal.format(rate)} onChange={(event) => setManualRate(event.target.value)} />
                    <span>%</span>
                  </div>
                  <span className="pf__plus">+</span>
                  <div className="pf__inp pf__inp--sm">
                    <span>R$</span>
                    <input id="pfFeeF" inputMode="decimal" aria-label="Taxa fixa" value={manualFixed ?? decimal.format(fixed)} onChange={(event) => setManualFixed(event.target.value)} />
                  </div>
                </div>
                <small id="pfSrc">{current.source}{platform !== "other" && " · consultada em 16/09/2026"}</small>
              </div>
            </div>
            <div className="pf2__out">
              <div className={gain ? "pf__hero" : "pf__hero neg"} aria-live="polite">
                <p id="pfHeroL">{gain ? "Com a Mundpay, sobra" : "Nesse cenário, a " + current.name + " rende mais"}</p>
                <b id="pfDelta">{sign}{brl(Math.abs(displayed.delta))}</b>
                <span id="pfHeroS">
                  {gain ? "a mais por mês · " : "por mês · "}
                  <em id="pfYear">{sign}{brl(Math.abs(result.delta) * 12)} por ano</em>
                </span>
                <div className="pf__recov" id="pfRecov">
                  <i />
                  <span>
                    <b id="pfRecN">+ {integer.format(displayed.recovered)}</b>
                    {" cartões aprovados a mais por mês"}
                  </span>
                </div>
              </div>
              <div className="pf__vs">
                <article className="vsc vsc--low">
                  <header>
                    <span className="vsc__logo" id="pfLowLogo">
                      {current.logo && <img src={"/assets/catalog/platforms/" + current.logo} alt="" />}
                      {(!current.logo || ["cakto", "hubla", "kiwify"].includes(platform)) && <b>{current.name}</b>}
                    </span>
                    <em id="pfLowFee">{decimal.format(rate)}% + R$ {decimal.format(fixed)}</em>
                  </header>
                  <div className="vsc__meter">
                    <div className="vsc__ring" id="pfLowRing" style={{ "--v": approval } as CSSProperties}>
                      <b id="pfLowAppr">{approval}%</b>
                      <small>aprovação</small>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>Faturamento</dt>
                      <dd id="pfLowG">{brl(displayed.revenue)}</dd>
                    </div>
                    <div>
                      <dt>Taxas</dt>
                      <dd id="pfLowF">− {brl(displayed.currentFee)}</dd>
                    </div>
                    <div className="pfnet">
                      <dt>Chega para você</dt>
                      <dd id="pfLowNet">{brl(displayed.currentNet)}</dd>
                    </div>
                  </dl>
                </article>
                <div className="vs__mid" aria-hidden="true">vs</div>
                <article className="vsc vsc--mp">
                  <header>
                    <span className="vsc__logo">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                      <b>Mundpay</b>
                    </span>
                    <em>{formatCardFee(mundpayCardFee)}</em>
                  </header>
                  <div className="vsc__meter">
                    <div className="vsc__ring" style={{"--v":"97"} as CSSProperties}>
                      <b>97%</b>
                      <small>aprovação</small>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>Faturamento</dt>
                      <dd id="pfMpG">{brl(displayed.mundpayGross)}</dd>
                    </div>
                    <div>
                      <dt>Taxas</dt>
                      <dd id="pfMpF">− {brl(displayed.mundpayFee)}</dd>
                    </div>
                    <div className="pfnet">
                      <dt>Chega para você</dt>
                      <dd id="pfMpNet">{brl(displayed.mundpayNet)}</dd>
                    </div>
                  </dl>
                </article>
              </div>
              <div className="pf__bars" aria-hidden="true">
                <div>
                  <span id="pfBarLowL">{current.name}</span>
                  <i>
                    <b id="pfLowBar" style={{ width: Math.max(0, result.currentNet / maxNet * 100) + "%" }} />
                  </i>
                </div>
                <div>
                  <span>Mundpay</span>
                  <i>
                    <b id="pfMpBar" style={{ width: Math.max(0, result.mundpayNet / maxNet * 100) + "%" }} />
                  </i>
                </div>
              </div>
              <p className="pf__why" id="pfWhy">
                <PerformanceExplanation platform={current.name} revenue={revenue} approval={approval} result={result} />
              </p>
            </div>
          </div>
          <svg className={cursor?.active ? "pf__cursor click" : "pf__cursor"} id="pfCursor" viewBox="0 0 20 22" aria-hidden="true"
            style={cursor ? { opacity: 1, transform: "translate(" + cursor.x + "px," + cursor.y + "px)",
              transition: cursor.followingSlider ? "none" : undefined } : undefined}>
            <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
          </svg>
        </div>
        <p className="fine rv pf__fine">Simulação ilustrativa com o mesmo número de tentativas de compra no cartão nas duas plataformas. Aprovação da Mundpay: 97% (dado da Mundpay, 2026). Aprovação das outras plataformas: PerfectPay 92% (&quot;taxa média de cartões aprovados&quot;, perfectpay.com.br), CartPanda 92% (&quot;média de 92% de pagamentos aprovados&quot;, cartpanda.com.br/pay), Kiwify 90% (&quot;alguns clientes chegam a mais de 90%&quot;, kiwify.com.br); Hotmart, Hubla e Cakto não publicam número, usamos 85% como estimativa. Você ajusta a aprovação no controle. Taxas públicas no cartão consultadas nas páginas oficiais em 16/09/2026: Hotmart 9,9% + R$ 2,49 (parte fixa de R$ 2,49 a partir de 21/09/2026); Kiwify 8,99% + R$ 2,49; Hubla 8,9% + R$ 2,49 até R$ 20 mil por mês e 7,9% até R$ 50 mil; Cakto 4,99% + R$ 2,49; PerfectPay 7,9% + R$ 1,00; CartPanda 4,99% (Cartpanda Pay, recebimento em 14 dias) + 2,5% de checkout no plano Light. Taxas podem mudar e há condições negociadas. Não inclui impostos, Pix, parcelamento, antecipação ou mensalidade. Marcas citadas pertencem aos seus titulares.</p>
      </div>
    </section>
  );
}
