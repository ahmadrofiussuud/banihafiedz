import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, getAuthConfig } from "@/lib/auth/core";

function session(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const config = getAuthConfig();
  return { config, headers: { apikey: config.publishableKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" } };
}

async function payload(request: NextRequest) {
  const body = await request.json();
  const amount = Number(body.amount_idr);
  const month = String(body.billing_month ?? "");
  const due = String(body.due_date ?? "");
  const status = String(body.status ?? "unpaid");
  const name = String(body.name ?? "").trim().slice(0, 100);
  if (name.length < 2 || !Number.isSafeInteger(amount) || amount <= 0 || !/^\d{4}-\d{2}-01$/.test(month) || (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) || !["unpaid", "scheduled"].includes(status)) return null;
  return { name, amount_idr: amount, billing_month: month, due_date: due || null, status };
}

export async function GET(request: NextRequest) {
  const auth = session(request);
  if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const response = await fetch(`${auth.config.url}/rest/v1/monthly_bills?select=id,name,amount_idr,billing_month,due_date,status,created_at&order=billing_month.desc,due_date.asc&limit=100`, { headers: auth.headers, cache: "no-store" });
  return NextResponse.json(response.ok ? await response.json() : { error: "DATA_REQUEST_FAILED" }, { status: response.ok ? 200 : 502, headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: NextRequest) {
  const auth = session(request); if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const body = await payload(request); if (!body) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${auth.config.url}/rest/v1/monthly_bills`, { method: "POST", headers: { ...auth.headers, Prefer: "return=representation" }, body: JSON.stringify(body), cache: "no-store" });
  return NextResponse.json(await response.json().catch(() => null), { status: response.ok ? 201 : response.status });
}

export async function PATCH(request: NextRequest) {
  const auth = session(request); if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const id = request.nextUrl.searchParams.get("id"); const body = await payload(request);
  if (!id || !body) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${auth.config.url}/rest/v1/monthly_bills?id=eq.${encodeURIComponent(id)}&status=neq.paid&status=neq.void`, { method: "PATCH", headers: { ...auth.headers, Prefer: "return=representation" }, body: JSON.stringify(body), cache: "no-store" });
  return NextResponse.json(await response.json().catch(() => null), { status: response.ok ? 200 : response.status });
}

export async function DELETE(request: NextRequest) {
  const auth = session(request); if (!auth) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const id = request.nextUrl.searchParams.get("id"); if (!id) return NextResponse.json({ error: "ID_REQUIRED" }, { status: 400 });
  const response = await fetch(`${auth.config.url}/rest/v1/monthly_bills?id=eq.${encodeURIComponent(id)}&status=neq.paid`, { method: "PATCH", headers: { ...auth.headers, Prefer: "return=representation" }, body: JSON.stringify({ status: "void" }), cache: "no-store" });
  return NextResponse.json(await response.json().catch(() => null), { status: response.ok ? 200 : response.status });
}

