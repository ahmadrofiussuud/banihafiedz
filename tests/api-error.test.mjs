import assert from "node:assert/strict";
import { test } from "node:test";
import { apiError } from "../src/lib/client/api-error.ts";

test("pesan error CRUD menjelaskan penyebab", async () => {
  assert.equal(await apiError(new Response(JSON.stringify({ error: "INVALID_INPUT" }), { status: 400 }), "Gagal"), "Isian belum valid. Periksa tanggal, kategori, dan nominal.");
  assert.equal(await apiError(new Response(JSON.stringify({ error: "UNAUTHORIZED" }), { status: 401 }), "Gagal"), "Sesi login telah berakhir. Silakan masuk kembali.");
  assert.equal(await apiError(new Response(null, { status: 404 }), "Gagal"), "Data tidak ditemukan atau sudah berubah.");
});

