/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useCallback, useEffect, useState } from "react";
import { useDemoVisibility } from "./useDemoAutoplay";

import { SplitHeading } from "../SplitHeading";

export function DirectResponseDemo({ home = false }: { home?: boolean }) {
  const localized = useCatalogHomeCopy().sections.directResponse;
  const [selected, setSelected] = useState(0);
  const [automatic, setAutomatic] = useState(true);
  const [stage, setStage] = useState(0);
  const [replay, setReplay] = useState(0);
  const { ref: demo, visible } = useDemoVisibility<HTMLDivElement>(.3);

  const choose = useCallback((index: number) => {
    setSelected(index);
    setStage(0);
    setReplay((value) => value + 1);
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(() => setStage(6), 0);
      return () => clearTimeout(timer);
    }
    const timers = [300, 850, 1600, 2150, 2900, 3250].map((delay, index) => setTimeout(() => setStage(index + 1), delay));
    if (automatic) timers.push(setTimeout(() => choose((selected + 1) % 5), 6450));
    return () => timers.forEach(clearTimeout);
  }, [automatic, choose, replay, selected, visible]);

  function routeClass(start: number) {
    return "drx__n" + (stage > start ? " on done" : stage === start ? " on try" : "");
  }
  return (
    <section className="demo drx" id="direct-response" aria-labelledby="drxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {home ? "Direct response" : localized.inPractice} —</p>
            <SplitHeading id="drxT" lines={home ? [localized.title, localized.titleAccent] : [localized.chooseOperation, localized.seeFlow]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <div className="drx__ui rv" id="drx" ref={demo}>
          <div className="dx__chips drx__tabs" role="tablist" aria-label={localized.operationType}>
            <button type="button" role="tab" aria-selected={selected === 0} onClick={() => { setAutomatic(false); choose(0); }}>{localized.launch}</button>
            <button type="button" role="tab" aria-selected={selected === 1} onClick={() => { setAutomatic(false); choose(1); }}>{localized.evergreen}</button>
            <button type="button" role="tab" aria-selected={selected === 2} onClick={() => { setAutomatic(false); choose(2); }}>High ticket</button>
            <button type="button" role="tab" aria-selected={selected === 3} onClick={() => { setAutomatic(false); choose(3); }}>{localized.subscription}</button>
            <button type="button" role="tab" aria-selected={selected === 4} onClick={() => { setAutomatic(false); choose(4); }}>{localized.international}</button>
          </div>
          <div className="drx__grid" hidden={selected !== 0}>
            <div className="dx__card drx__op">
              <p className="dx__k">{localized.operationOverview}</p>
              <h3>{localized.launch}</h3>
              <p className="drx__perfil">{localized.launchDescription}</p>
              <dl className="drx__tr">
                <div>
                  <dt>{localized.orderValue}</dt>
                  <dd>R$ 997</dd>
                </div>
                <div>
                  <dt>{localized.traffic}</dt>
                  <dd>{localized.concentratedSpike}</dd>
                </div>
                <div>
                  <dt>{localized.risk}</dt>
                  <dd>{localized.spikeRisk}</dd>
                </div>
              </dl>
              <p className="dx__k">{localized.specialistDesign}</p>
              <ol className="drx__rg">
                <li>
                  <span>1</span>{localized.distributeSpike}</li>
                <li>
                  <span>2</span>{localized.unstableIssuer}</li>
                <li>
                  <span>3</span>{localized.suspectedFraud}</li>
              </ol>
            </div>
            <div className="dx__card drx__flow">
              <p className="dx__k">
                {(localized.flowSimulation + " ")}
                <span className="dx__live">
                  <i />{localized.simulation}</span>
              </p>
              <ol className="drx__route">
                <li className={"drx__n drx__n--in" + (stage > 0 ? " on" : "")}>
                  <img src="/assets/catalog/flags/br.svg" alt="" width="22" height="16" />
                  <div>
                    <b>R$ 997</b>
                    <small>{localized.launchContext}</small>
                  </div>
                </li>
                <li className={routeClass(2)} data-res="bad">
                  <span className="drx__rk">{localized.firstRoute}</span>
                  <div>
                    <b>{localized.acquirerA}</b>
                    <small>{localized.shareOfSpike}</small>
                  </div>
                  <em className="drx__st">{localized.issuerUnavailable}</em>
                </li>
                <li className={routeClass(4)} data-res="ok">
                  <span className="drx__rk">{localized.secondRoute}</span>
                  <div>
                    <b>{localized.acquirerC}</b>
                    <small>{localized.secondShare}</small>
                  </div>
                  <em className="drx__st">{localized.approved}</em>
                </li>
              </ol>
              <p className={"drx__fim" + (stage >= 6 ? " on" : "")}>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.secondRouteApproved}</p>
            </div>
          </div>
          <div className="drx__grid" hidden={selected !== 1}>
            <div className="dx__card drx__op">
              <p className="dx__k">{localized.operationOverview}</p>
              <h3>{localized.evergreen}</h3>
              <p className="drx__perfil">{localized.evergreenDescription}</p>
              <dl className="drx__tr">
                <div>
                  <dt>{localized.orderValue}</dt>
                  <dd>R$ 197</dd>
                </div>
                <div>
                  <dt>{localized.traffic}</dt>
                  <dd>{localized.steady}</dd>
                </div>
                <div>
                  <dt>{localized.risk}</dt>
                  <dd>{localized.genericDecline}</dd>
                </div>
              </dl>
              <p className="dx__k">{localized.specialistDesign}</p>
              <ol className="drx__rg">
                <li>
                  <span>1</span>{localized.bestRouteForAmount}</li>
                <li>
                  <span>2</span>{localized.retryGenericDecline}</li>
                <li>
                  <span>3</span>{localized.permanentDecline}</li>
              </ol>
            </div>
            <div className="dx__card drx__flow">
              <p className="dx__k">
                {(localized.flowSimulation + " ")}
                <span className="dx__live">
                  <i />{localized.simulation}</span>
              </p>
              <ol className="drx__route">
                <li className={"drx__n drx__n--in" + (stage > 0 ? " on" : "")}>
                  <img src="/assets/catalog/flags/br.svg" alt="" width="22" height="16" />
                  <div>
                    <b>R$ 197</b>
                    <small>{localized.evergreenContext}</small>
                  </div>
                </li>
                <li className={routeClass(2)} data-res="bad">
                  <span className="drx__rk">{localized.firstRoute}</span>
                  <div>
                    <b>{localized.acquirerB}</b>
                    <small>{localized.bestApprovalForAmount}</small>
                  </div>
                  <em className="drx__st">{localized.genericDeclineLabel}</em>
                </li>
                <li className={routeClass(4)} data-res="ok">
                  <span className="drx__rk">{localized.secondRoute}</span>
                  <div>
                    <b>{localized.acquirerA}</b>
                    <small>{localized.secondBest}</small>
                  </div>
                  <em className="drx__st">{localized.approved}</em>
                </li>
              </ol>
              <p className={"drx__fim" + (stage >= 6 ? " on" : "")}>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.savedSale}</p>
            </div>
          </div>
          <div className="drx__grid" hidden={selected !== 2}>
            <div className="dx__card drx__op">
              <p className="dx__k">{localized.operationOverview}</p>
              <h3>High ticket</h3>
              <p className="drx__perfil">{localized.highTicketDescription}</p>
              <dl className="drx__tr">
                <div>
                  <dt>{localized.orderValue}</dt>
                  <dd>US$ 2.497</dd>
                </div>
                <div>
                  <dt>{localized.traffic}</dt>
                  <dd>{localized.qualifiedTraffic}</dd>
                </div>
                <div>
                  <dt>{localized.risk}</dt>
                  <dd>{localized.cardLimit}</dd>
                </div>
              </dl>
              <p className="dx__k">{localized.specialistDesign}</p>
              <ol className="drx__rg">
                <li>
                  <span>1</span>{localized.highTicketRoute}</li>
                <li>
                  <span>2</span>{localized.issuerDeclineRetry}</li>
                <li>
                  <span>3</span>{localized.limitDecline}</li>
              </ol>
            </div>
            <div className="dx__card drx__flow">
              <p className="dx__k">
                {(localized.flowSimulation + " ")}
                <span className="dx__live">
                  <i />{localized.simulation}</span>
              </p>
              <ol className="drx__route">
                <li className={"drx__n drx__n--in" + (stage > 0 ? " on" : "")}>
                  <img src="/assets/catalog/flags/ae.svg" alt="" width="22" height="16" />
                  <div>
                    <b>US$ 2.497</b>
                    <small>{localized.highTicketContext}</small>
                  </div>
                </li>
                <li className={routeClass(2)} data-res="bad">
                  <span className="drx__rk">{localized.firstRoute}</span>
                  <div>
                    <b>{localized.acquirerC}</b>
                    <small>{localized.highValueAccepted}</small>
                  </div>
                  <em className="drx__st">{localized.issuerDecline}</em>
                </li>
                <li className={routeClass(4)} data-res="ok">
                  <span className="drx__rk">{localized.secondRoute}</span>
                  <div>
                    <b>{localized.acquirerB}</b>
                    <small>{localized.fallbackRoute}</small>
                  </div>
                  <em className="drx__st">{localized.approved}</em>
                </li>
              </ol>
              <p className={"drx__fim" + (stage >= 6 ? " on" : "")}>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.saleAvoidsFollowUp}</p>
            </div>
          </div>
          <div className="drx__grid" hidden={selected !== 3}>
            <div className="dx__card drx__op">
              <p className="dx__k">{localized.operationOverview}</p>
              <h3>{localized.subscription}</h3>
              <p className="drx__perfil">{localized.subscriptionsDescription}</p>
              <dl className="drx__tr">
                <div>
                  <dt>{localized.orderValue}</dt>
                  <dd>{localized.monthlyPrice}</dd>
                </div>
                <div>
                  <dt>{localized.traffic}</dt>
                  <dd>{localized.recurringBase}</dd>
                </div>
                <div>
                  <dt>{localized.risk}</dt>
                  <dd>{localized.declinedRenewal}</dd>
                </div>
              </dl>
              <p className="dx__k">{localized.specialistDesign}</p>
              <ol className="drx__rg">
                <li>
                  <span>1</span>{localized.renewalRoute}</li>
                <li>
                  <span>2</span>{localized.automaticRetry}</li>
                <li>
                  <span>3</span>{localized.accessUntilRetriesEnd}</li>
              </ol>
            </div>
            <div className="dx__card drx__flow">
              <p className="dx__k">
                {(localized.flowSimulation + " ")}
                <span className="dx__live">
                  <i />{localized.simulation}</span>
              </p>
              <ol className="drx__route">
                <li className={"drx__n drx__n--in" + (stage > 0 ? " on" : "")}>
                  <img src="/assets/catalog/flags/pt.svg" alt="" width="22" height="16" />
                  <div>
                    <b>€ 49</b>
                    <small>{localized.subscriptionContext}</small>
                  </div>
                </li>
                <li className={routeClass(2)} data-res="bad">
                  <span className="drx__rk">{localized.firstRoute}</span>
                  <div>
                    <b>{localized.acquirerA}</b>
                    <small>{localized.firstChargeApproved}</small>
                  </div>
                  <em className="drx__st">{localized.insufficientFunds}</em>
                </li>
                <li className={routeClass(4)} data-res="ok">
                  <span className="drx__rk">{localized.secondRoute}</span>
                  <div>
                    <b>{localized.acquirerB}</b>
                    <small>{localized.retry}</small>
                  </div>
                  <em className="drx__st">{localized.approved}</em>
                </li>
              </ol>
              <p className={"drx__fim" + (stage >= 6 ? " on" : "")}>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.renewalApproved}</p>
            </div>
          </div>
          <div className="drx__grid" hidden={selected !== 4}>
            <div className="dx__card drx__op">
              <p className="dx__k">{localized.operationOverview}</p>
              <h3>{localized.international}</h3>
              <p className="drx__perfil">{localized.internationalDescription}</p>
              <dl className="drx__tr">
                <div>
                  <dt>{localized.orderValue}</dt>
                  <dd>US$ 497</dd>
                </div>
                <div>
                  <dt>{localized.traffic}</dt>
                  <dd>{localized.multipleCountries}</dd>
                </div>
                <div>
                  <dt>{localized.risk}</dt>
                  <dd>{localized.foreignCard}</dd>
                </div>
              </dl>
              <p className="dx__k">{localized.specialistDesign}</p>
              <ol className="drx__rg">
                <li>
                  <span>1</span>{localized.foreignCardRoute}</li>
                <li>
                  <span>2</span>{localized.authentication}</li>
                <li>
                  <span>3</span>{localized.foreignSecondRoute}</li>
              </ol>
            </div>
            <div className="dx__card drx__flow">
              <p className="dx__k">
                {(localized.flowSimulation + " ")}
                <span className="dx__live">
                  <i />{localized.simulation}</span>
              </p>
              <ol className="drx__route">
                <li className={"drx__n drx__n--in" + (stage > 0 ? " on" : "")}>
                  <img src="/assets/catalog/flags/mx.svg" alt="" width="22" height="16" />
                  <div>
                    <b>MX$ 9.390</b>
                    <small>{localized.internationalContext}</small>
                  </div>
                </li>
                <li className={routeClass(2)} data-res="bad">
                  <span className="drx__rk">{localized.firstRoute}</span>
                  <div>
                    <b>{localized.acquirerB}</b>
                    <small>{localized.foreignCard}</small>
                  </div>
                  <em className="drx__st">{localized.issuerDecline}</em>
                </li>
                <li className={routeClass(4)} data-res="ok">
                  <span className="drx__rk">{localized.secondRoute}</span>
                  <div>
                    <b>{localized.acquirerC}</b>
                    <small>{localized.secondRouteLabel}</small>
                  </div>
                  <em className="drx__st">{localized.approved}</em>
                </li>
              </ol>
              <p className={"drx__fim" + (stage >= 6 ? " on" : "")}>
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.approvedInPesos}</p>
            </div>
          </div>
          <div className="drx__esp">
            <div className="drx__esp-h">
              <p className="dx__k">{localized.personalSupport}</p>
              <h3>
                {(localized.supportTitle + " ")}
                <em>{localized.supportAccent}</em>
              </h3>
            </div>
            <ol className="drx__steps">
              <li>
                <span>01</span>
                <b>{localized.operationOverview}</b>
                <small>{localized.operationDetails}</small>
              </li>
              <li>
                <span>02</span>
                <b>{localized.customFlow}</b>
                <small>{localized.acquirerOrder}</small>
              </li>
              <li>
                <span>03</span>
                <b>{localized.continuousTuning}</b>
                <small>{localized.monitorApproval}</small>
              </li>
            </ol>
          </div>
          <div className="drx__vs" role="table" aria-label={localized.gatewayComparison}>
            <div className="drx__vs-r drx__vs-r--h" role="row">
              <span role="columnheader" />
              <span role="columnheader">{localized.typicalGateway}</span>
              <span role="columnheader">Mundpay</span>
            </div>
            <div className="drx__vs-r" role="row">
              <span role="rowheader">{localized.route}</span>
              <span role="cell">{localized.oneRoute}</span>
              <span role="cell">
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.customRoute}</span>
            </div>
            <div className="drx__vs-r" role="row">
              <span role="rowheader">{localized.decline}</span>
              <span role="cell">{localized.manualRetry}</span>
              <span role="cell">
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.anotherAcquirer}</span>
            </div>
            <div className="drx__vs-r" role="row">
              <span role="rowheader">{localized.launchSpike}</span>
              <span role="cell">{localized.singleAcquirer}</span>
              <span role="cell">
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.splitVolume}</span>
            </div>
            <div className="drx__vs-r" role="row">
              <span role="rowheader">{localized.support}</span>
              <span role="cell">{localized.supportQueue}</span>
              <span role="cell">
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </i>{localized.specialist}</span>
            </div>
          </div>
          <p className="fine">{localized.notice}</p>
        </div>
      </div>
    </section>
  );
}
