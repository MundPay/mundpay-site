import { comparisonPlatforms, comparisonSlugs } from "./comparisons";
import { markets, marketsBySlug, paymentMethods, paymentMethodsBySlug, regions } from "./markets";
import { catalogBySlug, catalogEntries, catalogGroupLabels } from "./pages";
import { comparisonPath, marketPath, paymentMethodPath } from "./paths";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import type { SiteLocale } from "@/lib/site/locales";
import { localizedPaymentMethodName } from "./page-ui";
import type { PaymentMethod } from "./types";
import { marketDisplayName, type CatalogHomeDetails } from "./home-details";

const keywords: Record<string, string> = {
  checkout: "pagina pagamento idioma moeda internacional vender",
  "direct-response": "trafego pago lancamento perpetuo high ticket especialista gerente personalizado adquirente rota fluxo",
  "link-de-pagamento": "whatsapp direct chat cobranca mandar link conversa",
  "order-bump-e-upsell": "oferta adicional ticket medio downsell um clique",
  "funil-de-vendas": "upsell downsell pagina obrigado etapas",
  "marketplace-publico": "vitrine google seo geo aeo afiliar",
  "smart-multitry": "recusa recusado cartao aprovacao adquirente nova tentativa",
  "carteiras-digitais": "apple pay google pay alipay wechat carteira mb way",
  seguranca: "fraude antifraude chargeback pci golpe 3ds",
  taxas: "preco custo quanto custa saque prazo mensalidade",
  assinaturas: "recorrencia mensalidade plano renovacao clube",
  "area-de-membros": "curso aulas alunos conteudo acesso",
  "afiliados-e-coproducao": "comissao coprodutor parceiro afiliado",
  relatorios: "dashboard metricas painel dados",
  ia: "chatgpt claude mcp agente inteligencia artificial",
  developers: "api webhook sdk integracao saas app",
  performance: "aprovacao 97 conversao calculadora",
  cobertura: "paises moedas mapa globo internacional",
  awards: "placa premio trofeu",
  sobre: "empresa cnpj quem somos estonia estados unidos",
  "metodos-de-pagamento": "pagamento metodos meios cartao",
};

type SearchItem = {
  name: string;
  detail: string;
  group: string;
  href: string;
  keywords: string;
};

export type CentralSearchItem = SearchItem & (
  { kind: "feature"; icon: string } |
  { kind: "country"; flag: string } |
  { kind: "method"; method: Pick<PaymentMethod, "logo" | "background" | "initials"> }
);

export const centralIndex: CentralSearchItem[] = [
  ...catalogEntries.map((entry) => ({
    kind: "feature" as const, name: entry.name, detail: entry.summary,
    href: "/" + entry.slug, group: catalogGroupLabels[entry.group], icon: entry.icon, keywords: keywords[entry.slug] ?? "",
  })),
  ...comparisonSlugs.map((slug) => ({
    kind: "feature" as const, name: "Mundpay × " + comparisonPlatforms[slug].name, detail: "Compare a mesma venda nas duas",
    href: comparisonPath(slug), group: "Comparativo", icon: "analytics", keywords: "comparar comparativo versus vs migrar",
  })),
  ...markets.map((market) => ({
    kind: "country" as const, name: market.name, detail: market.currency + " · " + market.methods.slice(0, 3).join(", "),
    href: marketPath(market.slug), flag: market.flag, group: regions[market.region],
    keywords: [market.currency, ...market.codes, ...market.methods, regions[market.region]].join(" "),
  })),
  ...paymentMethods.map((method) => {
    const type = paymentTypeCopy[method.type].name;
    const countries = method.countries.map((slug) => marketsBySlug.get(slug)?.name ?? slug);
    return {
      kind: "method" as const, name: method.name,
      detail: type + " · " + (method.global ? "todos os países" : countries.slice(0, 3).join(", ")),
      href: paymentMethodPath(method.slug), group: type, keywords: [type, ...countries].join(" "),
      method: { logo: method.logo, initials: method.initials, background: method.background },
    };
  }),
];

export const centralSuggestions = [
  ["Vender no México", "/cobertura/mexico"], ["Apple Pay", "/metodos-de-pagamento/apple-pay"],
  ["Assinaturas", "/assinaturas"], ["UPI na Índia", "/metodos-de-pagamento/upi"],
  ["Recusa no cartão", "/smart-multitry"], ["Mundpay × Hotmart", "/vs/hotmart"],
] as const;

export function localizeCentralIndex(copy: CatalogHomeDetails | undefined, locale: SiteLocale): CentralSearchItem[] {
  if (!copy) return centralIndex;
  return centralIndex.map((item) => {
    const slug = item.href.split("/").at(-1) ?? "";
    if (item.kind === "country") {
      const market = marketsBySlug.get(slug)!;
      return { ...item, name: marketDisplayName(market, copy), group: copy.regions[market.region] };
    }
    if (item.kind === "method") {
      const method = paymentMethodsBySlug.get(slug)!;
      const countries = method.countries.slice(0, 3).map((key) => marketsBySlug.get(key)).filter((market) => market !== undefined);
      const group = copy.paymentTypes[method.type];
      const where = method.global ? copy.worldwide : countries.map((market) => marketDisplayName(market, copy)).join(", ");
      return { ...item, name: localizedPaymentMethodName(method, locale), group, detail: group + " · " + where };
    }
    const entry = catalogBySlug.get(slug);
    if (!entry) return { ...item, group: copy.comparisonGroup, detail: copy.comparisonResult };
    const [name, detail] = copy.entries[entry.slug] ?? [item.name, item.detail];
    return { ...item, name, detail, group: copy.groups[entry.group] };
  });
}
