import Link from "next/link";
import type { MarketPageContent } from "@/lib/catalog/market-pages";
import { formatMarketMoney, marketCheckoutPrice } from "@/lib/catalog/market-checkout";
import { paymentMethodPath } from "@/lib/catalog/paths";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import { BrandMark } from "../BrandMark";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";
import { MarketCheckoutPreview } from "./MarketCheckoutPreview";

const globalNet = formatMarketMoney(marketCheckoutPrice * (1 - .099) - .5, "USD");
const usdExamplePrice = formatMarketMoney(marketCheckoutPrice, "USD");

function MarketReceipt({ isBrazil, price }: Pick<MarketPageContent, "isBrazil" | "price">) {
  return (
    <div className="dx__card cpx__rcpt rv">
      <p className="dx__k">Quanto chega de uma venda</p>
      {isBrazil ? (
        <ul>
          <li><span>Pix</span><b>5,99% + R$ 1,50</b><em>no mesmo dia</em></li>
          <li><span>Cartão</span><b>7,99% + R$ 1,50</b><em>em até 2 dias</em></li>
        </ul>
      ) : (
        <ul>
          <li><span>O comprador paga</span><b>{price}</b><em>≈ {usdExamplePrice}</em></li>
          <li><span>Taxa global</span><b>9,90% + US$ 0,50</b><em>só quando vende</em></li>
          <li className="is-lima"><span>Você recebe</span><b>{globalNet}</b><em>em até 3 dias</em></li>
        </ul>
      )}
      <p className="dx__note">Câmbio ilustrativo. <Link prefetch={false} href="/taxas">Ver todas as taxas</Link></p>
    </div>
  );
}

type CheckoutSectionProps = Pick<MarketPageContent, "market" | "location" | "price" | "methods" | "isBrazil">;

export function MarketCheckoutSection({ market, location, price, methods, isBrazil }: CheckoutSectionProps) {
  return (
    <section className="cpx" id="demo" aria-labelledby="market-checkout-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— O checkout {location} —</p>
            <SplitHeading id="market-checkout-title" lines={["O que o comprador vê.", "Na língua e na moeda dele."]} />
          </div>
          <p className="lede rv">Clique em um método para ver como ele funciona. O mesmo link de checkout se ajusta sozinho quando alguém {location} abre a página.</p>
        </div>
        <div className="grid items-start gap-4 min-[980px]:grid-cols-2 min-[980px]:gap-5">
          <MarketCheckoutPreview market={market} price={price} />
          <div className="grid min-w-0 gap-3.5">
            <div className="dx__card rv">
              <p className="dx__k">Como ele paga</p>
              <ul className="cpx__ms">
                {methods.map((method) => (
                  <li key={method.slug}>
                    <Link prefetch={false} href={paymentMethodPath(method.slug)} className={method.global ? "is-global" : undefined}>
                      <BrandMark method={method} />
                      <span><b>{method.name}</b><small>{paymentTypeCopy[method.type].name}{method.global ? " · todos os países" : ""}</small></span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <MarketReceipt isBrazil={isBrazil} price={price} />
          </div>
        </div>
      </div>
    </section>
  );
}
