export const defaultLanguage = "en";
export const languages = ["pt-BR", "en"] as const;
export type Language = (typeof languages)[number];
export type SiteLocale = Language | "es";

export const languageCookie = "mundpay-language";
export const localeHeader = "x-mundpay-locale";

export function normalizeLanguage(value: string | null | undefined): Language | undefined {
  switch (value?.toLowerCase()) {
    case "en":
      return "en";
    case "pt":
    case "pt-br":
      return "pt-BR";
  }
}

export function normalizeSiteLocale(value: string | null | undefined): SiteLocale | undefined {
  return value?.toLowerCase() === "es" ? "es" : normalizeLanguage(value);
}

const localePrefixes = { "pt-BR": "/pt", en: "/en", es: "/es" } as const;

export function splitLocalePath(pathname: string): { locale: SiteLocale | undefined; path: string } {
  const match = pathname.match(/^\/(pt|en|es)(?=\/|$)/i);
  return match
    ? { locale: normalizeSiteLocale(match[1]), path: pathname.slice(match[0].length) || "/" }
    : { locale: undefined, path: pathname };
}

export function prefixLocalePath(path: string, locale: SiteLocale) {
  return localePrefixes[locale] + (path === "/" ? "" : path);
}

export function resolveLocale(
  pathname: string,
  queryLanguage: string | null,
  hostname: string,
  savedLanguage: string | undefined,
  supportedLocales: readonly SiteLocale[] = languages,
): SiteLocale {
  const { locale: prefix } = splitLocalePath(pathname);
  const host = hostname.split(":")[0]?.toLowerCase();
  const domainLanguage: Language | undefined = host?.endsWith(".com.br") ? "pt-BR" : host?.endsWith(".com") ? "en" : undefined;

  const candidates: (SiteLocale | undefined)[] = [
    prefix, normalizeSiteLocale(queryLanguage), normalizeSiteLocale(savedLanguage), domainLanguage, defaultLanguage,
  ];
  return candidates.find((locale): locale is SiteLocale => locale !== undefined && supportedLocales.includes(locale))
    ?? supportedLocales[0]
    ?? defaultLanguage;
}
