import Link from "next/link";
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import { contactHref, groupHref } from "@/lib/catalog/links";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { getCatalogPageUi } from "@/lib/catalog/page-ui";
import { catalogGroupLabels } from "@/lib/catalog/pages";
import type { CatalogEntry, PaymentMethod } from "@/lib/catalog/types";
import { BrandMark } from "./BrandMark";
import { CatalogSignup } from "./CatalogSignup";

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg className={down ? "arr arr--down" : "arr"} viewBox={down ? "0 0 10 14" : "0 0 14 10"} aria-hidden="true">
      <path d={down ? "M5 1v12M1 9l4 4 4-4" : "M1 5h12M9 1l4 4-4 4"} />
    </svg>
  );
}

function animationDelay(delay: number) {
  return { "--d": delay + "ms" } as CSSProperties;
}

type HeroContent = Pick<CatalogEntry, "name" | "group" | "eyebrow" | "heading" | "introduction" | "facts" | "cta" | "ctaHref"> & {
  flag?: string;
  brand?: PaymentMethod;
  breadcrumbs?: readonly (readonly [label: string, href: string])[];
};

export function CatalogHero({ entry, locale, groupLabel }: { entry: HeroContent; locale?: SiteLocale; groupLabel?: string }) {
  const copy = getCatalogPageUi(locale ?? "pt-BR");
  const link = (href: string) => locale ? localizeHref(href, locale) : href;
  const breadcrumbs = entry.breadcrumbs ?? [[groupLabel ?? catalogGroupLabels[entry.group], groupHref(entry.group)]];
  const lines = entry.heading.map((line) => line.split(" "));
  const delay = 80 + (lines[0].length + lines[1].length) * 55;
  const action = <><span>{entry.cta}</span><Arrow /></>;
  return (
    <section className="phero" id="topo">
      <div className="phero__bg" aria-hidden="true">
        <Image className="phero__img" src="/assets/catalog/backgrounds/layered-globe.jpg" alt="" width={1200} height={1200} unoptimized preload />
        <div className="hero__grain" />
      </div>
      <div className="wrap phero__in">
        <nav className="crumbs blur-in" style={animationDelay(0)} aria-label={copy.breadcrumb}>
          <Link prefetch={false} href={link("/")}>Mundpay</Link><i aria-hidden="true">/</i>
          {breadcrumbs.map(([label, href]) => (
            <Fragment key={href}><Link prefetch={false} href={link(href)}>{label}</Link><i aria-hidden="true">/</i></Fragment>
          ))}
          <span aria-current="page">{entry.name}</span>
        </nav>
        {entry.flag && (
          <Image className="phero__flag blur-in" src={"/assets/catalog/flags/" + entry.flag + ".svg"} style={animationDelay(20)}
            alt="" width={64} height={48} loading="eager" />
        )}
        {entry.brand && (
          <span className="mb-[22px] inline-block blur-in" style={animationDelay(20)}><BrandMark size="lg" method={entry.brand} /></span>
        )}
        <p className="serif eyebrow blur-in" style={animationDelay(40)}>— {entry.eyebrow} —</p>
        <h1 className="phero__h1" aria-label={entry.heading.join(" ")}>
          {lines.map((words, line) => (
            <span className={line === 0 ? "line" : "line lima"} aria-hidden="true" key={line}>
              {words.map((word, index) => (
                <Fragment key={index}>
                  <span className="w blur-in" style={animationDelay(80 + (index + (line === 0 ? 0 : lines[0].length)) * 55)}>{word}</span>{" "}
                </Fragment>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero__sub blur-in" style={animationDelay(delay + 40)}>{entry.introduction}</p>
        <div className="hero__cta blur-in" style={animationDelay(delay + 110)}>
          {entry.ctaHref && entry.ctaHref !== "#criar" ? (
            <a href={entry.ctaHref === "#contato" ? contactHref : link(entry.ctaHref)} className="btn btn--lima btn--glint">{action}</a>
          ) : (
            <CatalogSignup className="btn btn--lima btn--glint">{action}</CatalogSignup>
          )}
          <a href="#demo" className="btn btn--ghost"><span>{copy.demo}</span><Arrow down /></a>
        </div>
        <dl className="facts blur-in" style={animationDelay(delay + 180)}>
          {entry.facts.map(([value, label]) => (
            <div className="facts__i" key={label}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
