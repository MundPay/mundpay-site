"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import { useCallback, useState, type CSSProperties } from "react";
import { segmentExamples } from "@/lib/catalog/segment-examples";
import { useDemoAutoplay } from "./useDemoAutoplay";

function SegmentIcon({ name }: { name: string }) {
  return <i className="catalog-segment-icon" aria-hidden="true" style={{ maskImage: "url(/assets/catalog/icons/segment-" + name + ".svg)" }} />;
}

import { SplitHeading } from "../SplitHeading";

export function SalesSegments() {
  const { sections, details } = useCatalogHomeCopy();
  const localized = sections.salesSegments;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const advance = useCallback(() => setIndex((value) => (value + 1) % segmentExamples.length), []);
  const demo = useDemoAutoplay<HTMLDivElement>(!hovered, 2800, advance);
  const sample = segmentExamples[index];
  const segment = details ? { ...sample, ...details.segments[sample.key] } : sample;
  return (
    <section className="sg" id="segmentos" aria-labelledby="sgT">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="sgT" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <div className={"sg__ui rv" + (hovered ? " paused" : "")} id="sg" ref={demo} style={{ "--sgd": "2800ms" } as CSSProperties} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
                    <div className="sg__grid" id="sgGrid" role="tablist" aria-label={localized.segments}>
            {segmentExamples.map((item, position) => (
              <button className="sgc" type="button" role="tab" aria-selected={index === position} key={item.key}
                onClick={() => setIndex(position)} onMouseEnter={() => setIndex(position)}>
                <span className="sgc__ic"><SegmentIcon name={item.key} /></span>
                <b>{details?.segments[item.key].name ?? item.name}</b><small>{details?.segments[item.key].description ?? item.description}</small><i className="sgc__bar" />
              </button>
            ))}
          </div>
                    <div className="sg__prev" id="sgPrev" aria-live="polite">
            <div className="hub__swap" key={segment.key}>
              <p className="sgp__h"><span><SegmentIcon name={segment.key} /> {segment.name}</span>{localized.sampleCheckout + " "}{segment.market}</p>
              <div className="sgp__card">
                <div className="sgp__prod">
                  <span className="sgp__thumb"><SegmentIcon name={segment.key} /></span>
                  <div><b>{segment.product}</b><small>{segment.productDetails}</small></div>
                  <p className="sgp__price">{segment.price}<small>{segment.market}</small></p>
                </div>
                <p className="sgp__line"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4L19 7" /></svg>{segment.condition}</p>
                <span className="sgp__btn">{localized.completePurchase}</span>
              </div>
              <p className="sgp__tags">{segment.features.map((feature) => <span key={feature}>{feature}</span>)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
