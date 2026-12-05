import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, getAuthConfig } from "@/lib/auth/core";

const directions = new Set(["inflow", "outflow"]);
const classifications = new Set([
  "business_income", "household_expense", "business_expense", "loan_receipt",
  "loan_repayment", "lending", "receivable_collection", "other",
]);

function auth(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const config = getAuthConfig();
  return {
    config,
    headers: { apikey: config.publishableKey, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  };
}

async function readBody(request: NextRequest) {
  const body = await request.json();
  const amount = Number(body.amount_idr);
  const direction = String(body.direction ?? "");
  const classification = String(body.classification ?? "");
  const businessDate = String(body.business_date ?? "");
  const categoryId = String(body.category_id ?? "");
  if (!directions.has(direction) || !classifications.has(classification) || !/^\d{4}-\d{2}-\d{2}$/.test(businessDate) || !categoryId || !Number.isSafeInteger(amount) || amount <= 0) return null;
  return {
    business_date: businessDate,
    direction,
    classification,
    amount_idr: amount,
    category_id: categoryId,
    context_label: String(body.context_label ?? "").trim().slice(0, 120) || null,
    notes: String(body.notes ?? "").trim().slice(0, 1000) || null,
  };
}

export async function GET(request: NextRequest) {
  const session = auth(request);
  if (!session) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const { config, headers } = session;
  const [transactionsResponse, categoriesResponse] = await Promise.all([
    fetch(`${config.url}/rest/v1/transactions?select=id,business_date,direction,classification,amount_idr,category_id,context_label,notes,is_void,void_reason,created_at,categories(name)&order=business_date.desc,created_at.desc&limit=100`, { headers, cache: "no-store" }),
    fetch(`${config.url}/rest/v1/categories?select=id,name,direction,context&is_archived=eq.false&order=context.asc,name.asc`, { headers, cache: "no-store" }),
  ]);
  if (!transactionsResponse.ok || !categoriesResponse.ok) return NextResponse.json({ error: "DATA_REQUEST_FAILED" }, { status: 502 });
  return NextResponse.json({ transactions: await transactionsResponse.json(), categories: await categoriesResponse.json() }, { headers: { "Cache-Control": "private, no-store" } });
}

export async function POST(request: NextRequest) {
  const session = auth(request);
  if (!session) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const payload = await readBody(request);
  if (!payload) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${session.config.url}/rest/v1/transactions`, { method: "POST", headers: { ...session.headers, Prefer: "return=representation" }, body: JSON.stringify(payload), cache: "no-store" });
  const data = await response.json().catch(() => null);
  return NextResponse.json(data, { status: response.ok ? 201 : response.status });
}

export async function PATCH(request: NextRequest) {
  const session = auth(request);
  if (!session) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const id = request.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID_REQUIRED" }, { status: 400 });
  const payload = await readBody(request);
  if (!payload) return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  const response = await fetch(`${session.config.url}/rest/v1/transactions?id=eq.${encodeURIComponent(id)}&is_void=eq.false`, { method: "PATCH", headers: { ...session.headers, Prefer: "return=representation" }, body: JSON.stringify(payload), cache: "no-store" });
  const data = await response.json().catch(() => null);
  return NextResponse.json(data, { status: response.ok ? 200 : response.status });
}

export async function DELETE(request: NextRequest) {
  const session = auth(request);
  if (!session) return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  const id = request.nextUrl.searchParams.get("id");
  const reason = String((await request.json().catch(() => ({}))).reason ?? "").trim();
  if (!id || reason.length < 3) return NextResponse.json({ error: "VOID_REASON_REQUIRED" }, { status: 400 });
  const response = await fetch(`${session.config.url}/rest/v1/transactions?id=eq.${encodeURIComponent(id)}&is_void=eq.false`, { method: "PATCH", headers: { ...session.headers, Prefer: "return=representation" }, body: JSON.stringify({ is_void: true, void_reason: reason.slice(0, 500) }), cache: "no-store" });
  const data = await response.json().catch(() => null);
  return NextResponse.json(data, { status: response.ok ? 200 : response.status });
}

