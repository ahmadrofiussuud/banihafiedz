import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  cookieOptions,
  isSameOrigin,
  normalizeNextPath,
  signInWithPassword,
  validateLoginInput,
} from "../src/lib/auth/core.ts";

test("redirect setelah login hanya menerima path internal", () => {
  assert.equal(normalizeNextPath("/laporan?bulan=12"), "/laporan?bulan=12");
  assert.equal(normalizeNextPath("//evil.example"), "/dashboard");
  assert.equal(normalizeNextPath("https://evil.example"), "/dashboard");
});

test("input login divalidasi tanpa mengubah kata sandi", () => {
  assert.deepEqual(validateLoginInput("  ADMIN@KELUARGA.ID ", "rahasia-kuat"), {
    email: "admin@keluarga.id",
    password: "rahasia-kuat",
  });
  assert.equal(validateLoginInput("bukan-email", "rahasia-kuat"), null);
  assert.equal(validateLoginInput("admin@keluarga.id", "pendek"), null);
});

test("login meneruskan kredensial ke endpoint password resmi", async () => {
  let captured;
  const fakeFetch = async (url, init) => {
    captured = { url, init };
    return new Response(JSON.stringify({ access_token: "access", refresh_token: "refresh", expires_in: 3600, user: { id: "user-1" } }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  const session = await signInWithPassword({ url: "https://example.supabase.co", publishableKey: "sb_publishable_test" }, "admin@keluarga.id", "rahasia-kuat", fakeFetch);
  assert.equal(session.user.id, "user-1");
  assert.equal(captured.url, "https://example.supabase.co/auth/v1/token?grant_type=password");
  assert.equal(captured.init.cache, "no-store");
  assert.equal(JSON.parse(captured.init.body).email, "admin@keluarga.id");
});

test("cookie sesi privat dan pemeriksaan origin aman", () => {
  assert.equal(ACCESS_COOKIE, "bhf-access-token");
  assert.equal(REFRESH_COOKIE, "bhf-refresh-token");
  assert.deepEqual(cookieOptions(3600, true), { httpOnly: true, sameSite: "lax", secure: true, path: "/", maxAge: 3600 });
  assert.equal(isSameOrigin("https://finance.example/auth/login", "https://finance.example"), true);
  assert.equal(isSameOrigin("https://finance.example/auth/login", "https://evil.example"), false);
  assert.equal(isSameOrigin("http://localhost:3000/auth/login", "http://127.0.0.1:3000", "127.0.0.1:3000"), true);
});
