"use client";

import { usePathname } from "next/navigation";
import { isCatalogPath } from "@/lib/catalog/paths";
import { splitLocalePath } from "@/lib/site/locales";
import { useLenis } from "@/hooks/useLenis";

export function SiteSmoothScroll() {
  const { path } = splitLocalePath(usePathname());
  useLenis(path !== "/diagnostico", path === "/" || isCatalogPath(path));
  return null;
}
