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
const portugueseOnly = ["pt-BR"] as const;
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

const documentSitemapPaths = [help, ...documents].flatMap((route) =>
  getRouteLocales(route).map((locale) => getCanonicalSitePath(route, locale)),
);

export const sitemapPaths = [
  home.path, ...documentSitemapPaths,
  ...[...catalogPaths, ...marketPaths, ...paymentMethodPaths, ...comparisonPaths]
    .flatMap((path) => Object.values(catalogLanguagePaths(path))),
];

export const homeLanguagePaths = {
  "x-default": home.path,
  "pt-BR": prefixLocalePath(home.path, "pt-BR"),
  en: prefixLocalePath(home.path, "en"),
  es: prefixLocalePath(home.path, "es"),
};

export function catalogLanguagePaths(path: string) {
  return {
    "pt-BR": prefixLocalePath(path, "pt-BR"),
    en: prefixLocalePath(path, "en"),
    es: prefixLocalePath(path, "es"),
  };
}

export function resolveSiteRoute(pathname: string) {
  const { path, locale } = splitLocalePath(pathname.toLowerCase());
  const route = publicPaths.get(path.replace(/\/+$/, "") || "/");
  return route && (locale !== "es" || getRouteLocales(route).includes(locale)) ? route : undefined;
}

export function isHelpOrLegalRoute(route: SiteRoute) {
  return route.kind === "help" || route.kind === "legal";
}

export function isCatalogRoute(route: SiteRoute | undefined): route is SiteRoute & { kind: "catalog" | "market" | "paymentMethod" | "comparison" } {
  return route?.kind === "catalog" || route?.kind === "market" || route?.kind === "paymentMethod" || route?.kind === "comparison";
}

export function getRouteLocales(route: SiteRoute): readonly SiteLocale[] {
  if (route.kind === "home" || route.kind === "bridge" || isCatalogRoute(route)) return internationalLocales;
  if (route.kind === "diagnostic") return portugueseOnly;
  return languages;
}

export function getLocalizedPath(route: SiteRoute, locale: SiteLocale) {
  const supportedLocales = getRouteLocales(route);
  const language = supportedLocales.includes(locale) ? locale : supportedLocales[0] ?? defaultLanguage;
  const path = language === "es" ? route.path : route.alternate?.[language] ?? route.path;
  return prefixLocalePath(path, language);
}

export function getCanonicalSitePath(route: SiteRoute, locale: SiteLocale) {
  if (!isCatalogRoute(route) && !isHelpOrLegalRoute(route)) return route.path;

  return getLocalizedPath(route, locale);
}

export function localizeHref(href: string, locale: SiteLocale) {
  const suffixIndex = href.search(/[?#]/);
  const path = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
  if (!path.startsWith("/") || path.startsWith("//")) return href;
  const route = resolveSiteRoute(path);
  if (!route) return href;
  const destination = getRouteLocales(route).length === 1 ? route.path : getLocalizedPath(route, locale);
  return destination + (suffixIndex < 0 ? "" : href.slice(suffixIndex));
}
