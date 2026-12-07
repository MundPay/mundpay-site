/* eslint-disable @next/next/no-img-element -- Report rows use fixed-size illustrative flags. */
import { useCatalogHomeCopy, useCatalogDemoCopy } from "../CatalogHomeTranslations";
import { reportMetrics, type ReportMetricKey } from "./reportMetrics";
import { formatMoney } from "./fees";


const affiliates = [["Diego R.", "mx", 142], ["Sofía L.", "co", 96], ["Mark T.", "us", 71], ["Inês C.", "pt", 58]] as const;

function seriesPath(values: readonly number[], width: number, height: number, max: number, baseline = 0) {
  return values.map((value, index) => (index === 0 ? "M" : "L") + (index / (values.length - 1) * width).toFixed(2) +
    "," + (height - (value - baseline) / (max - baseline) * height).toFixed(2)).join(" ");
}

function MetricBody({ metric, days }: { metric: ReportMetricKey; days: number }) {
  const copy = useCatalogDemoCopy("reportCard");
  const { locale } = useCatalogHomeCopy();
  const format = (value: number) => Math.round(value).toLocaleString(locale);
  const usd = (value: number) => formatMoney(value, "USD", 0, locale);
  const approval = (value: number) => value.toLocaleString(locale) + "%";
  const chartRows = {
    countries: [[copy.unitedStates, 51600, "us"], [copy.mexico, 35020, "mx"], ["Portugal", 25800, "pt"], [copy.brazil, 22120, "br"], [copy.spain, 16590, "es"], [copy.colombia, 12900, "co"]],
    methods: [["Pix", 98.9], ["Apple Pay", 98.6], ["MB WAY", 98.1], ["SPEI", 97.2], [copy.card, 95.8], ["OXXO", 91.4]],
    currencies: [[copy.usd, 75570], [copy.eur, 42390], [copy.mxn, 35020], [copy.brl, 22120], [copy.cop, 9220]],
  } as const;
  const multiplier = days / 30;
  if (metric === "countries" || metric === "methods" || metric === "currencies") {
    const rows = chartRows[metric];
    const max = metric === "methods" ? 100 : Math.max(...rows.map(([, value]) => value));
    return (
      <div className="hb">
        {rows.map(([label, value, flag]) => (
          <div className="hb__r" key={label}>
            <span>{flag && <img src={"/assets/catalog/flags/" + flag + ".svg"} alt="" />}{label}</span>
            <span className="hb__t"><i style={{ width: value / max * 100 + "%" }} /></span>
            <b>{metric === "methods" ? approval(value) : usd(value * multiplier)}</b>
          </div>
        ))}
      </div>
    );
  }

  if (metric === "daily" || metric === "recurring") {
    const recurring = metric === "recurring";
    const international = recurring ? [31.2, 32.8, 33.1, 35.4, 36.9, 38.2, 39, 41.5, 43.3, 45.1, 46.8, 48.9] :
      Array.from({ length: days }, (_, index) => 3900 + index * (60 / multiplier) * .9 + Math.sin(index * .9) * 700 + Math.cos(index * .33) * 450);
    const brazil = Array.from({ length: days }, (_, index) => 2300 + index * 18 / multiplier + Math.sin(index * .7 + 1) * 420);
    const max = Math.max(...international) * 1.1;
    const main = seriesPath(international, 600, 170, max, recurring ? 28 : 0);
    return (
      <div className="ln">
        {recurring ? <p className="rw__v">{copy.revenue + " "}<span className="rw__d">{copy.monthlyChange}</span></p> :
          <div className="ln__lg"><span><i style={{ background: "var(--s1)" }} />Internacional</span><span><i style={{ background: "var(--s2)" }} />Brasil</span></div>}
        <svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
          <g className="g">{[15, 90, 165].map((y) => <line key={y} x1={0} x2={600} y1={y} y2={y} />)}</g>
          {!recurring && <path className="s" d={seriesPath(brazil, 600, 170, max)} stroke="var(--s2)" />}
          <path className="s" d={main} stroke="var(--s1)" />
        </svg>
      </div>
    );
  }

  if (metric === "funnel") {
    const steps = [[copy.visits, 18400], ["Checkout", 2246], ["Aprovado", 1078], ["Upsell", 334]] as const;
    return <div className="fnl">{steps.map(([label, value]) => <div key={label}><b>{format(value * multiplier)}</b><i style={{ height: Math.max(3, value / 18400 * 100) + "%" }} />{label}</div>)}</div>;
  }

  if (metric === "affiliates") {
    return (
      <table className="tb">
        <thead><tr><th scope="col">{copy.affiliate}</th><th scope="col">{copy.sales}</th><th scope="col">{copy.commission}</th></tr></thead>
        <tbody>{affiliates.map(([name, code, sales]) => (
          <tr key={name}><td><img src={"/assets/catalog/flags/" + code + ".svg"} alt="" />{name}</td><td>{format(sales * multiplier)}</td><td>{usd(sales * multiplier * 74.25)}</td></tr>
        ))}</tbody>
      </table>
    );
  }

  const values = {
    revenue: [usd(184320 * multiplier), "12,4%"],
    sales: [format(1284 * multiplier), "8,1%"],
    ticket: [formatMoney(143.55 + (days - 30) * .04, "USD", undefined, locale), "3,9%"],
    refunds: ["1,8%", copy.approvalIncrease],
    marketplace: [usd(31870 * multiplier), "27%"],
  };
  const [value, change] = values[metric];
  const spark = Array.from({ length: 16 }, (_, index) => 40 + index * 2.2 + Math.sin(index * 1.3) * 7 + Math.cos(index * .7 * 2) * 4);
  const path = seriesPath(spark, 100, 30, Math.max(...spark), Math.min(...spark) - 4);

  return (
    <>
      <p className="rw__v">{value}</p>
      <span className="rw__d">{metric === "refunds" ? "▼" : "▲"} {change} <span>{copy.priorPeriod}</span></span>
      {metric === "marketplace" ? <p className="fine">{format(214 * multiplier)}{" " + copy.organicSales}</p> : (
        <svg className="rw__spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
          <path className="ar" d={path + " L100,32 L0,32 Z"} /><path d={path} />
        </svg>
      )}
    </>
  );
}

export function ReportCard({ metric, days }: { metric: ReportMetricKey; days: number }) {
  const copy = useCatalogDemoCopy("reportsDemo");
  const definition = reportMetrics[metric];
  return (
    <article className={"rw rw--" + definition.columns}>
      <div className="rw__h"><b>{copy.metrics[metric]}</b><span>{days} dias</span></div>
      <MetricBody metric={metric} days={days} />
    </article>
  );
}
