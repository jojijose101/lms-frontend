import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ROUTES = ["/login"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get("lms_access_token")?.value;
  const userCookie = request.cookies.get("lms_user")?.value;

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  if (!accessToken && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (accessToken && isPublicRoute && userCookie) {
    try {
      const user = JSON.parse(userCookie);

      if (user?.role) {
        return NextResponse.redirect(new URL(`/${user.role}`, request.url));
      }
    } catch {
      return NextResponse.next();
    }
  }

  if (accessToken && userCookie) {
    try {
      const user = JSON.parse(userCookie);

      if (pathname.startsWith("/admin") && user.role !== "admin") {
        return NextResponse.redirect(new URL(`/${user.role}`, request.url));
      }

      if (pathname.startsWith("/trainer") && user.role !== "trainer") {
        return NextResponse.redirect(new URL(`/${user.role}`, request.url));
      }

      if (pathname.startsWith("/student") && user.role !== "student") {
        return NextResponse.redirect(new URL(`/${user.role}`, request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/admin/:path*", "/trainer/:path*", "/student/:path*"],
};