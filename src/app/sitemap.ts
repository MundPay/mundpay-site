import type { MetadataRoute } from "next";
import { homeLanguageUrls, siteUrl } from "@/lib/site/metadata";
import { homeLanguagePaths, sitemapPaths } from "@/lib/site/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const homePaths = Object.values(homeLanguagePaths);
  const paths = new Set([...sitemapPaths, ...homePaths]);
  return [...paths].map((path, index) => ({
    url: siteUrl + path,
    priority: index === 0 ? 1 : index === 1 ? 0.7 : 0.4,
    ...(homePaths.includes(path) ? { alternates: { languages: homeLanguageUrls } } : {}),
  }));
}
