import { NextRequest, NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  cookieOptions,
  getAuthenticatedUser,
  getAuthConfig,
  getAuthorizedProfile,
  refreshAuthSession,
} from "@/lib/auth/core";

const protectedPrefixes = ["/dashboard", "/transaksi", "/usaha", "/tagihan", "/utang-piutang", "/perencanaan", "/laporan", "/pengaturan"];

function isProtected(pathname: string) {
  return protectedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function clearAndRedirect(request: NextRequest) {
  const login = new URL("/login", request.url);
  login.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
  const response = NextResponse.redirect(login);
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const needsAuth = isProtected(pathname);
  const isLogin = pathname === "/login";
  if (!needsAuth && !isLogin) return NextResponse.next();

  let config;
  try {
    config = getAuthConfig();
  } catch {
    return needsAuth ? clearAndRedirect(request) : NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

  if (accessToken) {
    try {
      const user = await getAuthenticatedUser(config, accessToken);
      const profile = await getAuthorizedProfile(config, accessToken, user.id);
      if (!profile?.is_active) return clearAndRedirect(request);
      if (isLogin) return NextResponse.redirect(new URL("/dashboard", request.url));
      const response = NextResponse.next();
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    } catch {
      // Try rotating the session below.
    }
  }

  if (refreshToken) {
    try {
      const session = await refreshAuthSession(config, refreshToken);
      const profile = await getAuthorizedProfile(config, session.access_token, session.user.id);
      if (!profile?.is_active) return clearAndRedirect(request);
      const response = isLogin ? NextResponse.redirect(new URL("/dashboard", request.url)) : NextResponse.next();
      const secure = request.nextUrl.protocol === "https:";
      response.cookies.set(ACCESS_COOKIE, session.access_token, cookieOptions(session.expires_in, secure));
      response.cookies.set(REFRESH_COOKIE, session.refresh_token, cookieOptions(60 * 60 * 24 * 30, secure));
      response.headers.set("Cache-Control", "private, no-store");
      return response;
    } catch {
      return needsAuth ? clearAndRedirect(request) : NextResponse.next();
    }
  }

  return needsAuth ? clearAndRedirect(request) : NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/dashboard/:path*",
    "/transaksi/:path*",
    "/usaha/:path*",
    "/tagihan/:path*",
    "/utang-piutang/:path*",
    "/perencanaan/:path*",
    "/laporan/:path*",
    "/pengaturan/:path*",
  ],
};
