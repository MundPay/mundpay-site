import type { ReactNode } from "react";
import type { CatalogHomeCopy } from "./CatalogHomeTranslations";
import { getLocalizedPath, getRouteLocales, resolveSiteRoute } from "@/lib/site/routes";
import { CatalogFooter } from "./CatalogFooter";
import { CatalogMotion } from "./CatalogMotion";
import { CatalogNav } from "./CatalogNav";
import { ClosingSection } from "./ClosingSection";
import "./styles/fonts.css";
import "./styles/foundation.css";
import "./styles/sections.css";
import "./styles/pages.css";
import "./styles/widgets.css";
import "./styles/catalog.css";

type CatalogShellProps = {
  path: string;
  referencePage: string;
  structuredData: object;
  children: ReactNode;
  copy?: CatalogHomeCopy;
  query?: Record<string, string | string[] | undefined>;
};

export function CatalogShell({ path, referencePage, structuredData, children, copy, query }: CatalogShellProps) {
  const slug = path.slice(1);
  const locale = copy?.locale ?? "pt-BR";
  const route = resolveSiteRoute(path);
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query ?? {})) {
    if (key === "lang" || value === undefined) continue;
    for (const item of typeof value === "string" ? [value] : value) params.append(key, item);
  }
  const suffix = params.size ? "?" + params : "";
  const languageLinks = route && getRouteLocales(route).length > 1
    ? getRouteLocales(route).map((language) => ({ locale: language, href: getLocalizedPath(route, language) + suffix }))
    : [];

  return (
    <div key={path} className="catalog-page is-ready" data-page={referencePage}>
      <script type="application/ld+json">{JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>
      <CatalogMotion />
      <CatalogNav slug={slug} locale={locale} languageLinks={languageLinks} />
      <main id="conteudo">
        {children}
        <ClosingSection localized={copy?.sections.closing} />
      </main>
      <CatalogFooter slug={slug} localized={copy?.sections.footer} locale={locale} />
    </div>
  );
}
