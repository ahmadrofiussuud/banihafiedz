import { NextRequest, NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  cookieOptions,
  getAuthConfig,
  getAuthorizedProfile,
  isSameOrigin,
  normalizeNextPath,
  revokeAuthSession,
  signInWithPassword,
  validateLoginInput,
} from "@/lib/auth/core";

function loginRedirect(request: NextRequest, error: string) {
  const url = new URL("/login", request.url);
  url.searchParams.set("error", error);
  return NextResponse.redirect(url, 303);
}

export async function POST(request: NextRequest) {
  const requestHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!isSameOrigin(request.url, request.headers.get("origin"), requestHost)) {
    return loginRedirect(request, "invalid_request");
  }

  const formData = await request.formData();
  const credentials = validateLoginInput(formData.get("email"), formData.get("password"));
  if (!credentials) return loginRedirect(request, "invalid_credentials");

  try {
    const config = getAuthConfig();
    const session = await signInWithPassword(config, credentials.email, credentials.password);
    const profile = await getAuthorizedProfile(config, session.access_token, session.user.id);

    if (!profile?.is_active) {
      await revokeAuthSession(config, session.access_token).catch(() => undefined);
      return loginRedirect(request, "access_denied");
    }

    const destination = normalizeNextPath(formData.get("next")?.toString());
    const response = NextResponse.redirect(new URL(destination, request.url), 303);
    const secure = request.nextUrl.protocol === "https:";
    response.cookies.set(ACCESS_COOKIE, session.access_token, cookieOptions(session.expires_in, secure));
    response.cookies.set(REFRESH_COOKIE, session.refresh_token, cookieOptions(60 * 60 * 24 * 30, secure));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch (error) {
    const code = error instanceof Error && error.message === "AUTH_NOT_CONFIGURED" ? "not_configured" : "invalid_credentials";
    return loginRedirect(request, code);
  }
}
