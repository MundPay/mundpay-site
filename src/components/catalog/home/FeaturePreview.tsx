/* eslint-disable @next/next/no-img-element -- These previews use small decorative flags and logos. */
import { useCatalogHomeCopy } from "@/components/catalog/CatalogHomeTranslations";
import type { CSSProperties } from "react";
import { CatalogIcon } from "./CatalogIcon";

const flags = ["us", "pt", "mx", "jp", "us"];
const wallets = ["applepay", "googlepay", "alipay", "wechat", "mercadopago", "picpay", "venmo", "cashapp", "grab", "bancontact"];
const percent = (value: number, index: number) => ({ "--v": value + "%", "--i": index } as CSSProperties);

function Roll({ values }: { values: string[] }) {
  return <span className="vz-roll">{values.map((label, index) => <i key={index}>{label}</i>)}</span>;
}

export function FeaturePreview({ slug, icon }: { slug: string; icon: string }) {
  const { featurePreview: localized, fees } = useCatalogHomeCopy().sections;
  switch (slug) {
    case "checkout":
      return <div className="vz-ck">
        <span className="vz-ck__p">{localized.mentorship}</span><Roll values={["US$ 497", "€ 459", "MX$ 9.390", "¥ 73.000", "US$ 497"]} />
        <span className="vz-roll vz-roll--flag">{flags.map((country, index) => <i key={index}><img src={"/assets/catalog/flags/" + country + ".svg"} alt="" loading="lazy" /></i>)}</span>
      </div>;
    case "link-de-pagamento":
      return <div className="vz-chat"><span className="vz-chat__in">{localized.payFromLisbon}</span><span className="vz-chat__out"><b>pay.mundpay.com/l/mentoria</b><small>{localized.product}</small></span><span className="vz-chat__ok">{localized.paymentConfirmed}</span></div>;
    case "order-bump-e-upsell":
      return <div className="vz-bump"><span className="vz-bump__box"><b />Workbook + R$ 47</span><span className="vz-bump__t">Total <Roll values={["R$ 497", "R$ 544"]} /></span></div>;
    case "funil-de-vendas":
      return <div className="vz-fn">{[localized.page, "Checkout", localized.purchase, "Upsell"].map((label, index) => <span key={label} style={percent([100, 64, 41, 18][index], index)}><em>{label}</em></span>)}</div>;
    case "marketplace-publico":
      return <div className="vz-mk"><span className="vz-mk__q"><svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" /></svg><span className="vz-type">{localized.trafficCourse}</span></span><span className="vz-mk__r"><b /><i /></span><span className="vz-mk__r"><b /><i /></span></div>;
    case "smart-multitry":
      return <div className="vz-mt"><span className="n1">{localized.firstAcquirer}<b>{localized.declined}</b></span><i /><span className="n2">{localized.secondAcquirer}<b>{localized.approved}</b></span></div>;
    case "carteiras-digitais":
      return <div className="vz-mq"><div>{[...wallets, ...wallets].map((brand, index) => <span key={index}><img src={"/assets/catalog/brands/" + brand + ".svg"} alt="" loading="lazy" /></span>)}</div></div>;
    case "seguranca":
      return <div className="vz-sh"><span className="vz-sh__ic"><CatalogIcon name={icon} /></span><span className="vz-sh__l"><em>{localized.risk}</em><b /></span><span className="vz-roll vz-sh__t">{["analisando…", "baixo · aprovada", "analisando…", "alto · barrada", "analisando…"].map((label, index) => <i key={index}>{label}</i>)}</span></div>;
    case "taxas":
      return <div className="vz-tx"><b>{fees.internationalRate}</b><span>{fees.internationalFixedFee}</span><small>{localized.noMonthlyFee}</small></div>;
    case "assinaturas":
      return <div className="vz-sub">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ "--i": index } as CSSProperties} />)}<b>{localized.month + " "}<Roll values={["3", "4", "5"]} />{localized.outOfTwelve}</b></div>;
    case "area-de-membros":
      return <div className="vz-mem">{["Boas-vindas", localized.firstModule, localized.secondModule].map((title, index) => <span key={title} style={{ "--i": index } as CSSProperties}><em>{title}</em><b /></span>)}</div>;
    case "afiliados-e-coproducao":
      return <div className="vz-split"><span className="[--w:55%]">{localized.creatorShare}</span><span className="[--w:30%]">{localized.affiliateShare}</span><span className="[--w:15%]">{localized.coproducerShare}</span></div>;
    case "direct-response":
      return <div className="vz-ab"><span className="a"><em>1ª</em><b /><small>{localized.declined}</small></span><span className="b"><em>2ª</em><b /><small>{localized.approved}</small></span><i className="vz-ab__win">{localized.customRouting}</i></div>;
    case "relatorios":
      return <div className="vz-bars">{[38, 52, 44, 68, 61, 80, 94].map((value, index) => <i key={index} style={percent(value, index)} />)}</div>;
    case "ia":
      return <div className="vz-ai"><span className="vz-ai__q">{localized.createOffer}</span><span className="vz-ai__a"><i /><i /><i /><b>{localized.checkoutCreated}</b></span></div>;
    case "developers":
      return <div className="vz-code"><span><em>POST</em> /v1/charges</span><span className="d">{'{ "currency": "EUR", "amount": 45900 }'}</span><span className="ok">{localized.webhookSent}</span></div>;
    default:
      return null;
  }
}
