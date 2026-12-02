import { SiteTranslations } from "@/components/site/SiteTranslations";
import type { SiteLocale } from "@/lib/site/locales";
import { BridgeView } from "./BridgeView";

export async function BridgePage({ locale }: { locale: SiteLocale }) {
  const { bridge } = locale === "es" ? await import("@/lib/site/locales/es/bridge")
    : locale === "en" ? await import("@/lib/site/locales/en/bridge")
    : await import("@/lib/site/locales/pt-BR/bridge");

  return (
    <SiteTranslations key={locale} language={locale} messages={{ bridge }}>
      <BridgeView siteKey={process.env.TURNSTILE_SITE_KEY?.trim() ?? ""} />
    </SiteTranslations>
  );
}
