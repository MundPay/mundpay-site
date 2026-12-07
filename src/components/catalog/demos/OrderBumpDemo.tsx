/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useState } from "react";
import { orderBumpExamples } from "@/lib/catalog/order-bump-examples";
import { useDemoAutoplay } from "./useDemoAutoplay";

type Locale = keyof typeof orderBumpExamples;
const offers = ["main", "bump", "up", "down"] as const;
const sequence = [
  { screen: 0, bump: false, upsell: false, downsell: false },
  { screen: 0, bump: true, upsell: false, downsell: false },
  { screen: 1, bump: true, upsell: false, downsell: false },
  { screen: 2, bump: true, upsell: false, downsell: false },
  { screen: 3, bump: true, upsell: false, downsell: true },
];

import { SplitHeading } from "../SplitHeading";

export function OrderBumpDemo() {
  const copy = useCatalogDemoCopy("orderBumpDemo");
  const [language, setLanguage] = useState<Locale>("en");
  const [manual, setManual] = useState<(typeof sequence)[number] | null>(null);
  const [frame, setFrame] = useState(0);
  const advance = useCallback(() => setFrame((value) => (value + 1) % sequence.length), []);
  const demo = useDemoAutoplay<HTMLDivElement>(manual === null, 1800, advance);
  const { screen, bump, upsell, downsell } = manual ?? sequence[frame];
  const locale = orderBumpExamples[language];
  const chosen = [true, bump, upsell, downsell];
  const total = offers.reduce((sum, key, index) => sum + (chosen[index] ? locale.p[key] : 0), 0);
  const format = new Intl.NumberFormat(locale.loc, { style: "currency", currency: locale.cur, maximumFractionDigits: 0 });
  const maxTotal = locale.p.main + locale.p.bump + locale.p.up;
  const screenClass = (value: number) => "obx__s" + (screen === value ? " is-on" : value < screen ? " was" : "");
  const stepClass = (value: number) => screen === value ? "on" : value < screen ? "done" : undefined;
  const update = (next: Partial<NonNullable<typeof manual>>) => setManual({ screen, bump, upsell, downsell, ...next });
  return (
    <section className="demo obx" aria-labelledby="obxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="obxT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="obx__ui rv" id="obx" ref={demo}>
          <div className="dx__bar">
            <ol className="dx__steps" id="obxSteps">
              <li className={stepClass(0)}>
                <i />
                Checkout
              </li>
              <li className={stepClass(1)}>
                <i />
                Upsell
              </li>
              <li className={stepClass(2)}>
                <i />
                Downsell
              </li>
              <li className={stepClass(3)}>
                <i />
                Obrigado
              </li>
            </ol>
            <div className="dx__ctl">
              <div className="dx__chips" id="obxLoc" role="tablist" aria-label={copy.country}>
                <button role="tab" aria-selected={language === "en"} onClick={() => setLanguage("en")}>
                  <img src="/assets/catalog/flags/us.svg" alt="" />
                  EUA
                </button>
                <button role="tab" aria-selected={language === "es"} onClick={() => setLanguage("es")}>
                  <img src="/assets/catalog/flags/mx.svg" alt="" />
                  {copy.mexico}
                </button>
                <button role="tab" aria-selected={language === "pt"} onClick={() => setLanguage("pt")}>
                  <img src="/assets/catalog/flags/pt.svg" alt="" />
                  Portugal
                </button>
              </div>
              <button type="button" className="dx__again" id="obxAgain" onClick={() => { setManual(null); setFrame(0); }}>
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M10 6a4 4 0 11-1.2-2.8M10 1.5V4H7.5" />
                </svg>
                {copy.replay}
              </button>
            </div>
          </div>
          <div className="obx__grid">
            <div className="dx__win">
              <div className="ck__chrome">
                <i />
                <i />
                <i />
                <span className="ck__url" id="obxUrl">pay.mundpay.com/{locale.path}</span>
              </div>
              <div className="obx__screens">
                <div className={screenClass(0)} inert={screen !== 0}>
                  <div className="obx__prod">
                    <span className="ck__thumb">
                      <img src="/assets/catalog/brand/symbol-lime.svg" alt="" />
                    </span>
                    <div>
                      <b>{locale.t.main}</b>
                      <small>{locale.t.mainMeta}</small>
                    </div>
                    <em>{format.format(locale.p.main)}</em>
                  </div>
                  <button type="button" className={bump ? "obx__bump on" : "obx__bump"} id="obxBump" aria-pressed={bump} onClick={() => update({ bump: !bump })}>
                    <span className="obx__box" aria-hidden="true">
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </span>
                    <span className="obx__bumpT">
                      <b>{locale.t.bump}</b>
                      <small>{locale.t.bumpMeta}</small>
                    </span>
                    <em>
                      {"+ "}
                      <span>{format.format(locale.p.bump)}</span>
                    </em>
                  </button>
                  <div className="obx__tot">
                    <span>{locale.t.total}</span>
                    <b id="obxTot">{format.format(locale.p.main + (bump ? locale.p.bump : 0))}</b>
                  </div>
                  <button type="button" className="obx__pay" id="obxPay" onClick={() => update({ screen: 1 })}>
                    <span>{locale.t.pay}</span>
                  </button>
                  <p className="obx__safe">
                    <svg viewBox="0 0 10 12" aria-hidden="true">
                      <rect x="1" y="5" width="8" height="6" rx="1.5" />
                      <path d="M3 5V3.5a2 2 0 014 0V5" />
                    </svg>
                    <span>{locale.t.safe}</span>
                  </p>
                </div>
                <div className={screenClass(1)} inert={screen !== 1}>
                  <p className="obx__ok">
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </i>
                    <span>{locale.t.approved}</span>
                  </p>
                  <div className="obx__offer">
                    <small>{locale.t.wait}</small>
                    <h4>{locale.t.up}</h4>
                    <p>{locale.t.upMeta}</p>
                    <b className="obx__price">{format.format(locale.p.up)}</b>
                    <button type="button" className="obx__yes" onClick={() => update({ screen: 3, upsell: true })}>
                      <span>{locale.t.oneClick}</span>
                    </button>
                    <button type="button" className="obx__no" onClick={() => update({ screen: 2 })}>
                      <span>{locale.t.noThanks}</span>
                    </button>
                    <p className="obx__nocard">
                      <span>{locale.t.noCard}</span>
                    </p>
                  </div>
                </div>
                <div className={screenClass(2)} inert={screen !== 2}>
                  <div className="obx__offer obx__offer--down">
                    <small>{locale.t.howAbout}</small>
                    <h4>{locale.t.down}</h4>
                    <p>{locale.t.downMeta}</p>
                    <b className="obx__price">{format.format(locale.p.down)}</b>
                    <button type="button" className="obx__yes" onClick={() => update({ screen: 3, downsell: true })}>
                      <span>{locale.t.oneClick}</span>
                    </button>
                    <button type="button" className="obx__no" onClick={() => update({ screen: 3 })}>
                      <span>{locale.t.noThanks}</span>
                    </button>
                  </div>
                </div>
                <div className={screenClass(3)} inert={screen !== 3}>
                  <p className="obx__ok">
                    <i>
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                      </svg>
                    </i>
                    <span>{locale.t.thanks}</span>
                  </p>
                                    <ul className="obx__rcpt" id="obxRcpt">
                    {offers.map((offer, index) => chosen[index] && <li key={offer}><span>{locale.t[offer]}</span><b>{format.format(locale.p[offer])}</b></li>)}
                  </ul>
                  <div className="obx__tot">
                    <span>{locale.t.total}</span>
                    <b id="obxTot2">{format.format(total)}</b>
                  </div>
                  <p className="obx__access">
                    <span>{locale.t.access}</span>
                  </p>
                </div>
              </div>
            </div>
            <aside className="obx__side">
              <p className="dx__k">{copy.orderValue}</p>
              <p className="obx__big" id="obxBig">{format.format(total)}</p>
              <div className="obx__stack" id="obxStack" aria-hidden="true">
                <i className="k0" style={{ width: (chosen[0] ? locale.p[offers[0]] / maxTotal * 100 : 0) + "%" }} />
                <i className="k1" style={{ width: (chosen[1] ? locale.p[offers[1]] / maxTotal * 100 : 0) + "%" }} />
                <i className="k2" style={{ width: (chosen[2] ? locale.p[offers[2]] / maxTotal * 100 : 0) + "%" }} />
                <i className="k3" style={{ width: (chosen[3] ? locale.p[offers[3]] / maxTotal * 100 : 0) + "%" }} />
              </div>
              <ul className="obx__leg">
                <li className={chosen[0] ? "on" : undefined}>
                  <i className="k0" />
                  <span>{copy.primaryProduct}</span>
                  <b>{format.format(locale.p.main)}</b>
                </li>
                <li className={chosen[1] ? "on" : undefined}>
                  <i className="k1" />
                  <span>Order bump</span>
                  <b>{format.format(locale.p.bump)}</b>
                </li>
                <li className={chosen[2] ? "on" : undefined}>
                  <i className="k2" />
                  <span>{copy.oneClick}</span>
                  <b>{format.format(locale.p.up)}</b>
                </li>
                <li className={chosen[3] ? "on" : undefined}>
                  <i className="k3" />
                  <span>Downsell</span>
                  <b>{format.format(locale.p.down)}</b>
                </li>
              </ul>
              <div className="obx__lift">
                <span>{copy.lift}</span>
                <b id="obxLift">+{Math.round((total / locale.p.main - 1) * 100)}%</b>
              </div>
              <p className="dx__note">{copy.simulation}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
