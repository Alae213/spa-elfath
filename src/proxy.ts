import { NextResponse, type NextRequest } from "next/server";
import {
  LOCALES,
  LOCALE_COOKIE,
  detectBrowserLocale,
  isValidLocale,
} from "@/i18n/config";

const FILE_EXT_REGEX = /\.[a-zA-Z0-9]+$/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Skip Next.js internals, API routes, and any static files with extensions
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    FILE_EXT_REGEX.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && isValidLocale(firstSegment)) {
    const response = NextResponse.next();
    response.headers.set("x-locale", firstSegment);
    return response;
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const targetLocale =
    cookieLocale && isValidLocale(cookieLocale)
      ? cookieLocale
      : detectBrowserLocale(request.headers.get("accept-language"));

  const targetPath = pathname === "/" ? `/${targetLocale}` : `/${targetLocale}${pathname}`;
  const redirectUrl = new URL(`${targetPath}${search}`, request.url);

  const response = NextResponse.redirect(redirectUrl, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
