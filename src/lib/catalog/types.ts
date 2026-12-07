export type CatalogGroup = "sell" | "receive" | "deliver" | "grow" | "integrate" | "global" | "company";

export type CatalogEntry = {
  slug: string;
  referenceSlug: string;
  name: string;
  group: CatalogGroup;
  icon: string;
  summary: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: [string, string];
  introduction: string;
  facts: [string, string][];
  demos: string[];
  related: string[];
  faq: [string, string][];
  cta: string;
  ctaHref?: string;
  checkoutHero?: boolean;
  pricingTable?: boolean;
  benefits?: {
    eyebrow: string;
    heading: [string, string];
    items: Array<{ icon: string; title: string; description: string; href?: string }>;
  };
  steps?: { heading: [string, string]; items: Array<{ title: string; description: string }> };
};

type CatalogPageText = Pick<CatalogEntry,
  "name" | "summary" | "title" | "description" | "eyebrow" | "heading" | "introduction" | "facts" | "faq" | "cta"
> & {
  benefits?: Omit<NonNullable<CatalogEntry["benefits"]>, "items"> & {
    items: Pick<NonNullable<CatalogEntry["benefits"]>["items"][number], "title" | "description">[];
  };
  steps?: CatalogEntry["steps"];
};

type CatalogPath = (typeof import("./paths").catalogPaths)[number];
type CatalogSlug = CatalogPath extends `/${infer Slug}` ? Slug : never;

export type CatalogPageTranslations = Record<CatalogSlug, CatalogPageText>;

export type Market = {
  article: "" | "o" | "a" | "os" | "as";
  slug: string;
  region: string;
  name: string;
  currency: string;
  flag: string;
  codes: string[];
  language: "pt-BR" | "pt-PT" | "en" | "es" | "fr" | "de" | "it" | "ja" | "zh" | "ko" | "ar";
  methods: string[];
  description: string;
};

export type PaymentType = "cartao" | "carteira" | "instantaneo" | "banco" | "dinheiro" | "parcelado" | "debito" | "movel";

export type PaymentMethod = {
  slug: string;
  name: string;
  type: PaymentType;
  description: string;
  logo: string | null;
  initials: string;
  background: string;
  global: boolean;
  countries: string[];
};
