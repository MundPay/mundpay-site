import type { SiteLocale } from "@/lib/site/locales";
import localFont from "next/font/local";
import { marketCheckoutCopy } from "@/lib/catalog/market-checkout";
import { paymentMethodsByName } from "@/lib/catalog/markets";
import type { Market, PaymentMethod } from "@/lib/catalog/types";
import { MarketCheckout } from "./MarketCheckout";

const checkoutDisplay = localFont({
  src: "../../../app/fonts/rethink-sans.woff2",
  variable: "--market-checkout-display",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
});

const checkoutSans = localFont({
  src: "../../../app/fonts/space-grotesk.woff2",
  variable: "--market-checkout-sans",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
});

type CheckoutPreviewProps = {
  market: Market;
  price: string;
  highlighted?: PaymentMethod;
  siteLocale?: SiteLocale;
};

export function MarketCheckoutPreview({ market, price, highlighted, siteLocale = "pt-BR" }: CheckoutPreviewProps) {
  const names = [
    ...(highlighted ? [highlighted.name] : []),
    ...market.methods,
    "Visa",
    "Apple Pay",
    "Google Pay",
  ];
  const methods = [...new Set(names)].slice(0, 6).map((name) => {
    const { slug, type, logo, initials, background } = paymentMethodsByName.get(name)!;
    return { slug, name, type, logo, initials, background };
  });
  const className = market.language === "ar" ? "rv " + checkoutDisplay.variable + " " + checkoutSans.variable : "rv";

  return (
    <div className={className}>
      <MarketCheckout language={market.language} currency={market.currency} price={price}
        copy={marketCheckoutCopy(market.language)} methods={methods} fixedMethod={Boolean(highlighted)} siteLocale={siteLocale} />
    </div>
  );
}
