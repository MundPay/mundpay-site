import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { contactHref } from "@/lib/catalog/links";
import { catalogBySlug, catalogGroupLabels } from "@/lib/catalog/pages";
import type { CatalogEntry } from "@/lib/catalog/types";
import { Arrow } from "./CatalogHero";
import { SplitHeading } from "./SplitHeading";

const stagger = (delay: number) => ({ "--rd": delay + "ms" }) as CSSProperties;

function FeatureIcon({ name }: { name: string }) {
  const maskImage = "url(/assets/catalog/icons/" + name + ".svg)";
  return <span className="why__ic" aria-hidden="true"><span className="size-[22px] bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" style={{ maskImage }} /></span>;
}

export function CatalogBenefits({ benefits }: { benefits: NonNullable<CatalogEntry["benefits"]> }) {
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
              <Tag key={title} href={href?.replace(/\/$/, "")} className="why__c spot rv" style={stagger(index * 90)}>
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

export function CatalogSteps({ steps }: { steps: NonNullable<CatalogEntry["steps"]> }) {
  return (
    <section className="how" aria-labelledby="catalog-steps-title">
      <div className="wrap">
        <div className="sec-head sec-head--center">
          <p className="serif eyebrow rv">— Como funciona —</p>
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

export function CatalogRelated({ slugs }: { slugs: string[] }) {
  const entries = slugs.flatMap((slug) => {
    const entry = catalogBySlug.get(slug);
    return entry ? [entry] : [];
  });

  return (
    <section className="next" aria-labelledby="catalog-related-title">
      <div className="wrap">
        <div className="next__head">
          <p className="serif eyebrow rv">— Continue explorando —</p>
          <h2 id="catalog-related-title" className="h3 rv">Um motor puxa o outro.</h2>
          <Link prefetch={false} className="next__all rv" href="/checkout">Ver tudo o que a Mundpay faz <span aria-hidden="true">→</span></Link>
        </div>
        <div className="next__grid">
          {entries.map((entry, index) => (
            <Link prefetch={false} className="next__c spot rv" href={"/" + entry.slug} key={entry.slug} style={stagger(index * 90)}>
              <span className="next__top"><FeatureIcon name={entry.icon} /><small>{catalogGroupLabels[entry.group]}</small></span>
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
  { sale: "Pix no Brasil", rate: "5,99% + R$ 1,50", receiving: "No mesmo dia", gross: "R$ 100,00", net: "R$ 92,51", local: true },
  { sale: "Cartão no Brasil", rate: "7,99% + R$ 1,50", receiving: "Em até 2 dias", gross: "R$ 100,00", net: "R$ 90,51", local: true },
  { sale: "Venda internacional", rate: "9,90% + US$ 0,50", receiving: "Em até 3 dias", gross: "US$ 100,00", net: "US$ 89,60", local: false },
];

export function PricingTable() {
  return (
    <section className="tbl" aria-labelledby="catalog-pricing-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div><p className="serif eyebrow rv">— Tabela de taxas —</p><SplitHeading id="catalog-pricing-title" lines={["Três taxas.", "Nenhuma surpresa."]} /></div>
          <p className="lede rv">Sem mensalidade, sem adesão e sem taxa de setup. A taxa só existe quando a venda existe.</p>
        </div>
        <div className="tbl__wrap rv" tabIndex={0} role="region" aria-label="Tabela de taxas">
          <table className="tbl__t">
            <thead><tr><th scope="col">Venda</th><th scope="col">Taxa</th><th scope="col">Recebimento</th><th scope="col">Exemplo: venda de 100</th></tr></thead>
            <tbody>
              {pricing.map((row) => (
                <tr key={row.sale} className={row.local ? undefined : "is-lima"}>
                  <th scope="row">
                    {row.local ? <Image src="/assets/catalog/flags/br.svg" alt="" width={20} height={14} /> : <span className="tbl__globe" aria-hidden="true" />}
                    {row.sale}
                  </th>
                  <td><b>{row.rate}</b></td><td>{row.receiving}</td><td>{row.gross} → <b>{row.net}</b></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine tbl__fine rv">Operação acima de US$ 100 mil por mês tem taxa negociada sob medida. <a href={contactHref}>Fale com o time.</a></p>
      </div>
    </section>
  );
}
