/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Link from "next/link";
import { useState } from "react";
import { checkoutLabels, checkoutMarkets, checkoutRegions, currencyNames } from "@/lib/catalog/checkout-examples";
import { marketsByCode } from "@/lib/catalog/markets";
import { marketDisplayName } from "@/lib/catalog/home-details";
import { localizeHref } from "@/lib/site/routes";
import { marketPath } from "@/lib/catalog/paths";
import { checkoutAmount, checkoutCountryCodes, CheckoutMethods, type CheckoutCountryCode } from "./CheckoutMethods";
import { GlobeCanvas } from "./GlobeCanvas";

import { SplitHeading } from "../SplitHeading";

export function CoverageGlobe({ footer }: { footer?: React.ReactNode }) {
  const { sections, details, locale } = useCatalogHomeCopy();
  const localized = sections.coverage;
  const [code, setCode] = useState<CheckoutCountryCode>("MX");
  const [spinning, setSpinning] = useState(true);
  const market = checkoutMarkets[code];
  const language = checkoutLabels[market.lang];
  const currencyName = details?.currencyNames[market.cur] ?? currencyNames[market.cur];
  const country = marketsByCode.get(code);
  const countryName = marketDisplayName({ flag: code, name: market.n }, details);
  const languageName = details?.languageNames[market.lang] ?? language.lang;
  const symbol = new Intl.NumberFormat(market.loc, { style: "currency", currency: market.cur, currencyDisplay: "narrowSymbol" })
    .formatToParts(1).find(({ type }) => type === "currency")?.value ?? market.cur;
  const flag = (key: CheckoutCountryCode) => "/assets/catalog/flags/" + key.toLowerCase() + ".svg";

  function select(next: CheckoutCountryCode) {
    setCode(next);
    setSpinning(false);
  }
  return (
    <section className="glob" id="cobertura" aria-labelledby="globT">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">{localized.eyebrow}</p>
          <SplitHeading id="globT" lines={[localized.title, localized.titleAccent]} />
          <p className="lede rv">{localized.description}</p>
          <dl className="gnums rv">
            <div>
              <dd>
                190
                <em>+</em>
              </dd>
              <dt>{localized.countries}</dt>
            </div>
            <div>
              <dd>130</dd>
              <dt>{localized.currencies}</dt>
            </div>
            <div>
              <dd>
                300
                <em>+</em>
              </dd>
              <dt>{localized.methods}</dt>
            </div>
            <div>
              <dd>
                10
                <em>+</em>
              </dd>
              <dt>{localized.languages}</dt>
            </div>
          </dl>
        </div>
        <div className="glob__stage">
          <div className="globe" id="globeWrap">
            <GlobeCanvas code={code} spinning={spinning} />
            <div className={spinning ? "globe__pin hide" : "globe__pin"} id="globePin">
              <img src={flag(code)} alt="" />
              <span>{countryName}</span>
            </div>
            <button className="globe__spin" id="globeSpin" type="button" aria-pressed={spinning} onClick={() => setSpinning(!spinning)}>
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M10 6a4 4 0 11-1.2-2.8M10 1.5V4H7.5" />
              </svg>
              <span>{spinning ? localized.spin : localized.stopSpin}</span>
            </button>
          </div>
          <div className="gpanel rv">
                        <div className="gtabs" role="tablist" id="gtabs" aria-label={localized.region}>
              {checkoutRegions.map(([region, label]) => (
                <button type="button" role="tab" aria-selected={market.r === region} key={region}
                  onClick={() => select(checkoutCountryCodes.find((key) => checkoutMarkets[key].r === region)!)}>{details?.coverageRegions[region] ?? label}</button>
              ))}
            </div>
                        <div className="gflags" id="gflags">
              {checkoutCountryCodes.filter((key) => checkoutMarkets[key].r === market.r).map((key, index) => (
                <button className="gflag" type="button" key={key} aria-pressed={key === code} onClick={() => select(key)} style={{ animationDelay: index * 35 + "ms" }}>
                  <img src={flag(key)} alt="" />{marketDisplayName({ flag: key, name: checkoutMarkets[key].n }, details)}
                </button>
              ))}
            </div>
            <div className="gcard" id="gcard" aria-live="polite">
              <div className="gcur" aria-hidden="true">
                <span className="gcur__k">{localized.currency}</span>
                <b className="gcur__sym" id="gSym">{symbol}</b>
                <b className="gcur__code" id="gCode">{market.cur}</b>
                <span className="gcur__name" id="gCurName">{currencyName}</span>
              </div>
              <div className="gcard__head">
                <img id="gFlag" src={flag(code)} alt="" />
                <div>
                  <h3 id="gName">{countryName}</h3>
                  <p id="gLine">{languageName} · {currencyName} ({market.cur})</p>
                </div>
              </div>
              <div className="gcard__rows">
                <div>
                  <span>{localized.buyerSees}</span>
                  <b id="gPrice">{checkoutAmount(2497, code)}</b>
                </div>
                <div>
                  <span>{localized.buyButton}</span>
                  <b id="gBtn" lang={market.lang} dir={market.lang === "ar" ? "rtl" : "ltr"}>{language.buy}</b>
                </div>
                <div>
                  <span>{localized.payout}</span>
                  <b className="lima" id="gNet">US$ 2.249,30</b>
                </div>
              </div>
              <p className="gcard__k">{localized.howTheyPay}</p>
              <div className="gmethods" id="gMethods"><CheckoutMethods code={code} links /></div>
              <Link prefetch={false} className="gcard__go" id="gGo" href={country ? localizeHref(marketPath(country.slug), locale) : "#paises"}>
                <span>{localized.howToSell} {countryName}</span>
                <svg viewBox="0 0 14 10" aria-hidden="true">
                  <path d="M1 5h12M9 1l4 4-4 4" />
                </svg>
              </Link>
            </div>
            <p className="fine">{localized.notice}</p>
          </div>
        </div>
      </div>
      {footer}
    </section>
  );
}
