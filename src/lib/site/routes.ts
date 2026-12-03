import { comparisonSlugs } from "../catalog/comparisons";
import { markets, paymentMethods } from "../catalog/markets";
import { catalogPaths, comparisonPath, marketPath, paymentMethodPath } from "../catalog/paths";
import { legalRouteAliases, legalRoutes } from "./legal-routes";
import { defaultLanguage, languages, prefixLocalePath, splitLocalePath, type Language, type SiteLocale } from "./locales";

export type SiteRoute = {
  kind: "home" | "campaign" | "help" | "bridge" | "diagnostic" | "legal" | "catalog" | "market" | "paymentMethod" | "comparison";
  path: string;
  alternate?: Partial<Record<Language, string>>;
};

const home: SiteRoute = { kind: "home", path: "/" };
const internationalLocales = [...languages, "es"] as const;
const portugueseOnly = [defaultLanguage] as const;
const campaign: SiteRoute = { kind: "campaign", path: "/lp" };
const bridge: SiteRoute = { kind: "bridge", path: "/bridge" };
const diagnostic: SiteRoute = { kind: "diagnostic", path: "/diagnostico" };
const help: SiteRoute = {
  kind: "help",
  path: "/me-ajuda",
  alternate: { en: "/help" },
};

const preferredLegalAliases: Partial<Record<string, Partial<Record<Language, string>>>> = {
  "termos-de-uso": { en: "/terms-of-use" },
  "politica-de-privacidade": { en: "/privacy-policy" },
  "propriedade-e-conteudo": { en: "/user-content-ownership" },
  "pagamentos-e-taxas": { en: "/payments-and-fees" },
  "codigo-de-etica": { en: "/code-of-ethics" },
  "programa-geral-de-compliance": { en: "/general-compliance-program" },
  aup: { en: "/prohibited-products", "pt-BR": "/produtos-proibidos" },
  "politicas-de-prevencao-a-lavagem-de-dinheiro": { en: "/anti-money-laundering-policies" },
  "canal-de-denuncias": { en: "/reporting-channel" },
};

const documents = legalRoutes.map<SiteRoute>(({ path }) => ({
  kind: "legal",
  path: "/" + path,
  alternate: preferredLegalAliases[path],
}));

const publicPaths = new Map<string, SiteRoute>();
for (const route of [home, campaign, bridge, diagnostic, help, ...documents]) {
  publicPaths.set(route.path, route);
}
publicPaths.set("/help", help);
publicPaths.set("/ajuda", help);
for (const { paths, targetPath } of legalRouteAliases) {
  const route = publicPaths.get("/" + targetPath);
  if (!route) continue;

  for (const path of paths) publicPaths.set("/" + path, route);
}

for (const path of catalogPaths) publicPaths.set(path, { kind: "catalog", path });

const marketPaths = markets.map(({ slug }) => marketPath(slug));
for (const path of marketPaths) publicPaths.set(path, { kind: "market", path });

const paymentMethodPaths = paymentMethods.map(({ slug }) => paymentMethodPath(slug));
for (const path of paymentMethodPaths) publicPaths.set(path, { kind: "paymentMethod", path });

const comparisonPaths = comparisonSlugs.map(comparisonPath);
for (const path of comparisonPaths) publicPaths.set(path, { kind: "comparison", path });

export const sitemapPaths = [
  home.path, help.path, ...documents.map(({ path }) => path), ...catalogPaths, ...marketPaths, ...paymentMethodPaths, ...comparisonPaths,
];

export const homeLanguagePaths = {
  "x-default": home.path,
  "pt-BR": prefixLocalePath(home.path, "pt-BR"),
  en: prefixLocalePath(home.path, "en"),
  es: prefixLocalePath(home.path, "es"),
};

export function resolveSiteRoute(pathname: string) {
  const { path, locale } = splitLocalePath(pathname.toLowerCase());
  const route = publicPaths.get(path.replace(/\/+$/, "") || "/");
  return route && (!locale || (route.kind !== "diagnostic" && !isCatalogRoute(route) && getRouteLocales(route).includes(locale)))
    ? route
    : undefined;
}

export function isCatalogRoute(route: SiteRoute | undefined) {
  return route?.kind === "catalog" || route?.kind === "market" || route?.kind === "paymentMethod" || route?.kind === "comparison";
}

export function getRouteLocales(route: SiteRoute): readonly SiteLocale[] {
  if (route.kind === "home" || route.kind === "bridge") return internationalLocales;
  if (route.kind === "diagnostic" || isCatalogRoute(route)) return portugueseOnly;
  return languages;
}

export function getLocalizedPath(route: SiteRoute, locale: SiteLocale) {
  if (route.kind === "diagnostic" || isCatalogRoute(route)) return route.path;
  const language = getRouteLocales(route).includes(locale) ? locale : defaultLanguage;
  const path = language === "es" ? route.path : route.alternate?.[language] ?? route.path;
  return prefixLocalePath(path, language);
}

export function localizeHref(href: string, locale: SiteLocale) {
  const suffixIndex = href.search(/[?#]/);
  const path = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
  if (!path.startsWith("/") || path.startsWith("//")) return href;
  const route = resolveSiteRoute(path);
  return route ? getLocalizedPath(route, locale) + (suffixIndex < 0 ? "" : href.slice(suffixIndex)) : href;
}
