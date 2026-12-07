import Link from "next/link";
import type { MarketPageContent } from "@/lib/catalog/market-pages";
import { formatMarketMoney, marketCheckoutPrice } from "@/lib/catalog/market-checkout";
import type { MarketPageCopy } from "@/lib/catalog/market-page-copy";
import { localizedPaymentMethodName } from "@/lib/catalog/page-ui";
import { paymentMethodPath } from "@/lib/catalog/paths";
import { localizeHref } from "@/lib/site/routes";
import { BrandMark } from "../BrandMark";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";
import { MarketCheckoutPreview } from "./MarketCheckoutPreview";

type ReceiptProps = Pick<MarketPageContent, "isBrazil" | "price" | "locale"> & {
  copy: MarketPageCopy["checkout"]["receipt"];
};

function MarketReceipt({ isBrazil, price, locale, copy }: ReceiptProps) {
  const globalNet = formatMarketMoney(marketCheckoutPrice * (1 - .099) - .5, "USD", locale);
  const usdExamplePrice = formatMarketMoney(marketCheckoutPrice, "USD", locale);

  return (
    <div className="dx__card cpx__rcpt rv">
      <p className="dx__k">{copy.title}</p>
      {isBrazil ? (
        <ul>
          <li><span>Pix</span><b>{copy.pixRate}</b><em>{copy.sameDay}</em></li>
          <li><span>{copy.card}</span><b>{copy.cardRate}</b><em>{copy.twoDays}</em></li>
        </ul>
      ) : (
        <ul>
          <li><span>{copy.buyerPays}</span><b>{price}</b><em>≈ {usdExamplePrice}</em></li>
          <li><span>{copy.globalFee}</span><b>{copy.internationalRate}</b><em>{copy.perSale}</em></li>
          <li className="is-lima"><span>{copy.youReceive}</span><b>{globalNet}</b><em>{copy.threeDays}</em></li>
        </ul>
      )}
      <p className="dx__note">{copy.exchangeNote} <Link prefetch={false} href={localizeHref("/taxas", locale)}>{copy.allFees}</Link></p>
    </div>
  );
}

type CheckoutSectionProps = Pick<MarketPageContent, "market" | "location" | "price" | "methods" | "isBrazil" | "locale" | "checkout">;

export function MarketCheckoutSection({ market, location, price, methods, isBrazil, locale, checkout }: CheckoutSectionProps) {
  return (
    <section className="cpx" id="demo" aria-labelledby="market-checkout-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">{checkout.eyebrow(location)}</p>
            <SplitHeading id="market-checkout-title" lines={checkout.heading} />
          </div>
          <p className="lede rv">{checkout.description(location)}</p>
        </div>
        <div className="grid items-start gap-4 min-[980px]:grid-cols-2 min-[980px]:gap-5">
          <MarketCheckoutPreview market={market} price={price} />
          <div className="grid min-w-0 gap-3.5">
            <div className="dx__card rv">
              <p className="dx__k">{checkout.howToPay}</p>
              <ul className="cpx__ms">
                {methods.map((method) => (
                  <li key={method.slug}>
                    <Link prefetch={false} href={localizeHref(paymentMethodPath(method.slug), locale)} className={method.global ? "is-global" : undefined}>
                      <BrandMark method={method} />
                      <span><b>{localizedPaymentMethodName(method, locale)}</b><small>{checkout.types[method.type]}{method.global ? " · " + checkout.worldwide : ""}</small></span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <MarketReceipt isBrazil={isBrazil} price={price} locale={locale} copy={checkout.receipt} />
          </div>
        </div>
      </div>
    </section>
  );
}
