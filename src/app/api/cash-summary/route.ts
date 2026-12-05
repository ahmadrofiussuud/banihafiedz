import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, getAuthConfig } from "@/lib/auth/core";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const config = getAuthConfig();
  const headers = { apikey: config.publishableKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
  const response = await fetch(`${config.url}/rest/v1/rpc/get_cash_summary`, { method: "POST", headers, body: "{}", cache: "no-store" });
  const rows = await response.json().catch(() => null);
  if (!response.ok) return NextResponse.json(rows, { status: response.status });
  return NextResponse.json(Array.isArray(rows) ? rows[0] ?? null : null, { headers: { "Cache-Control": "private, no-store" } });
}

