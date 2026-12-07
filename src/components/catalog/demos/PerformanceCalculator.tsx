/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { mundpayCardFee, type ComparisonSlug } from "@/lib/catalog/comparisons";
import { SplitHeading } from "../SplitHeading";
import { comparePerformance, platforms, type PlatformKey } from "./performance";
import { usePerformanceAmounts } from "./usePerformanceAmounts";
import { usePerformanceDemo } from "./usePerformanceDemo";

function parseAmount(value: string, locale: string, allowAlternateDecimal = false) {
  const clean = value.replace(/[^0-9,.]/g, "");
  const [group, decimal] = locale === "en" ? [",", "."] : [".", ","];
  if (allowAlternateDecimal && !clean.includes(decimal)) {
    const parts = clean.split(group);
    if (parts.length === 2 && parts[1].length <= 2) return Number(parts.join(".")) || 0;
  }
  return Number(clean.replaceAll(group, "").replace(decimal, ".")) || 0;
}
const sliderFill = (value: number, min: number, max: number) => ({ "--p": Math.min(100, Math.max(0, (value - min) / (max - min) * 100)) + "%" }) as CSSProperties;
const minRevenue = 5000;
const maxRevenue = 5000000;
const revenueSlider = (value: number) => Math.round(Math.log(Math.max(minRevenue, Math.min(maxRevenue, value)) / minRevenue) / Math.log(maxRevenue / minRevenue) * 1000);

function PerformanceExplanation({ platform, revenue, approval, result, brl }: {
  platform: string;
  revenue: number;
  approval: number;
  result: ReturnType<typeof comparePerformance>;
  brl: (value: number) => string;
}) {
  const copy = useCatalogDemoCopy("performanceCalculator");
  if (result.delta < 0) {
    return <>{copy.explainWith}{approval}{copy.approvalOn + " "}{platform}{copy.feeImpact}</>;
  }
  const additionalRevenue = brl(result.mundpayGross - revenue);
  if (result.mundpayFee > result.currentFee) {
    return <>{copy.payMore + " "}<b>{brl(result.mundpayFee - result.currentFee)}</b>{" " + copy.moreFees + " "}<b>{additionalRevenue}</b>{" " + copy.recoveredRevenue}</>;
  }
  return <>{copy.with + " "}{platform}{copy.higherFee + " "}<b>{copy.and}</b>{" " + copy.declinedSales + " "}<b>{additionalRevenue}</b>{" " + copy.moreRevenue}</>;
}

