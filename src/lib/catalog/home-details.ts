import type { HubFeature } from "@/lib/site/locales/pt-BR/featureHub";
import type { comparisonCopy } from "@/lib/site/locales/pt-BR/comparison";
import type { aiExamples } from "./ai-examples";
import type { segmentExamples } from "./segment-examples";
import type { CatalogGroup, Market, PaymentMethod } from "./types";

type Label = [name: string, description: string];
type SegmentCopy = Record<Exclude<keyof typeof segmentExamples[number], "key" | "price" | "features">, string> & {
  features: string[];
};

type AiExample = {
  title: string;
  prompt: string;
  intro: string;
  tools: readonly { name: string; request: string; event: readonly [string, string, string] }[];
  result: string;
};

export type CatalogHomeDetails = {
  entries: Record<string, Label>;
  hub: Record<HubFeature, Label>;
  groups: Record<CatalogGroup, string>;
  regions: Record<string, string>;
  marketNames: Record<string, string>;
  currencyNames: Record<string, string>;
  languageNames: Record<string, string>;
  coverageRegions: Record<string, string>;
  paymentTypes: Record<PaymentMethod["type"], string>;
  worldwide: string;
  comparisonGroup: string;
  comparisonResult: string;
  suggestions: string[];
  segments: Record<typeof segmentExamples[number]["key"], SegmentCopy>;
  ai: Record<keyof typeof aiExamples, AiExample>;
  saleComparison: Pick<typeof comparisonCopy,
    "eyebrow" | "saleHeading" | "saleDescription" | "productPrice" | "net" |
    "hundredSales" | "perSale" | "recoveryTitle" | "recovery" | "performanceCta" | "feesNote"
  > & { hotmartNote: string; hublaNote: string };
};

export function marketDisplayName(market: Pick<Market, "flag" | "name"> & Partial<Pick<Market, "slug">>, copy?: CatalogHomeDetails) {
  return copy?.marketNames[market.slug ?? ""] ?? copy?.marketNames[market.flag.toLowerCase()] ?? market.name;
}
