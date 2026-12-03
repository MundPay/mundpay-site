import "server-only";
import { headers } from "next/headers";
import { defaultLanguage, localeHeader, normalizeLanguage, type SiteLocale } from "./locales";

export async function getRequestLocale(): Promise<SiteLocale> {
  const locale = (await headers()).get(localeHeader);
  return locale === "es" ? locale : normalizeLanguage(locale) ?? defaultLanguage;
}
