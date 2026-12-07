import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import { localizeHref } from "@/lib/site/routes";
import type { SiteLocale } from "@/lib/site/locales";
import { contactHref } from "@/lib/catalog/links";
import { catalogBySlug, catalogGroupLabels } from "@/lib/catalog/pages";
import type { CatalogEntry, CatalogGroup } from "@/lib/catalog/types";
import { Arrow } from "./CatalogHero";
import { SplitHeading } from "./SplitHeading";

const stagger = (delay: number) => ({ "--rd": delay + "ms" }) as CSSProperties;

function FeatureIcon({ name }: { name: string }) {
  const maskImage = "url(/assets/catalog/icons/" + name + ".svg)";
  return <span className="why__ic" aria-hidden="true"><span className="size-[22px] bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" style={{ maskImage }} /></span>;
}

export function CatalogBenefits({ benefits, locale }: { benefits: NonNullable<CatalogEntry["benefits"]>; locale?: SiteLocale }) {
  return (
    <section className="why" aria-labelledby="catalog-benefits-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div><p className="serif eyebrow rv">— {benefits.eyebrow} —</p><SplitHeading id="catalog-benefits-title" lines={benefits.heading} /></div>
        </div>
        <div className="why__grid">
          {benefits.items.map(({ title, description, icon, href }, index) => {
            const Tag = href ? "a" : "div";
            return (
              <Tag key={title} href={href && (locale ? localizeHref(href.replace(/\/$/, ""), locale) : href.replace(/\/$/, ""))} className="why__c spot rv" style={stagger(index * 90)}>
                <FeatureIcon name={icon} />
                <h3 className="why__t">{title}</h3><p className="why__d">{description}</p>
                {href && <span className="why__go" aria-hidden="true">→</span>}
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CatalogSteps({ steps, eyebrow = "Como funciona" }: { steps: NonNullable<CatalogEntry["steps"]>; eyebrow?: string }) {
  return (
    <section className="how" aria-labelledby="catalog-steps-title">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">— {eyebrow} —</p>
          <SplitHeading id="catalog-steps-title" lines={steps.heading} />
        </div>
        <ol className="how__rail" data-how="">
          {steps.items.map(({ title, description }, index) => (
            <li className="how__s rv" key={title} style={stagger(index * 120)}>
              <span className="how__n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="how__t">{title}</h3><p className="how__d">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type RelatedProps = { locale?: SiteLocale; groups?: Record<CatalogGroup, string> }
  & ({ entries: CatalogEntry[]; slugs?: never } | { slugs: string[]; entries?: never });

export function CatalogRelated({ slugs, entries, locale, groups }: RelatedProps) {
  const related = entries ?? slugs.flatMap((slug) => catalogBySlug.get(slug) ?? []);
  const copy = getCatalogPageUi(locale ?? "pt-BR");
  const link = (href: string) => locale ? localizeHref(href, locale) : href;

  return (
    <section className="next" aria-labelledby="catalog-related-title">
      <div className="wrap">
        <div className="next__head">
          <p className="serif eyebrow rv">— {copy.keepExploring} —</p>
          <h2 id="catalog-related-title" className="h3 rv">{copy.relatedHeading}</h2>
          <Link prefetch={false} className="next__all rv" href={link("/checkout")}>{copy.viewAll} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="next__grid">
          {related.map((entry, index) => (
            <Link prefetch={false} className="next__c spot rv" href={link("/" + entry.slug)} key={entry.slug} style={stagger(index * 90)}>
              <span className="next__top"><FeatureIcon name={entry.icon} /><small>{groups?.[entry.group] ?? catalogGroupLabels[entry.group]}</small></span>
              <b>{entry.name}</b><span className="next__d">{entry.summary}</span>
              <span className="next__go" aria-hidden="true"><Arrow /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const pricing = [
  { sale: "pix", rate: 5.99, fixed: 1.5, timing: "pixTiming", net: 92.51, currency: "R$" },
  { sale: "card", rate: 7.99, fixed: 1.5, timing: "cardTiming", net: 90.51, currency: "R$" },
  { sale: "international", rate: 9.90, fixed: .5, timing: "internationalTiming", net: 89.60, currency: "US$" },
] as const;

export function PricingTable({ locale }: { locale: SiteLocale }) {
  const { pricing: copy } = getCatalogPageUi(locale);
  const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const formatMoney = (currency: string, amount: number) => currency + (locale === "en" ? "" : " ") + decimal.format(amount);
  return (
    <section className="tbl" aria-labelledby="catalog-pricing-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div><p className="serif eyebrow rv">— {copy.eyebrow} —</p><SplitHeading id="catalog-pricing-title" lines={copy.heading} /></div>
          <p className="lede rv">{copy.description}</p>
        </div>
        <div className="tbl__wrap rv" tabIndex={0} role="region" aria-label={copy.eyebrow}>
          <table className="tbl__t">
            <thead><tr><th scope="col">{copy.sale}</th><th scope="col">{copy.fee}</th><th scope="col">{copy.payout}</th><th scope="col">{copy.example}</th></tr></thead>
            <tbody>
              {pricing.map((row) => (
                <tr key={row.sale} className={row.currency === "R$" ? undefined : "is-lima"}>
                  <th scope="row">
                    {row.currency === "R$" ? <Image src="/assets/catalog/flags/br.svg" alt="" width={20} height={14} /> : <span className="tbl__globe" aria-hidden="true" />}
                    {copy[row.sale]}
                  </th>
                  <td><b>{decimal.format(row.rate)}{locale === "es" ? " %" : "%"} + {formatMoney(row.currency, row.fixed)}</b></td>
                  <td>{copy[row.timing]}</td><td>{formatMoney(row.currency, 100)} → <b>{formatMoney(row.currency, row.net)}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine tbl__fine rv">{copy.custom} <a href={contactHref}>{copy.contact}</a></p>
      </div>
    </section>
  );
}
