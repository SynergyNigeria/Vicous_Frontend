import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect all /admin-panel routes except the login page
  if (pathname.startsWith("/admin-panel") && !pathname.startsWith("/admin-panel/login")) {
    const auth = req.cookies.get("admin_auth")?.value;
    if (auth !== "1") {
      return NextResponse.redirect(new URL("/admin-panel/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin-panel/:path*"],
};
