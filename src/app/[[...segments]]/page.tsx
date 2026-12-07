import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DocumentLanguage } from "@/components/site/DocumentLanguage";
import { createPageMetadata } from "@/lib/site/metadata";
import { getRequestLocale } from "@/lib/site/request-locale";
import { isCatalogRoute, resolveSiteRoute } from "@/lib/site/routes";

type PublicPageProps = PageProps<"/[[...segments]]">;

async function getPageRoute(params: PublicPageProps["params"]) {
  const { segments } = await params;
  const pathname = "/" + (segments ?? []).join("/");
  const route = resolveSiteRoute(pathname);
  return { route, pathname };
}

export async function generateMetadata({ params }: PublicPageProps): Promise<Metadata> {
  const [{ route, pathname }, locale] = await Promise.all([getPageRoute(params), getRequestLocale()]);
  if (!route) {
    return {
      title: "Page not found | Mundpay",
      description: "The page you are looking for could not be found.",
      robots: "noindex, nofollow",
    };
  }
  if (route.kind === "home") {
    const { createCatalogHomeMetadata } = await import("@/lib/catalog/metadata");
    return createCatalogHomeMetadata(locale);
  }
  if (route.kind === "diagnostic") {
    const { diagnosticMetadata } = await import("@/components/diagnostic/metadata");
    return diagnosticMetadata;
  }
  if (route.kind === "catalog") {
    const { createCatalogMetadata } = await import("@/lib/catalog/metadata");
    return createCatalogMetadata(route.path, locale);
  }
  if (route.kind === "market") {
    const { createMarketMetadata } = await import("@/lib/catalog/metadata");
    return createMarketMetadata(route.path, locale);
  }
  if (route.kind === "paymentMethod") {
    const { createPaymentMethodMetadata } = await import("@/lib/catalog/metadata");
    return createPaymentMethodMetadata(route.path, locale);
  }
  if (route.kind === "comparison") {
    const { createComparisonMetadata } = await import("@/lib/catalog/metadata");
    return createComparisonMetadata(route.path, locale);
  }
  return createPageMetadata(pathname, route, locale);
}

export async function generateViewport({ params }: PublicPageProps): Promise<Viewport> {
  const { route } = await getPageRoute(params);
  return route?.kind === "home" || route?.kind === "diagnostic" || isCatalogRoute(route) ? { viewportFit: "cover" } : {};
}

export default async function PublicPage({ params, searchParams }: PublicPageProps) {
  const [{ route }, locale] = await Promise.all([getPageRoute(params), getRequestLocale()]);
  if (!route) notFound();
  const language = locale === "en" ? "en" : "pt-BR";

  if (route.kind === "home") {
    const [{ CatalogHome }, query] = await Promise.all([import("@/components/catalog/home/CatalogHome"), searchParams]);
    return <><DocumentLanguage locale={locale} /><CatalogHome locale={locale} query={query} /></>;
  }
  if (route.kind === "campaign") {
    const [{ HomePage }, query] = await Promise.all([import("@/components/home/HomePage"), searchParams]);
    return <><DocumentLanguage locale={locale} /><HomePage route={route} locale={locale} query={query} /></>;
  }
  if (route.kind === "bridge") {
    const { BridgePage } = await import("@/components/bridge/BridgePage");
    return <><DocumentLanguage locale={locale} /><BridgePage locale={locale} /></>;
  }
  if (route.kind === "diagnostic") {
    const { DiagnosticPage } = await import("@/components/diagnostic/DiagnosticPage");
    return <DiagnosticPage />;
  }
  if (route.kind === "catalog") {
    const [{ CatalogPage }, query] = await Promise.all([import("@/components/catalog/CatalogPage"), searchParams]);
    return <><DocumentLanguage locale={locale} /><CatalogPage slug={route.path.slice(1)} locale={locale} query={query} /></>;
  }
  if (route.kind === "market") {
    const [{ MarketPage }, query] = await Promise.all([import("@/components/catalog/markets/MarketPage"), searchParams]);
    return <><DocumentLanguage locale={locale} /><MarketPage path={route.path} locale={locale} query={query} /></>;
  }
  if (route.kind === "paymentMethod") {
    const [{ PaymentMethodPage }, query] = await Promise.all([import("@/components/catalog/payment-methods/PaymentMethodPage"), searchParams]);
    return <><DocumentLanguage locale={locale} /><PaymentMethodPage path={route.path} locale={locale} query={query} /></>;
  }
  if (route.kind === "comparison") {
    const [{ ComparisonPage }, query] = await Promise.all([import("@/components/catalog/comparisons/ComparisonPage"), searchParams]);
    return <><DocumentLanguage locale={locale} /><ComparisonPage path={route.path} locale={locale} query={query} /></>;
  }
  if (route.kind === "help") {
    const { HelpPage } = await import("@/components/help/HelpPage");
    return <><DocumentLanguage locale={language} /><HelpPage language={language} /></>;
  }

  const { LegalPage } = await import("@/components/legal/LegalPage");
  return <><DocumentLanguage locale={language} /><LegalPage language={language} path={route.path} /></>;
}
