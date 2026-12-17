import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";
import { LOCALE_COOKIE } from "./i18n/locale-cookie";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // Only the home page honours a remembered French choice; deep pages always keep their URL's language.
  // Temporary (307) and never cached, so crawlers and shared caches always get the English home.
  if (request.nextUrl.pathname === "/" && request.cookies.get(LOCALE_COOKIE)?.value === "fr") {
    const response = NextResponse.redirect(new URL("/fr", request.url), 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Cookie");
    return response;
  }
  return intl(request);
}

export const config = {
  // Everything except API routes, Next internals, root icons and files with an extension.
  matcher: "/((?!api|_next|_vercel|apple-icon|icon|.*\\..*).*)",
};
