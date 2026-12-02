import { languageCookie, type SiteLocale } from "./locales";

export function rememberLanguage(locale: SiteLocale) {
  document.cookie = languageCookie + "=" + locale + "; Path=/; Max-Age=31536000; SameSite=Lax";
}
