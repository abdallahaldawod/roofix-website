import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const MAIN_SITE_HOST = "roofix.com.au";

function getHostname(request: NextRequest): string {
  const raw =
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    request.nextUrl.hostname;
  const first = raw.split(",")[0].trim();
  return first.split(":")[0].trim().toLowerCase();
}

/** Redirect www to non-www so RSC/client fetches are same-origin (avoids CORS). */
export function proxy(request: NextRequest) {
  if (getHostname(request) === "www." + MAIN_SITE_HOST) {
    const url = request.nextUrl.clone();
    url.host = MAIN_SITE_HOST;
    url.protocol = request.nextUrl.protocol;
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/home",
    "/about",
    "/contact",
    "/projects",
    "/projects/:path*",
    "/services",
    "/services/:path*",
  ],
};
