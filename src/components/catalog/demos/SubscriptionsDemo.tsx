/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useState, type CSSProperties } from "react";
import { formatMoney } from "./fees";
import { useDemoAutoplay } from "./useDemoAutoplay";


const prices = {
  USD: { m: 47, q: 127, y: 397, fx: 1 }, EUR: { m: 43, q: 117, y: 365, fx: .92 },
  BRL: { m: 247, q: 667, y: 2097, fx: 5.35 }, MXN: { m: 890, q: 2390, y: 7490, fx: 18.9 },
} as const;

type Currency = keyof typeof prices;
const sequence = [["m", "USD"], ["y", "EUR"], ["q", "MXN"], ["m", "BRL"]] as const;
const barHeights = [28, 34, 31, 40, 44, 43, 52, 58, 57, 66, 74, 86];
const months = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function dateAt(locale: string, month: number, day = 12) {
  const date = new Date(Date.UTC(2026, month, day));
  if (locale !== "pt-BR") {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric", month: "short", year: date.getUTCFullYear() > 2026 ? "2-digit" : undefined, timeZone: "UTC",
    }).format(date);
  }

  return date.getUTCDate() + " " + months[date.getUTCMonth()] + (date.getUTCFullYear() > 2026 ? " " + String(date.getUTCFullYear()).slice(2) : "");
}

import { SplitHeading } from "../SplitHeading";

export function SubscriptionsDemo() {
  const copy = useCatalogDemoCopy("subscriptionsDemo");
  const { locale } = useCatalogHomeCopy();
  type Frequency = keyof typeof cycleTypes;
  const cycleTypes = {
    m: { label: copy.monthly, step: 1 }, q: { label: copy.quarterly, step: 3 }, y: { label: copy.yearly, step: 12 },
  } as const;
  const [manual, setManual] = useState<[Frequency, Currency] | null>(null);
  const [tick, setTick] = useState(0);
  const [trial, setTrial] = useState(false);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLDivElement>(manual === null, 8800, advance);
  const [frequency, currency] = manual ?? sequence[tick % sequence.length];
  const step = cycleTypes[frequency].step;
  const cycles = [
    ...(trial ? [[dateAt(locale, 0), copy.trialStarted, copy.trialDetails, "trial", copy.trial, ""]] : []),
    [dateAt(locale, 0, trial ? 19 : 12), copy.firstCharge, trial ? copy.afterTrial : copy.created, "ok", copy.confirmed, ""],
    [dateAt(locale, step), copy.renewal, copy.sameCard, "ok", copy.confirmed, ""],
    [dateAt(locale, step * 2), copy.renewalDeclined, copy.noBalance, "no", copy.declined, "is-no"],
    [dateAt(locale, step * 2, 13), copy.retry, copy.retryTiming, "ok", copy.confirmed, "is-save"],
    [dateAt(locale, step * 3), copy.renewal, copy.accessContinued, "ok", copy.confirmed, ""],
  ];
  return (
    <section className="demo sbx" aria-labelledby="sbxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="sbxT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="sbx__ui rv" id="sbx" ref={demo}>
          <div className="sbx__plan dx__card">
            <p className="dx__k">{copy.newPlan}</p>
            <p className="sbx__name">{copy.product}</p>
            <p className="sbx__lab">{copy.frequency}</p>
            <div className="dx__seg" id="sbxFreq" role="tablist">
              <button role="tab" aria-selected={frequency === "m"} onClick={() => setManual(["m", currency])}>{copy.monthlyButton}</button>
              <button role="tab" aria-selected={frequency === "q"} onClick={() => setManual(["q", currency])}>{copy.quarterlyButton}</button>
              <button role="tab" aria-selected={frequency === "y"} onClick={() => setManual(["y", currency])}>{copy.annualButton}</button>
            </div>
            <p className="sbx__lab">Moeda</p>
            <div className="dx__seg" id="sbxCur" role="tablist">
              <button role="tab" aria-selected={currency === "USD"} onClick={() => setManual([frequency, "USD"])}>US$</button>
              <button role="tab" aria-selected={currency === "EUR"} onClick={() => setManual([frequency, "EUR"])}>€</button>
              <button role="tab" aria-selected={currency === "BRL"} onClick={() => setManual([frequency, "BRL"])}>R$</button>
              <button role="tab" aria-selected={currency === "MXN"} onClick={() => setManual([frequency, "MXN"])}>MX$</button>
            </div>
            <div className="sbx__price">
              <b id="sbxPrice">{formatMoney(prices[currency][frequency], currency, 0)}</b>
              <span id="sbxPer">{cycleTypes[frequency].label}</span>
            </div>
            <label className="sbx__trial">
              <input type="checkbox" id="sbxTrial" checked={trial} onChange={(event) => { setTrial(event.target.checked); setManual([frequency, currency]); }} />
              <span className="sbx__sw" aria-hidden="true" />
              {copy.trialLabel}
            </label>
            <div className="sbx__who">
              <img src="/assets/catalog/flags/us.svg" alt="" />
              <div>
                <b>Emily Carter</b>
                <small>{copy.city}</small>
              </div>
            </div>
          </div>
          <div className="sbx__tl dx__card">
            <div className="sbx__tlHead">
              <p className="dx__k">{copy.billingCycles}</p>
              <button type="button" className="dx__again" id="sbxAgain" onClick={() => { setManual(null); setTick(0); }}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M10 6a4 4 0 11-1.2-2.8M10 1.5V4H7.5" />
                </svg>
                {copy.replay}
              </button>
            </div>
                        <ol className="sbx__cycles" id="sbxCycles" aria-live="polite" key={tick + "-" + frequency + "-" + currency + "-" + trial}>
              {cycles.map(([date, title, detail, status, label, modifier], index) => (
                <li className={modifier + " in"} key={index} style={{ "--cycle-delay": index * 180 + "ms" } as CSSProperties}>
                  <span>{date}</span><b>{title}<small>{detail}</small></b><em><span className={"st st--" + status}>{label}</span></em>
                </li>
              ))}
            </ol>
          </div>
          <div className="sbx__mrr dx__card">
            <p className="dx__k">{copy.recurringRevenue}</p>
            <p className="sbx__mrrV" id="sbxMrr">{formatMoney(48920 * prices[currency].fx, currency, 0)}</p>
            <p className="sbx__mrrD">
              <span className="up">+12,4%</span>
              {copy.thisMonth}
            </p>
                        <div className="sbx__bars" id="sbxBars" aria-hidden="true">
              {barHeights.map((height, index) => <i key={index} style={{ height: height + "%", "--k": index } as CSSProperties} />)}
            </div>
            <dl className="sbx__kpis">
              <div>
                <dt>{copy.active}</dt>
                <dd>1.284</dd>
              </div>
              <div>
                <dt>{copy.renewals}</dt>
                <dd>412</dd>
              </div>
              <div>
                <dt>{copy.saved}</dt>
                <dd>37</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className="dx__note rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
