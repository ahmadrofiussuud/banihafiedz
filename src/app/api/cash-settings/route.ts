import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, getAuthConfig, isSameOrigin } from "@/lib/auth/core";
import { isActualDate } from "@/lib/date";

function session(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const config = getAuthConfig();
  return { config, headers: { apikey: config.publishableKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" } };
}

export async function GET(request: NextRequest) {
  const auth = session(request);
  if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const response = await fetch(`${auth.config.url}/rest/v1/cash_settings?select=opening_balance_idr,opening_date,correction_reason,updated_at&singleton=eq.true`, { headers: auth.headers, cache: "no-store" });
  const rows = await response.json().catch(() => null);
  return NextResponse.json(response.ok ? (Array.isArray(rows) ? rows[0] ?? null : null) : { error: "DATA_REQUEST_FAILED" }, { status: response.ok ? 200 : 502, headers: { "Cache-Control": "private, no-store" } });
}

export async function PUT(request: NextRequest) {
  if (!isSameOrigin(request.url, request.headers.get("origin"), request.headers.get("x-forwarded-host"))) return NextResponse.json({ error: "INVALID_ORIGIN" }, { status: 403 });
  const auth = session(request);
  if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const amount = Number(body.opening_balance_idr);
  const date = String(body.opening_date ?? "");
  const reason = String(body.correction_reason ?? "").trim().slice(0, 500);
  if (!Number.isSafeInteger(amount) || amount < 0 || !isActualDate(date) || reason.length < 3) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${auth.config.url}/rest/v1/cash_settings?on_conflict=singleton`, { method: "POST", headers: { ...auth.headers, Prefer: "resolution=merge-duplicates,return=representation" }, body: JSON.stringify({ singleton: true, opening_balance_idr: amount, opening_date: date, correction_reason: reason }), cache: "no-store" });
  const data = await response.json().catch(() => null);
  if (!response.ok) return NextResponse.json(data, { status: response.status });
  if (!Array.isArray(data) || data.length === 0) return NextResponse.json({ error: "ROW_NOT_CHANGED" }, { status: 404 });
  return NextResponse.json(data[0]);
}

