import { NextResponse, type NextRequest } from "next/server";

/**
 * English pages live at the root and are served from /en internally.
 * Visitors who chose Spanish, or whose browser asks for it first, go to /es.
 */
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const { pathname } = url;

  if (/^\/es(\/|$)/.test(pathname)) return NextResponse.next();

  if (/^\/en(\/|$)/.test(pathname)) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const chosen = req.cookies.get("lang")?.value;
  const browser = req.headers.get("accept-language") ?? "";
  if (chosen === "es" || (!chosen && /^es\b/i.test(browser))) {
    url.pathname = pathname === "/" ? "/es" : `/es${pathname}`;
    return NextResponse.redirect(url, 307);
  }

  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"] };
