import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const role = (req.auth?.user as any)?.role;

  const publicRoutes = [
    "/",
    "/pricing",
    "/features",
    "/contact",
    "/login",
    "/register",
    "/forgot-password",
  ];
  if (publicRoutes.some((route) => pathname === route))
    return NextResponse.next();
  if (pathname.startsWith("/api/auth")) return NextResponse.next();
  if (pathname.startsWith("/api")) return NextResponse.next();

  if (!isLoggedIn) return NextResponse.redirect(new URL("/login", req.url));

  if (pathname.startsWith("/dashboard/super-admin") && role !== "SUPER_ADMIN") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public|.*\\..*).*)"],
};
