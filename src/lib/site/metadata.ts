import "server-only";
import type { Metadata } from "next";
import { z } from "zod";
import type { SiteLocale } from "./locales";
import { defaultSeo, routeSeoByPath } from "./route-seo";
import { getCanonicalSitePath, homeLanguagePaths, isHelpOrLegalRoute, type SiteRoute } from "./routes";

export const siteUrl = new URL(z.string().url().default("https://mundpay.com").parse(process.env.SITE_URL)).origin;
export const homeLanguageUrls = Object.fromEntries(
  Object.entries(homeLanguagePaths).map(([language, path]) => [language, siteUrl + path]),
);

const bridgeDescriptions: Record<SiteLocale, string> = {
  "pt-BR": "Pay-in e pay-out locais na América Latina, com liquidação em USDT.",
  en: "Local pay-in and pay-out across Latin America, with USDT settlement.",
  es: "Pay-in y pay-out locales en América Latina, con liquidación en USDT.",
};

const openGraphLocales: Record<SiteLocale, string> = { "pt-BR": "pt_BR", en: "en_US", es: "es_LA" };

export function getRouteSeo(pathname: string, route: SiteRoute, locale: SiteLocale) {
  const key = pathname.toLowerCase().replace(/^\/(?:en|pt|es)(?=\/|$)/, "") || "/";
  const seo = routeSeoByPath[key] ?? routeSeoByPath[route.path] ?? defaultSeo;
  if (route.path === "/seller-agreement" && locale === "pt-BR") {
    return {
      ...seo,
      title: "Contrato do Vendedor | Mundpay",
      description: "Consulte o Contrato do Vendedor e as responsabilidades de quem vende pela Mundpay.",
    };
  }
  return route.kind === "bridge" ? { ...seo, description: bridgeDescriptions[locale] } : seo;
}

export function createPageMetadata(pathname: string, route: SiteRoute, locale: SiteLocale): Metadata {
  const seo = getRouteSeo(pathname, route, locale);
  const canonicalPath = isHelpOrLegalRoute(route) ? getCanonicalSitePath(route, locale) : seo.path;
  const canonical = new URL(canonicalPath, siteUrl).href;

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical },
    robots: seo.robots ?? "index, follow",
    openGraph: {
      type: "website",
      siteName: "Mundpay",
      url: canonical,
      title: seo.title,
      description: seo.description,
      locale: openGraphLocales[locale],
      alternateLocale: Object.entries(openGraphLocales)
        .filter(([language]) => language !== locale && (language !== "es" || route.kind === "bridge"))
        .map(([, alternate]) => alternate),
    },
    twitter: { card: "summary", title: seo.title, description: seo.description },
  };
}
