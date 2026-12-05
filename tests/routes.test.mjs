import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";

const routeFiles = [
  "src/app/login/page.tsx",
  "src/app/dashboard/page.tsx",
  "src/app/transaksi/page.tsx",
  "src/app/transaksi/[id]/page.tsx",
  "src/app/usaha/page.tsx",
  "src/app/usaha/[slug]/page.tsx",
  "src/app/tagihan/page.tsx",
  "src/app/utang-piutang/page.tsx",
  "src/app/perencanaan/page.tsx",
  "src/app/laporan/page.tsx",
  "src/app/pengaturan/page.tsx",
];

test("seluruh route fondasi Phase 01 tersedia", () => {
  for (const file of routeFiles) {
    assert.equal(existsSync(file), true, `Route file tidak ditemukan: ${file}`);
  }
});
