/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calculateFee, defaultFeeMarket, feeMarkets, feePresets, formatMoney } from "./fees";
import { marketDisplayName } from "@/lib/catalog/home-details";

import { SplitHeading } from "../SplitHeading";

export function FeesCalculator({ footer }: { footer?: React.ReactNode }) {
  const { locale, sections, details } = useCatalogHomeCopy();
  const localized = sections.fees;
  const [market, setMarket] = useState(defaultFeeMarket);
  const [pix, setPix] = useState(true);
  const [value, setValue] = useState(297);
  const [open, setOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const select = useRef<HTMLButtonElement>(null);
  const brazil = market.flag === "br";
  const presets = feePresets(market.currency);
  const min = Math.round(presets[0] / 2);
  const max = presets[3] * 2;
  const step = max > 200000 ? 1000 : max > 20000 ? 10 : 1;
  const result = calculateFee(value, market.currency, brazil, pix);
  const money = (amount: number, digits?: number) => formatMoney(amount, market.currency, digits, locale);
  const dollars = (amount: number) => formatMoney(amount, "USD", undefined, locale);
  const feeLabel = locale === "pt-BR" ? result.label : brazil
    ? (pix ? localized.pixFee : localized.cardFee)
    : localized.internationalRate + " + " + money(.5 * result.exchange) + " (" + localized.internationalFixedFee.slice(2) + ")";
  const fill = { "--p": (value - min) / (max - min) * 100 + "%" } as CSSProperties;
  const timeline = result.days === 3 ? [localized.sale, "D+1", "D+2", "D+3"] : result.days === 2 ? [localized.sale, "D+1", "D+2", ""] : [localized.sale, localized.sameDay, "", ""];

  useEffect(() => {
    if (!open) return;
    dropdown.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus({ preventScroll: true });
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function choose(next: typeof market) {
    setMarket(next);
    setValue(feePresets(next.currency)[1]);
    setOpen(false);
    select.current?.focus({ preventScroll: true });
  }
  return (
    <section className="fees" id="taxas" aria-labelledby="feesT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="feesT" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <div className="rates">
          <article className="rate spot rv">
            <p className="rate__k">
              <img src="/assets/catalog/brands/pix.svg" alt="" />{localized.brazilPix}</p>
            <p className="rate__v">{localized.pixRate}<span>{localized.domesticFixedFee}</span>
            </p>
            <p className="rate__d">
              <i />{localized.sameDayPayout}</p>
          </article>
          <article className="rate spot rv">
            <p className="rate__k">
              <svg viewBox="0 0 16 12" aria-hidden="true">
                <rect x="1" y="1" width="14" height="10" rx="2" />
                <path d="M1 4.5h14" />
              </svg>{localized.brazilCard}</p>
            <p className="rate__v">{localized.cardRate}<span>{localized.domesticFixedFee}</span>
            </p>
            <p className="rate__d">
              <i />{localized.twoDayPayout}</p>
          </article>
          <article className="rate rate--g spot rv">
            <p className="rate__k">
              <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />{localized.international}</p>
            <p className="rate__v">{localized.internationalRate}<span>{localized.internationalFixedFee}</span>
            </p>
            <p className="rate__d">
              <i />{localized.threeDayPayout}</p>
          </article>
        </div>
        <p className="fine rates__fine rv">
          {(localized.customPricing + " ")}
          <a href="https://api.whatsapp.com/send/?phone=%2B5521988294968&text&type=phone_number&app_absent=0">{localized.talkToTeam}</a>
        </p>
        <div className="sim rv">
          <div className="sim__l">
            <h3 className="h3">{localized.calculatorTitle}<br />{localized.calculatorAccent}</h3>
            <div className="sim__field sim__field--first">
              <label id="ddLab">{localized.buyerLocation}</label>
                            <div className={open ? "dd open" : "dd"} id="dd" ref={dropdown} onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setOpen(false);
                  select.current?.focus({ preventScroll: true });
                }
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault();
                  const items = Array.from(dropdown.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
                  const current = items.indexOf(document.activeElement as HTMLElement);
                  items[Math.max(0, Math.min(items.length - 1, current + (event.key === "ArrowDown" ? 1 : -1)))]?.focus();
                }
              }}>
                <button className="dd__btn" type="button" aria-haspopup="listbox" aria-expanded={open} aria-labelledby="ddLab" aria-controls="fee-markets" ref={select} onClick={() => setOpen(!open)}>
                  <img src={"/assets/catalog/flags/" + market.flag + ".svg"} alt="" />
                  <span>{marketDisplayName(market, details)} · {market.currency}</span>
                  <svg viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" />
                  </svg>
                </button>
                                <ul className="dd__list" role="listbox" hidden={!open} id="fee-markets" aria-labelledby="ddLab" data-lenis-prevent="">
                  {feeMarkets.map((item) => (
                    <li key={item.slug} role="option" aria-selected={market.slug === item.slug} tabIndex={-1} onClick={() => choose(item)}
                      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); choose(item); } }}>
                      <img src={"/assets/catalog/flags/" + item.flag + ".svg"} alt="" />{marketDisplayName(item, details)}<small>{item.currency}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="simpay" id="simPay" hidden={!brazil}>
              <button type="button" aria-pressed={pix} className={pix ? "on" : undefined} onClick={() => setPix(true)}>{localized.pixFee}</button>
              <button type="button" aria-pressed={!pix} className={!pix ? "on" : undefined} onClick={() => setPix(false)}>{localized.cardFee}</button>
            </div>
            <div className="sim__field">
              <label htmlFor="simRange">{localized.productPrice}</label>
              <output id="simOut">{money(value)}</output>
              <small className="sim__approx" id="simApprox">{market.currency === "USD" ? localized.chargedInUsd : "≈ " + dollars(value / result.exchange)}</small>
              <div className="range">
                <input type="range" id="simRange" min={min} max={max} step={step} value={value} style={fill} onChange={(event) => setValue(event.target.valueAsNumber)} />
                <div className="range__ticks" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
                            <div className="presets" id="presets">
                {presets.map((amount) => <button type="button" className={value === amount ? "on" : undefined} onClick={() => setValue(amount)} key={amount}>{money(amount, 0)}</button>)}
              </div>
            </div>
          </div>
          <div className="sim__r">
            <div className="receipt">
              <div className="receipt__row">
                <span>{localized.buyerPays}</span>
                <b id="rGross">{money(value)}</b>
              </div>
              <div className="receipt__row receipt__row--m">
                <span>{localized.mundpayFee}<small id="rFeeL">{feeLabel}</small>
                </span>
                <b id="rFee">− {money(result.fee)}</b>
              </div>
              <div className="receipt__net">
                <span>{localized.youReceive}<small id="rNetUsd">{brazil ? localized.brazilianReais : "≈ " + dollars(result.net / result.exchange)}</small>
                </span>
                <b id="rNet">{money(result.net)}</b>
              </div>
              <div className="days" aria-label={localized.timeline}>
                <div className="days__track">
                  <i id="daysFill" style={{ width: (result.days === 0 ? 33.3 : result.days / 3 * 100) + "%" }} />
                </div>
                <div className="days__pts">
                  {timeline.map((label, index) => <span key={index} className={index === 0 ? "on" : index === Math.max(1, result.days) ? "end" : undefined}>{label}</span>)}
                </div>
              </div>
            </div>
            <p className="sim__scale">
              {(localized.revenuePrefix + " ")}
              <b>100</b>
              {(" " + localized.sameSales + " ")}
              <b className="lima" id="rScale">{money(result.net * 100)}</b>
              {(" " + localized.inYourAccount)}
            </p>
            <p className="fine" id="simFine">{brazil ? localized.domesticSimulation : localized.internationalSimulation} {localized.notice}</p>
          </div>
        </div>
      </div>
      {footer}
    </section>
  );
}
