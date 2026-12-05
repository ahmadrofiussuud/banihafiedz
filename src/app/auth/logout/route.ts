import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, REFRESH_COOKIE, getAuthConfig, isSameOrigin, revokeAuthSession } from "@/lib/auth/core";

export async function POST(request: NextRequest) {
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!isSameOrigin(request.url, request.headers.get("origin"), requestHost)) {
    return new NextResponse("Permintaan tidak valid", { status: 403 });
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (accessToken) {
    try {
      await revokeAuthSession(getAuthConfig(), accessToken);
    } catch {
      // Local cookies are still cleared when the remote session is already invalid.
    }
  }

  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
