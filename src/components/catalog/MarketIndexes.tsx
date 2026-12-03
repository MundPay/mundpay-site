import Link from "next/link";
import Image from "next/image";
import { markets, paymentMethods, regions } from "@/lib/catalog/markets";
import { marketPath } from "@/lib/catalog/paths";
import type { Market, PaymentType } from "@/lib/catalog/types";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import { MethodCards } from "./MethodCards";
import { Arrow } from "./CatalogHero";
import { SplitHeading } from "./SplitHeading";

export function MarketIndex({ fromMethods = false, market }: { fromMethods?: boolean; market?: Market }) {
  const marketRegions = Object.entries(regions).filter(([region]) => !market || market.region === region);
  const headings: [string, string] = market
    ? [regions[market.region] + ".", "Cada país com a sua página."]
    : fromMethods
      ? ["Ou comece pelo país.", "Cada mercado com a sua página."]
      : ["Todos os mercados.", "Um clique e você vê como cada um paga."];

  return (
    <section className="ipx" id="paises" aria-labelledby="catalog-markets-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {market ? "Também em" : "Países"} —</p>
            <SplitHeading id="catalog-markets-title" lines={headings} />
          </div>
          {!market && (
            <p className="lede rv">{markets.length} mercados com página própria: moeda, idioma do checkout e os métodos locais de cada um. <Link prefetch={false} href="/metodos-de-pagamento">Ver todos os métodos</Link></p>
          )}
        </div>
        {marketRegions.map(([region, label]) => (
          <div key={region} className="ipx__reg rv">
            <p className="ipx__h">{label}</p>
            <div className="ipx__g">
              {markets.filter((item) => item.region === region && item.slug !== market?.slug).map((item) => (
                <Link prefetch={false} href={marketPath(item.slug)} className="catalog-index-card" id={"market-" + item.slug} key={item.slug}>
                  <Image src={"/assets/catalog/flags/" + item.flag + ".svg"} alt="" width={30} height={21} />
                  <span><b>{item.name}</b><small>{item.currency} · {item.methods.length} {item.methods.length === 1 ? "método local" : "métodos locais"}</small></span>
                  <Arrow />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const methodOrder: PaymentType[] = ["cartao", "carteira", "instantaneo", "banco", "dinheiro", "parcelado", "debito", "movel"];

export function PaymentMethodIndex() {
  return (
    <section className="mgx" id="demo" aria-labelledby="catalog-methods-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div><p className="serif eyebrow rv">— Por tipo —</p><SplitHeading id="catalog-methods-title" lines={["Escolha um método.", "Veja onde e como ele funciona."]} /></div>
        </div>
        {methodOrder.map((type) => {
          const methods = paymentMethods.filter((method) => method.type === type);
          return (
            <div className="mgx__blk rv" id={type} key={type}>
              <p className="mgx__h">{paymentTypeCopy[type].plural}<small>{methods.length}</small></p>
              <MethodCards methods={methods} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
