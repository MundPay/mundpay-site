"use client";

import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import Image from "next/image";
import Link from "next/link";
import { localizeHref } from "@/lib/site/routes";
import { useRouter } from "next/navigation";
import { useCallback, useState, type CSSProperties } from "react";
import { hubFeatures } from "@/lib/site/locales/pt-BR/featureHub";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";
import { useDemoAutoplay } from "../demos/useDemoAutoplay";
import { CatalogIcon } from "./CatalogIcon";
import { HubPreview } from "./HubPreview";

const count = hubFeatures.length;
const angle = 360 / count;

function OrbitRings({ selection }: { selection: number }) {
  return (
    <svg className="hub__rings" viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="home-orbit-glow"><stop stopColor="#A2D035" stopOpacity=".28" /><stop offset="1" stopColor="#A2D035" stopOpacity="0" /></radialGradient>
        <linearGradient id="home-orbit-beam" gradientUnits="userSpaceOnUse" x1="300" y1="300" x2="500" y2="300">
          <stop stopColor="#A2D035" stopOpacity="0" /><stop offset="1" stopColor="#A2D035" stopOpacity=".9" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="170" fill="url(#home-orbit-glow)" />
      <circle className="hub__r1" cx="300" cy="300" r="200" />
      <g className="hub__spin"><circle className="hub__r2" cx="300" cy="300" r="150" /></g>
      <g className="hub__spin hub__spin--rev"><circle className="hub__r3" cx="300" cy="300" r="245" /></g>
      <g className="hub__beam" style={{ "--home-beam-angle": selection * angle + "deg" } as CSSProperties}>
        <line x1="300" y1="300" x2="500" y2="300" stroke="url(#home-orbit-beam)" strokeWidth="1.6" />
        <circle className="hub__spark" cx="300" cy="300" r="3.2" fill="#B8E24F" />
      </g>
    </svg>
  );
}

export function FeatureHub() {
  const { sections, details, locale } = useCatalogHomeCopy();
  const localized = sections.featureHub;
  const router = useRouter();
  const [position, setPosition] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const index = ((position % count) + count) % count;
  const feature = hubFeatures[index];
  const nextFeature = hubFeatures[(index + 1) % count];
  const [title, description] = details?.hub[feature.key] ?? [feature.title, feature.description];
  const advance = useCallback(() => setPosition((value) => value + 1), []);
  const hub = useDemoAutoplay<HTMLDivElement>(!paused, 3000, advance);

  function select(next: number) {
    const item = hubFeatures[next];
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches || next === index) {
      router.push(localizeHref(item.href, locale));
      return;
    }
    const distance = next - index;
    setPosition(position + (distance > count / 2 ? distance - count : distance < -count / 2 ? distance + count : distance));
  }

  return (
    <section className="hub" id="recursos" aria-labelledby="home-hub-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{localized.eyebrow}</p>
            <SplitHeading id="home-hub-title" lines={[localized.title, localized.titleAccent]} />
          </div>
          <p className="lede rv">{localized.description}</p>
        </div>
        <div className={"hub__ui rv" + (paused ? " paused" : "")} ref={hub}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
          <div className="hub__orbit" style={{ "--home-orbit-angle": -position * angle + "deg" } as CSSProperties}>
            <OrbitRings selection={index} />
            <div className="hub__core">
              <Image src="/assets/catalog/backgrounds/glass-globe.jpg" alt="" className="hub__globe" width={480} height={480} unoptimized />
              <Image src="/assets/catalog/brand/logo-cream.svg" alt="Mundpay" className="hub__logo" width={150} height={27} />
              <span className="serif">{localized.hubLabel}</span>
            </div>
            <div className="hub__nodes">
              {hubFeatures.map((item, node) => {
                const itemTitle = details?.hub[item.key][0] ?? item.title;
                const radians = (node - index) * angle * Math.PI / 180;
                const side = node === index ? "active" : Math.cos(radians) > .35 ? "right" : Math.cos(radians) < -.35 ? "left" : Math.sin(radians) > 0 ? "below" : "above";
                return (
                  <button type="button" className={"hn" + (node === index ? " on" : "")}
                    data-side={side} style={{ "--home-node-angle": node * angle + "deg" } as CSSProperties}
                    onClick={() => select(node)} title={localized.open + " " + itemTitle} aria-label={itemTitle}
                    aria-pressed={node === index} key={item.key}>
                    <svg className="hn__prog" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" /></svg>
                    <span className="hn__dot" /><span className="hn__lab"><CatalogIcon name={item.icon} size={18} /><span>{itemTitle}</span></span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="hub__det">
            <p className="hub__n"><b>{String(index + 1).padStart(2, "0")}</b> / {count} <span className="hub__auto" aria-hidden="true"><i />{localized.spinning}</span></p>
            <div className="hub__swap" key={feature.key}>
              <h3 className="hub__t"><span className="hub__ic text-[var(--lima)]"><CatalogIcon name={feature.icon} size={24} /></span>{title}</h3>
              <p className="hub__d">{description}</p>
              <div className="hub__stage"><HubPreview feature={feature.key} /></div>
            </div>
            <div className="hub__foot">
              <Link className="hub__go" href={localizeHref(feature.href, locale)} prefetch={false}>{localized.explore + " "}{title} <span aria-hidden="true">→</span></Link>
              <button type="button" className="hub__next" onClick={advance}><small>{localized.next}</small><b>{details?.hub[nextFeature.key][0] ?? nextFeature.title}</b><i><Arrow /></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
