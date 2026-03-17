import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "dashboard_auth";

export function middleware(req: NextRequest) {
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  const isApiMetrics = req.nextUrl.pathname.startsWith("/api/metrics");

  if (!isDashboard && !isApiMetrics) {
    return NextResponse.next();
  }

  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (cookie === "1") {
    return NextResponse.next();
  }

  const loginUrl = new URL("/", req.url);
  loginUrl.searchParams.set("from", req.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/metrics"]
};

