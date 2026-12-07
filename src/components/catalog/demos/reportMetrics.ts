type ReportMetric = {
  group: "Vendas" | "Global" | "Crescimento";
  label: string;
  type: "número" | "linha" | "barras" | "funil" | "tabela";
  columns: number;
};

export const reportMetrics = {
  revenue: { group: "Vendas", label: "Faturamento", type: "número", columns: 1 },
  sales: { group: "Vendas", label: "Vendas aprovadas", type: "número", columns: 1 },
  ticket: { group: "Vendas", label: "Ticket médio", type: "número", columns: 1 },
  refunds: { group: "Vendas", label: "Taxa de reembolso", type: "número", columns: 1 },
  daily: { group: "Vendas", label: "Faturamento por dia", type: "linha", columns: 4 },
  countries: { group: "Global", label: "Vendas por país", type: "barras", columns: 2 },
  methods: { group: "Global", label: "Aprovação por método", type: "barras", columns: 2 },
  currencies: { group: "Global", label: "Receita por moeda", type: "barras", columns: 2 },
  marketplace: { group: "Global", label: "Vendas do marketplace", type: "número", columns: 1 },
  funnel: { group: "Crescimento", label: "Funil de vendas", type: "funil", columns: 2 },
  recurring: { group: "Crescimento", label: "Receita recorrente (MRR)", type: "linha", columns: 2 },
  affiliates: { group: "Crescimento", label: "Top afiliados", type: "tabela", columns: 2 },
} satisfies Record<string, ReportMetric>;

export type ReportMetricKey = keyof typeof reportMetrics;

export const reportTemplates: Record<string, ReportMetricKey[]> = {
  overview: ["revenue", "sales", "ticket", "refunds", "daily", "countries", "methods"],
  global: ["revenue", "marketplace", "sales", "ticket", "countries", "currencies", "methods", "daily"],
  acquisition: ["revenue", "sales", "marketplace", "refunds", "funnel", "ticket", "daily"],
  recurring: ["revenue", "ticket", "sales", "refunds", "recurring", "affiliates"],
  clear: [],
};

export const reportActions = [
  ["overview", "Visão geral"], ["global", "Internacional"],
  ["acquisition", "Funil e aquisição"], ["recurring", "Assinaturas e afiliados"],
  ["clear", "Limpar"],
] as const;
