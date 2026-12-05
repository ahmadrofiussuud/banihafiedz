import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, getAuthConfig, isSameOrigin } from "@/lib/auth/core";

function session(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const config = getAuthConfig();
  return { config, headers: { apikey: config.publishableKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" } };
}

export async function GET(request: NextRequest) {
  const auth = session(request); if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const [splitsResponse, categoriesResponse] = await Promise.all([
    fetch(`${auth.config.url}/rest/v1/income_splits?select=id,business_type,distributable_amount_idr,recipient_label,recipient_numerator,recipient_denominator,recipient_share_idr,family_share_idr,basis_note,created_at,transactions(id,business_date,context_label,is_void)&order=created_at.desc&limit=100`, { headers: auth.headers, cache: "no-store" }),
    fetch(`${auth.config.url}/rest/v1/categories?select=id,name,direction,context&is_archived=eq.false&direction=in.(inflow,both)&order=name.asc`, { headers: auth.headers, cache: "no-store" }),
  ]);
  if (!splitsResponse.ok || !categoriesResponse.ok) return NextResponse.json({ error: "DATA_REQUEST_FAILED" }, { status: 502 });
  return NextResponse.json({ splits: await splitsResponse.json(), categories: await categoriesResponse.json() }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request.url, request.headers.get("origin"), request.headers.get("x-forwarded-host"))) return NextResponse.json({ error: "INVALID_ORIGIN" }, { status: 403 });
  const auth = session(request); if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await request.json().catch(() => ({}));
  const amount = Number(body.distributable_amount_idr); const numerator = Number(body.recipient_numerator); const denominator = Number(body.recipient_denominator);
  const type = String(body.business_type ?? ""); const date = String(body.business_date ?? ""); const category = String(body.category_id ?? ""); const key = String(body.request_key ?? "");
  const label = String(body.recipient_label ?? "").trim().slice(0, 80); const basis = String(body.basis_note ?? "").trim().slice(0, 1000); const context = String(body.context_label ?? "").trim().slice(0, 120); const notes = String(body.notes ?? "").trim().slice(0, 1000);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  if (!["garam", "tembakau"].includes(type) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || !/^[0-9a-f-]{36}$/i.test(key) || !category || !Number.isSafeInteger(amount) || amount <= 0 || !Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || numerator <= 0 || denominator <= numerator || label.length < 2 || basis.length < 3) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${auth.config.url}/rest/v1/rpc/record_business_income`, { method: "POST", headers: auth.headers, body: JSON.stringify({ p_request_key: key, p_business_date: date, p_category_id: category, p_business_type: type, p_distributable_amount_idr: amount, p_recipient_label: label, p_recipient_numerator: numerator, p_recipient_denominator: denominator, p_basis_note: basis, p_context_label: context || null, p_notes: notes || null }), cache: "no-store" });
  const data = await response.json().catch(() => null);
  if (!response.ok) return NextResponse.json(data, { status: response.status });
  if (!Array.isArray(data) || data.length === 0) return NextResponse.json({ error: "WRITE_FAILED" }, { status: 502 });
  return NextResponse.json(data[0], { status: 201 });
}

