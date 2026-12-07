/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useState, type CSSProperties } from "react";
import { formatMoney } from "./fees";
import { useDemoAutoplay } from "./useDemoAutoplay";

const sales = [
  ["co", "Bogotá", "Nequi", 30], ["us", "Miami", "Cash App Pay", 30], ["pt", "Porto", "MB WAY", 25],
  ["ar", "Buenos Aires", "Mercado Pago", 30], ["es", "Madri", "Bizum", 25], ["cl", "Santiago", "Webpay", 30],
] as const;
const presets = [[30, 15], [40, 10], [25, 20], [30, 15]];

function arc(percent: number, offset: number) {
  const length = Math.max(0, percent - .8);
  return { strokeDasharray: length + " " + (100 - length), strokeDashoffset: -offset };
}

import { SplitHeading } from "../SplitHeading";

export function AffiliateDemo() {
  const copy = useCatalogDemoCopy("affiliateDemo");
  const { locale } = useCatalogHomeCopy();
  const [manual, setManual] = useState<[number, number] | null>(null);
  const [tick, setTick] = useState(0);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLDivElement>(true, 2600, advance);
  const [affiliate, partner] = manual ?? presets[tick % presets.length];
  const producer = 100 - affiliate - partner;
  const proceeds = (percent: number) => formatMoney(497 * percent / 100, "USD", undefined, locale);
  return (
    <section className="demo afx" aria-labelledby="afxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="afxT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="afx__ui rv" id="afx" ref={demo}>
          <div className="afx__ctl dx__card">
            <div className="afx__sale" id="afxSale">
              <span className="afx__pulse" aria-hidden="true" />
              <img src="/assets/catalog/flags/mx.svg" alt="" />
              <div>
                <small>{copy.approved}</small>
                <b>{copy.product}</b>
                <span id="afxSaleV">{copy.amount}</span>
              </div>
            </div>
            <label className="afx__rng">
              <span>
                {copy.affiliateCommission}
                <b id="afxAffP">{affiliate}%</b>
              </span>
              <input type="range" id="afxAff" min={0} max={60} step={5} value={affiliate} style={{ "--f": affiliate / 60 * 100 + "%" } as CSSProperties} onChange={(event) => setManual([Math.min(90 - partner, event.target.valueAsNumber), partner])} />
            </label>
            <label className="afx__rng">
              <span>
                {copy.coProducer}
                <b id="afxCoP">{partner}%</b>
              </span>
              <input type="range" id="afxCo" min={0} max={40} step={5} value={partner} style={{ "--f": partner / 40 * 100 + "%" } as CSSProperties} onChange={(event) => setManual([affiliate, Math.min(90 - affiliate, event.target.valueAsNumber)])} />
            </label>
            <p className="afx__rest">
              {copy.producerRemainder}
              <b id="afxProdP">{producer}%</b>
            </p>
          </div>
          <div className="afx__donut dx__card">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="46" className="bg" />
              <circle cx="60" cy="60" r="46" className="s s0" pathLength="100" id="afxS0" style={arc(producer, 0)} />
              <circle cx="60" cy="60" r="46" className="s s1" pathLength="100" id="afxS1" style={arc(partner, producer)} />
              <circle cx="60" cy="60" r="46" className="s s2" pathLength="100" id="afxS2" style={arc(affiliate, producer + partner)} />
            </svg>
            <div className="afx__center">
              <b>{copy.donutValue}</b>
              <span>{copy.oneSale}</span>
            </div>
          </div>
          <div className="afx__ledger dx__card">
            <p className="dx__k">{copy.breakdown}</p>
            <ul className="afx__rows">
              <li>
                <i className="c0" />
                <img src="/assets/catalog/flags/br.svg" alt="" />
                <span>
                  {copy.producer}
                  <small>São Paulo</small>
                </span>
                <em id="afxProdPc">{producer}%</em>
                <b id="afxProdV">{proceeds(producer)}</b>
              </li>
              <li>
                <i className="c1" />
                <img src="/assets/catalog/flags/pt.svg" alt="" />
                <span>
                  {copy.partner}
                  <small>Lisboa</small>
                </span>
                <em id="afxCoPc">{partner}%</em>
                <b id="afxCoV">{proceeds(partner)}</b>
              </li>
              <li>
                <i className="c2" />
                <img src="/assets/catalog/flags/mx.svg" alt="" />
                <span>
                  {copy.affiliate}
                  <small>{copy.mexicoCity}</small>
                </span>
                <em id="afxAffPc">{affiliate}%</em>
                <b id="afxAffV">{proceeds(affiliate)}</b>
              </li>
            </ul>
            <p className="dx__k afx__feedK">{copy.recent}</p>
                        <ul className="afx__feed" id="afxFeed" aria-live="polite">
              {[2, 1, 0].map((offset) => {
                const [flag, city, method, commission] = sales[(tick + offset) % sales.length];
                return <li key={city}><img src={"/assets/catalog/flags/" + flag + ".svg"} alt="" /><span>{copy.affiliateIn + " "}{city} · {method}</span><b>+{commission}%</b></li>;
              })}
            </ul>
          </div>
        </div>
        <p className="dx__note rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
