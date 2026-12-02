import Link from "next/link";
import { marketsBySlug } from "@/lib/catalog/markets";
import { paymentMethodPath } from "@/lib/catalog/paths";
import type { PaymentMethod } from "@/lib/catalog/types";
import { BrandMark } from "./BrandMark";
import { Arrow } from "./CatalogHero";

function coverageLabel(method: PaymentMethod) {
  if (method.global) return "Todos os países";
  if (method.countries.length === 1) return marketsBySlug.get(method.countries[0])?.name;
  return method.countries.length + " países";
}

export function MethodCards({ methods }: { methods: PaymentMethod[] }) {
  return (
    <div className="mgx__g">
      {methods.map((method) => (
        <Link prefetch={false} className="catalog-index-card" href={paymentMethodPath(method.slug)} id={"method-" + method.slug} key={method.slug}>
          <BrandMark method={method} />
          <span><b>{method.name}</b><small>{coverageLabel(method)}</small></span>
          <Arrow />
        </Link>
      ))}
    </div>
  );
}
