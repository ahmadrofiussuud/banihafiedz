import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { apiError } from "../src/lib/client/api-error.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("semua aksi pembatalan menggunakan modal internal, bukan prompt/confirm browser", () => {
  for (const modulePath of ["transactions/transaction-manager", "bills/bill-manager", "obligations/obligation-manager", "planning/planning-manager"]) {
    const source = read(`src/components/${modulePath}.tsx`);
    assert.match(source, /<CancelRecordDialog\b/);
    assert.doesNotMatch(source, /\b(?:prompt|confirm)\s*\(/);
  }
  const dialog = read("src/components/finance/cancel-record-dialog.tsx");
  assert.match(dialog, /<dialog\b/);
  assert.match(dialog, /method: "DELETE"/);
  assert.match(dialog, /submitting\.current/);
  assert.match(dialog, /trimmed\.length < 3/);
  assert.match(dialog, /if \(!response\.ok\)/);
});

test("API pembatalan membatasi jenis dan status serta tidak melaporkan sukses pada nol baris", () => {
  const plans = read("src/app/api/plans/route.ts");
  const obligations = read("src/app/api/obligations/route.ts");
  const bills = read("src/app/api/bills/route.ts");
  const cancellation = (source) => source.slice(source.indexOf("export async function DELETE"));
  assert.match(cancellation(plans), /kind=eq\.plan&status=eq\.open/);
  assert.match(cancellation(plans), /ROW_NOT_CHANGED/);
  assert.match(cancellation(obligations), /kind=in\.\(debt,receivable\)&status=eq\.open/);
  assert.match(cancellation(obligations), /ROW_NOT_CHANGED/);
  assert.match(cancellation(bills), /status=in\.\(unpaid,scheduled\)/);
  assert.match(bills, /ROW_NOT_CHANGED/);
  assert.match(obligations, /OBLIGATION_LOCKED_AFTER_PAYMENT/);
  assert.match(obligations, /outstanding_amount_idr=eq\.\$/);
});

test("gagal pembatalan memberi pesan yang dapat ditindaklanjuti", async () => {
  const response = (error, status) => new Response(JSON.stringify({ error }), { status });
  assert.match(await apiError(response("VOID_REASON_REQUIRED", 400), "Gagal"), /alasan pembatalan/);
  assert.match(await apiError(response("ROW_NOT_CHANGED", 404), "Gagal"), /tidak ditemukan/);
  assert.match(await apiError(response("OBLIGATION_LOCKED_AFTER_PAYMENT", 409), "Gagal"), /setelah ada pembayaran/);
});
