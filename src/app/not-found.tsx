import { NotFoundPage } from "@/components/not-found/NotFoundPage";
import { DocumentLanguage } from "@/components/site/DocumentLanguage";
import { SiteTranslations } from "@/components/site/SiteTranslations";
import { getRequestLocale } from "@/lib/site/request-locale";
import "@/components/not-found/not-found.css";

export default async function NotFound() {
  const language = await getRequestLocale() === "en" ? "en" : "pt-BR";
  const { notFound } = language === "en"
    ? await import("@/lib/site/locales/en/notFound")
    : await import("@/lib/site/locales/pt-BR/notFound");

  return (
    <SiteTranslations key={language} language={language} messages={{ notFound }}>
      <DocumentLanguage locale={language} />
      <NotFoundPage />
    </SiteTranslations>
  );
}
