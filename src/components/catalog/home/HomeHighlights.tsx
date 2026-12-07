import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";
import { CatalogIcon } from "./CatalogIcon";
import { PageCard } from "./PageCard";

export function PerformanceTeaser({ locale = "pt-BR", localized = catalogHomeSections.highlights }: { localized?: CatalogHomeSections["highlights"]; locale?: SiteLocale }) {
  const reasons = [
    ["/smart-multitry", "Smart Multitry", localized.retry],
    ["/checkout", localized.localCheckout, localized.localCheckoutDescription],
    ["/direct-response", localized.customRouting, localized.specialistRouting],
  ];
  return (
    <section className="pteaser" id="performance-resumo" aria-labelledby="home-performance-title">
      <div className="wrap pteaser__grid">
        <div>
          <p className="serif eyebrow rv">{localized.performanceEyebrow}</p>
          <SplitHeading id="home-performance-title" lines={[localized.performanceTitle, localized.performanceAccent]} />
          <p className="lede rv">{localized.performanceDescription}</p>
          <div className="hero__cta rv">
            <Link href={localizeHref("/performance", locale)} prefetch={false} className="btn btn--lima btn--glint"><span>{localized.calculator}</span><Arrow /></Link>
            <Link href={localizeHref("/taxas", locale)} prefetch={false} className="btn btn--ghost">{localized.fees}</Link>
          </div>
        </div>
        <div className="pteaser__viz rv">
          <div className="ring" role="img" aria-label={localized.approvalLabel}>
            <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="84" className="ring__bg" /><circle cx="100" cy="100" r="84" className="ring__fg" pathLength="100" /></svg>
            <div className="ring__c" aria-hidden="true"><b>97%</b><span>{localized.approvalRate}</span></div>
          </div>
          <ul className="pteaser__why">
            {reasons.map(([href, name, detail]) => (
              <li key={href}><Link href={href} prefetch={false}><b>{name}</b><span>{detail}</span><i aria-hidden="true">→</i></Link></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const awards = [
  [10, "The First Border"], [20, "The Crossing"], [100, "The Global Seller"], [200, "The World Class"],
] as const;

export function AwardsStrip({ locale = "pt-BR", localized = catalogHomeSections.highlights, card }: {
  localized?: CatalogHomeSections["highlights"];
  locale?: SiteLocale;
  card?: CatalogHomeSections["pageCard"];
}) {
  return (
    <section className="astrip" id="awards" aria-labelledby="home-awards-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— Mundpay Awards —</p>
            <SplitHeading id="home-awards-title" lines={[localized.awardsTitle, localized.awardsAccent]} />
          </div>
          <p className="lede rv">{localized.awardsDescription + " "}<Link href={localizeHref("/awards", locale)} prefetch={false}>{localized.awardsLink}</Link></p>
        </div>
        <div className="astrip__grid">
          {awards.map(([amount, name], index) => (
            <Link className={"astrip__c rv" + (amount === 200 ? " is-gold" : "")} style={{ "--rd": index * 80 + "ms" } as CSSProperties}
              href={localizeHref("/awards", locale)} prefetch={false} key={name}>
              <Image src={"/assets/catalog/art/award-" + amount + ".jpg"} alt={(localized.awardAlt + " ") + name + " Awards"} width={1000} height={1339} unoptimized />
              <span className="astrip__cap"><small>{localized.milestone + " "}{String(index + 1).padStart(2, "0")}</small><b>US$ {amount}K</b><em>{name}</em></span>
            </Link>
          ))}
        </div>
      </div>
      <PageCard locale={locale} slug="awards" localized={card} title={localized.fullAwards} topics={[localized.milestones, localized.plaques, localized.sellers]} />
    </section>
  );
}

export function TrustSection({ localized = catalogHomeSections.highlights, locale = "pt-BR" }: {
  localized?: CatalogHomeSections["highlights"];
  locale?: SiteLocale;
}) {
  const trust = [
    ["shield", "PCI DSS", localized.cardSecurity, "/seguranca"],
    ["ai", localized.fraudProtection, localized.fraudDescription, "/seguranca"],
    ["multitry", "Smart Multitry", localized.automaticRetries, "/smart-multitry"],
    ["analytics", localized.approvalLabel, localized.fewerDeclines, "/performance"],
    ["clock", localized.payoutTime, localized.payoutDescription, "/taxas"],
    ["building", localized.infrastructure, localized.infrastructureDescription, "/sobre"],
    ["globe", localized.continuousOperation, localized.continuousDescription, "/sobre"],
    ["chat", localized.humanSupport, localized.humanSupportDescription, "/me-ajuda"],
  ];
  return (
    <section className="cf" id="confianca" aria-labelledby="home-trust-title">
      <div className="wrap">
        <div className="cf__head">
          <div>
            <p className="serif eyebrow rv">{localized.trustEyebrow}</p>
            <SplitHeading id="home-trust-title" lines={[localized.trustTitle, localized.trustAccent]} />
          </div>
          <p className="lede rv">{localized.trustDescription}</p>
        </div>
        <div className="cf__g">
          {trust.map(([icon, name, detail, href], index) => (
            <Link className="cf__c spot rv" href={localizeHref(href, locale)} prefetch={false} style={{ "--rd": (index % 4) * 70 + "ms" } as CSSProperties} key={name}>
              <span className="cf__ic"><CatalogIcon name={icon} /></span>
              <b>{name}</b><span>{detail}</span>
              <svg className="cf__go" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
