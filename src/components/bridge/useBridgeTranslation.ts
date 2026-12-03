import { useTranslation } from "react-i18next";
import { defaultLanguage, normalizeLanguage, type SiteLocale } from "@/lib/site/locales";

export function useBridgeTranslation() {
  const { t, i18n } = useTranslation("translation", { keyPrefix: "bridge" });
  const resolved = i18n.resolvedLanguage;
  const language: SiteLocale = resolved === "es" ? "es" : normalizeLanguage(resolved) ?? defaultLanguage;

  return { t, language, i18n };
}
