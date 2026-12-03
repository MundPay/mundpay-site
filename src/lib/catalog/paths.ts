export const catalogPaths = [
  "/checkout",
  "/link-de-pagamento",
  "/order-bump-e-upsell",
  "/funil-de-vendas",
  "/marketplace-publico",
  "/direct-response",
  "/smart-multitry",
  "/carteiras-digitais",
  "/seguranca",
  "/assinaturas",
  "/afiliados-e-coproducao",
  "/area-de-membros",
  "/relatorios",
  "/ia",
  "/performance",
  "/taxas",
  "/cobertura",
  "/developers",
  "/sobre",
  "/awards",
  "/metodos-de-pagamento"
] as const;

export const marketPrefix = "/cobertura/";

export function marketPath(slug: string) {
  return marketPrefix + slug;
}

export const paymentMethodPrefix = "/metodos-de-pagamento/";

export function paymentMethodPath(slug: string) {
  return paymentMethodPrefix + slug;
}

export const comparisonPrefix = "/vs/";

export function comparisonPath(slug: string) {
  return comparisonPrefix + slug;
}

const catalogPathSet = new Set<string>(catalogPaths);
const detailPrefixes = [marketPrefix, paymentMethodPrefix, comparisonPrefix];

export function isCatalogPath(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/+$/, "");
  return catalogPathSet.has(path) || detailPrefixes.some((prefix) =>
    path.startsWith(prefix) && !path.slice(prefix.length).includes("/")
  );
}
