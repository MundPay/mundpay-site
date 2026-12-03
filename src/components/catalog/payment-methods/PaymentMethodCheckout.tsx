import Image from "next/image";
import Link from "next/link";
import { localizedMarketPrice } from "@/lib/catalog/market-checkout";
import { marketLocation } from "@/lib/catalog/markets";
import type { PaymentMethodPageContent } from "@/lib/catalog/payment-method-pages";
import { marketPath } from "@/lib/catalog/paths";
import { paymentMethodPageCopy as copy } from "@/lib/site/locales/pt-BR/paymentMethodPage";
import { Arrow } from "../CatalogHero";
import { SplitHeading } from "../SplitHeading";
import { MarketCheckoutPreview } from "../markets/MarketCheckoutPreview";

type CheckoutProps = Pick<PaymentMethodPageContent, "method" | "countries" | "steps" | "exampleMarket">;

function PaymentMethodAvailability({ method, countries }: Pick<CheckoutProps, "method" | "countries">) {
  const label = method.global ? "Disponível em" : countries.length === 1 ? "País" : "Países";
  return (
    <div className="dx__card rv">
      <p className="dx__k">{label}</p>
      {method.global ? (
        <p className="cpx__all">
          {copy.allMarkets}{" "}
          <Link prefetch={false} href="/cobertura">
            {copy.marketsLink}
          </Link>
        </p>
      ) : (
        <ul className="cpx__ms">
          {countries.map((country) => (
            <li key={country.slug}>
              <Link prefetch={false} href={marketPath(country.slug)}>
                <Image className="h-[21px] w-[30px] rounded-sm object-cover ring-1 ring-white/10"
                  src={"/assets/catalog/flags/" + country.flag + ".svg"} alt="" width={30} height={21} />
                <span><b>{country.name}</b><small>{country.currency} · {country.methods.length} {country.methods.length === 1 ? "método local" : "métodos locais"}</small></span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PaymentMethodCheckout({ method, countries, steps, exampleMarket }: CheckoutProps) {
  return (
    <section className="cpx" id="demo" aria-labelledby="payment-method-checkout-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {copy.demoEyebrow} —</p>
            <SplitHeading id="payment-method-checkout-title" lines={copy.demoHeading(method.name)} />
          </div>
          <p className="lede rv">{copy.demoDescription(method.name, marketLocation(exampleMarket))}</p>
        </div>
        <div className="grid items-start gap-4 min-[980px]:grid-cols-2 min-[980px]:gap-5">
          <MarketCheckoutPreview market={exampleMarket} price={localizedMarketPrice(exampleMarket)} highlighted={method} />
          <div className="grid min-w-0 gap-3.5">
            <PaymentMethodAvailability method={method} countries={countries} />
            <ol className="dx__card rv grid gap-3.5">
              {steps.map(([title, description], index) => (
                <li className="grid grid-cols-[34px_minmax(0,1fr)] gap-x-3 gap-y-0.5" key={title}>
                  <span aria-hidden="true" className="row-span-2 grid size-[34px] place-items-center rounded-full border border-[var(--l40)] text-xs font-semibold text-[var(--lima)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <b className="text-[15px]">{title}</b>
                  <small className="text-[13.5px] text-[var(--t2)]">{description}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
