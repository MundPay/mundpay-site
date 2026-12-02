import { NextResponse, type NextRequest } from "next/server";
import { languageCookie, localeHeader, resolveLocale } from "@/lib/site/locales";
import { getRouteLocales, resolveSiteRoute } from "@/lib/site/routes";

export function proxy(request: NextRequest) {
  const { pathname, searchParams, hostname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  const route = resolveSiteRoute(pathname);
  requestHeaders.set(localeHeader, resolveLocale(
    pathname,
    searchParams.get("lang"),
    request.headers.get("host") ?? hostname,
    request.cookies.get(languageCookie)?.value,
    route ? getRouteLocales(route) : undefined,
  ));

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (route?.kind === "bridge") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export const config = {
  matcher: "/((?!api/|_next/|assets/|favicon\\.avif|robots\\.txt|sitemap\\.xml).*)",
};
