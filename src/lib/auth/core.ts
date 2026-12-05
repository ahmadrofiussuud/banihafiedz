export const ACCESS_COOKIE = "bhf-access-token";
export const REFRESH_COOKIE = "bhf-refresh-token";

export type AuthConfig = {
  url: string;
  publishableKey: string;
};

export type AuthUser = {
  id: string;
  email?: string;
};

export type AuthSession = {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: AuthUser;
};

export type AuthorizedProfile = {
  id: string;
  display_name: string;
  role: "admin" | "member";
  is_active: boolean;
};

type Fetcher = typeof fetch;

export function getAuthConfig(env: NodeJS.ProcessEnv = process.env): AuthConfig {
  const url = env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error("AUTH_NOT_CONFIGURED");
  }

  return { url, publishableKey };
}

export function normalizeNextPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/dashboard";
  return value;
}

export function validateLoginInput(emailValue: FormDataEntryValue | null, passwordValue: FormDataEntryValue | null) {
  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "";
  const password = typeof passwordValue === "string" ? passwordValue : "";
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!validEmail || email.length > 254 || password.length < 8 || password.length > 256) {
    return null;
  }

  return { email, password };
}

function authHeaders(config: AuthConfig, accessToken?: string) {
  return {
    apikey: config.publishableKey,
    "Content-Type": "application/json",
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) throw new Error(`AUTH_REQUEST_FAILED_${response.status}`);
  return response.json() as Promise<T>;
}

export async function signInWithPassword(config: AuthConfig, email: string, password: string, fetcher: Fetcher = fetch) {
  const response = await fetcher(`${config.url}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: authHeaders(config),
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  return readJson<AuthSession>(response);
}

export async function refreshAuthSession(config: AuthConfig, refreshToken: string, fetcher: Fetcher = fetch) {
  const response = await fetcher(`${config.url}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: authHeaders(config),
    body: JSON.stringify({ refresh_token: refreshToken }),
    cache: "no-store",
  });
  return readJson<AuthSession>(response);
}

export async function getAuthenticatedUser(config: AuthConfig, accessToken: string, fetcher: Fetcher = fetch) {
  const response = await fetcher(`${config.url}/auth/v1/user`, {
    headers: authHeaders(config, accessToken),
    cache: "no-store",
  });
  return readJson<AuthUser>(response);
}

export async function getAuthorizedProfile(config: AuthConfig, accessToken: string, userId: string, fetcher: Fetcher = fetch) {
  const query = new URLSearchParams({ select: "id,display_name,role,is_active", id: `eq.${userId}`, limit: "1" });
  const response = await fetcher(`${config.url}/rest/v1/profiles?${query}`, {
    headers: authHeaders(config, accessToken),
    cache: "no-store",
  });
  const profiles = await readJson<AuthorizedProfile[]>(response);
  return profiles[0] ?? null;
}

export async function revokeAuthSession(config: AuthConfig, accessToken: string, fetcher: Fetcher = fetch) {
  await fetcher(`${config.url}/auth/v1/logout`, {
    method: "POST",
    headers: authHeaders(config, accessToken),
    cache: "no-store",
  });
}

export function cookieOptions(maxAge: number, secure: boolean) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge,
  };
}

export function isSameOrigin(requestUrl: string, origin: string | null, forwardedHost?: string | null) {
  if (!origin) return true;
  try {
    const expectedHost = forwardedHost ?? new URL(requestUrl).host;
    return new URL(origin).host === expectedHost;
  } catch {
    return false;
  }
}
