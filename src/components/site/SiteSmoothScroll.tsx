"use client";

import { usePathname } from "next/navigation";
import { isCatalogPath } from "@/lib/catalog/paths";
import { useLenis } from "@/hooks/useLenis";

export function SiteSmoothScroll() {
  const pathname = usePathname();
  useLenis(pathname !== "/diagnostico", pathname === "/" || isCatalogPath(pathname));
  return null;
}
