import "server-only";
import type { Metadata } from "next";
import { prefixLocalePath, type SiteLocale } from "@/lib/site/locales";
import { homeLanguageUrls, siteUrl } from "@/lib/site/metadata";
import { getComparisonPage, type ComparisonPageContent } from "./comparison-pages";
import { groupHref } from "./links";
import { getMarketPage, type MarketPageContent } from "./market-pages";
import { catalogBySlug, catalogGroupLabels } from "./pages";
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

const homeOpenGraphLocales = { "pt-BR": "pt_BR", en: "en_US", es: "es_LA" };

export async function createCatalogHomeMetadata(locale: SiteLocale): Promise<Metadata> {
  const { catalogHomeSeo } = await getCatalogHomeDictionary(locale);
  const metadata = pageMetadata(prefixLocalePath("/", locale), catalogHomeSeo.title, catalogHomeSeo.description, sharedSocialImage);
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages: homeLanguageUrls },
    openGraph: {
      ...metadata.openGraph,
      locale: homeOpenGraphLocales[locale],
      alternateLocale: Object.values(homeOpenGraphLocales).filter((other) => other !== homeOpenGraphLocales[locale]),
    },
  };
}

export function catalogHomeStructuredData(items: CatalogEntry["faq"]) {
  return { "@context": "https://schema.org", ...faqPage(items) };
}

export function createCatalogMetadata(path: string): Metadata {
  const entry = catalogBySlug.get(path.slice(1));
  if (!entry) return {};
  return pageMetadata(path, entry.title, entry.description, entry.slug + ".jpg");
}

export function createMarketMetadata(path: string): Metadata {
  const content = getMarketPage(path);
  if (!content) return {};
  return pageMetadata(path, content.title, content.description, sharedSocialImage);
}

export function createPaymentMethodMetadata(path: string): Metadata {
  const content = getPaymentMethodPage(path);
  if (!content) return {};
  return pageMetadata(path, content.title, content.description, sharedSocialImage);
}

export function createComparisonMetadata(path: string): Metadata {
  const content = getComparisonPage(path);
  if (!content) return {};
  return pageMetadata(path, content.title, content.description, "comparison-" + content.slug + ".jpg");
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
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([["Mundpay", "/"], ["Países", "/cobertura"], [content.market.name, path]]),
      faqPage(content.faq),
    ],
  };
}

export function paymentMethodStructuredData(path: string, content: PaymentMethodPageContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([["Mundpay", "/"], ["Métodos de pagamento", "/metodos-de-pagamento"], [content.method.name, path]]),
      faqPage(content.faq),
    ],
  };
}

export function comparisonStructuredData(path: string, content: ComparisonPageContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: content.pageName, url: siteUrl + path, inLanguage: "pt-BR" },
      faqPage(content.faq),
    ],
  };
}

export function catalogStructuredData(entry: CatalogEntry) {
  const path = "/" + entry.slug;
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Mundpay", "/"],
        [catalogGroupLabels[entry.group], groupHref(entry.group)],
        [entry.name, path],
      ]),
      {
        "@type": "WebPage",
        name: entry.title,
        description: entry.description,
        url: siteUrl + path,
        inLanguage: "pt-BR",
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
