/* eslint-disable @next/next/no-img-element -- These illustration assets are sized by the demo layout. */
"use client";

import { useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { useCallback, useState } from "react";
import { riskExamples } from "@/lib/catalog/risk-examples";
import { useDemoAutoplay } from "./useDemoAutoplay";

import { SplitHeading } from "../SplitHeading";

export function RiskDemo() {
  const copy = useCatalogDemoCopy("riskDemo");
  const [tick, setTick] = useState(0);
  const advance = useCallback(() => setTick((value) => value + 1), []);
  const box = useDemoAutoplay<HTMLDivElement>(true, 4500, advance);
  const example = riskExamples[tick % riskExamples.length];
  const total = (index: number) => Math.max(0, Math.floor((tick - index) / riskExamples.length) + 1);
  const current = copy.sample[example.dec];
  const result = example.dec === "block" ? "bad" : "ok";
  return (
    <section className="demo rkx" aria-labelledby="rkxT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{copy.eyebrow}</p>
            <SplitHeading id="rkxT" lines={[copy.heading, copy.headingAccent]} />
          </div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="rkx__ui rv" id="rkx" ref={box}>
          <div className="rkx__feed">
            <p className="dx__k">
              {copy.incoming}
              <span className="dx__live">
                <i />
                {copy.simulationLabel}
              </span>
            </p>
                        <ol id="rkxFeed">
              {Array.from({ length: Math.min(tick + 1, 5) }, (_, offset) => {
                const row = riskExamples[(tick - offset) % riskExamples.length];
                const sample = copy.sample[row.dec];
                return (
                  <li className="in" data-s={row.dec === "block" ? "bad" : "ok"} key={tick - offset}>
                    {row.f === "xx" ? <span className="rkx__anon">?</span> : <img src={"/assets/catalog/flags/" + row.f + ".svg"} alt="" />}
                    <span><b>{sample.buyer}</b><small>{row.amt}</small></span><em>{row.dec === "block" ? copy.blocked : copy.approved}</em>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="rkx__main dx__card">
            <div className="rkx__who">
              <img id="rkxFlag" src={"/assets/catalog/flags/" + (example.f === "xx" ? "us" : example.f) + ".svg"} style={{ visibility: example.f === "xx" ? "hidden" : "visible" }} alt="" />
              <div>
                <b id="rkxNome">{current.buyer}</b>
                <small id="rkxMeta">{current.meta}</small>
              </div>
              <span className="rkx__amt" id="rkxAmt">{example.amt}</span>
            </div>
                        <ul className="rkx__sig" id="rkxSig">
              {example.sig.map(([signal, label], index) => <li key={label} className="in" data-s={signal}><i />{current.signals[index]}</li>)}
            </ul>
            <div className="rkx__meter">
              <span>{copy.meter}</span>
              <div>
                <i id="rkxBar" data-s={example.score > 70 ? "bad" : example.score > 35 ? "warn" : "ok"} style={{ width: example.score + "%" }} />
              </div>
              <b id="rkxScore">{example.score}</b>
            </div>
            <div className="rkx__dec" id="rkxDec" data-s={result}>
              <i />
              <span id="rkxDecT">{current.decision}</span>
            </div>
          </div>
          <dl className="rkx__tot">
            <div>
              <dt>aprovadas</dt>
              <dd id="rkxA">{total(0)}</dd>
            </div>
            <div>
              <dt>{copy.bankConfirmed}</dt>
              <dd id="rkxC">{total(1)}</dd>
            </div>
            <div>
              <dt>{copy.fraudBlocked}</dt>
              <dd id="rkxB">{total(2)}</dd>
            </div>
            <div>
              <dt>{copy.recovered}</dt>
              <dd id="rkxM">{total(3)}</dd>
            </div>
          </dl>
        </div>
        <p className="fine rv">{copy.simulation}</p>
      </div>
    </section>
  );
}
