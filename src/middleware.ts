import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales } from "./content/i18n";

const publicFile = /\.(png|jpg|jpeg|webp|xml|txt|svg|ico|pdf|mp4)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (publicFile.test(pathname) || locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const lang = request.headers.get("accept-language")?.split(";")[0].includes("es") ? "es" : "en";

  // The bare address shows the page itself; other addresses move to their language.
  if (pathname === "/") {
    request.nextUrl.pathname = `/${lang}`;
    return NextResponse.rewrite(request.nextUrl);
  }
  request.nextUrl.pathname = `/${lang}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = { matcher: ["/((?!_next|_vercel).*)"] };