export function PerformanceCalculator({ initialPlatform }: { initialPlatform?: ComparisonSlug }) {
  const copy = useCatalogDemoCopy("performanceCalculator");
  const { locale } = useCatalogHomeCopy();
  const integer = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const decimal = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const fixedDecimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const brl = (value: number) => "R$ " + integer.format(value);
  const [platform, setPlatform] = useState<PlatformKey>(initialPlatform ?? "cakto");
  const [revenue, setRevenue] = useState(100000);
  const [ticket, setTicket] = useState(497);
  const [approval, setApproval] = useState(() => platforms[initialPlatform ?? "cakto"].approval);
  const [manualRate, setManualRate] = useState<string | null>(null);
  const [manualFixed, setManualFixed] = useState<string | null>(null);
  const current = platforms[platform];
  const name = platform === "other" ? copy.otherName : current.name;
  const sources = copy.platformSources[platform];
  const rate = manualRate === null ? (platform === "hubla" && revenue > 20000 ? 7.9 : current.rate) : parseAmount(manualRate, locale, true);
  const fixed = manualFixed === null ? current.fixed : parseAmount(manualFixed, locale, true);
  const result = useMemo(() => ({
    ...comparePerformance(revenue, Math.max(1, ticket), approval, rate, fixed),
    revenue,
  }), [approval, fixed, rate, revenue, ticket]);
  const displayed = usePerformanceAmounts(result, Boolean(initialPlatform));
  const gain = result.delta >= 0;
  const maxNet = Math.max(result.currentNet, result.mundpayNet, 1);
  const sign = gain ? "+ " : "− ";

  const choose = useCallback((next: PlatformKey) => {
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
          <p className="serif eyebrow rv">{copy.eyebrow}</p>
          <SplitHeading id="pfT" lines={[copy.heading, copy.headingAccent]} />
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="pf2 rv" id="pf" ref={calculator} onPointerDownCapture={interrupt} onKeyDownCapture={interrupt}>
          <div className="pf2__step">
            <p className="pf2__k">
              <b>1</b>
              {copy.currentPlatformQuestion}
            </p>
            <div className="plats" role="radiogroup" aria-label={copy.currentPlatform} id="plats">
              <button type="button" role="radio" data-platform="hotmart" aria-checked={platform === "hotmart"} onClick={() => choose("hotmart")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/hotmart.svg" alt="Hotmart" />
                </span>
                <small>{copy.hotmartFee}</small>
              </button>
              <button type="button" role="radio" data-platform="kiwify" aria-checked={platform === "kiwify"} onClick={() => choose("kiwify")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/kiwify.svg" alt="" />
                  <b>Kiwify</b>
                </span>
                <small>{copy.kiwifyFee}</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "hubla"} onClick={() => choose("hubla")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/hubla.svg" alt="" />
                  <b>Hubla</b>
                </span>
                <small>{copy.hublaFee}</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "cakto"} onClick={() => choose("cakto")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/cakto-icon.svg" alt="" />
                  <b>cakto</b>
                </span>
                <small>{copy.caktoFee}</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "perfectpay"} onClick={() => choose("perfectpay")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/perfectpay.png" alt="PerfectPay" />
                </span>
                <small>{copy.perfectPayFee}</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "cartpanda"} onClick={() => choose("cartpanda")}>
                <span className="plat__logo">
                  <img src="/assets/catalog/platforms/cartpanda.svg" alt="CartPanda" />
                </span>
                <small>{copy.cartPandaFee}</small>
              </button>
              <button type="button" role="radio" aria-checked={platform === "other"} onClick={() => choose("other")} className="plat--other">
                <span className="plat__logo">
                  <b>{copy.other}</b>
                </span>
                <small>{copy.enterFee}</small>
              </button>
            </div>
          </div>
          <div className="pf2__grid">
            <div className="pf2__in">
              <p className="pf2__k">
                <b>2</b>
                {copy.yourNumbers}
              </p>
              <div className="pf__f">
                <label htmlFor="pfRev">
                  {copy.revenueLabel}
                  <span className="pf__hint">{copy.card}</span>
                </label>
                <div className={typedRevenue === null ? "pf__inp" : "pf__inp focus"}>
                  <span>R$</span>
                  <input id="pfRev" inputMode="numeric" value={displayedRevenue ? integer.format(displayedRevenue) : ""} onChange={(event) => setRevenue(parseAmount(event.target.value, locale))} autoComplete="off" />
                </div>
                <input type="range" id="pfRevR" min={0} max={1000} step={1} value={revenueSlider(revenue)} style={sliderFill(revenueSlider(revenue), 0, 1000)} onChange={(event) => updateRevenue(event.target.valueAsNumber)} aria-label={copy.monthlyRevenue} />
                <div className="pf__ticks" id="pfRevTicks">
                  <button type="button" className={revenue === 30000 ? "on" : undefined} onClick={() => setRevenue(30000)}>{copy.preset30}</button>
                  <button type="button" className={revenue === 100000 ? "on" : undefined} onClick={() => setRevenue(100000)}>{copy.preset100}</button>
                  <button type="button" className={revenue === 300000 ? "on" : undefined} onClick={() => setRevenue(300000)}>{copy.preset300}</button>
                  <button type="button" className={revenue === 1000000 ? "on" : undefined} onClick={() => setRevenue(1000000)}>{copy.presetMillion}</button>
                </div>
              </div>
              <div className="pf__f">
                <label htmlFor="pfTicket">{copy.orderValue}</label>
                <div className="pf__inp">
                  <span>R$</span>
                  <input id="pfTicket" inputMode="numeric" value={ticket ? integer.format(ticket) : ""} onChange={(event) => setTicket(parseAmount(event.target.value, locale))} autoComplete="off" />
                </div>
                <input type="range" id="pfTicketR" min={27} max={5000} step={1} value={ticket} style={sliderFill(ticket, 27, 5000)} onChange={(event) => setTicket(event.target.valueAsNumber)} aria-label={copy.orderValue} />
              </div>
              <div className="pf__f">
                <label htmlFor="pfAppr">
                  {copy.currentApproval}
                  <b id="pfApprL">{approval}%</b>
                </label>
                <input type="range" id="pfAppr" min={50} max={96} step={1} value={approval} style={sliderFill(approval, 50, 96)} onChange={(event) => setApproval(event.target.valueAsNumber)} />
                <small id="pfApprSrc">{sources.approval}</small>
              </div>
              <div className={initialPlatform && platform !== "other" ? "pf__f pf__fee locked" : "pf__f pf__fee"}>
                <label>{copy.currentFees}</label>
                <div className="pf__feein">
                  <div className="pf__inp pf__inp--sm">
                    <input id="pfFeeP" inputMode="decimal" aria-label={copy.percentageFee} value={manualRate ?? decimal.format(rate)} onChange={(event) => setManualRate(event.target.value)} />
                    <span>%</span>
                  </div>
                  <span className="pf__plus">+</span>
                  <div className="pf__inp pf__inp--sm">
                    <span>R$</span>
                    <input id="pfFeeF" inputMode="decimal" aria-label={copy.flatFee} value={manualFixed ?? decimal.format(fixed)} onChange={(event) => setManualFixed(event.target.value)} />
                  </div>
                </div>
                <small id="pfSrc">{sources.fee}{platform !== "other" && copy.checkedOn}</small>
              </div>
            </div>
            <div className="pf2__out">
              <div className={gain ? "pf__hero" : "pf__hero neg"} aria-live="polite">
                <p id="pfHeroL">{gain ? copy.mundpayNet : copy.inScenario + name + copy.platformNet}</p>
                <b id="pfDelta">{sign}{brl(Math.abs(displayed.delta))}</b>
                <span id="pfHeroS">
                  {gain ? copy.monthlyExtra : copy.monthly}
                  <em id="pfYear">{sign}{brl(Math.abs(result.delta) * 12)}{" " + copy.yearly}</em>
                </span>
                <div className="pf__recov" id="pfRecov">
                  <i />
                  <span>
                    <b id="pfRecN">+ {integer.format(displayed.recovered)}</b>
                    {copy.extraApprovals}
                  </span>
                </div>
              </div>
              <div className="pf__vs">
                <article className="vsc vsc--low">
                  <header>
                    <span className="vsc__logo" id="pfLowLogo">
                      {current.logo && <img src={"/assets/catalog/platforms/" + current.logo} alt="" />}
                      {(!current.logo || ["cakto", "hubla", "kiwify"].includes(platform)) && <b>{name}</b>}
                    </span>
                    <em id="pfLowFee">{decimal.format(rate)}% + R$ {decimal.format(fixed)}</em>
                  </header>
                  <div className="vsc__meter">
                    <div className="vsc__ring" id="pfLowRing" style={{ "--v": approval } as CSSProperties}>
                      <b id="pfLowAppr">{approval}%</b>
                      <small>{copy.approval}</small>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>{copy.revenue}</dt>
                      <dd id="pfLowG">{brl(displayed.revenue)}</dd>
                    </div>
                    <div>
                      <dt>{copy.fees}</dt>
                      <dd id="pfLowF">− {brl(displayed.currentFee)}</dd>
                    </div>
                    <div className="pfnet">
                      <dt>{copy.net}</dt>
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
                    <em>{decimal.format(mundpayCardFee.rate)}% + R$ {fixedDecimal.format(mundpayCardFee.fixed)}</em>
                  </header>
                  <div className="vsc__meter">
                    <div className="vsc__ring" style={{"--v":"97"} as CSSProperties}>
                      <b>97%</b>
                      <small>{copy.approval}</small>
                    </div>
                  </div>
                  <dl>
                    <div>
                      <dt>{copy.revenue}</dt>
                      <dd id="pfMpG">{brl(displayed.mundpayGross)}</dd>
                    </div>
                    <div>
                      <dt>{copy.fees}</dt>
                      <dd id="pfMpF">− {brl(displayed.mundpayFee)}</dd>
                    </div>
                    <div className="pfnet">
                      <dt>{copy.net}</dt>
                      <dd id="pfMpNet">{brl(displayed.mundpayNet)}</dd>
                    </div>
                  </dl>
                </article>
              </div>
              <div className="pf__bars" aria-hidden="true">
                <div>
                  <span id="pfBarLowL">{name}</span>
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
                <PerformanceExplanation brl={brl} platform={name} revenue={revenue} approval={approval} result={result} />
              </p>
            </div>
          </div>
          <svg className={cursor?.active ? "pf__cursor click" : "pf__cursor"} id="pfCursor" viewBox="0 0 20 22" aria-hidden="true"
            style={cursor ? { opacity: 1, transform: "translate(" + cursor.x + "px," + cursor.y + "px)",
              transition: cursor.followingSlider ? "none" : undefined } : undefined}>
            <path d="M2 1.5l15 8.3-6.6 1.6-3.3 6.1z" />
          </svg>
        </div>
        <p className="fine rv pf__fine">{copy.simulation}</p>
      </div>
    </section>
  );
}
