import Link from "next/link";
import type { PaymentMethod } from "@/lib/catalog/types";
import { paymentMethodPageCopy as copy } from "@/lib/site/locales/pt-BR/paymentMethodPage";
import { MethodCards } from "../MethodCards";
import { SplitHeading } from "../SplitHeading";

export function RelatedPaymentMethods({ methods, label }: { methods: PaymentMethod[]; label: string }) {
  if (!methods.length) return null;

  return (
    <section className="mgx" aria-labelledby="related-payment-methods-title">
      <div className="wrap">
        <div className="sec-head sec-head--row">
          <div>
            <p className="serif eyebrow rv">— {label} —</p>
            <SplitHeading id="related-payment-methods-title" lines={copy.relatedHeading} />
          </div>
          <p className="lede rv"><Link prefetch={false} href="/metodos-de-pagamento">{copy.allMethods}</Link></p>
        </div>
        <div className="mgx__blk rv"><MethodCards methods={methods} /></div>
      </div>
    </section>
  );
}
