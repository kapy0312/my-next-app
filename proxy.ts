// proxy.js(專案根目錄)
import { NextResponse } from "next/server";

export function proxy(request) {
  const isLoggedIn = request.cookies.get("session")?.value;

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};