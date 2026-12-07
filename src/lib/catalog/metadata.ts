import "server-only";
import type { Metadata } from "next";
import { prefixLocalePath, type SiteLocale } from "@/lib/site/locales";
import { homeLanguageUrls, siteUrl } from "@/lib/site/metadata";
import { getComparisonPage, type ComparisonPageContent } from "./comparison-pages";
import { groupHref } from "./links";
import { getMarketPage, type MarketPageContent } from "./market-pages";
import { catalogGroupLabels } from "./pages";
import { catalogLanguagePaths, localizeHref } from "@/lib/site/routes";
import { getCatalogEntries } from "./page-translations";
import { getPaymentMethodPage, type PaymentMethodPageContent } from "./payment-method-pages";
import type { CatalogEntry } from "./types";
import { getCatalogHomeDictionary } from "./home-translations";

// This file contains the default v5 social artwork used by the methods index and the market pages.
const sharedSocialImage = "metodos-de-pagamento.jpg";

function pageMetadata(path: string, title: string, description: string, imageFile: string): Metadata {
  const url = siteUrl + path;
  const image = siteUrl + "/assets/catalog/social/" + imageFile;
  return {
    title,
    description,
    alternates: { canonical: url, types: { "text/plain": [{ url: siteUrl + "/llms.txt", title: "LLMs" }] } },
    openGraph: {
      type: "website",
      siteName: "Mundpay",
      locale: "pt_BR",
      url,
      title,
      description,
      images: [{ url: image, width: 1800, height: 945, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const catalogOpenGraphLocales = { "pt-BR": "pt_BR", en: "en_US", es: "es_LA" };

export async function createCatalogHomeMetadata(locale: SiteLocale): Promise<Metadata> {
  const { catalogHomeSeo } = await getCatalogHomeDictionary(locale);
  const metadata = pageMetadata(prefixLocalePath("/", locale), catalogHomeSeo.title, catalogHomeSeo.description, sharedSocialImage);
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages: homeLanguageUrls },
    openGraph: {
      ...metadata.openGraph,
      locale: catalogOpenGraphLocales[locale],
      alternateLocale: Object.values(catalogOpenGraphLocales).filter((other) => other !== catalogOpenGraphLocales[locale]),
    },
  };
}

export function catalogHomeStructuredData(items: CatalogEntry["faq"]) {
  return { "@context": "https://schema.org", ...faqPage(items) };
}

function localizedCatalogMetadata(path: string, locale: SiteLocale, title: string, description: string, imageFile: string): Metadata {
  const paths = catalogLanguagePaths(path);
  const metadata = pageMetadata(paths[locale], title, description, imageFile);
  const languages = Object.fromEntries(Object.entries(paths).map(([key, url]) => [key, siteUrl + url]));
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages },
    openGraph: {
      ...metadata.openGraph,
      locale: catalogOpenGraphLocales[locale],
      alternateLocale: Object.entries(catalogOpenGraphLocales).filter(([key]) => key !== locale).map(([, value]) => value),
    },
  };
}

export async function createCatalogMetadata(path: string, locale: SiteLocale): Promise<Metadata> {
  const entry = (await getCatalogEntries(locale)).get(path.slice(1));
  if (!entry) return {};
  return localizedCatalogMetadata(path, locale, entry.title, entry.description, entry.slug + ".jpg");
}

export async function createMarketMetadata(path: string, locale: SiteLocale): Promise<Metadata> {
  const content = await getMarketPage(path, locale);
  if (!content) return {};
  return localizedCatalogMetadata(path, locale, content.title, content.description, sharedSocialImage);
}

export async function createPaymentMethodMetadata(path: string, locale: SiteLocale): Promise<Metadata> {
  const content = await getPaymentMethodPage(path, locale);
  if (!content) return {};
  return localizedCatalogMetadata(path, locale, content.title, content.description, sharedSocialImage);
}

export async function createComparisonMetadata(path: string, locale: SiteLocale): Promise<Metadata> {
  const content = await getComparisonPage(path, locale);
  if (!content) return {};
  return localizedCatalogMetadata(path, locale, content.title, content.description, "comparison-" + content.slug + ".jpg");
}

function breadcrumbList(entries: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: entries.map(([name, href], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: siteUrl + href,
    })),
  };
}

function faqPage(items: CatalogEntry["faq"]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
}

export function marketStructuredData(path: string, content: MarketPageContent) {
  const { locale, title, description, hero } = content;
  const canonical = prefixLocalePath(path, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Mundpay", prefixLocalePath("/", locale)],
        [hero.breadcrumbs[1][0], localizeHref("/cobertura", locale)],
        [hero.name, canonical],
      ]),
      { "@type": "WebPage", name: title, description, url: siteUrl + canonical, inLanguage: locale },
      faqPage(content.faq),
    ],
  };
}

export function paymentMethodStructuredData(path: string, content: PaymentMethodPageContent) {
  const { locale, title, description, hero } = content;
  const canonical = prefixLocalePath(path, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Mundpay", prefixLocalePath("/", locale)],
        [hero.breadcrumbs[1][0], localizeHref("/metodos-de-pagamento", locale)],
        [hero.name, canonical],
      ]),
      { "@type": "WebPage", name: title, description, url: siteUrl + canonical, inLanguage: locale },
      faqPage(content.faq),
    ],
  };
}

export function comparisonStructuredData(path: string, content: ComparisonPageContent) {
  const { locale, pageName, description, hero } = content;
  const canonical = prefixLocalePath(path, locale);
  const [label, link] = hero.breadcrumbs[0];
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([["Mundpay", prefixLocalePath("/", locale)], [label, localizeHref(link, locale)], [hero.name, canonical]]),
      { "@type": "WebPage", name: pageName, description, url: siteUrl + canonical, inLanguage: locale },
      faqPage(content.faq),
    ],
  };
}

export function catalogStructuredData(entry: CatalogEntry, locale: SiteLocale, groupLabel = catalogGroupLabels[entry.group]) {
  const path = prefixLocalePath("/" + entry.slug, locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Mundpay", prefixLocalePath("/", locale)],
        [groupLabel, localizeHref(groupHref(entry.group), locale)],
        [entry.name, path],
      ]),
      {
        "@type": "WebPage",
        name: entry.title,
        description: entry.description,
        url: siteUrl + path,
        inLanguage: locale,
        about: {
          "@type": "Service",
          name: entry.name,
          provider: { "@type": "Organization", name: "Mundpay" },
          areaServed: "Worldwide",
        },
      },
      ...(entry.faq.length ? [faqPage(entry.faq)] : []),
    ],
  };
}
