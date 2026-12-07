import { NextResponse, type NextRequest } from "next/server";
import { languageCookie, localeHeader, resolveLocale, splitLocalePath } from "@/lib/site/locales";
import { getLocalizedPath, getRouteLocales, isHelpOrLegalRoute, resolveSiteRoute } from "@/lib/site/routes";

export function proxy(request: NextRequest) {
  const { pathname, searchParams, hostname } = request.nextUrl;
  const route = resolveSiteRoute(pathname);
  const locale = resolveLocale(
    pathname,
    searchParams.get("lang"),
    request.headers.get("host") ?? hostname,
    request.cookies.get(languageCookie)?.value,
    route ? getRouteLocales(route) : undefined,
  );

  const { path, locale: prefix } = splitLocalePath(pathname.toLowerCase());
  const needsLanguageFallback = prefix !== undefined && prefix !== locale;
  const needsAliasResolution = route && isHelpOrLegalRoute(route) && (prefix !== undefined || path !== route.path);
  if (route && (needsLanguageFallback || needsAliasResolution)) {
    const destination = getLocalizedPath(route, locale);
    if (destination !== pathname) {
      const url = request.nextUrl.clone();
      url.pathname = destination;
      const redirect = NextResponse.redirect(url, prefix === locale ? 308 : 307);
      if (prefix === undefined) redirect.headers.set("Cache-Control", "private, no-store");
      return redirect;
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(localeHeader, locale);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (route?.kind === "bridge") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export const config = {
  matcher: "/((?!api/|_next/|assets/|favicon\\.avif|robots\\.txt|sitemap\\.xml).*)",
};
