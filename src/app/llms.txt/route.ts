import { comparisonPlatforms, comparisonSlugs, formatCardFee, mundpayCardFee } from "@/lib/catalog/comparisons";
import { markets, paymentMethods, regions } from "@/lib/catalog/markets";
import { comparisonPath, marketPath, paymentMethodPath } from "@/lib/catalog/paths";
import { catalogEntries, catalogGroupLabels } from "@/lib/catalog/pages";
import { paymentTypeCopy } from "@/lib/site/locales/pt-BR/paymentMethodTypes";
import { prefixLocalePath } from "@/lib/site/locales";
import { siteUrl } from "@/lib/site/metadata";

export function GET() {
  const links = catalogEntries.map((entry) =>
    "- [" + entry.name + "](" + siteUrl + prefixLocalePath("/" + entry.slug, "pt-BR") + "): " + catalogGroupLabels[entry.group] + ". " + entry.summary
  );

  const comparisons = comparisonSlugs.map((slug) => {
    const platform = comparisonPlatforms[slug];
    return "- [Mundpay × " + platform.name + "](" + siteUrl + prefixLocalePath(comparisonPath(slug), "pt-BR") + "): " +
      platform.name + " " + formatCardFee(platform) + "; Mundpay " + formatCardFee(mundpayCardFee) + ".";
  });

  const marketGroups = Object.entries(regions).flatMap(([region, name]) => [
    "### " + name,
    "",
    ...markets.filter((market) => market.region === region).map((market) =>
      "- [" + market.name + "](" + siteUrl + prefixLocalePath(marketPath(market.slug), "pt-BR") + "): " + market.currency +
      ", " + market.methods.join(", ") + ", cartão, Apple Pay e Google Pay."
    ),
    "",
  ]);

  const paymentGroups = Object.entries(paymentTypeCopy).flatMap(([type, { plural }]) => [
    "### " + plural,
    "",
    ...paymentMethods.filter((method) => method.type === type).map((method) =>
      "- [" + method.name + "](" + siteUrl + prefixLocalePath(paymentMethodPath(method.slug), "pt-BR") + "): " + method.description
    ),
    "",
  ]);

  return new Response([
    "# Mundpay",
    "",
    "> Plataforma de pagamento para vender produtos digitais em mais de 190 países, com checkout em moeda, idioma e métodos de pagamento locais.",
    "",
    "## Produto, cobertura e empresa",
    "",
    ...links,
    "",
    "## Comparativos de taxas (consulta de 16/09/2026)",
    "",
    ...comparisons,
    "",
    "## Países (" + markets.length + " mercados com página própria)",
    "",
    ...marketGroups,
    "## Métodos de pagamento (" + paymentMethods.length + " métodos com página própria)",
    "",
    ...paymentGroups,
    "## Ajuda e documentos",
    "",
    "- [Central de ajuda](" + siteUrl + "/me-ajuda)",
    "- [Termos de uso](" + siteUrl + "/termos-de-uso)",
    "- [Política de privacidade](" + siteUrl + "/politica-de-privacidade)",
    "- [Sitemap](" + siteUrl + "/sitemap.xml)",
    "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
