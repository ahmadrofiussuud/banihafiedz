import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const sql = readFileSync("supabase/migrations/20261205030000_phase_03_security_foundation.sql", "utf8");
const signupGuard = readFileSync("supabase/migrations/20261205050000_block_public_signup.sql", "utf8");
const exposedTables = ["profiles", "categories", "cash_settings", "transactions", "income_splits", "recurring_templates", "monthly_bills", "obligations", "obligation_payments", "audit_logs"];

test("semua tabel public Phase 03 mengaktifkan RLS", () => {
  for (const table of exposedTables) {
    assert.match(sql, new RegExp(`alter table public\\.${table} enable row level security`, "i"), `RLS belum aktif: ${table}`);
  }
});

test("schema menutup akses anonim dan tidak memakai metadata user untuk otorisasi", () => {
  assert.match(sql, /revoke all on all tables in schema public from anon, authenticated/i);
  assert.doesNotMatch(sql, /raw_user_meta_data/i);
  assert.doesNotMatch(sql, /auth\.role\s*\(/i);
  assert.match(sql, /raw_app_meta_data/i);
});

test("batas akun, audit, dan bucket bukti privat tersedia", () => {
  assert.match(sql, />= 5 then/i);
  assert.match(sql, /profiles_one_active_admin/i);
  assert.match(sql, /create table public\.audit_logs/i);
  assert.match(sql, /values \('evidence', 'evidence', false/i);
  assert.match(sql, /file_size_limit/i);
  assert.match(sql, /allowed_mime_types/i);
});

test("pendaftaran publik ditolak oleh database", () => {
  assert.match(signupGuard, /bhf_provisioned/i);
  assert.match(signupGuard, /raise exception/i);
  assert.doesNotMatch(signupGuard, /raw_user_meta_data/i);
});
