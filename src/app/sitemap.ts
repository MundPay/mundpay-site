import type { MetadataRoute } from "next";
import { homeLanguageUrls, siteUrl } from "@/lib/site/metadata";
import { catalogLanguagePaths, isCatalogRoute, homeLanguagePaths, resolveSiteRoute, sitemapPaths } from "@/lib/site/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const homePaths = Object.values(homeLanguagePaths);
  const paths = new Set([...sitemapPaths, ...homePaths]);
  return [...paths].map((path, index) => {
    const route = resolveSiteRoute(path);
    const languages = homePaths.includes(path) ? homeLanguageUrls
      : isCatalogRoute(route) ? Object.fromEntries(
        Object.entries(catalogLanguagePaths(route.path)).map(([locale, localizedPath]) => [locale, siteUrl + localizedPath]),
      ) : undefined;
    return {
      url: siteUrl + path,
      priority: index === 0 ? 1 : index === 1 ? 0.7 : 0.4,
      ...(languages ? { alternates: { languages } } : {}),
    };
  });
}
