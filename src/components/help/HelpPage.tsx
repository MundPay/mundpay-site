import { SiteTranslations } from "@/components/site/SiteTranslations";
import type { Language } from "@/lib/site/locales";
import { nav as enNav } from "@/lib/site/locales/en/nav";
import { nav as ptNav } from "@/lib/site/locales/pt-BR/nav";
import { HelpView } from "./HelpView";

export async function HelpPage({ language }: { language: Language }) {
  const english = language === "en";
  const { help } = english ? await import("@/lib/site/locales/en/help") : await import("@/lib/site/locales/pt-BR/help");

  return (
    <SiteTranslations key={language} language={language} messages={{ help, home: { nav: english ? enNav : ptNav } }}>
      <HelpView />
    </SiteTranslations>
  );
}
