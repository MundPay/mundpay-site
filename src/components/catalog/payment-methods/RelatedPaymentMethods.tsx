import Link from "next/link";
import type { PaymentMethod } from "@/lib/catalog/types";
import type { PaymentMethodPageCopy } from "@/lib/site/locales/pt-BR/paymentMethodPage";
import type { CatalogHomeDetails } from "@/lib/catalog/home-details";
import type { SiteLocale } from "@/lib/site/locales";
import { localizeHref } from "@/lib/site/routes";
import { MethodCards } from "../MethodCards";
import { SplitHeading } from "../SplitHeading";

export function RelatedPaymentMethods({ methods, label, copy, locale, details }: {
  methods: PaymentMethod[];
  label: string;
  copy: PaymentMethodPageCopy;
  locale: SiteLocale;
  details?: CatalogHomeDetails;
}) {
  if (!methods.length) return null;

  return (
    <section className="mgx" aria-labelledby="related-payment-methods-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {label} —</p>
            <SplitHeading id="related-payment-methods-title" lines={copy.relatedHeading} />
          </div>
          <p className="lede rv"><Link prefetch={false} href={localizeHref("/metodos-de-pagamento", locale)}>{copy.allMethods}</Link></p>
        </div>
        <div className="mgx__blk rv"><MethodCards methods={methods} locale={locale} details={details} /></div>
      </div>
    </section>
  );
}
