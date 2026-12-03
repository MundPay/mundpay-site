/* eslint-disable @next/next/no-img-element -- The arrivals board uses small fixed-size flags. */
"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useCallback, useState, type CSSProperties } from "react";
import { checkoutAmount, type CheckoutCountryCode } from "./CheckoutMethods";
import { useDemoAutoplay } from "./useDemoAutoplay";

function Odometer({ value }: { value: string }) {
  return (
    <span className="odo" aria-label={value}>
      {[...value].map((digit, index) => (
        <span className="odo__d" key={index} aria-hidden="true" style={{ "--roll": -Number(digit) * .95 + "em", transitionDelay: index * 120 + "ms" } as CSSProperties}>
          {Array.from({ length: 10 }, (_, number) => <span key={number}>{number}</span>)}
        </span>
      ))}
    </span>
  );
}

import { SplitHeading } from "../SplitHeading";

export function SalesProof() {
  const localized = useCatalogHomeCopy().sections.salesProof;
  const sales: [CheckoutCountryCode, string, number][] = [
    ["US", localized.highTicket, 2497], ["MX", localized.globalTrafficCourse, 297],
    ["PT", localized.annualCommunity, 497], ["AE", localized.automationSaas, 47],
    ["CO", localized.workshop, 997], ["JP", localized.copyCourse, 197],
    ["BR", localized.signals, 97], ["DE", localized.ebook, 27],
  ];
  const [tick, setTick] = useState(0);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const demo = useDemoAutoplay<HTMLOListElement>(true, 2800, advance);
  return (
    <section className="proof" aria-labelledby="proofT">
      <div className="wrap">
        <div className="proof__head">
          <p className="serif eyebrow rv">{localized.eyebrow}</p>
          <SplitHeading id="proofT" lines={[localized.title, localized.titleAccent]} />
        </div>
        <div className="proof__grid">
          <dl className="stats rv">
            <div className="stat">
              <dt>{localized.salesPerYear}</dt>
              <dd>
                <span className="pre">+</span>
                <Odometer value="300" />
                <span className="suf">{localized.thousand}</span>
              </dd>
              <p className="stat__more">{localized.salesPerMonth}</p>
            </div>
            <div className="stat">
              <dt>{localized.users}</dt>
              <dd>
                <span className="pre">+</span>
                <Odometer value="30" />
                <span className="suf">{localized.thousand}</span>
              </dd>
              <p className="stat__more">{localized.userTypes}</p>
            </div>
            <div className="stat">
              <dt>{localized.countries}</dt>
              <dd>
                <Odometer value="190" />
                <span className="suf">+</span>
              </dd>
              <p className="stat__more">{localized.currencyAndLanguages}</p>
            </div>
            <div className="stat">
              <dt>{localized.approvalRate}</dt>
              <dd>
                <Odometer value="97" />
                <span className="suf">%</span>
              </dd>
              <p className="stat__more">{localized.approvalTools}</p>
            </div>
          </dl>
          <div className="board rv" aria-label={localized.dashboardLabel}>
            <div className="board__top">
              <span className="board__title">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1.5 11.5h13M3 9l3.5-1 5-5.5 1.5.5-2.5 5 3 .5.5 1.5z" />
                </svg>{localized.incomingSales}</span>
              <span className="board__live">
                <i />{localized.liveSimulation}</span>
            </div>
            <div className="board__cols" aria-hidden="true">
              <span>{localized.time}</span>
              <span>{localized.origin}</span>
              <span>{localized.product}</span>
              <span>{localized.amount}</span>
              <span>{localized.status}</span>
            </div>
                        <ol className="board__rows" id="board" ref={demo}>
              {Array.from({ length: 7 }, (_, position) => {
                const index = tick + sales.length - position;
                const [code, product, price] = sales[index % sales.length];
                const time = (14 * 3600 + 2 * 60 + tick * 3 - position * 21) % 86400;
                const timestamp = [Math.floor(time / 3600), Math.floor(time / 60) % 60, time % 60].map((part) => String(part).padStart(2, "0")).join(":");
                const retry = index % 5 === 0;
                return (
                  <li className={position === 0 && tick > 0 ? "brow new" : "brow"} key={tick - position}>
                    <span>{timestamp}</span>
                    <span className="iso"><img src={"/assets/catalog/flags/" + code.toLowerCase() + ".svg"} alt="" />{code}</span>
                    <span className="prod">{product}</span><span className="val">{checkoutAmount(price, code)}</span>
                    <span className={retry ? "st retry" : "st"}><span className="flap">{retry ? localized.approvedAfterRetry : localized.approved}</span></span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        <p className="fine rv">{localized.notice}</p>
      </div>
    </section>
  );
}
